/* =====================================================================
   FPT ÔN TẬP — AES-256-GCM ENCRYPTED SERVER VAULT COMPILER
   Reads private_data/*.js (NEVER exposed to Git/HTTP), strips sensitive
   answers into Server-ONLY _answers.fptv, and packs compressed AES-256-GCM
   shards into vault_assets/*.fptv compatible with Node & Cloudflare Workers.
   ===================================================================== */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'private_data');
const OUT = path.join(ROOT, 'vault_assets');
const EDGE_OUT = path.join(ROOT, 'assets', 'v');

// 4-way split byte matrix for Origin-Locked Static Edge Vault (GitHub Pages CDN)
const M0 = [0x93,0x4c,0xe1,0x7a,0x28,0xd5,0x6f,0x19,0xb4,0x52,0x8e,0xc7,0x31,0xfa,0x0d,0x64,0xa8,0x73,0x1e,0xd9,0x45,0xb1,0x86,0x2c,0xf3,0x5b,0x90,0x17,0xe4,0x6a,0x3d,0xc2];
const M1 = [0x5e,0xa9,0x14,0xc3,0x87,0x3b,0xd2,0x68,0x0f,0xe6,0x41,0x9a,0x7c,0x25,0xb8,0x53,0xd1,0x1c,0x89,0x62,0xf7,0x4e,0x33,0x95,0x2a,0xc0,0x76,0xad,0x11,0x8b,0xe5,0x49];
const M2 = [0x27,0xd8,0x6b,0x91,0xf4,0x50,0x1c,0xa3,0x7e,0x39,0xc5,0x08,0xb2,0x6d,0x47,0xef,0x15,0x8a,0xd3,0x2f,0x98,0x61,0xc9,0x74,0x5d,0x03,0xbe,0x42,0x81,0xf6,0x30,0xac];
const M3 = [0xc4,0x1f,0x82,0x5d,0x39,0xeb,0x70,0xf6,0x43,0x9c,0x26,0x71,0x0a,0x84,0xd9,0x1b,0x6e,0xf0,0x57,0xa4,0x23,0xd8,0x12,0xeb,0x89,0x74,0x0c,0x65,0xbf,0x32,0x9a,0x51];
const EDGE_SEED = Buffer.alloc(32);
for (let i = 0; i < 32; i++) {
  EDGE_SEED[i] = (M0[i] ^ M1[i] ^ M2[i] ^ M3[i] ^ ((i * 73 + 19) & 0xff)) & 0xff;
}
const EDGE_DOM_TAG = 'fpt-ontap::huutriet.github.io::2027';

function edgeShardFile(logicalName) {
  const h = crypto.createHash('sha256')
    .update('fpt-v2-shard::' + logicalName + '::' + EDGE_SEED.toString('hex').slice(0, 24))
    .digest('hex');
  return h.slice(0, 18) + '.bin';
}

function maskOracleEntry(recKey, obj) {
  const plain = Buffer.from(JSON.stringify(obj), 'utf8');
  const out = Buffer.alloc(plain.length);
  let blk = -1;
  let pad = null;
  for (let i = 0; i < plain.length; i++) {
    const b = i >> 5;
    if (b !== blk) {
      blk = b;
      pad = crypto.createHash('sha256')
        .update(EDGE_SEED)
        .update('|orc:' + recKey + ':' + b, 'utf8')
        .digest();
    }
    out[i] = plain[i] ^ pad[i & 31];
  }
  return out.toString('base64');
}

function sealEdgeShard(logicalName, obj) {
  const jsonBuf = Buffer.from(JSON.stringify(obj), 'utf8');
  const deflated = zlib.deflateRawSync(jsonBuf, { level: 9 });
  const salt16 = crypto.randomBytes(16);
  const iv12 = crypto.randomBytes(12);
  const ikm = Buffer.concat([EDGE_SEED, Buffer.from('|dom:' + EDGE_DOM_TAG, 'utf8')]);
  const pbkdfSalt = Buffer.concat([salt16, Buffer.from('|sh:' + logicalName, 'utf8')]);
  const key = crypto.pbkdf2Sync(ikm, pbkdfSalt, 12000, 32, 'sha256');
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv12);
  cipher.setAAD(Buffer.from('aad:' + logicalName, 'utf8'));
  const enc = Buffer.concat([cipher.update(deflated), cipher.final()]);
  const tag = cipher.getAuthTag();
  // Format: 'FPV2' (4B) + salt16 (16B) + iv12 (12B) + ciphertext (NB) + tag (16B)
  const payload = Buffer.concat([Buffer.from('FPV2'), salt16, iv12, enc, tag]);
  const fname = edgeShardFile(logicalName);
  fs.writeFileSync(path.join(EDGE_OUT, fname), payload);
  return { fname, encKB: +(payload.length / 1024).toFixed(1) };
}

