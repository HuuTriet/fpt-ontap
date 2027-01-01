/* =====================================================================
   FPT ÔN TẬP — UNIVERSAL SECURITY ROUTER & ANSWER KEY ORACLE ENGINE
   Pure ESM module: runs natively on both Node.js & Cloudflare Workers.
   ===================================================================== */

const BLOCKED_PREFIXES = [
  '/private_data', '/data', '/vault_assets', '/assets/v', '/src', '/scripts', '/lib', '/hcm', '/.git'
];
const BLOCKED_EXACT = new Set([
  '/server.js', '/_worker.js', '/wrangler.toml', '/package.json', '/package-lock.json',
  '/parse.js', '/parse_tuluan.js', '/.env', '/.env.example', '/.gitignore', '/readme.md',
  '/license', '/cat-flower.png', '/hcm.zip'
]);
const BLOCKED_EXTS = ['.json', '.pdf', '.txt', '.fptv', '.md', '.zip', '.tmp', '.log'];
const BOT_UA_RE = /\b(curl|wget|python-requests|python-urllib|httpx|aiohttp|scrapy|httrack|go-http-client|libwww-perl|nikto|sqlmap|postmanruntime|insomnia)\b/i;

export function isForbiddenPath(pathname) {
  const low = String(pathname || '/').toLowerCase().replace(/\/+/g, '/');
  if (low.includes('..') || low.includes('\0') || low.includes('\\')) return true;
  if (BLOCKED_EXACT.has(low)) return true;
  for (const p of BLOCKED_PREFIXES) {
    if (low === p || low.startsWith(p + '/')) return true;
  }
  for (const ext of BLOCKED_EXTS) {
    if (low.endsWith(ext)) return true;
  }
  if (/\/assets\/xmas\.js$/i.test(low)) return true;
  return false;
}

export function isBotRequest(headers) {
  const ua = String((headers && (headers['user-agent'] || headers.get?.('user-agent'))) || '');
  if (!ua || BOT_UA_RE.test(ua)) return true;
  const secFetch = String((headers && (headers['sec-fetch-site'] || headers.get?.('sec-fetch-site'))) || '');
  if (secFetch && secFetch !== 'same-origin' && secFetch !== 'same-site' && secFetch !== 'none') {
    return true;
  }
  return false;
}

export function createRateLimiter() {
  const buckets = new Map();
  return function checkLimit(key, maxReqs, windowMs) {
    const now = Date.now();
    let arr = buckets.get(key);
    if (!arr) { arr = []; buckets.set(key, arr); }
    while (arr.length && now - arr[0] > windowMs) arr.shift();
    if (arr.length >= maxReqs) {
      return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((windowMs - (now - arr[0])) / 1000)) };
    }
    arr.push(now);
    if (buckets.size > 4000) {
      for (const [k, v] of buckets) if (!v.length || now - v[v.length - 1] > windowMs) buckets.delete(k);
    }
    return { allowed: true, remaining: maxReqs - arr.length };
  };
}

const CEFR_BANDS = [
  { cefr: 'A1', total: 120 },
  { cefr: 'A2', total: 225 },
  { cefr: 'B1', total: 550 },
  { cefr: 'B2', total: 785 },
  { cefr: 'C1', total: 945 }
];

export function scaleToeicScore(lRatio, rRatio) {
  function curve(p) {
    const x = Math.max(0, Math.min(1, p || 0));
    let raw;
    if (x <= 0.12) raw = 5 + (x / 0.12) * 35;
    else if (x <= 0.85) raw = 40 + ((x - 0.12) / 0.73) * 380;
    else raw = 420 + ((x - 0.85) / 0.15) * 75;
    return Math.min(495, Math.max(5, Math.round(raw / 5) * 5));
  }
  const L = curve(lRatio), R = curve(rRatio), total = L + R;
  let cefr = 'Pre-A1';
  for (const row of CEFR_BANDS) if (total >= row.total) cefr = row.cefr;
  return { L, R, total, cefr };
}

const VALID_PORTAL = new Set(['MLN111', 'MLN122', 'PRM393', 'SMT1005', 'SMT1006']);
const VALID_HUBS = new Set(['qtdadt', 'lsdl9', 'cn9', 'tin9', 'khtn9', 'anh9', 'ltk-khtn9', 'ltk-lsdl9', 'ltk-ta9']);
const VALID_HSK_LV = new Set(['1', '2', '3', '4', '5', '6', '7-9']);

