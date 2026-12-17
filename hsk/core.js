/* =====================================================================
   HSK 3.0 CORE ENGINE — Store (IndexedDB + localStorage), Lazy Data Loader,
   Mandarin Audio & Pitch Contour Synthesizer, Tone Colors, Hanzi Ô Mễ Tracer
   ===================================================================== */
(function(global){
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().trim();
const todayStr = () => { const d = new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };

/* ---------- 1. Persistent State (localStorage + IndexedDB mirror) ---------- */
const LS_KEY = 'hsk30:studio:v1';
const DB_NAME = 'HSK30StudioDB';
const DEF_ST = () => ({
  lv: '1',
  theme: '',
  toneColor: true,
  speed: 0.85,
  xp: 0,
  streak: { last:'', days:0 },
  cards: {},   // id -> [rep, intvDays, ef, dueTs, ok, ng, star]
  wrong: {},   // id -> missCount (auto-clears on 2 consecutive hits or clear btn)
  dailyLog: {},// yyyy-mm-dd -> activityCount
  written: {}, // char -> bestPct
  readLessons: {},
  games: { toneBest:0, matchBest:0, blitzBest:0, alchemyOk:0, clozeOk:0 },
  exams: []    // [{ lv, ts, score, max }]
});

let ST = DEF_ST();
let idb = null;

function openIDB(){
  if (!global.indexedDB) return;
  try {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
    };
    req.onsuccess = e => {
      idb = e.target.result;
      try {
        const tx = idb.transaction('kv', 'readonly').objectStore('kv').get('state');
        tx.onsuccess = () => {
          if (tx.result && tx.result.xp > ST.xp) {
            ST = Object.assign(DEF_ST(), tx.result);
            try { localStorage.setItem(LS_KEY, JSON.stringify(ST)); } catch(_) {}
            if (typeof global.__HSK_REFRESH_HEADER === 'function') global.__HSK_REFRESH_HEADER();
          }
        };
      } catch(_) {}
    };
  } catch(_) {}
}

function loadState(){
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) ST = Object.assign(DEF_ST(), JSON.parse(raw));
  } catch(_) {}
  if (!ST.cards || typeof ST.cards !== 'object') ST.cards = {};
  if (!ST.wrong || typeof ST.wrong !== 'object') ST.wrong = {};
  if (!ST.dailyLog || typeof ST.dailyLog !== 'object') ST.dailyLog = {};
  if (!ST.written || typeof ST.written !== 'object') ST.written = {};
  if (!ST.readLessons || typeof ST.readLessons !== 'object') ST.readLessons = {};
  if (!ST.games || typeof ST.games !== 'object') ST.games = DEF_ST().games;
  if (!Array.isArray(ST.exams)) ST.exams = [];
  if (!ST.streak || typeof ST.streak !== 'object') ST.streak = { last:'', days:0 };
  openIDB();
  return ST;
}

let saveTimer = 0;
function saveStateNow(){
  clearTimeout(saveTimer);
  try { localStorage.setItem(LS_KEY, JSON.stringify(ST)); } catch(_) {}
  if (idb) {
    try { idb.transaction('kv', 'readwrite').objectStore('kv').put(ST, 'state'); } catch(_) {}
  }
}
function saveState(){ clearTimeout(saveTimer); saveTimer = setTimeout(saveStateNow, 180); }

function touchStreak(){
  const t = todayStr();
  if (ST.streak.last === t) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  const ys = y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');
  ST.streak.days = ST.streak.last === ys ? (ST.streak.days || 0) + 1 : 1;
  ST.streak.last = t;
}

function addXP(pts){
  if (pts <= 0) return;
  ST.xp += pts;
  const t = todayStr();
  ST.dailyLog[t] = (ST.dailyLog[t] || 0) + 1;
  touchStreak();
  saveState();
  if (typeof global.__HSK_REFRESH_HEADER === 'function') global.__HSK_REFRESH_HEADER();
}

function recordWrong(id, isCorrect){
  if (!id) return;
  if (isCorrect) {
    if (ST.wrong[id]) {
      ST.wrong[id]--;
      if (ST.wrong[id] <= 0) delete ST.wrong[id];
    }
  } else {
    ST.wrong[id] = (ST.wrong[id] || 0) + 1;
  }
  saveState();
}

