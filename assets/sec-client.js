/* =====================================================================
   FPT ÔN TẬP — DUAL-ENGINE SECURITY GATEKEEPER (SERVER ECDH + EDGE VAULT)
   - Mode A (Node / Cloudflare Worker): ECDH P-256 + HMAC-SHA256 + Server Oracle
   - Mode B (Static CDN / GitHub Pages): Origin-Locked PBKDF2 + AES-256-GCM
     Opaque Binary Shards (assets/v/*.bin) + Per-Record Masked Answer Oracle
   - Subpath-safe URL resolution (works at / and /fpt-ontap/)
   - Anti-copy / Anti-print / Shortcut deterrence on protected content cards
   ===================================================================== */
(function (global) {
  'use strict';
  if (global.FPTSecure) return;

  const te = new TextEncoder();
  const td = new TextDecoder();

  const SELF_SRC = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src)
    ? document.currentScript.src
    : new URL('assets/sec-client.js', location.href).href;
  const SITE_ROOT = new URL('../', SELF_SRC).href;

  let transportMode = null; // 'server' | 'edge'
  let modePromise = null;

  let wireAesKey = null;
  let wireHmacKey = null;
  let sessionExp = 0;
  let handshakePromise = null;

  // Private closure caches (never attached to window)
  const EDGE_CACHE = new Map();

  // 4-way split matrix for Origin-Locked Edge Vault key reconstruction
  const M0 = [0x93,0x4c,0xe1,0x7a,0x28,0xd5,0x6f,0x19,0xb4,0x52,0x8e,0xc7,0x31,0xfa,0x0d,0x64,0xa8,0x73,0x1e,0xd9,0x45,0xb1,0x86,0x2c,0xf3,0x5b,0x90,0x17,0xe4,0x6a,0x3d,0xc2];
  const M1 = [0x5e,0xa9,0x14,0xc3,0x87,0x3b,0xd2,0x68,0x0f,0xe6,0x41,0x9a,0x7c,0x25,0xb8,0x53,0xd1,0x1c,0x89,0x62,0xf7,0x4e,0x33,0x95,0x2a,0xc0,0x76,0xad,0x11,0x8b,0xe5,0x49];
  const M2 = [0x27,0xd8,0x6b,0x91,0xf4,0x50,0x1c,0xa3,0x7e,0x39,0xc5,0x08,0xb2,0x6d,0x47,0xef,0x15,0x8a,0xd3,0x2f,0x98,0x61,0xc9,0x74,0x5d,0x03,0xbe,0x42,0x81,0xf6,0x30,0xac];
  const M3 = [0xc4,0x1f,0x82,0x5d,0x39,0xeb,0x70,0xf6,0x43,0x9c,0x26,0x71,0x0a,0x84,0xd9,0x1b,0x6e,0xf0,0x57,0xa4,0x23,0xd8,0x12,0xeb,0x89,0x74,0x0c,0x65,0xbf,0x32,0x9a,0x51];

  function buildEdgeSeed() {
    const out = new Uint8Array(32);
    for (let i = 0; i < 32; i++) {
      out[i] = (M0[i] ^ M1[i] ^ M2[i] ^ M3[i] ^ ((i * 73 + 19) & 0xff)) & 0xff;
    }
    return out;
  }

  function bytesToHex(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i++) s += bytes[i].toString(16).padStart(2, '0');
    return s;
  }

  function bytesToB64(bytes) {
    let bin = '';
    const arr = new Uint8Array(bytes);
    for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
    return btoa(bin);
  }

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function concatBytes(a, b) {
    const out = new Uint8Array(a.length + b.length);
    out.set(a, 0);
    out.set(b, a.length);
    return out;
  }

  function resolveDomainTag() {
    const h = String(location.hostname || '').toLowerCase();
    const allowed = h === 'huutriet.github.io' || h === 'localhost' || h === '127.0.0.1' || h === '[::1]' ||
      h.endsWith('.pages.dev') || h.endsWith('.workers.dev');
    return allowed ? 'fpt-ontap::huutriet.github.io::2027' : ('denied::' + h);
  }

  async function edgeShardFilename(logicalName, seed) {
    const tag = 'fpt-v2-shard::' + logicalName + '::' + bytesToHex(seed).slice(0, 24);
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(tag)));
    return bytesToHex(digest).slice(0, 18) + '.bin';
  }

  async function loadEdgeShard(logicalName) {
    if (EDGE_CACHE.has(logicalName)) return EDGE_CACHE.get(logicalName);
    const p = (async () => {
      const seed = buildEdgeSeed();
      const fname = await edgeShardFilename(logicalName, seed);
      const shardUrl = new URL('assets/v/' + fname, SITE_ROOT).href;
      const res = await fetch(shardUrl, { credentials: 'same-origin' });
      if (!res.ok) throw new Error('Không tải được gói bảo mật (' + res.status + ')');
      const buf = new Uint8Array(await res.arrayBuffer());
      if (buf.length < 48 || td.decode(buf.subarray(0, 4)) !== 'FPV2') {
        throw new Error('Định dạng gói bảo mật không hợp lệ');
      }
      const salt16 = buf.subarray(4, 20);
      const iv12 = buf.subarray(20, 32);
      const cipherTag = buf.subarray(32);

      const ikm = concatBytes(seed, te.encode('|dom:' + resolveDomainTag()));
      const pbkdfSalt = concatBytes(salt16, te.encode('|sh:' + logicalName));
      const baseKey = await crypto.subtle.importKey('raw', ikm, 'PBKDF2', false, ['deriveKey']);
      const aesKey = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: pbkdfSalt, iterations: 12000, hash: 'SHA-256' },
        baseKey,
        { name: 'AES-GCM', length: 256 },
        false,
        ['decrypt']
      );
      const deflated = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: iv12, additionalData: te.encode('aad:' + logicalName) },
        aesKey,
        cipherTag
      );
      const text = await new Response(
        new Blob([deflated]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
      ).text();
      return JSON.parse(text);
    })();
    EDGE_CACHE.set(logicalName, p);
    try {
      const val = await p;
      EDGE_CACHE.set(logicalName, val);
      return val;
    } catch (err) {
      EDGE_CACHE.delete(logicalName);
      throw err;
    }
  }

  async function readEdgeOracleRecord(recKey) {
    const orc = await loadEdgeShard('_edge_oracle');
    const b64 = orc && orc.entries && orc.entries[recKey];
    if (!b64) return null;
    const cipher = b64ToBytes(b64);
    const plain = new Uint8Array(cipher.length);
    const seed = buildEdgeSeed();
    const totalBlocks = (cipher.length + 31) >> 5;
    for (let b = 0; b < totalBlocks; b++) {
      const padIn = concatBytes(seed, te.encode('|orc:' + recKey + ':' + b));
      const pad = new Uint8Array(await crypto.subtle.digest('SHA-256', padIn));
      const start = b << 5;
      const end = Math.min(cipher.length, start + 32);
      for (let i = start; i < end; i++) {
        plain[i] = cipher[i] ^ pad[i & 31];
      }
    }
    return JSON.parse(td.decode(plain));
  }

  function showFileProtocolWarning() {
    if (document.getElementById('fptSecWarn')) return;
    const div = document.createElement('div');
    div.id = 'fptSecWarn';
    div.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,.92);color:#F8FAFC;display:grid;place-items:center;padding:24px;text-align:center;font-family:system-ui,sans-serif';
    div.innerHTML = `<div style="max-width:480px;background:#111827;border:1px solid rgba(255,255,255,.15);border-radius:18px;padding:24px;box-shadow:0 20px 60px rgba(0,0,0,.5)">
      <div style="font-size:2.1rem;margin-bottom:8px">🔐</div>
      <h2 style="margin:0 0 10px;font-size:1.12rem">Kho Dữ Liệu Được Mã Hóa Bảo Mật</h2>
      <p style="font-size:.9rem;line-height:1.6;opacity:.88;margin:0">Dữ liệu không lưu công khai dưới dạng file tĩnh (<code>file://</code>). Vui lòng truy cập qua HTTPS hoặc chạy máy chủ cục bộ (<code>node server.js</code>).</p>
    </div>`;
    if (document.body) document.body.appendChild(div);
    else document.addEventListener('DOMContentLoaded', () => document.body.appendChild(div));
  }

  async function ensureSession(forceNew) {
    if (location.protocol === 'file:') {
      showFileProtocolWarning();
      throw new Error('Protected vault requires HTTP/HTTPS');
    }
    if (transportMode === 'edge' && !forceNew) return 'edge';
    if (!forceNew && transportMode === 'server' && wireAesKey && wireHmacKey && Date.now() < sessionExp - 30000) {
      return 'server';
    }
    // Static GitHub Pages never accepts POST /api/v1/handshake — go straight to Origin-Locked Edge Vault
    if (/\.github\.io$/i.test(location.hostname || '')) {
      transportMode = 'edge';
      return 'edge';
    }
    if (handshakePromise) return handshakePromise;

    handshakePromise = (async () => {
      try {
        const pair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
        const clientPub = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey));
        const hsUrl = new URL('api/v1/handshake', SITE_ROOT).href;
        const res = await fetch(hsUrl, {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pub: bytesToB64(clientPub), ts: Date.now() })
        });
        // Static HTTP servers (Live Server, serve, static CDN) reject POST with 404/405/501 -> switch seamlessly to Edge Vault
        if (res.status === 404 || res.status === 405 || res.status === 501) {
          transportMode = 'edge';
          return 'edge';
        }
        if (!res.ok) throw new Error('Handshake failed HTTP ' + res.status);
        const info = await res.json();
        const srvPubBytes = b64ToBytes(info.srvPub);
        const srvPubKey = await crypto.subtle.importKey('raw', srvPubBytes, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
        const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: srvPubKey }, pair.privateKey, 256));
        const salt = b64ToBytes(info.salt);
        const sidBytes = te.encode(info.sid);
        const mix = new Uint8Array(shared.length + salt.length + sidBytes.length);
        mix.set(shared, 0);
        mix.set(salt, shared.length);
        mix.set(sidBytes, shared.length + salt.length);
        const kWire = await crypto.subtle.digest('SHA-256', mix);

        wireAesKey = await crypto.subtle.importKey('raw', kWire, 'AES-GCM', false, ['decrypt']);
        wireHmacKey = await crypto.subtle.importKey('raw', kWire, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
        sessionExp = Number(info.exp) || (Date.now() + 3600000);
        transportMode = 'server';
        return 'server';
      } finally {
        handshakePromise = null;
      }
    })();
    return handshakePromise;
  }

  async function resolveMode() {
    if (transportMode) return transportMode;
    if (!modePromise) {
      modePromise = ensureSession(false).finally(() => { modePromise = null; });
    }
    return modePromise;
  }

  async function decryptWire(b64) {
    const raw = b64ToBytes(b64);
    const iv = raw.subarray(0, 12);
    const cipherTag = raw.subarray(12);
    const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, wireAesKey, cipherTag);
    return JSON.parse(td.decode(plainBuf));
  }

  async function api(method, pathAndQuery, bodyObj, retried) {
    const mode = await ensureSession(false);
    if (mode === 'edge') throw new Error('Edge vault active');
    const targetUrl = new URL(String(pathAndQuery || '').replace(/^\//, ''), SITE_ROOT);
    const signTarget = targetUrl.pathname + targetUrl.search;
    const ts = String(Date.now());
    const sigBuf = await crypto.subtle.sign('HMAC', wireHmacKey, te.encode(`${ts}|${signTarget}`));
    const headers = {
      'X-FPT-TS': ts,
      'X-FPT-Proof': bytesToB64(sigBuf)
    };
    if (method === 'POST') headers['Content-Type'] = 'application/json';
    const res = await fetch(targetUrl.href, {
      method,
      credentials: 'same-origin',
      headers,
      body: method === 'POST' ? JSON.stringify(bodyObj || {}) : undefined
    });
    if ((res.status === 401 || res.status === 403) && !retried) {
      wireAesKey = null; wireHmacKey = null;
      await ensureSession(true);
      return api(method, pathAndQuery, bodyObj, true);
    }
    const json = await res.json().catch(() => ({}));
    if (json && json.d && wireAesKey) {
      const dec = await decryptWire(json.d);
      if (!res.ok) throw new Error(dec.error || ('API error ' + res.status));
      return dec;
    }
    if (!res.ok) throw new Error(json.error || ('API error ' + res.status));
    return json;
  }

  function cloneJson(x) {
    return x == null ? x : JSON.parse(JSON.stringify(x));
  }

  function scaleToeicScore(lRatio, rRatio, cefrBands) {
    const bands = cefrBands || [
      { cefr: 'A1', total: 120 }, { cefr: 'A2', total: 225 },
      { cefr: 'B1', total: 550 }, { cefr: 'B2', total: 785 }, { cefr: 'C1', total: 945 }
    ];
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
    for (const row of bands) if (total >= row.total) cefr = row.cefr;
    return { L, R, total, cefr };
  }

  // 1. Portal Subjects (MLN111, MLN122, PRM393, SMT1005, SMT1006)
  const subjectLoaded = {};
  async function loadSubject(code) {
    const up = String(code || '').toUpperCase();
    global.__SUBJECT_DATA = global.__SUBJECT_DATA || {};
    if (subjectLoaded[up] && global.__SUBJECT_DATA[up]) return global.__SUBJECT_DATA[up];

    const mode = await resolveMode();
    if (mode === 'edge') {
      const v = await loadEdgeShard('subj_' + up.toLowerCase());
      if (v.tl1) global.__SUBJECT_DATA[up + '_TULUAN_1'] = cloneJson(v.tl1);
      if (v.tl2) global.__SUBJECT_DATA[up + '_TULUAN_2'] = cloneJson(v.tl2);
      global.__SUBJECT_DATA[up] = cloneJson(v.items || []);
      subjectLoaded[up] = true;
      return global.__SUBJECT_DATA[up];
    }

    let offset = 0;
    const all = [];
    while (true) {
      const res = await api('GET', `/api/v1/subject/${up}?offset=${offset}&limit=180`);
      if (offset === 0) {
        if (res.tl1) global.__SUBJECT_DATA[up + '_TULUAN_1'] = res.tl1;
        if (res.tl2) global.__SUBJECT_DATA[up + '_TULUAN_2'] = res.tl2;
      }
      if (Array.isArray(res.items)) all.push(...res.items);
      if (!res.hasMore || !res.items || !res.items.length) break;
      offset += res.items.length;
    }
    global.__SUBJECT_DATA[up] = all;
    subjectLoaded[up] = true;
    return all;
  }

  function attachCn9Helpers(CN9) {
    const PRICE_MAP = Object.fromEntries((CN9.priceList || []).map(x => [x.id, x]));
    const ceilWire10Pct = len => Math.ceil((len * 11) / 10);
    const ceilPipes3m = len => Math.ceil(len / 3);
    const roundI2 = (P, U) => Math.round((P * 100) / (U || 220)) / 100;
    CN9.ceilWire10Pct = ceilWire10Pct;
    CN9.ceilPipes3m = ceilPipes3m;
    CN9.solveCostProblem = function (spec) {
      const U = 220, I = roundI2(spec.powerW, U);
      const w25 = ceilWire10Pct(spec.wire25Len || 0);
      const w15 = ceilWire10Pct(spec.wire15Len || 0);
      const pipes = ceilPipes3m(spec.pipeLen || 0);
      const rows = spec.rows.map(r => {
        let qty = r.qty;
        if (r.kind === 'w25') qty = w25;
        else if (r.kind === 'w15') qty = w15;
        else if (r.kind === 'pipe') qty = pipes;
        const p = PRICE_MAP[r.id];
        const subtotal = qty * p.price;
        return { id: r.id, name: r.label || p.name, unit: p.unit, qty, price: p.price, subtotal, kind: r.kind || 'fixed',
          rawLen: r.kind === 'w25' ? spec.wire25Len : (r.kind === 'w15' ? spec.wire15Len : (r.kind === 'pipe' ? spec.pipeLen : null)), note: r.note || '' };
      });
      return { P: spec.powerW, U, I, w25Raw: spec.wire25Len || 0, w15Raw: spec.wire15Len || 0, pipeRaw: spec.pipeLen || 0,
        w25, w15, pipes, rows, total: rows.reduce((s, r) => s + r.subtotal, 0) };
    };
  }

  // 2. QTDADT & THCS9 Hubs
  async function loadHub(key) {
    const cleanKey = String(key || '').toLowerCase();
    const mode = await resolveMode();
    const res = mode === 'edge'
      ? cloneJson(await loadEdgeShard('hub_' + cleanKey))
      : await api('GET', `/api/v1/hub/${encodeURIComponent(cleanKey)}`);
    if (res && res.varName && res.data) {
      if (cleanKey === 'cn9') attachCn9Helpers(res.data);
      global[res.varName] = res.data;
      return res.data;
    }
    throw new Error('Invalid hub payload');
  }

  // 3. HSK 3.0 Studio
  async function loadHskCore() {
    const mode = await resolveMode();
    const core = mode === 'edge'
      ? cloneJson(await loadEdgeShard('hsk_core'))
      : await api('GET', '/api/v1/hsk/core');
    Object.assign(global, core);
    return core;
  }

  async function loadHskLevel(lv) {
    const sLv = String(lv || '1');
    const mode = await resolveMode();
    if (mode === 'edge') {
      const v = await loadEdgeShard('hsk_lv_' + sLv.replace('-', '_'));
      return cloneJson(v.rows || []);
    }
    let page = 1;
    const all = [];
    while (true) {
      const res = await api('GET', `/api/v1/hsk/words?lv=${encodeURIComponent(sLv)}&page=${page}&limit=350`);
      if (Array.isArray(res.rows)) all.push(...res.rows);
      if (!res.hasMore || !res.rows || !res.rows.length) break;
      page++;
    }
    return all;
  }

  async function searchHsk(q) {
    const term = String(q || '').trim().toLowerCase();
    if (!term || term.length > 60) return { hits: [] };
    const mode = await resolveMode();
    if (mode === 'edge') {
      const hits = [];
      for (const lv of ['1', '2', '3', '4', '5', '6', '7-9']) {
        const v = await loadEdgeShard('hsk_lv_' + lv.replace('-', '_'));
        for (const r of (v.rows || [])) {
          if (
            String(r[1] || '').includes(term) ||
            String(r[3] || '').toLowerCase().includes(term) ||
            String(r[4] || '').toLowerCase().includes(term) ||
            String(r[6] || '').toLowerCase().includes(term) ||
            String(r[7] || '').toLowerCase().includes(term)
          ) {
            hits.push({ lv, row: cloneJson(r) });
            if (hits.length >= 24) return { hits };
          }
        }
      }
      return { hits };
    }
    return api('GET', `/api/v1/hsk/search?q=${encodeURIComponent(term)}`);
  }

  // 4. TOEIC 4-Skill Studio
  async function loadToeicMeta() {
    const mode = await resolveMode();
    const data = mode === 'edge'
      ? cloneJson(await loadEdgeShard('toeic_meta'))
      : await api('GET', '/api/v1/toeic/meta');
    global.TOEIC_DATA = global.TOEIC_DATA || {};
    Object.assign(global.TOEIC_DATA, data);
    const CEFR = data.CEFR || [];
    global.TOEIC_DATA.scaleScore = (lRatio, rRatio) => scaleToeicScore(lRatio, rRatio, CEFR);
    return global.TOEIC_DATA;
  }

  async function loadToeicVocabTopic(topic) {
    const t = String(topic || 't01');
    const mode = await resolveMode();
    if (mode === 'edge') {
      const tv = await loadEdgeShard('toeic_vocab');
      const vocab = tv.VOCAB || [];
      if (t === 'all') {
        return { topic: 'all', page: 1, total: vocab.length, hasMore: false, rows: cloneJson(vocab) };
      }
      const rows = cloneJson(vocab.filter(r => r[4] === t));
      return { topic: t, total: rows.length, rows };
    }
    return api('GET', `/api/v1/toeic/vocab?topic=${encodeURIComponent(t)}`);
  }

  async function searchToeic(q) {
    const term = String(q || '').trim().toLowerCase();
    if (!term || term.length > 60) return { hits: [] };
    const mode = await resolveMode();
    if (mode === 'edge') {
      const tv = await loadEdgeShard('toeic_vocab');
      const hits = [];
      for (const r of (tv.VOCAB || [])) {
        if (r[1].toLowerCase().includes(term) || r[5].toLowerCase().includes(term) || r[6].toLowerCase().includes(term)) {
          hits.push(cloneJson(r));
          if (hits.length >= 12) break;
        }
      }
      return { hits };
    }
    return api('GET', `/api/v1/toeic/search?q=${encodeURIComponent(term)}`);
  }

  // 5. Answer Oracle Grading & Reveal
  async function grade(scope, payload) {
    const mode = await resolveMode();
    if (mode === 'edge') {
      const { code, id, pick } = payload || {};
      if (scope === 'portal') {
        const up = String(code || '').toUpperCase();
        const rec = await readEdgeOracleRecord(`P:${up}:${id}`);
        if (!rec) throw new Error('Question not found');
        const ansArr = Array.isArray(rec.ans) ? rec.ans : [];
        const pickArr = Array.isArray(pick) ? pick.map(String) : [String(pick)];
        const ok = ansArr.length === pickArr.length && ansArr.every(k => pickArr.includes(k));
        return { ok, ans: ansArr };
      }
      if (scope === 'toeic') {
        const rec = await readEdgeOracleRecord(`T:${id}`);
        if (!rec) throw new Error('TOEIC question not found');
        const ok = Number(pick) === Number(rec.ans);
        return { ok, ans: rec.ans, expVi: rec.expVi, trap: rec.trap || '' };
      }
      if (scope === 'hsk_exam') {
        const rec = await readEdgeOracleRecord(`H:${id}`);
        if (!rec) throw new Error('HSK exam question not found');
        const ok = Number(pick) === Number(rec.ans);
        return { ok, ans: rec.ans, why: rec.why };
      }
      throw new Error('Invalid scope');
    }
    return api('POST', '/api/v1/grade', { scope, ...payload });
  }

  async function reveal(scope, payload) {
    const mode = await resolveMode();
    if (mode === 'edge') {
      const { code, id } = payload || {};
      if (scope === 'portal') {
        const up = String(code || '').toUpperCase();
        const rec = await readEdgeOracleRecord(`P:${up}:${id}`);
        if (!rec) throw new Error('Not found');
        return { ans: rec.ans };
      }
      if (scope === 'toeic_sw') {
        const rec = await readEdgeOracleRecord(`TSW:${id}`);
        if (!rec) throw new Error('Model not found');
        return { sample: rec.sample };
      }
      throw new Error('Invalid scope');
    }
    return api('POST', '/api/v1/reveal', { scope, ...payload });
  }

  async function gradeToeicExam(answers) {
    const mode = await resolveMode();
    if (mode === 'edge') {
      const tMeta = await loadEdgeShard('toeic_meta');
      const list = Array.isArray(answers) ? answers.slice(0, 120) : [];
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

      for (const a of list) {
        const rec = await readEdgeOracleRecord(`T:${a.id}`);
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
      const scaled = scaleToeicScore(lRatio, rRatio, tMeta.CEFR);
      return {
        L: scaled.L, R: scaled.R, total: scaled.total, cefr: scaled.cefr,
        lOk, lTot, rOk, rTot, partStats, wrongItems
      };
    }
    return api('POST', '/api/v1/toeic/exam-grade', { answers });
  }

  /* ---------- ANTI-COPY / ANTI-PRINT / DEVTOOLS DETERRENCE ---------- */
  function installShield() {
    if (!document.getElementById('fptShieldCss')) {
      const st = document.createElement('style');
      st.id = 'fptShieldCss';
      st.textContent = `
        .q-card, .quizface, .cardbox, .passage-box, .vocab-grid, .bcard, .qbox, .fc-face {
          -webkit-user-select: none; user-select: none;
        }
        input, textarea, select, [contenteditable] { -webkit-user-select: text !important; user-select: text !important; }
        @media print { .q-card, .quizface, .cardbox, .passage-box, .vocab-grid, .bcard, .qbox, main { display: none !important; } }
      `;
      (document.head || document.documentElement).appendChild(st);
    }
    const isProtectedNode = el => !!el && !!el.closest && !!el.closest('.q-card, .quizface, .cardbox, .passage-box, .vocab-grid, .bcard, .qbox, .fc-face') && !el.closest('input, textarea, select');
    document.addEventListener('copy', e => { if (isProtectedNode(e.target)) { e.preventDefault(); } });
    document.addEventListener('cut', e => { if (isProtectedNode(e.target)) { e.preventDefault(); } });
    document.addEventListener('contextmenu', e => { if (isProtectedNode(e.target)) { e.preventDefault(); } });
    document.addEventListener('dragstart', e => { if (isProtectedNode(e.target)) { e.preventDefault(); } });
    document.addEventListener('keydown', e => {
      const k = (e.key || '').toUpperCase();
      if (k === 'F12' || ((e.ctrlKey || e.metaKey) && e.shiftKey && ['I', 'J', 'C'].includes(k)) || ((e.ctrlKey || e.metaKey) && ['U', 'S'].includes(k))) {
        e.preventDefault();
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installShield);
  else installShield();

  global.FPTSecure = {
    ensureSession,
    api,
    loadSubject,
    loadHub,
    loadHskCore,
    loadHskLevel,
    searchHsk,
    loadToeicMeta,
    loadToeicVocabTopic,
    searchToeic,
    grade,
    reveal,
    gradeToeicExam
  };
})(window);