function loadEnv() {
  const envPath = path.join(ROOT, '.env');
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
    }
  }
  const secret = process.env.FPT_VAULT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('Missing strong FPT_VAULT_SECRET in environment or .env');
  }
  return crypto.createHash('sha256').update(secret).digest();
}

const KEY_BUF = loadEnv();
fs.mkdirSync(OUT, { recursive: true });
fs.rmSync(EDGE_OUT, { recursive: true, force: true });
fs.mkdirSync(EDGE_OUT, { recursive: true });

function sealVault(name, obj, skipEdge) {
  const jsonBuf = Buffer.from(JSON.stringify(obj), 'utf8');
  const rawDeflated = zlib.deflateRawSync(jsonBuf, { level: 9 });
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', KEY_BUF, iv);
  const enc = Buffer.concat([cipher.update(rawDeflated), cipher.final()]);
  const tag = cipher.getAuthTag();
  // Format: 'FPTV' (4B) + IV (12B) + Ciphertext (NB) + GCM AuthTag (16B)
  const payload = Buffer.concat([Buffer.from('FPTV'), iv, enc, tag]);
  const outPath = path.join(OUT, name + '.fptv');
  fs.writeFileSync(outPath, payload);
  let edge = null;
  if (!skipEdge) {
    edge = sealEdgeShard(name, obj);
  }
  return { rawKB: +(jsonBuf.length / 1024).toFixed(1), encKB: +(payload.length / 1024).toFixed(1), edgeFile: edge ? edge.fname : null };
}

function evalFiles(relPaths, initObj = {}) {
  const sb = { window: {}, global: {}, console, ...initObj };
  sb.window = sb;
  sb.global = sb;
  for (const rel of relPaths) {
    const code = fs.readFileSync(path.join(SRC, rel), 'utf8');
    new vm.Script(code, { filename: rel }).runInNewContext(sb);
  }
  return sb;
}

const ANSWER_ORACLE = {
  portal: {},   // code -> { id: { ans } }
  toeic: {},    // id -> { ans, expVi, trap, sample }
  toeicSW: {},  // 'S_Q1'|'W_Q1' -> { sample }
  hskExams: {}  // '1_0' -> { ans, why }
};

console.log('🔐 Building AES-256-GCM Encrypted Server Vaults...');

// 1. Portal Subjects (MLN111, MLN122, PRM393, SMT1005 + tuluan, SMT1006 + tuluan)
const portalMap = {
  MLN111: ['mln111.js'],
  MLN122: ['mln122.js'],
  PRM393: ['prm393.js'],
  SMT1005: ['smt1005.js', 'smt1005_tuluan.js'],
  SMT1006: ['smt1006.js']
};

for (const [code, files] of Object.entries(portalMap)) {
  const sb = evalFiles(files, { __SUBJECT_DATA: {} });
  const data = sb.__SUBJECT_DATA[code] || [];
  const tl1 = sb.__SUBJECT_DATA[code + '_TULUAN_1'] || null;
  const tl2 = sb.__SUBJECT_DATA[code + '_TULUAN_2'] || null;
  ANSWER_ORACLE.portal[code] = {};
  const stripped = data.map(item => {
    ANSWER_ORACLE.portal[code][String(item.id)] = { ans: item.ans };
    const clone = { ...item };
    clone.ansCount = Array.isArray(item.ans) ? item.ans.length : 1;
    delete clone.ans;
    delete clone.answer;
    return clone;
  });
  const stat = sealVault('subj_' + code.toLowerCase(), {
    code,
    items: stripped,
    tl1,
    tl2
  });
  console.log(`  ✓ subj_${code.toLowerCase()}.fptv (${stripped.length} stripped Qs · ${stat.rawKB}KB -> ${stat.encKB}KB)`);
}

