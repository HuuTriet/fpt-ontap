/* =====================================================================
   FPT ÔN TẬP — TOEIC STUDIO CORE ENGINE
   State (IndexedDB + LocalStorage) · SM-2 · Mistake Bank · 14d Heatmap
   Mobile-First Multi-Accent English Audio (US/UK/AU Cloud TTS + Web Speech)
   ===================================================================== */
(function (global) {
  'use strict';

  const KEY = 'fpt-toeic:v1';
  const DB_NAME = 'fpt_toeic_studio_db';
  const STORE_NAME = 'kv';

  const DEFAULT_ST = {
    xp: 0,
    streak: 1,
    lastDay: '',
    targetScore: 800,
    theme: 'light',
    speed: 1,
    accent: 'US',      // US | UK | AU
    cloudAudio: 'auto',// auto | on | off
    voiceHint: '',
    srs: {},           // id -> { rep, ivl, ef, due }
    doneQ: {},         // qId -> true
    mistakes: [],      // [qId...]
    bookmarks: [],     // [vocabId...]
    notes: {},         // vocabId -> note string
    customWords: [],   // [{ id, word, ipa, pos, vi, ex }]
    examHistory: [],   // [{ date, mode, L, R, total, cefr }]
    activity: {}       // YYYY-MM-DD -> count
  };

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function loadST() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      return { ...DEFAULT_ST, ...(raw && typeof raw === 'object' ? raw : {}) };
    } catch (_) {
      return { ...DEFAULT_ST };
    }
  }
  const ST = loadST();

  function openIDB() {
    return new Promise(res => {
      if (!global.indexedDB) return res(null);
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = e => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
        };
        req.onsuccess = e => res(e.target.result);
        req.onerror = () => res(null);
      } catch (_) { res(null); }
    });
  }
  const dbPromise = openIDB();

  function saveST() {
    try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (_) {}
    dbPromise.then(db => {
      if (!db) return;
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(ST, KEY);
      } catch (_) {}
    });
  }

  // Hydrate newer copy from IndexedDB silently if LocalStorage was purged
  dbPromise.then(db => {
    if (!db) return;
    try {
      const req = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(KEY);
      req.onsuccess = () => {
        const val = req.result;
        if (val && typeof val === 'object' && (val.xp || 0) > (ST.xp || 0)) {
          Object.assign(ST, DEFAULT_ST, val);
          try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (_) {}
          applyTheme();
          updateHeaderStats();
        }
      };
    } catch (_) {}
  });

  function touchActivity(pts) {
    const t = todayStr();
    if (ST.lastDay && ST.lastDay !== t) {
      const prev = new Date(ST.lastDay + 'T00:00:00');
      const cur = new Date(t + 'T00:00:00');
      const diff = Math.round((cur - prev) / 86400000);
      if (diff === 1) ST.streak = (ST.streak || 0) + 1;
      else if (diff > 1) ST.streak = 1;
    }
    ST.lastDay = t;
    ST.activity[t] = (ST.activity[t] || 0) + 1;
    ST.xp = (ST.xp || 0) + (pts || 0);
    saveST();
    updateHeaderStats();
  }

  /* ---------- VOCAB HELPERS & SM-2 SCHEDULER ---------- */
  const loadedVocabTopics = new Set();
  async function ensureVocabTopic(topic) {
    const D = global.TOEIC_DATA = global.TOEIC_DATA || {};
    D.VOCAB = D.VOCAB || [];
    if (loadedVocabTopics.has(topic) || !global.FPTSecure) return D.VOCAB;
    const res = await global.FPTSecure.loadToeicVocabTopic(topic);
    if (res && Array.isArray(res.rows)) {
      const seen = new Set(D.VOCAB.map(x => x[0]));
      for (const r of res.rows) if (!seen.has(r[0])) D.VOCAB.push(r);
      if (topic !== 'all') loadedVocabTopics.add(topic);
    }
    return D.VOCAB;
  }

  function allVocab() {
    const D = global.TOEIC_DATA || {};
    const base = (D.VOCAB || []).map(v => ({
      id: v[0], word: v[1], ipa: v[2], pos: v[3], topic: v[4],
      vi: v[5], collocation: v[6], exEn: v[7], exVi: v[8], band: v[9] || 600
    }));
    const custom = (ST.customWords || []).map(c => ({
      id: c.id, word: c.word, ipa: c.ipa || '', pos: c.pos || 'n.',
      topic: 'custom', vi: c.vi, collocation: 'Từ cá nhân', exEn: c.ex || '', exVi: '', band: 600, custom: true
    }));
    return base.concat(custom);
  }

  function gradeSM2(id, q) {
    // q: 0 = Again, 3 = Hard, 4 = Good, 5 = Easy
    const cur = ST.srs[id] || { rep: 0, ivl: 0, ef: 2.5, due: 0 };
    let { rep, ivl, ef } = cur;
    if (q < 3) { rep = 0; ivl = 0; }
    else {
      if (rep === 0) ivl = 1;
      else if (rep === 1) ivl = 6;
      else ivl = Math.round(ivl * ef);
      if (q === 3) ivl = Math.max(1, Math.round(ivl * 0.7));
      if (q === 5) ivl = Math.round(ivl * 1.3);
      rep++;
    }
    ef = Math.max(1.3, +(ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))).toFixed(2));
    const due = Date.now() + ivl * 86400000;
    ST.srs[id] = { rep, ivl, ef, due };
    touchActivity(q >= 3 ? 10 : 3);
  }

  function markQResult(qId, isRight) {
    if (isRight) {
      ST.doneQ[qId] = true;
      ST.mistakes = (ST.mistakes || []).filter(x => x !== qId);
      touchActivity(15);
    } else {
      if (!(ST.mistakes || []).includes(qId)) {
        ST.mistakes = [qId, ...(ST.mistakes || [])].slice(0, 200);
      }
      touchActivity(4);
    }
  }

  /* ---------- MOBILE-FIRST ENGLISH TTS AUDIO ENGINE (US / UK / AU) ---------- */
  const isTouchMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
  let audioCtx = null;
  let mobileUnlocked = false;
  let activeAudio = null;
  let playSeqToken = 0;

  function ensureAC() {
    const AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (_) {}
    }
    return audioCtx;
  }

  function unlockMobileAudio() {
    try {
      if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
        navigator.audioSession.type = 'playback';
      }
    } catch (_) {}
    ensureAC();
    if (mobileUnlocked) return;
    mobileUnlocked = true;
    try {
      const sil = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');
      sil.volume = 0.01;
      const p = sil.play();
      if (p && p.catch) p.catch(() => {});
    } catch (_) {}
  }
  document.addEventListener('pointerdown', unlockMobileAudio, { once: true, passive: true });
  document.addEventListener('touchstart', unlockMobileAudio, { once: true, passive: true });

  function sfx(type) {
    const ac = ensureAC();
    if (!ac) return;
    const go = () => {
      try {
        const t0 = ac.currentTime + 0.01;
        const notes = type === 'win' ? [523.25, 659.25, 783.99, 1046.5] : type === 'ok' ? [587.33, 880] : [220, 175];
        notes.forEach((f, idx) => {
          const osc = ac.createOscillator(), g = ac.createGain();
          osc.type = type === 'bad' ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(f, t0 + idx * 0.075);
          g.gain.setValueAtTime(0.001, t0 + idx * 0.075);
          g.gain.exponentialRampToValueAtTime(0.11, t0 + idx * 0.075 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + idx * 0.075 + 0.24);
          osc.connect(g); g.connect(ac.destination);
          osc.start(t0 + idx * 0.075); osc.stop(t0 + idx * 0.075 + 0.25);
        });
      } catch (_) {}
    };
    if (ac.state === 'suspended') ac.resume().then(go).catch(() => {});
    else go();
  }

  function stopSpeech() {
    playSeqToken++;
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.src = ''; } catch (_) {}
      activeAudio = null;
    }
    try { if (global.speechSynthesis) global.speechSynthesis.cancel(); } catch (_) {}
  }

  function pickEnglishVoice(accent) {
    try {
      if (!global.speechSynthesis) return null;
      const voices = speechSynthesis.getVoices() || [];
      if (ST.voiceHint) {
        const exact = voices.find(v => v.name === ST.voiceHint);
        if (exact) return exact;
      }
      const tag = accent === 'UK' ? 'en-GB' : accent === 'AU' ? 'en-AU' : 'en-US';
      const byLang = voices.filter(v => (v.lang || '').toLowerCase().startsWith(tag.toLowerCase()));
      const preferred = byLang.find(v => /Natural|Neural|Google|Samantha|Daniel|Karen|Aria|Guy|Jenny/i.test(v.name));
      return preferred || byLang[0] || voices.find(v => /^en/i.test(v.lang || '')) || null;
    } catch (_) { return null; }
  }

  function splitSentences(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    const chunks = [];
    const parts = clean.split(/(?<=[.!?;])\s+/);
    let cur = '';
    for (const p of parts) {
      if ((cur + ' ' + p).trim().length <= 165) cur = (cur + ' ' + p).trim();
      else {
        if (cur) chunks.push(cur);
        if (p.length <= 165) cur = p;
        else {
          for (let i = 0; i < p.length; i += 155) chunks.push(p.slice(i, i + 155));
          cur = '';
        }
      }
    }
    if (cur) chunks.push(cur);
    return chunks;
  }

  function playCloudMP3(text, accent, rate, token) {
    return new Promise((resolve, reject) => {
      if (token !== playSeqToken) return resolve();
      const chunks = splitSentences(text);
      if (!chunks.length) return resolve();
      let idx = 0;

      const tl = accent === 'UK' ? 'en-GB' : accent === 'AU' ? 'en-AU' : 'en-US';
      function playNext() {
        if (token !== playSeqToken || idx >= chunks.length) return resolve();
        const seg = chunks[idx++];
        const urls = [];
        // For short 1-3 word dictionary queries (US/UK), Youdao dictionary voice gives crisp native voice
        if (seg.split(' ').length <= 3 && accent !== 'AU') {
          urls.push(`https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(seg)}&type=${accent === 'UK' ? 1 : 2}`);
        }
        urls.push(`https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${tl}&q=${encodeURIComponent(seg)}`);

        let urlIdx = 0;
        const tryUrl = () => {
          if (token !== playSeqToken) return resolve();
          if (urlIdx >= urls.length) return reject(new Error('Cloud TTS unreachable'));
          const au = new Audio(urls[urlIdx++]);
          activeAudio = au;
          try { au.playbackRate = Math.max(0.75, Math.min(1.4, rate || 1)); } catch (_) {}
          au.onended = () => playNext();
          au.onerror = () => tryUrl();
          const pr = au.play();
          if (pr && pr.catch) pr.catch(() => tryUrl());
        };
        tryUrl();
      }
      playNext();
    });
  }

  function speakDevice(text, accent, rate, token) {
    return new Promise(resolve => {
      if (token !== playSeqToken) return resolve();
      if (!global.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
        sfx('ok');
        return resolve();
      }
      try {
        const u = new SpeechSynthesisUtterance(text);
        const v = pickEnglishVoice(accent);
        if (v) u.voice = v;
        u.lang = accent === 'UK' ? 'en-GB' : accent === 'AU' ? 'en-AU' : 'en-US';
        u.rate = rate || ST.speed || 1;
        let done = false;
        const finish = () => { if (!done) { done = true; resolve(); } };
        u.onend = finish;
        u.onerror = finish;
        speechSynthesis.speak(u);
        setTimeout(finish, Math.max(2500, text.length * 95));
      } catch (_) { resolve(); }
    });
  }

  async function speak(text, opts) {
    opts = opts || {};
    if (!opts.keepQueue) stopSpeech();
    unlockMobileAudio();
    const token = playSeqToken;
    const accent = opts.accent || ST.accent || 'US';
    const rate = opts.rate || ST.speed || 1;
    const hasNative = !!pickEnglishVoice(accent);
    const preferCloud = ST.cloudAudio === 'on' || (ST.cloudAudio === 'auto' && (isTouchMobile || !hasNative) && navigator.onLine !== false);

    if (preferCloud) {
      try { await playCloudMP3(text, accent, rate, token); }
      catch (_) { await speakDevice(text, accent, rate, token); }
    } else {
      if (hasNative) await speakDevice(text, accent, rate, token);
      else {
        try { await playCloudMP3(text, accent, rate, token); }
        catch (_) { sfx('ok'); }
      }
    }
    if (opts.onend && token === playSeqToken) opts.onend();
  }

  async function playConversation(lines, opts) {
    opts = opts || {};
    stopSpeech();
    unlockMobileAudio();
    const token = playSeqToken;
    for (let i = 0; i < lines.length; i++) {
      if (token !== playSeqToken) break;
      const line = lines[i];
      if (opts.onLine) opts.onLine(i, line);
      await speak(line.text, { accent: line.accent || 'US', rate: opts.rate || ST.speed || 1, keepQueue: true });
      if (token !== playSeqToken) break;
      await new Promise(r => setTimeout(r, 260));
    }
    if (opts.onDone && token === playSeqToken) opts.onDone();
  }

  /* ---------- UI HELPERS & HEADER ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function toast(ic, msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = (ic ? ic + ' ' : '') + msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function applyTheme() {
    document.documentElement.dataset.theme = ST.theme === 'dark' ? 'dark' : 'light';
    const b = document.getElementById('ctrlTheme');
    if (b) b.innerHTML = ST.theme === 'dark' ? '☀️<span class="xs-hide"> Sáng</span>' : '🌙<span class="xs-hide"> Tối</span>';
  }

  function updateHeaderStats() {
    const el = document.getElementById('heroStats');
    if (!el) return;
    const due = allVocab().filter(v => !ST.srs[v.id] || ST.srs[v.id].due <= Date.now()).length;
    const mastered = Object.values(ST.srs).filter(s => s.rep >= 2).length;
    const latest = ST.examHistory && ST.examHistory.length ? ST.examHistory[0].total : 0;
    el.innerHTML = `
      <div class="stat-box"><b>${ST.xp || 0} XP</b><span>🔥 Chuỗi ${ST.streak || 1} ngày</span></div>
      <div class="stat-box"><b>${mastered}/600</b><span>Từ đã thuộc · ${due} chờ ôn</span></div>
      <div class="stat-box"><b>${latest ? latest + ' / 990' : 'Mục tiêu ' + (ST.targetScore || 800)}</b><span>${latest ? 'Điểm thi gần nhất' : 'Mức điểm hướng tới'}</span></div>
      <div class="stat-box"><b>${Object.keys(ST.doneQ || {}).length}/170</b><span>Câu L&amp;R đã chinh phục</span></div>`;
  }

  /* ---------- AUDIO STUDIO MODAL ---------- */
  function openAudioCheckModal() {
    const root = document.getElementById('modalRoot');
    if (!root) return;
    root.hidden = false;
    const voices = (global.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v => /^en/i.test(v.lang || ''));
    root.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-label="Phòng kiểm tra âm thanh TOEIC">
      <div class="card-h">
        <h3>🎧 Kiểm tra Âm thanh Đa Giọng (US / UK / AU)</h3>
        <button type="button" class="btn sm" id="mClose">✕ Đóng</button>
      </div>
      <p style="font-size:.86rem;color:var(--ink-2);margin-top:0">Bài thi TOEIC ETS thật pha trộn cả giọng <b>Mỹ (US), Anh (UK), Úc (AU)</b> và Canada. Trên điện thoại di động, hệ thống tự động ưu tiên Cloud MP3 độ nét cao qua kết nối bảo mật.</p>
      <div class="grid-3" style="margin-bottom:12px">
        <button type="button" class="btn blue" id="tUS">🇺🇸 Nghe thử Mỹ (US)</button>
        <button type="button" class="btn gold" id="tUK">🇬🇧 Nghe thử Anh (UK)</button>
        <button type="button" class="btn jade" id="tAU">🇦🇺 Nghe thử Úc (AU)</button>
      </div>
      <div style="margin-bottom:12px">
        <b style="font-size:.82rem;display:block;margin-bottom:6px">Chế độ Cloud TTS (Khuyên bật trên iPhone / Android):</b>
        <div class="sub-pills" id="mCloudGrp">
          <button type="button" class="pill ${ST.cloudAudio==='auto'?'on':''}" data-cm="auto">Tự động (Auto)</button>
          <button type="button" class="pill ${ST.cloudAudio==='on'?'on':''}" data-cm="on">Luôn dùng Cloud MP3</button>
          <button type="button" class="pill ${ST.cloudAudio==='off'?'on':''}" data-cm="off">Chỉ giọng Thiết bị</button>
        </div>
      </div>
      <div>
        <b style="font-size:.82rem;display:block;margin-bottom:6px">Giọng đọc tiếng Anh phát hiện trên trình duyệt (${voices.length}):</b>
        <select id="mVoiceSel" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--paper)">
          <option value="">Tự động chọn giọng tự nhiên nhất</option>
          ${voices.map(v => `<option value="${esc(v.name)}" ${ST.voiceHint===v.name?'selected':''}>${esc(v.name)} (${v.lang})</option>`).join('')}
        </select>
      </div>
    </div>`;
    const close = () => { stopSpeech(); root.hidden = true; };
    root.onclick = e => { if (e.target === root) close(); };
    document.getElementById('mClose').onclick = close;
    document.getElementById('tUS').onclick = () => speak('Welcome to FPT TOEIC Studio. Our afternoon flight departs on schedule from Gate B4.', { accent: 'US' });
    document.getElementById('tUK').onclick = () => speak('Good afternoon, could you verify whether the catering invoice has been approved?', { accent: 'UK' });
    document.getElementById('tAU').onclick = () => speak('G’day team! Remember to submit travel receipts before Friday afternoon.', { accent: 'AU' });
    root.querySelectorAll('#mCloudGrp button').forEach(b => b.onclick = () => {
      ST.cloudAudio = b.dataset.cm; saveST(); openAudioCheckModal(); toast('🔊', 'Đã cập nhật nguồn phát Audio.');
    });
    document.getElementById('mVoiceSel').onchange = e => { ST.voiceHint = e.target.value; saveST(); };
  }

  /* ---------- NOTEBOOK & ANKI TSV EXPORT MODAL ---------- */
  function openNotebookModal() {
    const root = document.getElementById('modalRoot');
    if (!root) return;
    root.hidden = false;
    const vocab = allVocab();
    const bm = vocab.filter(v => (ST.bookmarks || []).includes(v.id));
    root.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-label="Sổ tay từ vựng TOEIC">
      <div class="card-h">
        <h3>📒 Sổ tay TOEIC &amp; Kho Câu Sai (${bm.length} từ lưu · ${(ST.mistakes || []).length} câu sai)</h3>
        <button type="button" class="btn sm" id="nbClose">✕ Đóng</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">
        <button type="button" class="btn gold sm" id="nbAnki">⬇️ Xuất Sổ tay Anki (.tsv)</button>
        <button type="button" class="btn pri sm" id="nbAddToggle">➕ Thêm từ cá nhân</button>
        ${(ST.mistakes || []).length ? `<button type="button" class="btn blue sm" id="nbResetMistakes">🧹 Xóa danh sách câu sai</button>` : ''}
      </div>
      <div id="nbAddForm" hidden style="padding:12px;border:1px solid var(--line);border-radius:12px;margin-bottom:12px;background:var(--paper-2)">
        <div class="grid-2" style="gap:8px;margin-bottom:8px">
          <input id="cwWord" placeholder="Từ tiếng Anh (vd: reimburse)" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line)">
          <input id="cwVi" placeholder="Nghĩa tiếng Việt (vd: hoàn tiền)" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line)">
          <input id="cwIpa" placeholder="Phiên âm IPA (tuỳ chọn)" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line)">
          <input id="cwEx" placeholder="Ví dụ câu công sở (tuỳ chọn)" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line)">
        </div>
        <button type="button" class="btn jade sm" id="cwSave">💾 Lưu vào Sổ tay</button>
      </div>
      <div style="max-height:360px;overflow:auto">
        ${bm.length || (ST.customWords || []).length ? (bm.concat(vocab.filter(x => x.custom))).map(w => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid var(--line)">
            <div><b>${esc(w.word)}</b> <small style="color:var(--sapphire)">${esc(w.ipa)}</small> — ${esc(w.vi)}</div>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn sm" data-spk="${esc(w.word)}">🔊</button>
              <button type="button" class="btn sm" data-del="${esc(w.id)}">✕</button>
            </div>
          </div>`).join('') : '<p style="text-align:center;color:var(--ink-3);padding:18px">Chưa đánh dấu ⭐ từ nào. Hãy bấm nút ★ ở mục Từ vựng để lưu từ khó nhớ!</p>'}
      </div>
    </div>`;
    const close = () => { root.hidden = true; };
    root.onclick = e => { if (e.target === root) close(); };
    document.getElementById('nbClose').onclick = close;
    document.getElementById('nbAddToggle').onclick = () => { const f = document.getElementById('nbAddForm'); f.hidden = !f.hidden; };
    document.getElementById('cwSave').onclick = () => {
      const word = document.getElementById('cwWord').value.trim();
      const vi = document.getElementById('cwVi').value.trim();
      if (!word || !vi) return toast('⚠️', 'Vui lòng nhập đủ Từ tiếng Anh và Nghĩa.');
      ST.customWords.push({
        id: 'cw_' + Date.now(),
        word, vi,
        ipa: document.getElementById('cwIpa').value.trim(),
        ex: document.getElementById('cwEx').value.trim()
      });
      saveST(); toast('💾', 'Đã thêm từ cá nhân!'); openNotebookModal();
    };
    document.getElementById('nbAnki').onclick = () => {
      const personal = bm.concat(vocab.filter(x => x.custom));
      if (!personal.length) return toast('ℹ️', 'Hãy đánh dấu ★ các từ bạn muốn ôn để xuất tệp Anki cá nhân.');
      const rows = personal.map(w => `${w.word}\t${w.ipa} [${w.pos}] — ${w.vi} | ${w.collocation} | ${w.exEn}`);
      const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/tab-separated-values;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'FPT_TOEIC_Personal_Anki.tsv';
      a.click();
      toast('⬇️', `Đã tải xuống tệp Anki cá nhân (${personal.length} từ)!`);
    };
    const rm = document.getElementById('nbResetMistakes');
    if (rm) rm.onclick = () => { ST.mistakes = []; saveST(); toast('🧹', 'Đã dọn danh sách câu sai.'); openNotebookModal(); };
    root.querySelectorAll('[data-spk]').forEach(b => b.onclick = () => speak(b.dataset.spk));
    root.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const id = b.dataset.del;
      ST.bookmarks = (ST.bookmarks || []).filter(x => x !== id);
      ST.customWords = (ST.customWords || []).filter(x => x.id !== id);
      saveST(); openNotebookModal();
    });
  }

  global.TOEICCore = {
    KEY, ST, saveST, touchActivity, ensureVocabTopic, allVocab, gradeSM2, markQResult,
    speak, playConversation, stopSpeech, sfx, esc, toast, applyTheme,
    updateHeaderStats, openAudioCheckModal, openNotebookModal, todayStr
  };
})(window);