export async function handleApiRoute({ method, pathname, query, body, sessionId, checkLimit, loadVault }) {
  const mSubj = /^\/api\/v1\/subject\/([A-Za-z0-9]+)$/.exec(pathname);
  if (method === 'GET' && mSubj) {
    const code = mSubj[1].toUpperCase();
    if (!VALID_PORTAL.has(code)) return { status: 404, body: { error: 'Unknown subject' } };
    const rl = checkLimit(`subj:${sessionId}`, 45, 60000);
    if (!rl.allowed) return { status: 429, retryAfter: rl.retryAfterSec, body: { error: 'Rate limit exceeded' } };

    const v = await loadVault('subj_' + code.toLowerCase());
    const offset = Math.max(0, parseInt(query.get('offset') || '0', 10) || 0);
    const limit = Math.min(200, Math.max(10, parseInt(query.get('limit') || '180', 10) || 180));
    const slice = v.items.slice(offset, offset + limit);
    return {
      status: 200,
      body: {
        code: v.code,
        total: v.items.length,
        offset,
        items: slice,
        hasMore: offset + slice.length < v.items.length,
        tl1: offset === 0 ? v.tl1 : undefined,
        tl2: offset === 0 ? v.tl2 : undefined
      }
    };
  }

  const mHub = /^\/api\/v1\/hub\/([a-z0-9-]+)$/.exec(pathname);
  if (method === 'GET' && mHub) {
    const key = mHub[1].toLowerCase();
    if (!VALID_HUBS.has(key)) return { status: 404, body: { error: 'Unknown module' } };
    const rl = checkLimit(`hub:${sessionId}`, 25, 60000);
    if (!rl.allowed) return { status: 429, retryAfter: rl.retryAfterSec, body: { error: 'Rate limit exceeded' } };
    const v = await loadVault('hub_' + key);
    return { status: 200, body: v };
  }

  if (method === 'GET' && pathname === '/api/v1/hsk/core') {
    const rl = checkLimit(`hskc:${sessionId}`, 20, 60000);
    if (!rl.allowed) return { status: 429, retryAfter: rl.retryAfterSec, body: { error: 'Rate limit exceeded' } };
    const v = await loadVault('hsk_core');
    return { status: 200, body: v };
  }

  if (method === 'GET' && pathname === '/api/v1/hsk/words') {
    const lv = String(query.get('lv') || '1');
    if (!VALID_HSK_LV.has(lv)) return { status: 400, body: { error: 'Invalid HSK level' } };
    const rl = checkLimit(`hskw:${sessionId}`, 45, 60000);
    if (!rl.allowed) return { status: 429, retryAfter: rl.retryAfterSec, body: { error: 'Too many word page requests' } };

    const v = await loadVault('hsk_lv_' + lv.replace('-', '_'));
    const page = Math.max(1, parseInt(query.get('page') || '1', 10) || 1);
    const limit = Math.min(400, Math.max(20, parseInt(query.get('limit') || '350', 10) || 350));
    const start = (page - 1) * limit;
    const rows = v.rows.slice(start, start + limit);
    return {
      status: 200,
      body: { lv, page, limit, total: v.rows.length, hasMore: start + rows.length < v.rows.length, rows }
    };
  }

  if (method === 'GET' && pathname === '/api/v1/hsk/search') {
    const q = String(query.get('q') || '').trim().toLowerCase();
    if (!q || q.length > 60) return { status: 200, body: { hits: [] } };
    const rl = checkLimit(`hsks:${sessionId}`, 45, 60000);
    if (!rl.allowed) return { status: 429, retryAfter: rl.retryAfterSec, body: { error: 'Search rate limit' } };
    const hits = [];
    for (const lv of ['1', '2', '3', '4', '5', '6', '7-9']) {
      const v = await loadVault('hsk_lv_' + lv.replace('-', '_'));
      for (const r of v.rows) {
        if (
          String(r[1] || '').includes(q) ||
          String(r[3] || '').toLowerCase().includes(q) ||
          String(r[4] || '').toLowerCase().includes(q) ||
          String(r[6] || '').toLowerCase().includes(q) ||
          String(r[7] || '').toLowerCase().includes(q)
        ) {
          hits.push({ lv, row: r });
          if (hits.length >= 24) return { status: 200, body: { hits } };
        }
      }
    }
    return { status: 200, body: { hits } };
  }

  if (method === 'GET' && pathname === '/api/v1/toeic/meta') {
    const rl = checkLimit(`tmeta:${sessionId}`, 25, 60000);
    if (!rl.allowed) return { status: 429, retryAfter: rl.retryAfterSec, body: { error: 'Rate limit exceeded' } };
    const v = await loadVault('toeic_meta');
    return { status: 200, body: v };
  }

  if (method === 'GET' && pathname === '/api/v1/toeic/vocab') {
    const topic = String(query.get('topic') || 't01');
    const rl = checkLimit(`tvoc:${sessionId}`, 35, 60000);
    if (!rl.allowed) return { status: 429, retryAfter: rl.retryAfterSec, body: { error: 'Vocab rate limit exceeded' } };
    const tv = await loadVault('toeic_vocab');
    if (topic === 'all') {
      const page = Math.max(1, parseInt(query.get('page') || '1', 10) || 1);
      const limit = 50;
      const start = (page - 1) * limit;
      const rows = tv.VOCAB.slice(start, start + limit);
      return { status: 200, body: { topic: 'all', page, total: tv.VOCAB.length, hasMore: start + rows.length < tv.VOCAB.length, rows } };
    }
    if (!/^t(0[1-9]|1[0-2])$/.test(topic)) return { status: 400, body: { error: 'Invalid topic' } };
    const rows = tv.VOCAB.filter(r => r[4] === topic);
    return { status: 200, body: { topic, total: rows.length, rows } };
  }

  if (method === 'GET' && pathname === '/api/v1/toeic/search') {
    const q = String(query.get('q') || '').trim().toLowerCase();
    if (!q || q.length > 60) return { status: 200, body: { hits: [] } };
    const rl = checkLimit(`tsrc:${sessionId}`, 45, 60000);
    if (!rl.allowed) return { status: 429, retryAfter: rl.retryAfterSec, body: { error: 'Search rate limit' } };
    const tv = await loadVault('toeic_vocab');
    const hits = [];
    for (const r of tv.VOCAB) {
      if (r[1].toLowerCase().includes(q) || r[5].toLowerCase().includes(q) || r[6].toLowerCase().includes(q)) {
        hits.push(r);
        if (hits.length >= 12) break;
      }
    }
    return { status: 200, body: { hits } };
  }

  if (method === 'POST' && pathname === '/api/v1/grade') {
    const rl = checkLimit(`grade:${sessionId}`, 60, 60000);
    if (!rl.allowed) return { status: 429, retryAfter: rl.retryAfterSec, body: { error: 'Grading rate limit' } };
    const oracle = await loadVault('_answers');
    const { scope, code, id, pick } = body || {};

    if (scope === 'portal') {
      const up = String(code || '').toUpperCase();
      const rec = oracle.portal[up] && oracle.portal[up][String(id)];
      if (!rec) return { status: 404, body: { error: 'Question not found' } };
      const ansArr = Array.isArray(rec.ans) ? rec.ans : [];
      const pickArr = Array.isArray(pick) ? pick.map(String) : [String(pick)];
      const ok = ansArr.length === pickArr.length && ansArr.every(k => pickArr.includes(k));
      return { status: 200, body: { ok, ans: ansArr } };
    }

    if (scope === 'toeic') {
      const rec = oracle.toeic[String(id)];
      if (!rec) return { status: 404, body: { error: 'TOEIC question not found' } };
      const ok = Number(pick) === Number(rec.ans);
      return { status: 200, body: { ok, ans: rec.ans, expVi: rec.expVi, trap: rec.trap || '' } };
    }

    if (scope === 'hsk_exam') {
      const rec = oracle.hskExams[String(id)];
      if (!rec) return { status: 404, body: { error: 'HSK exam question not found' } };
      const ok = Number(pick) === Number(rec.ans);
      return { status: 200, body: { ok, ans: rec.ans, why: rec.why } };
    }

    return { status: 400, body: { error: 'Invalid scope' } };
  }

  if (method === 'POST' && pathname === '/api/v1/reveal') {
    const rl = checkLimit(`rev:${sessionId}`, 45, 60000);
    if (!rl.allowed) return { status: 429, retryAfter: rl.retryAfterSec, body: { error: 'Reveal rate limit' } };
    const oracle = await loadVault('_answers');
    const { scope, code, id } = body || {};

    if (scope === 'portal') {
      const up = String(code || '').toUpperCase();
      const rec = oracle.portal[up] && oracle.portal[up][String(id)];
      if (!rec) return { status: 404, body: { error: 'Not found' } };
      return { status: 200, body: { ans: rec.ans } };
    }

    if (scope === 'toeic_sw') {
      const rec = oracle.toeicSW[String(id)];
      if (!rec) return { status: 404, body: { error: 'Model not found' } };
      return { status: 200, body: { sample: rec.sample } };
    }

    return { status: 400, body: { error: 'Invalid scope' } };
  }

  if (method === 'POST' && pathname === '/api/v1/toeic/exam-grade') {
    const rl = checkLimit(`exg:${sessionId}`, 15, 60000);
    if (!rl.allowed) return { status: 429, retryAfter: rl.retryAfterSec, body: { error: 'Exam submit rate limit' } };
    const oracle = await loadVault('_answers');
    const tMeta = await loadVault('toeic_meta');
    const answers = Array.isArray(body && body.answers) ? body.answers.slice(0, 120) : [];

    let lTot = 0, lOk = 0, rTot = 0, rOk = 0;
    const partStats = {};
    const wrongItems = [];

    const qMetaMap = new Map();
    tMeta.PART1.forEach((x, i) => qMetaMap.set(x.id, { part: 1, q: `Part 1 · Ảnh #${i + 1}`, opts: x.opts }));
    tMeta.PART2.forEach((x, i) => qMetaMap.set(x.id, { part: 2, q: `Part 2 · Câu #${i + 1} (${x.cat})`, opts: x.opts }));
    tMeta.PART3.forEach(s => s.qs.forEach(q => qMetaMap.set(q.id, { part: 3, q: `Part 3 (${s.topic}) · ${q.q}`, opts: q.opts })));
    tMeta.PART4.forEach(s => s.qs.forEach(q => qMetaMap.set(q.id, { part: 4, q: `Part 4 (${s.topic}) · ${q.q}`, opts: q.opts })));
    tMeta.PART5.forEach(x => qMetaMap.set(x.id, { part: 5, q: `Part 5 · ${x.q}`, opts: x.opts }));
    tMeta.PART6.forEach(s => s.qs.forEach(q => qMetaMap.set(q.id, { part: 6, q: `Part 6 · ${q.q}`, opts: q.opts })));
    tMeta.PART7.forEach(s => s.qs.forEach(q => qMetaMap.set(q.id, { part: 7, q: `Part 7 · ${q.q}`, opts: q.opts })));

    for (const a of answers) {
      const rec = oracle.toeic[String(a.id)];
      if (!rec) continue;
      const meta = qMetaMap.get(String(a.id)) || { part: a.part || 5, q: a.id, opts: [] };
      const skill = meta.part <= 4 ? 'L' : 'R';
      partStats[meta.part] = partStats[meta.part] || { ok: 0, tot: 0 };
      partStats[meta.part].tot++;
      const ok = Number(a.pick) === Number(rec.ans);
      if (ok) {
        partStats[meta.part].ok++;
        if (skill === 'L') lOk++; else rOk++;
      } else {
        wrongItems.push({
          id: a.id, part: meta.part, q: meta.q,
          picked: a.pick, ans: rec.ans, ansText: meta.opts[rec.ans] || '', expVi: rec.expVi
        });
      }
      if (skill === 'L') lTot++; else rTot++;
    }

    const lRatio = lTot ? lOk / lTot : (rTot ? rOk / rTot : 0);
    const rRatio = rTot ? rOk / rTot : lRatio;
    const scaled = scaleToeicScore(lRatio, rRatio);

    return {
      status: 200,
      body: {
        L: scaled.L, R: scaled.R, total: scaled.total, cefr: scaled.cefr,
        lOk, lTot, rOk, rTot, partStats, wrongItems
      }
    };
  }

  return { status: 404, body: { error: 'Unknown API endpoint' } };
}

export default { isForbiddenPath, isBotRequest, createRateLimiter, handleApiRoute, scaleToeicScore };