/* ---------- 2. SM-2 Spaced Repetition ---------- */
function gradeSM2(id, q){ // q: 0 Forgot, 1 Hard, 2 Good, 3 Easy
  const cur = ST.cards[id] || [0, 0, 2.5, 0, 0, 0, 0];
  let [rep, intv, ef, , ok, ng, star] = cur;
  const dayMs = 86400000;
  if (q === 0) {
    rep = 0; intv = 0; ng++;
    recordWrong(id, false);
  } else {
    ok++;
    recordWrong(id, true);
    if (rep === 0) intv = q === 3 ? 4 : 1;
    else if (rep === 1) intv = q === 3 ? 8 : (q === 1 ? 3 : 6);
    else intv = Math.round(intv * ef * (q === 1 ? 0.8 : (q === 3 ? 1.3 : 1.0)));
    rep++;
    const gMap = [1, 3, 4, 5][q];
    ef = Math.max(1.3, ef + (0.1 - (5 - gMap) * (0.08 + (5 - gMap) * 0.02)));
  }
  const due = Date.now() + intv * dayMs;
  ST.cards[id] = [rep, intv, Number(ef.toFixed(2)), due, ok, ng, star || 0];
  addXP(q === 0 ? 2 : 6 + q * 2);
  saveStateNow();
  return ST.cards[id];
}

function toggleStar(id){
  const cur = ST.cards[id] || [0, 0, 2.5, 0, 0, 0, 0];
  cur[6] = cur[6] ? 0 : 1;
  ST.cards[id] = cur;
  saveStateNow();
  return !!cur[6];
}

/* ---------- 3. Lazy Level Data Loader (file:// & http:// safe) ---------- */
const LV_FILES = { '1':'w1.js', '2':'w2.js', '3':'w3.js', '4':'w4.js', '5':'w5.js', '6':'w6.js', '7-9':'w79.js' };
const WORDS = {};
const PENDING = {};

function unpackRow(r, lv){
  return {
    id: r[0], hz: r[1], td: r[2], py: r[3], pn: r[4], pos: r[5],
    hv: r[6], vi: r[7], en: r[8], cl: r[9],
    exz: r[10], exp: r[11], exe: r[12],
    chg: r[13], h2: r[14], tags: r[15] ? r[15].split(',') : [],
    lv
  };
}

global.__HSK_REG = function(lv, rows){
  WORDS[lv] = rows.map(r => unpackRow(r, lv));
  if (PENDING[lv]) { PENDING[lv].forEach(fn => fn(WORDS[lv])); delete PENDING[lv]; }
};

function ensureLevel(lv){
  if (WORDS[lv]) return Promise.resolve(WORDS[lv]);
  return new Promise((resolve, reject) => {
    if (!PENDING[lv]) PENDING[lv] = [];
    PENDING[lv].push(resolve);
    if (PENDING[lv].length === 1) {
      const s = document.createElement('script');
      s.src = 'data/hsk/' + LV_FILES[lv];
      s.onerror = () => reject(new Error('Không tải được data/hsk/' + LV_FILES[lv]));
      document.head.appendChild(s);
    }
  });
}

function getAllLoadedWords(){
  return Object.keys(LV_FILES).flatMap(k => WORDS[k] || []);
}

/* ---------- 4. Tone Helpers & Mandarin Audio Synthesizer ---------- */
const TONE_MARKS = {
  'ā':1,'ē':1,'ī':1,'ō':1,'ū':1,'ǖ':1,
  'á':2,'é':2,'í':2,'ó':2,'ú':2,'ǘ':2,
  'ǎ':3,'ě':3,'ǐ':3,'ǒ':3,'ǔ':3,'ǚ':3,
  'à':4,'è':4,'ì':4,'ò':4,'ù':4,'ǜ':4
};

function toneOfSyllable(py){
  for (const ch of String(py||'')) if (TONE_MARKS[ch]) return TONE_MARKS[ch];
  const m = String(py||'').match(/([1-5])r?$/);
  return m ? Number(m[1]) : 5;
}