// 2. QTDADT & THCS9 Hub Modules (AES-256-GCM Vaults)
const hubModules = [
  ['qtdadt', 'qtdadt.js', 'QTDADT'],
  ['lsdl9', 'lsdl9.js', 'LSDL9'],
  ['cn9', 'cn9.js', 'CN9'],
  ['tin9', 'tin9.js', 'TIN9'],
  ['khtn9', 'khtn9.js', 'KHTN9_FPT'],
  ['anh9', 'anh9.js', 'ANH9_FPT'],
  ['ltk-khtn9', 'ltk-khtn9.js', 'LTK_KHTN9'],
  ['ltk-lsdl9', 'ltk-lsdl9.js', 'LTK_LSDL9'],
  ['ltk-ta9', 'ltk-ta9.js', 'LTK_TA9']
];
for (const [key, file, varName] of hubModules) {
  const sb = evalFiles([file]);
  const payload = sb[varName];
  if (!payload) throw new Error(`Missing ${varName} in ${file}`);
  const stat = sealVault('hub_' + key, { varName, data: payload });
  console.log(`  ✓ hub_${key}.fptv (${stat.rawKB}KB -> ${stat.encKB}KB)`);
}

// 3. HSK 3.0 Core + Level Word Shards (Exam answers stripped into Server Oracle!)
const hskSb = evalFiles([
  'hsk/meta.js', 'hsk/phonetics.js', 'hsk/chars.js', 'hsk/grammar.js', 'hsk/curriculum_exams.js'
]);
const strippedExams = {};
for (const [lv, exam] of Object.entries(hskSb.HSK_CURRICULUM.exams)) {
  strippedExams[lv] = {
    ...exam,
    qs: exam.qs.map((q, qi) => {
      const qKey = `${lv}_${qi}`;
      ANSWER_ORACLE.hskExams[qKey] = { ans: q.ans, why: q.why };
      const c = { ...q };
      delete c.ans;
      delete c.why;
      return c;
    })
  };
}
const hskCoreStat = sealVault('hsk_core', {
  HSK_META: hskSb.HSK_META,
  HSK_PHONETICS: hskSb.HSK_PHONETICS,
  HSK_CHARS: hskSb.HSK_CHARS,
  HSK_RADICALS: hskSb.HSK_RADICALS,
  HSK_GRAMMAR: hskSb.HSK_GRAMMAR,
  HSK_CONFUSABLES: hskSb.HSK_CONFUSABLES,
  HSK_HANZI_CLUSTERS: hskSb.HSK_HANZI_CLUSTERS,
  HSK_TONE_COMBOS: hskSb.HSK_TONE_COMBOS,
  HSK_CURRICULUM: { lessons: hskSb.HSK_CURRICULUM.lessons, exams: strippedExams }
});
console.log(`  ✓ hsk_core.fptv (${hskCoreStat.rawKB}KB -> ${hskCoreStat.encKB}KB)`);

const hskFiles = { '1': 'w1.js', '2': 'w2.js', '3': 'w3.js', '4': 'w4.js', '5': 'w5.js', '6': 'w6.js', '7-9': 'w79.js' };
for (const [lv, fname] of Object.entries(hskFiles)) {
  let captured = null;
  evalFiles(['hsk/' + fname], { __HSK_REG: (l, rows) => { captured = rows; } });
  if (!Array.isArray(captured)) throw new Error('Failed capture HSK ' + lv);
  const stat = sealVault('hsk_lv_' + lv.replace('-', '_'), { lv, rows: captured });
  console.log(`  ✓ hsk_lv_${lv.replace('-', '_')}.fptv (${captured.length} rows · ${stat.rawKB}KB -> ${stat.encKB}KB)`);
}

// 4. TOEIC 4-Skill Studio (Vocab + Stripped Listening/Reading + Speaking/Writing Samples stripped)
const toeicSb = evalFiles(['toeic/meta.js', 'toeic/vocab.js', 'toeic/practice.js'], { TOEIC_DATA: {} });
const TD = toeicSb.TOEIC_DATA;

const cleanP1 = TD.PART1.map(x => {
  ANSWER_ORACLE.toeic[x.id] = { ans: x.ans, expVi: x.expVi, trap: x.trap, opts: x.opts };
  return { id: x.id, svg: x.svg, opts: x.opts };
});
const cleanP2 = TD.PART2.map(x => {
  ANSWER_ORACLE.toeic[x.id] = { ans: x.ans, expVi: x.expVi, trap: x.trap };
  return { id: x.id, cat: x.cat, q: x.q, opts: x.opts };
});
function stripMultiSet(arr) {
  return arr.map(s => ({
    ...s,
    qs: s.qs.map((q, qi) => {
      const qId = `${s.id}_${qi}`;
      ANSWER_ORACLE.toeic[qId] = { ans: q.ans, expVi: q.expVi };
      return { id: qId, q: q.q, blank: q.blank, opts: q.opts };
    })
  }));
}
const cleanP3 = stripMultiSet(TD.PART3);
const cleanP4 = stripMultiSet(TD.PART4);
const cleanP5 = TD.PART5.map(x => {
  ANSWER_ORACLE.toeic[x.id] = { ans: x.ans, expVi: x.expVi };
  return { id: x.id, unit: x.unit, q: x.q, opts: x.opts };
});
const cleanP6 = stripMultiSet(TD.PART6);
const cleanP7 = stripMultiSet(TD.PART7);

