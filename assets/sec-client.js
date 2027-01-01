/* =====================================================================
   FPT ÔN TẬP — CLIENT SECURITY GATEKEEPER & ECDH SESSION CLIENT
   - ECDH P-256 mutual key agreement (no symmetric key ever in HTTP body)
   - HMAC-SHA256 request signing + AES-256-GCM payload decryption
   - Anti-copy / Anti-print / Shortcut deterrence on protected content cards
   ===================================================================== */
(function (global) {
  'use strict';
  if (global.FPTSecure) return;

  const te = new TextEncoder();
  const td = new TextDecoder();

  let wireAesKey = null;
  let wireHmacKey = null;
  let sessionExp = 0;
  let handshakePromise = null;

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

  function showFileProtocolWarning() {
    if (document.getElementById('fptSecWarn')) return;
    const div = document.createElement('div');
    div.id = 'fptSecWarn';
    div.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,.92);color:#FEF3C7;display:grid;place-items:center;padding:24px;text-align:center;font-family:system-ui,sans-serif';
    div.innerHTML = `<div style="max-width:480px;background:#1F1215;border:2px solid #D97706;border-radius:18px;padding:24px;box-shadow:0 20px 60px rgba(0,0,0,.5)">
      <div style="font-size:2.2rem;margin-bottom:8px">🔐</div>
      <h2 style="margin:0 0 10px;font-size:1.15rem">Dữ liệu đã được Bảo mật trên Server API</h2>
      <p style="font-size:.9rem;line-height:1.6;opacity:.92;margin:0 0 14px">Ngân hàng câu hỏi &amp; đáp án không còn lưu công khai dưới dạng file tĩnh (<code>file://</code>). Vui lòng mở qua máy chủ bảo mật (<code>node server.js</code> tại <b>http://localhost:3000</b> hoặc tên miền HTTPS Cloudflare Workers).</p>
    </div>`;
    if (document.body) document.body.appendChild(div);
    else document.addEventListener('DOMContentLoaded', () => document.body.appendChild(div));
  }

  async function ensureSession(forceNew) {
    if (location.protocol === 'file:') {
      showFileProtocolWarning();
      throw new Error('Protected vault requires HTTP/HTTPS server');
    }
    if (!forceNew && wireAesKey && wireHmacKey && Date.now() < sessionExp - 30000) return;
    if (handshakePromise) return handshakePromise;

    handshakePromise = (async () => {
      try {
        const pair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
        const clientPub = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey));
        const res = await fetch('/api/v1/handshake', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pub: bytesToB64(clientPub), ts: Date.now() })
        });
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

        // Import strictly non-extractable keys inside closure
        wireAesKey = await crypto.subtle.importKey('raw', kWire, 'AES-GCM', false, ['decrypt']);
        wireHmacKey = await crypto.subtle.importKey('raw', kWire, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
        sessionExp = Number(info.exp) || (Date.now() + 3600000);
      } finally {
        handshakePromise = null;
      }
    })();
    return handshakePromise;
  }

  async function decryptWire(b64) {
    const raw = b64ToBytes(b64);
    const iv = raw.subarray(0, 12);
    const cipherTag = raw.subarray(12);
    const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, wireAesKey, cipherTag);
    return JSON.parse(td.decode(plainBuf));
  }

  async function api(method, pathAndQuery, bodyObj, retried) {
    await ensureSession(false);
    const ts = String(Date.now());
    const sigBuf = await crypto.subtle.sign('HMAC', wireHmacKey, te.encode(`${ts}|${pathAndQuery}`));
    const headers = {
      'X-FPT-TS': ts,
      'X-FPT-Proof': bytesToB64(sigBuf)
    };
    if (method === 'POST') headers['Content-Type'] = 'application/json';
    const res = await fetch(pathAndQuery, {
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

  // Subject helpers
  const subjectLoaded = {};
  async function loadSubject(code) {
    const up = String(code || '').toUpperCase();
    global.__SUBJECT_DATA = global.__SUBJECT_DATA || {};
    if (subjectLoaded[up] && global.__SUBJECT_DATA[up]) return global.__SUBJECT_DATA[up];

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

  async function loadHub(key) {
    const res = await api('GET', `/api/v1/hub/${encodeURIComponent(key)}`);
    if (res && res.varName && res.data) {
      if (key === 'cn9') attachCn9Helpers(res.data);
      global[res.varName] = res.data;
      return res.data;
    }
    throw new Error('Invalid hub payload');
  }

  async function loadHskCore() {
    const core = await api('GET', '/api/v1/hsk/core');
    Object.assign(global, core);
    return core;
  }

  async function loadHskLevel(lv) {
    let page = 1;
    const all = [];
    while (true) {
      const res = await api('GET', `/api/v1/hsk/words?lv=${encodeURIComponent(lv)}&page=${page}&limit=350`);
      if (Array.isArray(res.rows)) all.push(...res.rows);
      if (!res.hasMore || !res.rows || !res.rows.length) break;
      page++;
    }
    return all;
  }

  async function searchHsk(q) {
    return api('GET', `/api/v1/hsk/search?q=${encodeURIComponent(q)}`);
  }

  async function loadToeicMeta() {
    const data = await api('GET', '/api/v1/toeic/meta');
    global.TOEIC_DATA = global.TOEIC_DATA || {};
    Object.assign(global.TOEIC_DATA, data);
    // Lightweight client-side preview estimator for UI slider (real exam grading runs strictly server-side)
    const CEFR = data.CEFR || [];
    global.TOEIC_DATA.scaleScore = function (lRatio, rRatio) {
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
      for (const row of CEFR) if (total >= row.total) cefr = row.cefr;
      return { L, R, total, cefr };
    };
    return global.TOEIC_DATA;
  }

  async function loadToeicVocabTopic(topic) {
    return api('GET', `/api/v1/toeic/vocab?topic=${encodeURIComponent(topic)}`);
  }

  async function searchToeic(q) {
    return api('GET', `/api/v1/toeic/search?q=${encodeURIComponent(q)}`);
  }

  async function grade(scope, payload) {
    return api('POST', '/api/v1/grade', { scope, ...payload });
  }

  async function reveal(scope, payload) {
    return api('POST', '/api/v1/reveal', { scope, ...payload });
  }

  async function gradeToeicExam(answers) {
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