function toneColorHz(hz, pyStr){
  const chars = [...String(hz||'')];
  const hanOnly = chars.filter(c => /[\u4e00-\u9fff]/.test(c));
  const pys = String(pyStr||'').split('/')[0].replace(/[^\u0041-\u024f\u1e00-\u1eff\s]/gi,' ').trim().split(/\s+/).filter(Boolean);
  if (!ST.toneColor || hanOnly.length !== pys.length) return esc(hz);
  let pi = 0;
  return chars.map(c => {
    if (!/[\u4e00-\u9fff]/.test(c)) return esc(c);
    const t = toneOfSyllable(pys[pi++] || '');
    return `<span class="t${t}">${esc(c)}</span>`;
  }).join('');
}

let actx = null;
function playToneContour(tone){
  try {
    actx = actx || new (global.AudioContext || global.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    const now = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
    o.type = 'triangle';
    const F = { 1:[[0,310],[0.38,310]], 2:[[0,205],[0.38,315]], 3:[[0,220],[0.18,150],[0.44,260]], 4:[[0,335],[0.32,160]], 5:[[0,235],[0.2,210]] }[tone] || [[0,260],[0.3,260]];
    const dur = F[F.length-1][0];
    o.frequency.setValueAtTime(F[0][1], now);
    F.slice(1).forEach(([t, hz]) => o.frequency.linearRampToValueAtTime(hz, now + t));
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    o.connect(g); g.connect(actx.destination);
    o.start(now); o.stop(now + dur + 0.02);
  } catch(_) {}
}

let cachedVoice = null, voiceScanned = false;
function pickZhVoice(){
  if (!global.speechSynthesis) return null;
  const vs = speechSynthesis.getVoices() || [];
  if (vs.length) voiceScanned = true;
  cachedVoice = vs.find(v => /^zh[-_]CN/i.test(v.lang) && /Xiaoxiao|Yaoyao|Yunxi|Google/i.test(v.name))
    || vs.find(v => /^zh[-_]CN/i.test(v.lang))
    || vs.find(v => /^zh/i.test(v.lang)) || null;
  return cachedVoice;
}
if (global.speechSynthesis) {
  pickZhVoice();
  try { speechSynthesis.addEventListener('voiceschanged', pickZhVoice); } catch(_) {}
}

function speak(text, opts = {}){
  const t = String(text || '').trim();
  if (!t) return;
  if (global.speechSynthesis) {
    try {
      const v = pickZhVoice();
      if (v || !voiceScanned) {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(t);
        u.lang = 'zh-CN';
        if (v) u.voice = v;
        u.rate = opts.rate || ST.speed || 0.85;
        if (opts.onend) u.onend = opts.onend;
        speechSynthesis.speak(u);
        return true;
      }
    } catch(_) {}
  }
  // Fallback soft contour beep if system has no Mandarin TTS voice
  if (opts.tone) playToneContour(opts.tone);
  toast('🔊 Thiết bị chưa bật giọng đọc zh-CN — hãy cài gói ngôn ngữ Tiếng Trung trong OS hoặc dùng đường cong thanh điệu Web Audio.');
  if (opts.onend) setTimeout(opts.onend, 500);
  return false;
}

/* ---------- 5. Toast & Hanzi Inspector / Ô Mễ Modal ---------- */
let toastT = 0;
function toast(msg){
  const el = $('#toast'); if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('show'), 2800);
}

const STROKE_CACHE = {};
async function fetchStrokeData(ch){
  if (STROKE_CACHE[ch]) return STROKE_CACHE[ch];
  try {
    const r = await fetch('https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/' + encodeURIComponent(ch) + '.json');
    if (r.ok) { STROKE_CACHE[ch] = await r.json(); return STROKE_CACHE[ch]; }
  } catch(_) {}
  return null;
}