const cleanSpk = TD.SPEAKING_TASKS.map(t => {
  const k = 'S_' + t.qNum;
  ANSWER_ORACLE.toeicSW[k] = { sample: t.sample || t.prompt };
  const c = { ...t }; delete c.sample; return c;
});
const cleanWrt = TD.WRITING_TASKS.map(t => {
  const k = 'W_' + t.qNum;
  ANSWER_ORACLE.toeicSW[k] = { sample: t.sample };
  const c = { ...t }; delete c.sample; return c;
});
const cleanSWTemplates = {
  speaking: TD.SW_TEMPLATES.speaking.map(s => ({ part: s.part, frame: s.frame, sample: s.sample, audioAccent: s.audioAccent })),
  writing: TD.SW_TEMPLATES.writing.map(w => ({ part: w.part, frame: w.frame, samples: w.samples || [] }))
};

const toeicMetaStat = sealVault('toeic_meta', {
  BLUEPRINT: TD.BLUEPRINT,
  CEFR: TD.CEFR,
  TOPICS: TD.TOPICS,
  STRATEGIES: TD.STRATEGIES,
  GRAMMAR_UNITS: TD.GRAMMAR_UNITS,
  CONFUSABLES: TD.CONFUSABLES,
  SVG_SCENES: TD.SVG_SCENES,
  SW_TEMPLATES: cleanSWTemplates,
  PART1: cleanP1,
  PART2: cleanP2,
  PART3: cleanP3,
  PART4: cleanP4,
  PART5: cleanP5,
  PART6: cleanP6,
  PART7: cleanP7,
  SPEAKING_TASKS: cleanSpk,
  WRITING_TASKS: cleanWrt
});
const toeicVocabStat = sealVault('toeic_vocab', { VOCAB: TD.VOCAB });
console.log(`  ✓ toeic_meta.fptv (${toeicMetaStat.rawKB}KB -> ${toeicMetaStat.encKB}KB)`);
console.log(`  ✓ toeic_vocab.fptv (600 words · ${toeicVocabStat.rawKB}KB -> ${toeicVocabStat.encKB}KB)`);

// 5. Server-ONLY Master Answer Key Oracle Vault + Per-Record Masked Edge Oracle
const ansStat = sealVault('_answers', ANSWER_ORACLE, true);
console.log(`  ✓ _answers.fptv (Server-ONLY Answer Key Oracle · ${ansStat.rawKB}KB -> ${ansStat.encKB}KB)`);

const maskedOracle = {};
for (const [code, map] of Object.entries(ANSWER_ORACLE.portal)) {
  for (const [id, rec] of Object.entries(map)) {
    const k = `P:${code}:${id}`;
    maskedOracle[k] = maskOracleEntry(k, rec);
  }
}
for (const [id, rec] of Object.entries(ANSWER_ORACLE.toeic)) {
  const k = `T:${id}`;
  maskedOracle[k] = maskOracleEntry(k, { ans: rec.ans, expVi: rec.expVi, trap: rec.trap || '' });
}
for (const [id, rec] of Object.entries(ANSWER_ORACLE.toeicSW)) {
  const k = `TSW:${id}`;
  maskedOracle[k] = maskOracleEntry(k, rec);
}
for (const [id, rec] of Object.entries(ANSWER_ORACLE.hskExams)) {
  const k = `H:${id}`;
  maskedOracle[k] = maskOracleEntry(k, rec);
}
const edgeOrc = sealEdgeShard('_edge_oracle', { entries: maskedOracle });
console.log(`  ✓ assets/v/${edgeOrc.fname} (Origin-Locked Masked Edge Oracle · ${Object.keys(maskedOracle).length} sealed entries · ${edgeOrc.encKB}KB)`);
console.log('🛡️  All Server (.fptv) & Origin-Locked Edge (.bin) vaults sealed cleanly!');
