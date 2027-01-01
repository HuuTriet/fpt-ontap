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

function sealVault(name, obj) {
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
  return { rawKB: +(jsonBuf.length / 1024).toFixed(1), encKB: +(payload.length / 1024).toFixed(1) };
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

// 5. Server-ONLY Master Answer Key Oracle Vault
const ansStat = sealVault('_answers', ANSWER_ORACLE);
console.log(`  ✓ _answers.fptv (Server-ONLY Answer Key Oracle · ${ansStat.rawKB}KB -> ${ansStat.encKB}KB)`);
console.log('🛡️  All vaults sealed cleanly under vault_assets/*.fptv!');