function drawMizigeWidget(host, ch, onPracticeDone){
  const cInfo = (global.HSK_CHARS || []).find(x => x[0] === ch);
  const radInfo = cInfo && cInfo[4] ? (global.HSK_RADS || {})[cInfo[4]] : null;
  host.innerHTML =
    '<div class="wr-shell">' +
      '<div>' +
        '<div class="mizige" id="mzBox">' +
          '<svg class="grid-bg" viewBox="0 0 100 100"><line x1="50" y1="0" x2="50" y2="100" stroke="#CBD5E1" stroke-dasharray="3 2" stroke-width=".8"/><line x1="0" y1="50" x2="100" y2="50" stroke="#CBD5E1" stroke-dasharray="3 2" stroke-width=".8"/><line x1="0" y1="0" x2="100" y2="100" stroke="#E2E8F0" stroke-dasharray="2 3" stroke-width=".6"/><line x1="100" y1="0" x2="0" y2="100" stroke="#E2E8F0" stroke-dasharray="2 3" stroke-width=".6"/></svg>' +
          '<div class="ghost-char" id="mzGhost">'+esc(ch)+'</div>' +
          '<svg class="stroke-svg" id="mzSvg" viewBox="0 0 1024 1024"></svg>' +
          '<canvas id="mzCv" width="300" height="300"></canvas>' +
        '</div>' +
        '<div class="row" style="justify-content:center;margin-top:10px">' +
          '<button class="btn pri sm" id="mzAnim">▶ Xem thứ tự nét</button>' +
          '<button class="btn jade sm" id="mzQuiz">✏️ Chế độ viết đúng nét</button>' +
          '<button class="btn sm" id="mzClr">↺ Xóa nét</button>' +
        '</div>' +
        '<div id="mzStatus" style="text-align:center;font-size:.8rem;color:var(--ink-2);margin-top:6px;font-weight:700">Đang tải dữ liệu nét chuẩn…</div>' +
      '</div>' +
      '<div>' +
        '<div class="row"><span class="hz" style="font-size:2.4rem;font-weight:900">'+esc(ch)+'</span>' +
          (cInfo ? '<div><b style="font-size:1.1rem">'+esc(cInfo[1])+'</b> <button class="spk-btn" id="mzSpk">🔊 Nghe</button><div style="font-size:.84rem;color:var(--amber);font-weight:800">Hán-Việt: '+esc(cInfo[2] || '—')+'</div></div>' : '') +
        '</div>' +
        (cInfo ? '<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap">' +
          '<span class="tag">Cấp Đọc: HSK '+esc(cInfo[6])+'</span>' +
          '<span class="tag new3">Cấp Viết tay: HSK '+esc(cInfo[7])+'</span>' +
          '<span class="tag jade">Số nét: '+esc(cInfo[5])+'</span>' +
          (cInfo[4] ? '<span class="tag hv">Bộ '+esc(cInfo[4])+(radInfo ? ' · '+esc(radInfo[0]) : '')+'</span>' : '') +
        '</div>' +
        '<p style="margin-top:10px;font-size:.94rem"><b>Nghĩa:</b> '+esc(cInfo[3])+'</p>' +
        (cInfo[9] ? '<div style="margin-top:8px;padding:10px 12px;border-radius:10px;background:var(--sky-soft);font-size:.86rem"><b>✍️ Hướng dẫn viết nét:</b> '+esc(cInfo[9])+'</div>' : '') +
        (cInfo[8] ? '<div style="margin-top:8px;padding:10px 12px;border-radius:10px;background:var(--amber-soft);font-size:.86rem"><b>💡 Mẹo ghi nhớ:</b> '+esc(cInfo[8])+'</div>' : '') +
        (radInfo && radInfo[2] ? '<div style="margin-top:8px;font-size:.82rem;color:var(--ink-2)"><b>Ý nghĩa bộ thủ '+esc(cInfo[4])+':</b> '+esc(radInfo[1])+' — '+esc(radInfo[2])+'</div>' : '') +
        (cInfo[10] ? '<div style="margin-top:8px;font-size:.84rem"><b>Từ ghép phổ biến:</b> <span class="hz">'+esc(cInfo[10])+'</span></div>' : '') : '') +
      '</div>' +
    '</div>';

  const cv = $('#mzCv', host), cx = cv.getContext('2d'), svg = $('#mzSvg', host), st = $('#mzStatus', host);
  let sData = null, quizMode = false, strokeIdx = 0, drawing = false, pts = [], animTimer = 0;

  if ($('#mzSpk', host)) $('#mzSpk', host).onclick = () => speak(ch);

  function renderStrokesSVG(filledCount, hintIdx){
    if (!sData) return;
    svg.innerHTML = '<g transform="scale(1,-1) translate(0,-900)">' +
      sData.strokes.map((d, i) => {
        const done = i < filledCount;
        const isHint = i === hintIdx;
        return `<path d="${d}" fill="${done?'#0F766E':(isHint?'#B91C1C':'rgba(148,163,184,.25)')}" opacity="${done?'.92':(isHint?'.65':'1')}"/>`;
      }).join('') + '</g>';
  }

  fetchStrokeData(ch).then(d => {
    if (!host.isConnected) return;
    sData = d;
    if (d && d.strokes) {
      $('#mzGhost', host).style.display = 'none';
      renderStrokesSVG(0, -1);
      st.textContent = `Sẵn sàng · ${d.strokes.length} nét chuẩn · Vẽ tự do hoặc bấm "Xem thứ tự nét" / "Viết đúng nét"`;
    } else {
      $('#mzAnim', host).disabled = true;
      $('#mzQuiz', host).disabled = true;
      st.textContent = 'Chế độ Offline (tô theo mẫu chữ Khải Thư mờ trên lưới Ô Mễ).';
    }
  });

  function clearCanvas(){ cx.clearRect(0, 0, cv.width, cv.height); }

  $('#mzClr', host).onclick = () => {
    clearInterval(animTimer); clearCanvas(); quizMode = false; strokeIdx = 0;
    if (sData) renderStrokesSVG(0, -1);
  };

  $('#mzAnim', host).onclick = () => {
    if (!sData) return;
    clearInterval(animTimer); clearCanvas(); quizMode = false;
    let i = 0;
    renderStrokesSVG(0, 0);
    st.textContent = `Nét 1 / ${sData.strokes.length}`;
    animTimer = setInterval(() => {
      i++;
      renderStrokesSVG(i, i < sData.strokes.length ? i : -1);
      st.textContent = i >= sData.strokes.length ? '✓ Hoàn tất thứ tự các nét!' : `Nét ${i+1} / ${sData.strokes.length}`;
      if (i >= sData.strokes.length) clearInterval(animTimer);
    }, 650);
  };

  $('#mzQuiz', host).onclick = () => {
    if (!sData) return;
    clearInterval(animTimer); clearCanvas(); quizMode = true; strokeIdx = 0;
    renderStrokesSVG(0, 0);
    st.textContent = `Tập viết từng nét: Hãy viết nét 1 / ${sData.strokes.length} (màu đỏ gợi ý)`;
  };

  function getPos(e){
    const r = cv.getBoundingClientRect();
    const p = e.touches ? e.touches[0] : e;
    return { x: (p.clientX - r.left) * (cv.width / r.width), y: (p.clientY - r.top) * (cv.height / r.height) };
  }

  function startDraw(e){
    e.preventDefault(); drawing = true; pts = [getPos(e)];
    cx.lineWidth = 10; cx.lineCap = 'round'; cx.lineJoin = 'round';
    cx.strokeStyle = quizMode ? '#0369A1' : '#18181B';
    cx.beginPath(); cx.moveTo(pts[0].x, pts[0].y);
  }
  function moveDraw(e){
    if (!drawing) return;
    e.preventDefault();
    const p = getPos(e); pts.push(p);
    cx.lineTo(p.x, p.y); cx.stroke();
  }
  function endDraw(){
    if (!host.isConnected) {
      removeEventListener('mouseup', endDraw);
      removeEventListener('touchend', endDraw);
      return;
    }
    if (!drawing) return;
    drawing = false;
    if (!quizMode || !sData || strokeIdx >= sData.medians.length) return;
    clearCanvas();
    const med = sData.medians[strokeIdx];
    const toCanv = ([mx, my]) => ({ x: mx * (300/1024), y: (900 - my) * (300/1024) });
    const mStart = toCanv(med[0]), mEnd = toCanv(med[med.length-1]);
    const uStart = pts[0], uEnd = pts[pts.length-1];
    const d1 = Math.hypot(uStart.x - mStart.x, uStart.y - mStart.y);
    const d2 = Math.hypot(uEnd.x - mEnd.x, uEnd.y - mEnd.y);
    const medLen = Math.hypot(mEnd.x - mStart.x, mEnd.y - mStart.y);
    const uLen = Math.hypot(uEnd.x - uStart.x, uEnd.y - uStart.y);
    // Tolerance generous enough for mouse/finger while catching wrong direction/position
    if (d1 < 68 && d2 < 78 && (medLen < 20 || uLen > medLen * 0.32)) {
      strokeIdx++;
      if (strokeIdx >= sData.strokes.length) {
        renderStrokesSVG(sData.strokes.length, -1);
        quizMode = false;
        ST.written[ch] = 100;
        addXP(15);
        st.textContent = '🎉 Xuất sắc! Hoàn thành đúng cả ' + sData.strokes.length + ' nét (+15 XP)!';
        if (onPracticeDone) onPracticeDone(ch);
      } else {
        renderStrokesSVG(strokeIdx, strokeIdx);
        st.textContent = `✓ Chuẩn nét ${strokeIdx}! Tiếp theo nét ${strokeIdx+1} / ${sData.strokes.length}`;
      }
    } else {
      renderStrokesSVG(strokeIdx, strokeIdx);
      st.textContent = `✕ Chưa khớp hướng nét ${strokeIdx+1} — viết theo nét màu đỏ từ điểm đầu!`;
    }
  }

  cv.addEventListener('mousedown', startDraw);
  cv.addEventListener('mousemove', moveDraw);
  addEventListener('mouseup', endDraw);
  cv.addEventListener('touchstart', startDraw, { passive:false });
  cv.addEventListener('touchmove', moveDraw, { passive:false });
  cv.addEventListener('touchend', endDraw);
}

function openCharModal(ch){
  const root = $('#modalRoot'); if (!root) return;
  root.hidden = false;
  root.innerHTML = '<div class="modal-bg" id="mBg"><div class="modal-card"><div class="row" style="justify-content:space-between;margin-bottom:10px"><b>Chiết tự &amp; Tập viết Ô Mễ</b><button class="btn sm" id="mClose">✕ Đóng</button></div><div id="mBody"></div></div></div>';
  drawMizigeWidget($('#mBody', root), ch);
  $('#mClose', root).onclick = () => { root.hidden = true; root.innerHTML = ''; };
  $('#mBg', root).onclick = e => { if (e.target.id === 'mBg') { root.hidden = true; root.innerHTML = ''; } };
}

/* ---------- 6. Pinyin Grader, Anki TSV Export & A4 Ô Mễ Print Sheet ---------- */
const PY_TCHAR = {
  'ā':['a',1],'á':['a',2],'ǎ':['a',3],'à':['a',4],
  'ē':['e',1],'é':['e',2],'ě':['e',3],'è':['e',4],
  'ī':['i',1],'í':['i',2],'ǐ':['i',3],'ì':['i',4],
  'ō':['o',1],'ó':['o',2],'ǒ':['o',3],'ò':['o',4],
  'ū':['u',1],'ú':['u',2],'ǔ':['u',3],'ù':['u',4],
  'ǖ':['ü',1],'ǘ':['ü',2],'ǚ':['ü',3],'ǜ':['ü',4]
};
function splitPinyinTokens(str){
  return String(str || '').split('/')[0].replace(/[.,!?;:"'’‘()（）《》\-]/g, ' ').trim().split(/\s+/).filter(Boolean).map(tok => {
    let base = '', tone = 0;
    for (const ch of tok.toLowerCase()) {
      if (PY_TCHAR[ch]) { base += PY_TCHAR[ch][0]; tone = PY_TCHAR[ch][1]; }
      else if (ch >= '1' && ch <= '5') { if (!tone) tone = +ch; }
      else if (ch === 'v') base += 'ü';
      else base += ch;
    }
    base = base.replace(/u:/g, 'ü');
    return { raw: tok, base, tone: tone || 5 };
  });
}
function comparePinyin(userInput, targetPy){
  const uToks = splitPinyinTokens(userInput);
  const tToks = splitPinyinTokens(targetPy);
  const userToneGiven = /[1-5āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(userInput || '');
  const parts = tToks.map((t, i) => {
    const u = uToks[i];
    if (!u) return { target: t.raw, baseOk: false, toneOk: false, status: 'miss' };
    const bOk = u.base === t.base || u.base.replace(/ü/g, 'u') === t.base.replace(/ü/g, 'u') && /^[jqxy]/.test(t.base);
    const tOk = !userToneGiven ? true : u.tone === t.tone;
    return { target: t.raw, got: u.raw, baseOk: bOk, toneOk: tOk, status: bOk && tOk ? 'ok' : (bOk ? 'tone' : 'bad') };
  });
  return {
    parts,
    allOk: parts.length > 0 && parts.every(p => p.status === 'ok'),
    exactWithTone: parts.length > 0 && parts.every(p => p.baseOk && p.toneOk) && userToneGiven
  };
}

function exportAnkiTSV(words, fname){
  const lines = words.map(w => [
    w.hz,
    w.py,
    w.hv,
    w.vi.replace(/[\r\n\t]+/g, ' '),
    w.exz ? `${w.exz} (${w.exp}) — ${w.exe}`.replace(/[\r\n\t]+/g, ' ') : '',
    `HSK${w.lv}`
  ].join('\t'));
  const blob = new Blob(['\ufeff' + lines.join('\n')], { type: 'text/tab-separated-values;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = fname || ('hsk30-anki-' + todayStr() + '.tsv');
  a.click();
}

function openPrintSheet(charList, titleLabel){
  const charsData = global.HSK_CHARS || [];
  const rows = charList.slice(0, 14).map(ch => {
    const c = charsData.find(x => x[0] === ch) || [ch, '', '', '', '', '', '', ''];
    const boxes = Array.from({ length: 8 }, (_, idx) =>
      `<div class="pbox">${idx < 3 ? `<span class="ghost">${esc(ch)}</span>` : ''}</div>`
    ).join('');
    return `<div class="prow"><div class="pmeta"><b>${esc(c[0])}</b> <span>${esc(c[1])}</span> <small>[${esc(c[2])}] · ${esc(c[5]||'?')} nét</small><div>${esc(c[3])}</div></div><div class="pgrid"><div class="pbox main"><span>${esc(ch)}</span></div>${boxes}</div></div>`;
  }).join('');
  const doc = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>Phiếu luyện viết Ô Mễ — ${esc(titleLabel || 'HSK 3.0')}</title><style>
    body{font-family:system-ui,-apple-system,sans-serif;margin:14mm;color:#111}
    h1{font-size:16px;margin:0 0 4px} .sub{font-size:11px;color:#555;margin-bottom:12px}
    .prow{page-break-inside:avoid;margin-bottom:10px}
    .pmeta{font-size:11px;margin-bottom:3px} .pmeta b{font-family:'KaiTi','Noto Serif SC',serif;font-size:18px;margin-right:6px}
    .pgrid{display:grid;grid-template-columns:repeat(9,1fr);gap:2mm}
    .pbox{position:relative;aspect-ratio:1;border:1.5px solid #444;display:grid;place-items:center;font-family:'KaiTi','STKaiti','Noto Serif SC',serif;font-size:28px;background:linear-gradient(to right,transparent 49.5%,#cbd5e1 50%,transparent 50.5%),linear-gradient(to bottom,transparent 49.5%,#cbd5e1 50%,transparent 50.5%)}
    .pbox.main{border:2px solid #b91c1c;background-color:#fff8f8}.pbox .ghost{color:rgba(0,0,0,.18)}
    .noprint{margin-bottom:14px}@media print{.noprint{display:none}}
  </style></head><body>
    <div class="noprint"><button onclick="window.print()" style="padding:8px 16px;font-weight:700;cursor:pointer">🖨️ In / Lưu PDF Phiếu Ô Mễ A4</button></div>
    <h1>Phiếu Tập Viết Chữ Hán Ô Mễ — ${esc(titleLabel || 'HSK 3.0')}</h1>
    <div class="sub">FPT Ôn Tập · Nguồn chuẩn HSK 3.0 (CTI 2025/2026) · Tô chữ mờ ở 3 ô đầu rồi tự viết ở các ô sau.</div>
    ${rows}
  </body></html>`;
  const blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const w = window.open(url, '_blank');
  if (!w) {
    const a = document.createElement('a'); a.href = url; a.download = 'phieu-luyen-viet-hsk.html'; a.click();
    toast('Trình duyệt chặn pop-up: đã tải trực tiếp file HTML in phiếu A4!');
  }
}

global.HSKCore = {
  $, $$, esc, shuffle, norm, todayStr,
  loadState, saveState, saveStateNow, getST: () => ST, addXP, gradeSM2, toggleStar, recordWrong,
  ensureLevel, getAllWords: getAllLoadedWords, getLevelWords: lv => WORDS[lv] || [],
  toneOfSyllable, toneColorHz, playToneContour, speak, toast,
  drawMizigeWidget, openCharModal, comparePinyin, exportAnkiTSV, openPrintSheet
};
})(window);
