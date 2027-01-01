/* =====================================================================
   THCS9 HUB ENGINE — Engine chung cho 3 môn Khối 9 THCS FPT
   Hỗ trợ file:// và HTTP · Không thư viện ngoài · Tự dọn timer/listener
   ===================================================================== */
(function(global){
'use strict';

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtRich = s => esc(s).replace(/&lt;(\/?(?:u|sub|sup|b))&gt;/g, '<$1>');
const norm = s => String(s==null?'':s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().replace(/\s+/g,' ').trim();
const shuffle = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
const plain = s => String(s==null?'':s).replace(/\[\[|\]\]/g,'');
const fmtTime = s => { s = Math.max(0, Math.round(s)); return String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0'); };
const fmtMoney = n => Math.round(Number(n)||0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const todayStr = () => { const d = new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LV_XP = 120;
const LEVEL_COLORS = ['#B7C6D6','#D64545','#F37124','#008DDE','#1E9E5A'];
const LEVEL_NAMES = ['Chưa học','Quên','Nhớ mờ','Khá nhớ','Thuộc làu'];

const PLUGINS = {};
let CFG = null, D = null, ST = null, KEY = '', TOPIC = {};
let cleanupFns = [], saveT = 0, toastT = 0, actx = null;
let confParts = [], confRAF = 0;

function registerCleanup(fn){ if(typeof fn === 'function') cleanupFns.push(fn); }
function runCleanups(){
  while(cleanupFns.length){
    const fn = cleanupFns.pop();
    try{ fn(); }catch(e){}
  }
}

/* ---------------- Dark Mode ---------------- */
function applyThemeMode(mode){
  const root = document.documentElement;
  if(mode === 'dark' || mode === 'light') root.setAttribute('data-theme', mode);
  else root.removeAttribute('data-theme');
  const btn = $('#themeBtn');
  if(btn){
    const isDark = mode === 'dark' || (!mode && matchMedia('(prefers-color-scheme: dark)').matches);
    btn.firstChild.textContent = isDark ? '☀️' : '🌙';
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    btn.title = isDark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối';
  }
}

function setTheme(theme){
  if(!theme) return;
  const r = document.documentElement.style;
  if(theme.accent) r.setProperty('--accent', theme.accent);
  if(theme.accent2) r.setProperty('--accent-2', theme.accent2);
  if(theme.accentInk) r.setProperty('--accent-ink', theme.accentInk);
  if(theme.accentTxt) r.setProperty('--accent-txt', theme.accentTxt);
  if(theme.heroBg) r.setProperty('--hero-bg', theme.heroBg);
  const bg = $('#heroSvgBg');
  if(bg && theme.heroSvg != null) bg.innerHTML = theme.heroSvg;
}

/* ---------------- State & LocalStorage ---------------- */
const DEF = () => ({
  box:{}, wrong:{}, read:{}, mcqRight:{}, xp:0,
  best:{ speed:0, essay:{}, sort:{}, order:{}, match:{}, fill:0, exams:[] },
  badges:[], streak:{ last:'', days:0 }, sound:false,
  branch:'all', cards:{ mode:'smart', topic:'all' }
});

function loadST(){
  let parsed = {};
  try{ parsed = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; }catch(e){ parsed = {}; }
  const d = DEF();
  ST = Object.assign(d, parsed);
  ST.box = ST.box && typeof ST.box === 'object' ? ST.box : {};
  ST.wrong = ST.wrong && typeof ST.wrong === 'object' ? ST.wrong : {};
  ST.read = ST.read && typeof ST.read === 'object' ? ST.read : {};
  ST.mcqRight = ST.mcqRight && typeof ST.mcqRight === 'object' ? ST.mcqRight : {};
  ST.best = Object.assign(DEF().best, ST.best && typeof ST.best === 'object' ? ST.best : {});
  if(!Array.isArray(ST.best.exams)) ST.best.exams = [];
  if(!Array.isArray(ST.badges)) ST.badges = [];
  if(!ST.streak || typeof ST.streak !== 'object') ST.streak = { last:'', days:0 };
  if(!ST.cards || typeof ST.cards !== 'object') ST.cards = { mode:'smart', topic:'all' };
  ST.sound = !!ST.sound;
  ST.xp = Number(ST.xp) || 0;
}

function save(){
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    try{ localStorage.setItem(KEY, JSON.stringify(ST)); }catch(e){}
  }, 150);
}

function saveNow(){
  clearTimeout(saveT);
  try{ localStorage.setItem(KEY, JSON.stringify(ST)); }catch(e){}
}

function touchStreak(){
  const t = todayStr();
  if(ST.streak.last === t) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  const ys = y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');
  ST.streak.days = (ST.streak.last === ys) ? (ST.streak.days || 0) + 1 : 1;
  ST.streak.last = t;
  if(ST.streak.days >= 3) award('streak3');
}

function progressItems(){
  if(typeof CFG.progressItems === 'function') return CFG.progressItems(D);
  const list = [];
  (D.mcq||[]).forEach(x => list.push({ id:x.id, label:x.q, topic:x.topic, branch:x.branch }));
  (D.tf||[]).forEach(x => list.push({ id:x.id, label:x.stem, topic:x.topic, branch:x.branch }));
  (D.short||[]).forEach(x => list.push({ id:x.id, label:x.q, topic:x.topic, branch:x.branch }));
  (D.essays||[]).forEach(x => list.push({ id:x.id, label:x.q, topic:x.topic, branch:x.branch }));
  if(!list.length) (D.notes||[]).forEach(x => list.push({ id:x.id, label:x.title, topic:x.topic, branch:x.branch }));
  return list;
}

const boxOf = id => ST.box[id] || 0;
function setBox(id, v){
  ST.box[id] = Math.max(0, Math.min(4, v));
  if(v > 0) delete ST.wrong[id];
  const items = progressItems();
  if(items.length && items.every(it => boxOf(it.id) >= 4)) award('master');
  saveNow();
  refreshStats();
}
function markWrong(id){
  ST.wrong[id] = 1;
  setBox(id, 0);
}
function clearWrong(id){
  delete ST.wrong[id];
  save();
}

function addXP(v, el){
  if(v <= 0) return;
  ST.xp += v;
  touchStreak();
  award('first');
  saveNow();
  refreshStats();
  if(el && el.getBoundingClientRect){
    const r = el.getBoundingClientRect();
    floatAt('xpf', '+' + v + ' XP', r.left + r.width/2, r.top);
  }
}

function award(id){
  if(!CFG || !Array.isArray(CFG.badges)) return;
  if(ST.badges.includes(id)) return;
  const b = CFG.badges.find(x => x.id === id);
  if(!b) return;
  ST.badges.push(id);
  saveNow();
  refreshStats();
  setTimeout(() => {
    toast(b.i, 'Mở khóa huy hiệu: <b>' + esc(b.t) + '</b>');
    sfx('badge');
    if(id !== 'first') confetti(80);
  }, 260);
}

/* ---------------- Sound & Effects ---------------- */
function sfx(kind){
  if(!ST || !ST.sound) return;
  try{
    try{ if(navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; }catch(_){}
    actx = actx || new (global.AudioContext || global.webkitAudioContext)();
    const fire = () => {
      try{
        const seq = {
          ok:[[660,.07],[990,.1]], bad:[[220,.14],[160,.16]],
          flip:[[520,.05]], badge:[[523,.09],[659,.09],[784,.09],[1047,.16]],
          tick:[[880,.03]], win:[[523,.1],[659,.1],[784,.1],[1047,.22]]
        }[kind] || [[440,.05]];
        let t = actx.currentTime;
        seq.forEach(([f,d]) => {
          const o = actx.createOscillator(), g = actx.createGain();
          o.type = kind === 'bad' ? 'sawtooth' : 'triangle';
          o.frequency.value = f;
          g.gain.setValueAtTime(.0001, t);
          g.gain.exponentialRampToValueAtTime(.22, t + .01);
          g.gain.exponentialRampToValueAtTime(.0001, t + d);
          o.connect(g); g.connect(actx.destination);
          o.start(t); o.stop(t + d + .02);
          t += d * .9;
        });
      }catch(_){}
    };
    if(actx.state !== 'running') actx.resume().then(fire).catch(() => {});
    else fire();
  }catch(e){}
}

function toast(icon, html){
  const ti = $('#toastI'), tt = $('#toastT'), t = $('#toast');
  if(!t) return;
  ti.textContent = icon || 'ℹ️';
  tt.innerHTML = html;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 3000);
}

function floatAt(cls, text, x, y){
  if(REDUCED) return;
  const e = document.createElement('div');
  e.className = cls;
  e.textContent = text;
  e.style.left = x + 'px';
  e.style.top = Math.max(24, y) + 'px';
  document.body.appendChild(e);
  setTimeout(() => e.remove(), 1050);
}

function flash(kind){
  if(REDUCED) return;
  const f = $('#flash');
  if(!f) return;
  f.className = 'flash';
  void f.offsetWidth;
  f.className = 'flash ' + kind;
}

function confetti(n){
  if(REDUCED) return;
  const cv = $('#confetti');
  if(!cv) return;
  const cx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#0651A0','#008DDE','#53B848','#F37124','#F2B705','#E11B22','#7A4FD8'];
  for(let i=0;i<(n||120);i++){
    confParts.push({
      x: innerWidth/2 + (Math.random()-.5)*innerWidth*.5,
      y: innerHeight*.35,
      vx:(Math.random()-.5)*14, vy:-Math.random()*13-4,
      s:Math.random()*7+4, r:Math.random()*6, vr:(Math.random()-.5)*.35,
      c:cols[i%cols.length], life:0
    });
  }
  if(!confRAF){
    const tick = () => {
      cx.clearRect(0,0,cv.width,cv.height);
      confParts.forEach(p => {
        p.vy += .38; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life++;
        cx.save(); cx.translate(p.x,p.y); cx.rotate(p.r); cx.fillStyle = p.c;
        cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); cx.restore();
      });
      confParts = confParts.filter(p => p.y < cv.height + 30 && p.life < 240);
      confRAF = confParts.length ? requestAnimationFrame(tick) : (cx.clearRect(0,0,cv.width,cv.height), 0);
    };
    confRAF = requestAnimationFrame(tick);
  }
}

/* ---------------- Hero Stats ---------------- */
function animNum(el, to){
  if(!el) return;
  if(el._raf){ cancelAnimationFrame(el._raf); el._raf = 0; }
  const from = +el.dataset.v || 0;
  el.dataset.v = to;
  const fmt = v => el.dataset.fmt ? el.dataset.fmt.replace('#', v) : String(v);
  if(REDUCED || from === to){ el.textContent = fmt(to); return; }
  const t0 = performance.now(), dur = 600;
  const step = now => {
    const k = Math.min(1, (now-t0)/dur), e = 1 - Math.pow(1-k, 3);
    el.textContent = fmt(Math.round(from + (to-from)*e));
    if(k < 1) el._raf = requestAnimationFrame(step);
    else el._raf = 0;
  };
  el._raf = requestAnimationFrame(step);
}

function refreshStats(){
  const items = progressItems();
  const total = items.length || 1;
  const sum = items.reduce((a,it) => a + boxOf(it.id), 0);
  const pct = Math.round(sum / (total * 4) * 100);
  const ring = $('#mRing');
  if(ring){
    ring.style.setProperty('--p', pct);
    ring.style.background = `conic-gradient(#7CF29A ${pct}%, rgba(255,255,255,.20) 0)`;
  }
  const mp = $('#mPct'); if(mp){ mp.dataset.fmt = '#%'; animNum(mp, pct); }
  const sl = $('#sLearned'); if(sl){ sl.dataset.fmt = '#/' + items.length; animNum(sl, items.filter(it => boxOf(it.id) >= 4).length); }
  animNum($('#sStreak'), ST.streak.days || 0);
  animNum($('#sXp'), ST.xp);
  animNum($('#sBadges'), ST.badges.length);
  const lv = Math.floor(ST.xp / LV_XP) + 1, into = ST.xp % LV_XP;
  const lvNames = CFG.levels || ['Cấp 1','Cấp 2','Cấp 3','Cấp 4','Cấp 5'];
  const ln = $('#lvName'), lx = $('#lvNext'), lf = $('#lvFill');
  if(ln) ln.textContent = 'Cấp ' + lv + ' · ' + lvNames[Math.min(lvNames.length-1, lv-1)];
  if(lx) lx.textContent = into + '/' + LV_XP + ' XP';
  if(lf) lf.style.width = (into / LV_XP * 100) + '%';
}

/* ---------------- Rich Blocks Renderer ---------------- */
const isTypingTarget = el => el && (/TEXTAREA|SELECT/.test(el.tagName) || (el.tagName==='INPUT' && !/^(checkbox|radio|button|submit|reset)$/.test(el.type)));
function toggleCloze(cz){
  const on = cz.classList.toggle('on');
  cz.setAttribute('aria-pressed', on ? 'true' : 'false');
  cz.setAttribute('aria-label', on ? 'Từ khóa đã hiện: '+cz.textContent : 'Từ khóa bị che, bấm để hiện');
  sfx('tick');
}
function inline(s, mode){
  let h = esc(s).replace(/\[\[(.+?)\]\]/g, (_, t) => mode === 'cz'
    ? '<span class="cz" role="button" tabindex="0" aria-pressed="false" aria-label="Từ khóa bị che, bấm để hiện">'+t+'</span>'
    : '<mark class="kw">'+t+'</mark>');
  h = h.replace(/, VD: (.*)$/, ' <span class="ex">VD: $1</span>');
  return h;
}
function cell(c, mode){ return Array.isArray(c) ? '<ul>' + c.map(x => '<li>'+inline(x,mode)+'</li>').join('') + '</ul>' : inline(c, mode); }
function li(x, mode){ return typeof x === 'string' ? '<li>'+inline(x,mode)+'</li>' : '<li>'+inline(x.t,mode)+(x.sub ? '<ul>'+x.sub.map(s => '<li>'+inline(s,mode)+'</li>').join('')+'</ul>' : '')+'</li>'; }

function renderBlocks(blocks, mode){
  if(!Array.isArray(blocks)) return '';
  return blocks.map(b => {
    if(b.h) return '<h4>'+esc(b.h)+'</h4>';
    if(b.h3) return '<h5>'+esc(b.h3)+'</h5>';
    if(b.p) return '<p>'+inline(b.p,mode)+'</p>';
    if(b.ul) return '<ul>'+b.ul.map(x => li(x,mode)).join('')+'</ul>';
    if(b.note) return '<div class="note">'+inline(b.note,mode)+'</div>';
    if(b.sum) return '<div class="sum"><b class="st">✦ '+esc(b.sum.title)+'</b><ul>'+b.sum.ul.map(x => li(x,mode)).join('')+'</ul></div>';
    if(b.kv) return '<div class="kv">'+b.kv.map(([k,v]) => '<div><b>'+esc(k)+'</b><span>'+inline(v,mode)+'</span></div>').join('')+'</div>';
    if(b.table){
      return '<div class="tbl-wrap"><table><thead><tr>'+b.table.head.map(h => '<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+
        b.table.rows.map(r => '<tr>'+r.map(c => '<td>'+cell(c,mode)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
    }
    if(b.flow){
      const cs = ['#0651A0','#F37124','#1E9E5A'];
      return '<div class="flow">'+b.flow.map((s,i) => '<div class="fstep" style="--c:'+cs[i%3]+'"><span class="fk">'+esc(s.k)+'</span><div class="ft">'+inline(s.t,mode)+'</div>'+(s.items&&s.items.length ? '<ul>'+s.items.map(x => li(x,mode)).join('')+'</ul>' : '')+'</div>').join('')+'</div>';
    }
    if(b.timeline){
      return '<div class="tline">'+b.timeline.map(e => '<div class="tl"><span class="y">'+esc(e.y)+'</span><div>'+inline(e.t,mode)+'</div></div>').join('')+'</div>';
    }
    if(b.svg) return '<div class="fig-box">'+b.svg+'</div>';
    return '';
  }).join('');
}

const srcTagHTML = src => src === 'sgk' ? ' <span class="src-tag" title="Kiến thức tổng hợp từ SGK Kết nối tri thức">Bổ sung từ SGK</span>' : '';
const topicObj = id => TOPIC[id] || { name: id||'', color: 'var(--accent)' };
const matchBranch = item => !CFG.branches || ST.branch === 'all' || !item.branch || item.branch === ST.branch || item.branch === 'all';
const filterTopics = () => (D.topics||[]).filter(t => matchBranch(t));

/* ---------------- Built-in Views ---------------- */
function bestLabel(id){
  const B = ST.best;
  if(typeof CFG.modeBest === 'function'){
    const custom = CFG.modeBest(id, ST, D);
    if(custom != null) return custom;
  }
  if(id === 'so-tay'){
    const ns = (D.notes||[]).filter(matchBranch);
    return ns.filter(n => ST.read[n.id]).length + '/' + ns.length + ' đã đọc';
  }
  if(id === 'the-nho'){
    const ns = (D.cards || D.notes || []).filter(matchBranch);
    return ns.filter(x => boxOf(x.id) >= 4).length + '/' + ns.length + ' thuộc làu';
  }
  if(id === 'trac-nghiem'){
    const qs = (D.mcq||[]).filter(matchBranch);
    return qs.filter(q => boxOf(q.id) >= 2).length + '/' + qs.length + ' đã vững';
  }
  if(id === 'dung-sai'){
    const qs = (D.tf||[]).filter(matchBranch);
    return qs.filter(q => boxOf(q.id) >= 2).length + '/' + qs.length + ' đã vững';
  }
  if(id === 'tra-loi-ngan'){
    const qs = (D.short||[]).filter(matchBranch);
    return qs.filter(q => boxOf(q.id) >= 2).length + '/' + qs.length + ' đã vững';
  }
  if(id === 'tu-luan'){
    const v = Object.values(B.essay||{});
    return v.length ? 'TB ' + Math.round(v.reduce((a,b)=>a+b,0)/v.length) + '% ý' : 'Chưa viết bài';
  }
  if(id === 'phan-loai'){
    const sets = (D.games.sort||[]).filter(matchBranch);
    return sets.filter(s => B.sort[s.id]).length + '/' + sets.length + ' bộ';
  }
  if(id === 'sap-xep'){
    const sets = (D.games.order||[]).filter(matchBranch);
    return sets.filter(s => B.order[s.id]).length + '/' + sets.length + ' bộ';
  }
  if(id === 'lat-the'){
    const sets = (D.games.match||[]).filter(matchBranch);
    return sets.filter(s => B.match[s.id]).length + '/' + sets.length + ' bộ';
  }
  if(id === 'dien-khuyet') return B.fill ? 'Kỷ lục ' + B.fill + '%' : 'Chưa chơi';
  if(id === 'toc-do') return B.speed ? 'Kỷ lục ' + B.speed + ' đ' : 'Chưa chơi';
  if(id === 'thi-thu'){
    const ex = B.exams || [];
    return ex.length ? 'Cao nhất ' + Math.max(...ex.map(e => e.score)).toFixed(1) + ' đ' : 'Chưa thi';
  }
  return 'Sẵn sàng';
}

function viewOverview(v){
  const items = progressItems().filter(matchBranch);
  const badges = CFG.badges || [];
  let html = '';
  if(CFG.examNotice){
    html += '<div class="exam-notice"><span style="font-size:1.4rem">📌</span><div><b>'+esc(CFG.examNotice.title)+'</b><p>'+esc(CFG.examNotice.body)+'</p></div></div>';
  }
  if(typeof CFG.overviewBanner === 'function'){
    html += CFG.overviewBanner(D, ST);
  }
  html += '<div class="sec-h"><h2>Chế độ ôn tập</h2><span class="line"></span><small>'+(CFG.modes.length-1)+' chế độ tương tác</small></div>' +
    '<div class="modes">' + CFG.modes.slice(1).map(m =>
      '<a class="mcard" href="#/'+m.id+'" style="--c:'+(m.c||'var(--accent)')+'">' +
      (m.tag ? '<span class="tag-new">'+esc(m.tag)+'</span>' : '') +
      '<span class="mi" aria-hidden="true">'+m.ic+'</span>' +
      '<h3>'+esc(m.name)+'</h3><p>'+esc(m.d||'')+'</p>' +
      '<div class="mfoot"><span class="mbest">'+esc(bestLabel(m.id))+'</span><span class="go">Vào →</span></div></a>'
    ).join('') + '</div>';

  html += '<div class="sec-h"><h2>Bản đồ ghi nhớ (Leitner 0–4)</h2><span class="line"></span><small>'+items.length+' mục kiến thức/câu hỏi</small></div>' +
    '<div class="mmap">' + items.map((it, i) => {
      const b = boxOf(it.id);
      const col = LEVEL_COLORS[b];
      return '<div class="tile" style="--lc:'+col+'" title="'+esc(LEVEL_NAMES[b])+'">' +
        '<span class="n">'+(i+1)+'</span><span><span class="tt">'+esc(plain(it.label).slice(0,60))+(plain(it.label).length>60?'…':'')+'</span>' +
        '<span class="lv">'+[1,2,3,4].map(k => '<i class="'+(b>=k?'on':'')+'"></i>').join('')+'</span></span></div>';
    }).join('') + '</div>';

  html += '<div class="sec-h"><h2>Huy hiệu đạt được</h2><span class="line"></span><small>'+ST.badges.length+'/'+badges.length+' đã mở</small></div>' +
    '<div class="badges">' + badges.map(b =>
      '<div class="badge'+(ST.badges.includes(b.id)?' got':'')+'"><span class="bi" aria-hidden="true">'+b.i+'</span><b>'+esc(b.t)+'</b><span>'+esc(b.d)+'</span></div>'
    ).join('') + '</div>';

  v.innerHTML = html;
}

/* ================== SỔ TAY ================== */
function viewNotes(v, args){
  const listAll = (D.notes||[]).filter(matchBranch);
  if(!listAll.length){ v.innerHTML = '<div class="empty">Chưa có bài sổ tay cho phân môn này.</div>'; return; }
  let curId = args[0] && listAll.some(n => n.id === args[0]) ? args[0] : listAll[0].id;
  let topic = 'all', term = '', cover = false;

  v.innerHTML = '<div class="nb"><aside class="nb-side" aria-label="Mục lục sổ tay"><input class="nb-search" id="nbS" type="search" placeholder="Tìm kiến thức… (gõ không dấu cũng được)"><div class="topics" id="nbT"></div><div class="qlist" id="nbL"></div></aside><section id="nbM"></section></div>';
  const T = $('#nbT', v), L = $('#nbL', v), M = $('#nbM', v);

  const topics = filterTopics();
  T.innerHTML = '<button class="tchip on" data-t="all">Tất cả</button>' + topics.map(t => '<button class="tchip" data-t="'+esc(t.id)+'" style="--c:'+(t.color||'var(--accent)')+'">'+esc(t.lesson ? t.lesson+': '+t.name : t.name)+'</button>').join('');
  T.addEventListener('click', e => {
    const b = e.target.closest('.tchip'); if(!b) return;
    topic = b.dataset.t;
    $$('.tchip', T).forEach(x => x.classList.toggle('on', x === b));
    renderList();
  });
  $('#nbS', v).addEventListener('input', e => { term = norm(e.target.value); renderList(); });

  const noteText = n => n._txt || (n._txt = norm(n.title + ' ' + JSON.stringify(n.blocks).replace(/\[\[|\]\]/g,'')));
  const visible = () => listAll.filter(n => (topic==='all' || n.topic===topic) && (!term || noteText(n).includes(term)));

  function renderList(){
    const vs = visible();
    L.innerHTML = vs.length ? vs.map(n =>
      '<button class="qi'+(n.id===curId?' on':'')+(ST.read[n.id]?' read':'')+'" data-id="'+esc(n.id)+'" style="--c:'+(topicObj(n.topic).color||'var(--accent)')+'">' +
      '<span class="qn">'+(listAll.indexOf(n)+1)+'</span><span class="qt">'+esc(n.title)+'</span></button>'
    ).join('') : '<p style="font-size:.84rem;color:var(--ink-2);padding:8px">Không tìm thấy mục nào khớp.</p>';
  }

  L.addEventListener('click', e => {
    const b = e.target.closest('.qi'); if(!b) return;
    curId = b.dataset.id;
    history.replaceState(null, '', '#/so-tay/' + encodeURIComponent(curId));
    showNote(true); renderList();
  });

  function showNote(scroll){
    const idx = Math.max(0, listAll.findIndex(n => n.id === curId));
    const n = listAll[idx];
    const tp = topicObj(n.topic);
    M.innerHTML = '<div class="toolbar"><label class="switch"><input type="checkbox" id="cov"'+(cover?' checked':'')+'> Che từ khóa (tự kiểm tra)</label><button class="btn sm ghost" id="allOn"'+(cover?'':' hidden')+'>👁 Hiện hết</button><span class="spacer"></span><button class="btn sm ghost" id="nbPrint">🖨️ In gọn</button></div>' +
      '<article class="bcard view" style="--accent:'+(tp.color||'var(--accent)')+'"><span class="qtab">MỤC <em>'+(idx+1)+'</em>/'+listAll.length+'</span>' +
      '<div class="eyebrow" style="margin-top:18px">'+esc(tp.lesson ? tp.lesson+' · '+tp.name : tp.name)+srcTagHTML(n.src)+'</div>' +
      '<h2 class="qtitle" style="margin-top:4px">'+esc(n.title)+'</h2>' +
      '<div class="rich">'+renderBlocks(n.blocks, cover?'cz':'hl')+'</div>' +
      '<div class="row" style="margin-top:20px"><button class="btn sm" id="pv"'+(idx===0?' disabled':'')+'>← Mục trước</button><span class="spacer"></span>' +
      '<button class="btn sm '+(ST.read[n.id]?'green':'blue')+'" id="rd">'+(ST.read[n.id]?'✓ Đã đọc':'Đánh dấu đã đọc')+'</button>' +
      '<button class="btn sm" id="nx"'+(idx===listAll.length-1?' disabled':'')+'>Mục sau →</button></div></article>';

    $('#cov', M).onchange = e => { cover = e.target.checked; showNote(false); };
    const ao = $('#allOn', M); if(ao) ao.onclick = () => $$('.cz', M).forEach((c,i) => setTimeout(() => { c.classList.add('on'); c.setAttribute('aria-pressed','true'); c.setAttribute('aria-label','Từ khóa đã hiện: '+c.textContent); }, REDUCED?0:i*20));
    $('#nbPrint', M).onclick = () => global.print();
    $('#pv', M).onclick = () => go(idx - 1);
    $('#nx', M).onclick = () => go(idx + 1);
    $('#rd', M).onclick = e => {
      if(!ST.read[n.id]){
        ST.read[n.id] = 1;
        if(boxOf(n.id) < 1) setBox(n.id, 1);
        addXP(5, e.currentTarget);
        if((D.notes||[]).every(x => ST.read[x.id])) award('reader');
        saveNow();
      }
      showNote(false); renderList();
    };
    if(scroll && innerWidth < 960){
      M.scrollIntoView({ behavior: REDUCED?'auto':'smooth', block:'start' });
    }
  }

  function go(i){
    if(i < 0 || i >= listAll.length) return;
    curId = listAll[i].id;
    history.replaceState(null, '', '#/so-tay/' + encodeURIComponent(curId));
    showNote(true); renderList();
  }

  const onKey = e => {
    if(isTypingTarget(e.target) || e.target.closest('.cz')) return;
    const idx = listAll.findIndex(n => n.id === curId);
    if(e.key === 'ArrowRight' && idx < listAll.length - 1) go(idx + 1);
    else if(e.key === 'ArrowLeft' && idx > 0) go(idx - 1);
  };
  addEventListener('keydown', onKey);
  registerCleanup(() => removeEventListener('keydown', onKey));
  renderList(); showNote(false);
}

/* ================== THẺ NHỚ LEITNER ================== */
function viewCards(v){
  const items = (D.cards || (D.notes||[]).map(n => ({ id:n.id, topic:n.topic, front:n.title, blocks:n.blocks, src:n.src }))).filter(matchBranch);
  if(!items.length){ v.innerHTML = '<div class="empty">Chưa có thẻ nhớ.</div>'; return; }
  let deck = [], pos = 0, flipped = false, wrongOnly = false;
  v.innerHTML = '<div class="toolbar"><select class="sel" id="cMode"><option value="smart">🧠 Ôn thông minh (hộp thấp trước)</option><option value="seq">🔢 Theo thứ tự</option><option value="rand">🔀 Ngẫu nhiên</option></select><select class="sel" id="cTopic"><option value="all">Tất cả bài</option>'+filterTopics().map(t => '<option value="'+esc(t.id)+'">'+esc(t.name)+'</option>').join('')+'</select><label class="switch"><input type="checkbox" id="cWrong"> Chỉ ôn câu yếu</label></div><div class="meta"><span id="cName">Thẻ nhớ</span><span class="hl" id="cPos"></span></div><div class="prog" style="margin-bottom:16px"><i id="cBar"></i></div><div id="cStage"></div>';

  const mSel = $('#cMode', v), tSel = $('#cTopic', v), wChk = $('#cWrong', v);
  mSel.value = ST.cards.mode || 'smart';
  if(ST.cards.topic && [...tSel.options].some(o => o.value === ST.cards.topic)) tSel.value = ST.cards.topic;

  function build(){
    let qs = items.filter(it => (tSel.value === 'all' || it.topic === tSel.value) && (!wrongOnly || ST.wrong[it.id] || boxOf(it.id) <= 1));
    if(mSel.value === 'rand') qs = shuffle(qs);
    else if(mSel.value === 'smart') qs = qs.slice().sort((a,b) => (ST.wrong[b.id]?1:0)-(ST.wrong[a.id]?1:0) || boxOf(a.id)-boxOf(b.id));
    deck = qs; pos = 0; render();
  }

  function render(){
    flipped = false;
    const S = $('#cStage', v);
    $('#cPos', v).textContent = deck.length ? (Math.min(pos+1, deck.length) + '/' + deck.length) : '0/0';
    $('#cBar', v).style.width = deck.length ? (pos / deck.length * 100) + '%' : '0%';
    if(!deck.length){
      S.innerHTML = '<div class="empty">Không có thẻ nào trong bộ lọc hiện tại.</div>';
      return;
    }
    if(pos >= deck.length){
      $('#cBar', v).style.width = '100%';
      S.innerHTML = '<div class="bcard result"><h2>Xong lượt thẻ nhớ!</h2><div class="big">'+deck.length+'</div><p class="line">thẻ đã ôn trong lượt này</p><button class="btn blue" id="cAgain">↻ Ôn lại</button></div>';
      $('#cAgain', S).onclick = build;
      confetti(); sfx('win');
      return;
    }
    const it = deck[pos], tp = topicObj(it.topic), b = boxOf(it.id);
    const frontHTML = '<div class="bcard"><span class="qtab">HỘP <em>'+b+'</em>/4</span><div class="eyebrow" style="margin-top:18px">'+esc(tp.name)+srcTagHTML(it.src)+'</div><div class="qtitle" style="font-size:1.18rem">'+esc(it.front)+'</div><p style="margin-top:auto;padding-top:20px;font-size:.78rem;font-weight:800;color:var(--ink-2);text-transform:uppercase">Bấm thẻ hoặc Space để lật mặt sau</p></div>';
    const backHTML = '<div class="bcard"><span class="qtab">ĐÁP ÁN</span><div class="qtitle" style="font-size:.98rem;color:var(--ink-2)">'+esc(it.front)+'</div><div class="rich">'+renderBlocks(it.blocks, 'cz')+'</div><p style="margin-top:auto;padding-top:14px;font-size:.76rem;color:var(--ink-2);text-align:center">Bấm vào vùng trống để lật lại</p></div>';
    S.innerHTML = '<div class="fc-stage"><div class="fc" id="fc" tabindex="0" role="button" aria-label="Thẻ nhớ">'+frontHTML+'</div></div>' +
      '<div class="grade" id="grade" hidden><button class="btn g0" data-g="0">🔴 Quên<small>về hộp 0</small></button><button class="btn g1" data-g="1">🟡 Nhớ mờ<small>giữ mức</small></button><button class="btn g2" data-g="2">🟢 Thuộc làu<small>lên hộp</small></button></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn sm" id="cPrev"'+(pos===0?' disabled':'')+'>← Trước</button><button class="btn sm ghost" id="cShowCz" hidden>👁 Hiện từ khóa</button><span class="spacer"></span><button class="btn sm ghost" id="cSkip">Bỏ qua →</button></div>' +
      '<p class="kbd"><b>Space</b> lật · <b>1</b> Quên · <b>2</b> Nhớ mờ · <b>3</b> Thuộc làu</p>';

    const fc = $('#fc', S), showCz = $('#cShowCz', S);
    const doFlip = () => {
      sfx('flip');
      flipped = !flipped;
      fc.innerHTML = flipped ? backHTML : frontHTML;
      $('#grade', S).hidden = !flipped;
      if(showCz) showCz.hidden = !flipped || !$('.cz', fc);
    };
    fc.onclick = e => { if(!e.target.closest('.cz,button')) doFlip(); };
    if(showCz) showCz.onclick = () => {
      $$('.cz', fc).forEach((c,i) => setTimeout(() => { c.classList.add('on'); c.setAttribute('aria-pressed','true'); c.setAttribute('aria-label','Từ khóa đã hiện: '+c.textContent); }, REDUCED?0:i*25));
    };
    $('#grade', S).onclick = e => {
      const g = e.target.closest('[data-g]'); if(!g) return;
      const k = +g.dataset.g;
      if(k === 0){ markWrong(it.id); deck.splice(Math.min(pos+3, deck.length), 0, it); flash('r'); sfx('bad'); }
      else if(k === 1){ setBox(it.id, Math.max(2, b)); addXP(4, g); sfx('ok'); }
      else { setBox(it.id, b < 3 ? 3 : 4); addXP(8, g); flash('g'); sfx('ok'); }
      pos++; render();
    };
    $('#cPrev', S).onclick = () => { if(pos > 0){ pos--; render(); } };
    $('#cSkip', S).onclick = () => { pos++; render(); };
  }

  mSel.onchange = () => { ST.cards.mode = mSel.value; save(); build(); };
  tSel.onchange = () => { ST.cards.topic = tSel.value; save(); build(); };
  wChk.onchange = () => { wrongOnly = wChk.checked; build(); };
  const onKey = e => {
    if(isTypingTarget(e.target) || e.target.closest('.cz')) return;
    if(e.key === ' '){ e.preventDefault(); const fc = $('#fc', v); if(fc) fc.click(); }
    else if(flipped && /^[123]$/.test(e.key)){ const b = $('[data-g="'+(+e.key-1)+'"]', v); if(b) b.click(); }
  };
  addEventListener('keydown', onKey);
  registerCleanup(() => removeEventListener('keydown', onKey));
  build();
}

/* ================== TRẮC NGHIỆM NHIỀU LỰA CHỌN ================== */
function viewMCQ(v){
  const all = (D.mcq||[]).filter(matchBranch);
  if(!all.length){ v.innerHTML = '<div class="empty">Chưa có câu trắc nghiệm.</div>'; return; }
  let deck = [], pos = 0, answers = {}, answered = false, wrongOnly = false;
  v.innerHTML = '<div class="toolbar"><select class="sel" id="qOrd" aria-label="Thứ tự câu hỏi"><option value="seq">🔢 Theo thứ tự</option><option value="smart">🧠 Ôn thông minh (hộp thấp/sai trước)</option><option value="rand">🔀 Xáo trộn</option></select><select class="sel" id="qTop" aria-label="Lọc theo bài"><option value="all">Tất cả bài ('+all.length+')</option>'+filterTopics().map(t => '<option value="'+esc(t.id)+'">'+esc(t.name)+'</option>').join('')+'</select><label class="switch"><input type="checkbox" id="qWrong"> Chỉ ôn câu sai</label></div><div class="meta"><span id="qInfo">Trắc nghiệm</span><span class="hl" id="qPos"></span></div><div class="prog" style="margin-bottom:14px"><i id="qBar"></i></div><div id="qStage"></div>';

  const oSel = $('#qOrd', v), tSel = $('#qTop', v), wChk = $('#qWrong', v);

  function build(){
    let list = all.filter(q => (tSel.value === 'all' || q.topic === tSel.value) && (!wrongOnly || ST.wrong[q.id]));
    if(oSel.value === 'rand') list = shuffle(list);
    else if(oSel.value === 'smart') list = list.slice().sort((a,b) => (ST.wrong[b.id]?1:0)-(ST.wrong[a.id]?1:0) || boxOf(a.id)-boxOf(b.id));
    deck = list; pos = 0; answers = {}; render();
  }

  function render(){
    const S = $('#qStage', v);
    $('#qPos', v).textContent = deck.length ? (Math.min(pos+1, deck.length) + '/' + deck.length) : '0/0';
    $('#qBar', v).style.width = deck.length ? (pos / deck.length * 100) + '%' : '0%';
    if(!deck.length){
      S.innerHTML = '<div class="empty">'+(wrongOnly ? 'Tuyệt vời! Bạn không còn câu sai nào trong phần này.' : 'Không có câu hỏi phù hợp.')+'</div>';
      return;
    }
    if(pos >= deck.length){
      $('#qBar', v).style.width = '100%';
      const okCnt = deck.filter(x => answers[x.id] === x.ans).length;
      const pct = Math.round(okCnt / deck.length * 100);
      if(typeof CFG.onMcqFinish === 'function') CFG.onMcqFinish(deck, okCnt, ST, D);
      S.innerHTML = '<div class="bcard result"><h2>Hoàn thành lượt luyện!</h2><div class="big">'+okCnt+'/'+deck.length+'</div><p class="line">Đạt '+pct+'% chính xác</p><button class="btn blue" id="qAgain">↻ Luyện lại</button></div>';
      $('#qAgain', S).onclick = build;
      if(pct >= 80){ confetti(); sfx('win'); }
      return;
    }
    const q = deck[pos], tp = topicObj(q.topic), K = ['A','B','C','D'];
    const prevPick = answers[q.id];
    answered = prevPick != null;
    S.innerHTML = '<div class="bcard"><span class="qtab">CÂU <em>'+(pos+1)+'</em>/'+deck.length+' · Hộp '+boxOf(q.id)+'</span>' +
      '<div class="eyebrow" style="margin-top:18px">'+esc(tp.name)+srcTagHTML(q.src)+'</div>' +
      '<div class="qtitle">'+fmtRich(q.q)+'</div>' +
      (q.fig ? '<div class="fig-box">'+q.fig+'</div>' : '') +
      '<div class="opts" id="qOpts">' + q.opts.map((o,i) => {
        const txt = String(o).replace(/^[A-D]\.\s*/, '');
        const cls = answered ? (i===q.ans?' right':(i===prevPick?' wrong':'')) : '';
        return '<button class="opt'+cls+'" data-i="'+i+'"'+(answered?' disabled':'')+'><span class="k">'+K[i]+'</span><span>'+fmtRich(txt)+'</span></button>';
      }).join('') + '</div>' +
      '<div id="qFb" aria-live="polite">'+(answered ? '<div class="why-box '+(prevPick===q.ans?'ok':'no')+'"><b>'+(prevPick===q.ans?'✓ Chính xác!':'✕ Chưa đúng — Đáp án là '+K[q.ans])+'</b><br>'+fmtRich(q.why||'')+'</div>' : '')+'</div>' +
      '<div class="row" style="margin-top:14px"><button class="btn sm" id="qPrev"'+(pos===0?' disabled':'')+'>← Câu trước</button><span class="spacer"></span><button class="btn blue" id="qNext"'+(answered?'':' style="display:none"')+'>Câu tiếp →</button></div>' +
      '<p class="kbd">Phím <b>1</b>–<b>4</b> để chọn A–D · <b>Enter</b> hoặc <b>→</b> sang câu tiếp</p></div>';

    $('#qOpts', S).addEventListener('click', e => {
      const b = e.target.closest('.opt'); if(!b || answered) return;
      pick(+b.dataset.i);
    });
    $('#qPrev', S).onclick = () => { if(pos > 0){ pos--; render(); } };
    $('#qNext', S).onclick = () => { pos++; render(); };

    function pick(i){
      answered = true;
      answers[q.id] = i;
      const btns = $$('.opt', S);
      btns.forEach(x => x.disabled = true);
      const right = i === q.ans;
      btns[q.ans].classList.add('right');
      if(right){
        ST.mcqRight[q.id] = 1;
        setBox(q.id, boxOf(q.id) < 2 ? 2 : boxOf(q.id) + 1);
        addXP(10, btns[i]);
        flash('g'); sfx('ok');
      } else {
        delete ST.mcqRight[q.id];
        btns[i].classList.add('wrong');
        markWrong(q.id);
        flash('r'); sfx('bad');
      }
      if(typeof CFG.onMcqAnswer === 'function') CFG.onMcqAnswer(q, right, ST, D);
      $('#qFb', S).innerHTML = '<div class="why-box '+(right?'ok':'no')+'"><b>'+(right?'✓ Chính xác! (+10 XP)':'✕ Chưa đúng — Đáp án là '+K[q.ans])+'</b><br>'+fmtRich(q.why||'')+'</div>';
      const nx = $('#qNext', S); nx.style.display = 'inline-flex';
    }
  }

  oSel.onchange = build; tSel.onchange = build;
  wChk.onchange = () => { wrongOnly = wChk.checked; build(); };
  const onKey = e => {
    if(isTypingTarget(e.target)) return;
    if(!answered && /^[1-4]$/.test(e.key)){ const b = $$('.opt', v)[+e.key-1]; if(b) b.click(); }
    else if(answered && (e.key === 'Enter' || e.key === 'ArrowRight')){ const n = $('#qNext', v); if(n) n.click(); }
  };
  addEventListener('keydown', onKey);
  registerCleanup(() => removeEventListener('keydown', onKey));
  build();
}

/* ================== ĐÚNG / SAI (4 Ý) ================== */
function viewTF(v){
  const all = (D.tf||[]).filter(matchBranch);
  if(!all.length){ v.innerHTML = '<div class="empty">Chưa có câu Đúng/Sai cho phần này.</div>'; return; }
  let deck = [], pos = 0, wrongOnly = false, tfRes = {};
  v.innerHTML = '<div class="toolbar"><label class="switch"><input type="checkbox" id="tfW"> Chỉ ôn câu từng làm sai</label><span class="spacer"></span><span class="hud" id="tfPos"></span></div><div id="tfStage"></div>';
  const wChk = $('#tfW', v);

  function build(){
    deck = all.filter(q => !wrongOnly || ST.wrong[q.id]);
    pos = 0; tfRes = {}; render();
  }

  function render(){
    const S = $('#tfStage', v);
    $('#tfPos', v).textContent = deck.length ? (Math.min(pos+1, deck.length)+'/'+deck.length) : '0/0';
    if(!deck.length){ S.innerHTML = '<div class="empty">Không có câu sai nào!</div>'; return; }
    if(pos >= deck.length){
      S.innerHTML = '<div class="bcard result"><h2>Xong phần Đúng/Sai!</h2><div class="big">'+deck.length+'</div><p class="line">câu đã hoàn thành</p><button class="btn blue" id="tfAgain">↻ Làm lại</button></div>';
      $('#tfAgain', S).onclick = build; confetti(); sfx('win'); return;
    }
    const q = deck[pos], tp = topicObj(q.topic), letters = ['a','b','c','d'];
    const saved = tfRes[q.id];
    const picks = saved ? saved.picks.slice() : [null,null,null,null];
    let checked = !!saved;

    S.innerHTML = '<div class="bcard"><span class="qtab">ĐÚNG / SAI · CÂU <em>'+(pos+1)+'</em>/'+deck.length+'</span>' +
      '<div class="eyebrow" style="margin-top:18px">'+esc(tp.name)+'</div>' +
      '<div class="qtitle" style="font-size:1.02rem">'+esc(q.stem)+'</div>' +
      (q.fig ? '<div class="fig-box">'+q.fig+'</div>' : '') +
      '<div class="tf-list">' + q.items.map((it,i) => {
        const want = it.ans, got = picks[i], good = checked && got === want;
        const itemCls = checked ? (good ? ' ok' : ' no') : '';
        return '<div class="tf-item'+itemCls+'" data-idx="'+i+'"><div class="tf-row"><div class="tf-txt"><b>'+letters[i]+')</b> '+esc(it.t)+'</div>' +
          '<div class="tf-btns">' +
          '<button class="tf-btn'+(got===true?' on':'')+(checked&&want===true?' right':'')+(checked&&got===true&&!good?' wrong':'')+'" data-v="true"'+(checked?' disabled':'')+'>Đúng</button>' +
          '<button class="tf-btn'+(got===false?' on':'')+(checked&&want===false?' right':'')+(checked&&got===false&&!good?' wrong':'')+'" data-v="false"'+(checked?' disabled':'')+'>Sai</button>' +
          '</div></div><div class="tf-why"'+(checked?'':' hidden')+'>'+(checked?'<b>'+(want?'ĐÚNG':'SAI')+':</b> '+esc(it.why||''):'')+'</div></div>';
      }).join('') + '</div>' +
      '<div id="tfFb" aria-live="polite">'+(checked?'<div class="why-box '+(saved.ok===4?'ok':'no')+'" style="margin-top:12px"><b>Đúng '+saved.ok+'/4 ý</b></div>':'')+'</div>' +
      '<div class="row" style="margin-top:16px"><button class="btn sm" id="tfPrev"'+(pos===0?' disabled':'')+'>← Trước</button><span class="spacer"></span><button class="btn blue" id="tfChk"'+(checked?' style="display:none"':'')+'>✔ Kiểm tra</button><button class="btn gold" id="tfNext"'+(checked?'':' style="display:none"')+'>Câu tiếp →</button></div></div>';

    S.onclick = e => {
      const b = e.target.closest('.tf-btn');
      if(!b || checked) return;
      const item = b.closest('.tf-item'), i = +item.dataset.idx;
      picks[i] = b.dataset.v === 'true';
      $$('.tf-btn', item).forEach(x => x.classList.toggle('on', x === b));
    };

    $('#tfPrev', S).onclick = () => { if(pos > 0){ pos--; render(); } };
    $('#tfNext', S).onclick = () => { pos++; render(); };
    $('#tfChk', S).onclick = e => {
      if(checked) return;
      if(picks.some(x => x === null)){ toast('⚖️', 'Hãy chọn Đúng hoặc Sai cho cả 4 ý a–d.'); return; }
      checked = true;
      let ok = 0;
      $$('.tf-item', S).forEach((el,i) => {
        const want = q.items[i].ans, got = picks[i], good = got === want;
        if(good) ok++;
        el.classList.add(good ? 'ok' : 'no');
        $$('.tf-btn', el).forEach(btn => {
          btn.disabled = true;
          const bv = btn.dataset.v === 'true';
          if(bv === want) btn.classList.add('right');
          else if(bv === got && !good) btn.classList.add('wrong');
        });
        const w = $('.tf-why', el);
        w.hidden = false;
        w.innerHTML = '<b>'+(want?'ĐÚNG':'SAI')+':</b> ' + esc(q.items[i].why || '');
      });
      tfRes[q.id] = { picks: picks.slice(), ok };
      const xp = ok * 5 + (ok === 4 ? 10 : 0);
      if(ok === 4){
        setBox(q.id, boxOf(q.id) < 2 ? 2 : boxOf(q.id) + 1);
        award('tf4'); flash('g'); sfx('win'); confetti(60);
      } else {
        markWrong(q.id); flash('r'); sfx('bad');
      }
      addXP(xp, e.currentTarget);
      $('#tfFb', S).innerHTML = '<div class="why-box '+(ok===4?'ok':'no')+'" style="margin-top:12px"><b>Đúng '+ok+'/4 ý (+'+xp+' XP'+(ok===4?', gồm +10 thưởng':'')+')</b></div>';
      $('#tfChk', S).style.display = 'none';
      $('#tfNext', S).style.display = 'inline-flex';
    };
  }
  wChk.onchange = () => { wrongOnly = wChk.checked; build(); };
  build();
}

/* ================== TRẢ LỜI NGẮN ================== */
function parseShortInput(raw){
  let s = String(raw||'').trim().replace(/\s+/g,'').replace(/,/g,'.');
  const m = s.match(/^-?\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : NaN;
}

function viewShort(v){
  const all = (D.short||[]).filter(matchBranch);
  if(!all.length){ v.innerHTML = '<div class="empty">Phần này không có câu trả lời ngắn.</div>'; return; }
  let deck = all.slice(), pos = 0, shRes = {}, wrongOnly = false;
  v.innerHTML = '<div class="toolbar"><label class="switch"><input type="checkbox" id="shW"> Chỉ ôn câu sai</label><span class="spacer"></span><span class="hud" id="shPos"></span></div><div id="shStage"></div>';
  const wChk = $('#shW', v);

  function build(){
    deck = all.filter(q => !wrongOnly || ST.wrong[q.id]);
    pos = 0; shRes = {}; render();
  }

  function render(){
    const S = $('#shStage', v);
    $('#shPos', v).textContent = deck.length ? (Math.min(pos+1, deck.length)+'/'+deck.length) : '0/0';
    if(!deck.length){ S.innerHTML = '<div class="empty">Tuyệt vời! Bạn không còn câu trả lời ngắn nào bị sai.</div>'; return; }
    if(pos >= deck.length){
      const okCnt = deck.filter(x => shRes[x.id] && shRes[x.id].right).length;
      S.innerHTML = '<div class="bcard result"><h2>Hoàn thành Trả lời ngắn!</h2><div class="big">'+okCnt+'/'+deck.length+'</div><p class="line">câu tính chính xác</p><button class="btn blue" id="shAg">↻ Luyện lại</button></div>';
      $('#shAg', S).onclick = build;
      if(all.every(x => shRes[x.id] && shRes[x.id].right)){ award('short4'); confetti(); sfx('win'); }
      return;
    }
    const q = deck[pos], tp = topicObj(q.topic), r = q.round != null ? q.round : 1;
    const saved = shRes[q.id];
    let done = !!saved;
    const disp = q.ans.toFixed(r).replace('.', ',');
    S.innerHTML = '<div class="bcard"><span class="qtab">TRẢ LỜI NGẮN · CÂU <em>'+(pos+1)+'</em>/'+deck.length+'</span>' +
      '<div class="eyebrow" style="margin-top:18px">'+esc(tp.name)+'</div>' +
      '<div class="qtitle">'+esc(q.q)+'</div>' +
      '<div class="short-row"><input class="short-inp" id="shIn" type="text" inputmode="decimal" value="'+esc(saved?saved.raw:'')+'"'+(done?' disabled':'')+' placeholder="Nhập số (vd: 165,9)" aria-label="Đáp án số"><span class="short-unit">'+esc(q.unit||'')+'</span><button class="btn blue" id="shChk"'+(done?' disabled':'')+'>✔ Kiểm tra</button></div>' +
      '<p style="font-size:.78rem;color:var(--ink-2);margin-top:6px">Chấp nhận cả dấu phẩy (165,9) và dấu chấm (165.9); tự bỏ qua đơn vị và khoảng trắng.</p>' +
      '<div id="shFb" aria-live="polite">'+(done?'<div class="why-box '+(saved.right?'ok':'no')+'"><b>'+(saved.right?'✓ Chính xác!':'✕ Chưa khớp — Đáp số đúng: '+disp+' '+(q.unit||''))+'</b>'+(q.steps&&q.steps.length?'<ul style="margin:6px 0 0 18px">'+q.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':'')+'</div>':'')+'</div>' +
      '<div class="row" style="margin-top:14px"><button class="btn sm" id="shPrev"'+(pos===0?' disabled':'')+'>← Trước</button><span class="spacer"></span><button class="btn gold" id="shNext" style="display:'+(done?'inline-flex':'none')+'">Câu tiếp →</button></div></div>';

    const inp = $('#shIn', S), chk = $('#shChk', S);
    const check = () => {
      if(done) return;
      const val = parseShortInput(inp.value);
      if(Number.isNaN(val)){ toast('🔢', 'Hãy nhập một giá trị số hợp lệ.'); return; }
      done = true; inp.disabled = true; chk.disabled = true;
      const scale = Math.pow(10, r);
      const gotInt = Math.round(val * scale);
      const wantInt = Math.round(q.ans * scale);
      const tolInt = Math.round((q.tol || 0) * scale);
      const right = Math.abs(gotInt - wantInt) <= tolInt;
      shRes[q.id] = { raw: inp.value, right };
      if(right){ setBox(q.id, boxOf(q.id) < 2 ? 2 : boxOf(q.id) + 1); addXP(15, chk); flash('g'); sfx('ok'); }
      else { markWrong(q.id); flash('r'); sfx('bad'); }
      $('#shFb', S).innerHTML = '<div class="why-box '+(right?'ok':'no')+'"><b>'+(right?'✓ Chính xác! (+15 XP)':'✕ Chưa khớp — Đáp số đúng: '+disp+' '+(q.unit||''))+'</b>' +
        (q.steps && q.steps.length ? '<ul style="margin:6px 0 0 18px">'+q.steps.map(s => '<li>'+esc(s)+'</li>').join('')+'</ul>' : '')+'</div>';
      $('#shNext', S).style.display = 'inline-flex';
      if(all.every(x => shRes[x.id] && shRes[x.id].right)) award('short4');
    };
    chk.onclick = check;
    inp.onkeydown = e => { if(e.key === 'Enter'){ if(!done) check(); else { pos++; render(); } } };
    $('#shPrev', S).onclick = () => { if(pos > 0){ pos--; render(); } };
    $('#shNext', S).onclick = () => { pos++; render(); };
  }
  wChk.onchange = () => { wrongOnly = wChk.checked; build(); };
  build();
}

/* ================== TỰ LUẬN & CHẤM Ý ================== */
function hasKey(text, alts){
  return String(alts||'').split('|').some(a => {
    a = norm(a); if(!a) return false;
    if(/^[0-9]+$/.test(a)) return new RegExp('(^|[^0-9])'+a+'([^0-9]|$)').test(text);
    if(a.length <= 3 && /^[a-z0-9]+$/.test(a)) return new RegExp('(^|[^a-z0-9])'+a+'([^a-z0-9]|$)').test(text);
    return text.includes(a);
  });
}

function gradeEssayIdeas(q, txt){
  const t = norm(txt);
  return (q.ideas||[]).map(id => {
    const label = id.t || id.k;
    const patterns = Array.isArray(id.k) ? id.k : (id.alts ? [id.alts] : [id.k]);
    const hit = patterns.every(g => hasKey(t, g));
    return { t: label, hit };
  });
}

function viewEssay(v, args){
  const listAll = (D.essays||[]).filter(matchBranch);
  if(!listAll.length){ v.innerHTML = '<div class="empty">Không có câu tự luận cho phân môn này.</div>'; return; }
  let curId = args[0] && listAll.some(q => q.id === args[0]) ? args[0] : listAll[0].id;
  let timer = 0, left = 0, tt = 0, essayXpGiven = {};

  v.innerHTML = '<div class="toolbar"><select class="sel" id="eQ" aria-label="Chọn câu tự luận">' +
    listAll.map((q,i) => '<option value="'+esc(q.id)+'">Câu '+(i+1)+': '+esc(q.short || q.q.slice(0,55))+'</option>').join('') +
    '</select><button class="btn sm gold" id="eDraw">🎲 Bốc ngẫu nhiên</button><select class="sel" id="eTime" aria-label="Hẹn giờ làm bài"><option value="0">⏱ Không hẹn giờ</option><option value="300">5 phút</option><option value="600" selected>10 phút</option><option value="900">15 phút</option></select></div><div id="eBody"></div>';

  const sel = $('#eQ', v), body = $('#eBody', v), tSel = $('#eTime', v);
  sel.value = curId;
  sel.onchange = () => { curId = sel.value; load(); };
  tSel.onchange = () => {
    clearInterval(tt); timer = 0; left = +tSel.value;
    const el = $('#eTmr', body);
    if(el){ el.textContent = left ? fmtTime(left) : '∞'; el.classList.remove('warn'); }
  };
  $('#eDraw', v).onclick = () => {
    const pick = listAll[Math.floor(Math.random()*listAll.length)];
    curId = pick.id; sel.value = curId; load(); sfx('ok');
  };

  function load(){
    clearInterval(tt); timer = 0;
    const q = listAll.find(x => x.id === curId) || listAll[0];
    const tp = topicObj(q.topic);
    const draftKey = KEY + ':draft:' + q.id;
    let draft = ''; try{ draft = localStorage.getItem(draftKey) || ''; }catch(e){}
    body.innerHTML = '<div class="es"><div class="bcard"><span class="qtab">TỰ LUẬN</span>' +
      '<div class="eyebrow" style="margin-top:18px">'+esc(tp.name)+'</div>' +
      '<div class="qtitle">'+esc(q.q)+'</div>' +
      (q.hint ? '<p style="font-size:.84rem;color:var(--ink-2);margin-top:6px">💡 Gợi ý: '+esc(q.hint)+'</p>' : '') +
      '<div class="row" style="margin:12px 0"><button class="btn sm ghost" id="eHint">👁 Mở khung ý</button><span class="spacer"></span><span class="timer-big" id="eTmr">'+(+tSel.value ? fmtTime(+tSel.value) : '∞')+'</span></div>' +
      '<div id="eFr"></div>' +
      '<textarea id="eTx" placeholder="Viết câu trả lời của bạn (có thể gạch đầu dòng từng ý)…">' + esc(draft) + '</textarea>' +
      '<div class="es-info"><span id="eWc">0 từ</span><span>Nháp tự lưu vào máy</span></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn blue" id="eGo">📝 Chấm ý & so bài mẫu</button><button class="btn ghost" id="eClr">Xóa</button></div>' +
      '</div><div id="eRes"><div class="bcard" style="border-style:dashed"><b>Hướng dẫn</b><p style="margin-top:6px;font-size:.88rem;color:var(--ink-2)">Viết câu trả lời bên trái rồi bấm <b>Chấm ý & so bài mẫu</b>. Máy dò từ khóa không phân biệt dấu, chấm +2 XP mỗi ý đạt, rồi hiển thị bài mẫu song song để bạn tự chấm thêm.</p></div></div></div>';

    const tx = $('#eTx', body), wc = () => { const n = (tx.value.trim().match(/\S+/g)||[]).length; $('#eWc', body).textContent = n + ' từ'; };
    tx.addEventListener('input', () => {
      wc();
      try{ localStorage.setItem(draftKey, tx.value); }catch(e){}
      if(!timer && +tSel.value){
        left = +tSel.value; timer = 1;
        const el = $('#eTmr', body);
        tt = setInterval(() => { left--; if(el){ el.textContent = fmtTime(left); el.classList.toggle('warn', left <= 30); } if(left <= 0){ clearInterval(tt); toast('⏰', 'Hết giờ! Nộp bài để xem đáp án.'); } }, 1000);
      }
    });
    wc();
    $('#eHint', body).onclick = () => {
      $('#eFr', body).innerHTML = '<div class="note" style="margin-bottom:10px">'+(q.ideas||[]).map(i => '• '+esc(i.t||i.k)).join('<br>')+'</div>';
    };
    $('#eClr', body).onclick = () => { tx.value = ''; wc(); try{ localStorage.removeItem(draftKey); }catch(e){} };
    $('#eGo', body).onclick = e => {
      clearInterval(tt);
      if(norm(tx.value).length < 6){ toast('✍️', 'Hãy viết ít nhất một ý trước khi chấm.'); return; }
      const res = gradeEssayIdeas(q, tx.value);
      const hit = res.filter(r => r.hit).length;
      const pct = res.length ? Math.round(hit / res.length * 100) : 0;
      const prev = ST.best.essay[q.id] || 0;
      if(pct > prev) ST.best.essay[q.id] = pct;
      if(pct >= 90) award('writer');
      if(pct >= 80) setBox(q.id, Math.max(boxOf(q.id), 3));
      else if(pct >= 50) setBox(q.id, Math.max(boxOf(q.id), 2));
      const xp = hit * 2;
      const gainXp = Math.max(0, xp - (essayXpGiven[q.id] || 0));
      if(gainXp > 0){ essayXpGiven[q.id] = xp; addXP(gainXp, e.currentTarget); }
      saveNow();
      const sc = pct >= 80 ? 'var(--ok)' : pct >= 50 ? 'var(--fpt-orange)' : 'var(--bad)';
      $('#eRes', body).innerHTML = '<div class="bcard"><div class="score-ring" style="--sc:'+sc+';background:conic-gradient('+sc+' '+pct+'%,var(--line) 0)"><b>'+pct+'%</b></div>' +
        '<p style="text-align:center;font-weight:800;margin-top:8px">Đạt '+hit+'/'+res.length+' ý'+(gainXp>0?' (+'+gainXp+' XP)':'')+'</p>' +
        '<div class="ideas">'+res.map(r => '<div class="idea '+(r.hit?'hit':'miss')+'"><span class="ck">'+(r.hit?'✓':'✕')+'</span><span>'+esc(r.t)+'</span></div>').join('')+'</div>' +
        '<div style="margin-top:14px;padding:10px;background:var(--surface-2);border-radius:var(--r-sm)"><label style="font-size:.84rem;font-weight:800;display:block">Tự chấm thêm theo thang đề (0 – 1,0 điểm): <span id="selfVal">0,75</span> đ</label><input type="range" id="selfRng" min="0" max="1" step="0.25" value="'+(pct>=80?'0.75':'0.5')+'" style="width:100%"></div>' +
        '<h4 style="margin-top:14px;color:var(--accent-txt,var(--accent))">Bài mẫu đối chiếu</h4><div class="rich">'+renderBlocks(q.model||[], 'hl')+'</div></div>';
      const rng = $('#selfRng', body), sv = $('#selfVal', body);
      if(rng && sv){ sv.textContent = rng.value.replace('.', ','); rng.oninput = () => { sv.textContent = rng.value.replace('.', ','); }; }
      if(pct >= 80){ confetti(70); sfx('win'); }
    };
  }

  registerCleanup(() => clearInterval(tt));
  load();
}

/* ================== MINIGAME PICKER + GAMES ================== */
function picker(v, title, sub, sets, bestFn, onPick){
  v.innerHTML = '<div class="sec-h"><h2>'+title+'</h2><span class="line"></span><small>'+sub+'</small></div><div class="gpick">' +
    '<button class="gopt rand" data-i="r"><b>🎲 Chơi ngẫu nhiên</b><span>Chọn một bộ bất kỳ</span></button>' +
    sets.map((s,i) => '<button class="gopt" data-i="'+i+'"><span class="stars">'+bestFn(s)+'</span><b>'+esc(s.title)+'</b><span>'+(s.hint?esc(s.hint):'Luyện phản xạ')+'</span></button>').join('') + '</div>';
  v.querySelector('.gpick').onclick = e => {
    const b = e.target.closest('.gopt'); if(!b) return;
    const i = b.dataset.i === 'r' ? Math.floor(Math.random()*sets.length) : +b.dataset.i;
    onPick(i);
  };
}
const starStr = n => n ? '★'.repeat(n) + '☆'.repeat(3-n) : '';
function resultCard(opts){
  return '<div class="bcard result"><h2>'+opts.title+'</h2>' +
    (opts.stars != null ? '<div class="stars-big">'+[1,2,3].map(k => '<span class="'+(opts.stars>=k?'on':'')+'">★</span>').join('')+'</div>' : '') +
    '<div class="big">'+opts.big+'</div><p class="line">'+opts.line+'</p>' +
    '<div class="row" style="justify-content:center"><button class="btn blue" data-r="again">↻ Chơi lại</button><button class="btn gold" data-r="next">Bộ khác →</button><button class="btn" data-r="menu">☰ Danh sách</button></div>' +
    (opts.extra||'') + '</div>';
}
function wireRes(v, again, next, menu){
  const r = v.querySelector('.result'); if(!r) return;
  r.onclick = e => { const b = e.target.closest('[data-r]'); if(b) ({ again, next, menu })[b.dataset.r](); };
}

function viewSort(v){
  const sets = (D.games.sort||[]).filter(matchBranch);
  if(!sets.length){ v.innerHTML = '<div class="empty">Chưa có bộ phân loại cho phần này.</div>'; return; }
  const menu = () => picker(v, '🧩 Phân loại', 'Kéo thả hoặc chạm để chọn rồi chạm nhóm', sets, s => starStr(ST.best.sort[s.id]||0), play);
  function play(si){
    const set = sets[si], C = ['#0651A0','#F37124','#1E9E5A','#7A4FD8'];
    let items = shuffle(set.items.map((it,i) => ({ t:it[0], b:it[1], i }))), placed = 0, miss = 0, t0 = Date.now(), selId = null;
    v.innerHTML = '<div class="ghud"><div><div class="gtitle">'+esc(set.title)+'</div><div class="gsub">'+esc(set.hint||'')+'</div></div><span class="spacer"></span><span class="hud">⏱ <span id="sT">00:00</span></span><span class="hud">✅ <span id="sP">0</span>/'+items.length+'</span><span class="hud">❌ <span id="sM">0</span></span><button class="btn sm" id="sBack">☰</button></div>' +
      '<div class="pool" id="pool">'+items.map(it => '<button class="chip" data-id="'+it.i+'">'+esc(it.t)+'</button>').join('')+'</div>' +
      '<div class="buckets">'+set.buckets.map((b,k) => '<div class="bucket" data-b="'+k+'" style="--c:'+C[k%4]+'" role="button" tabindex="0"><h4>'+esc(b)+'<small id="bc'+k+'">0</small></h4><div class="bin"></div></div>').join('')+'</div>';

    let resT = 0;
    const tick = setInterval(() => { const e = $('#sT', v); if(e) e.textContent = fmtTime((Date.now()-t0)/1000); }, 500);
    registerCleanup(() => { clearInterval(tick); clearTimeout(resT); });
    $('#sBack', v).onclick = () => { clearInterval(tick); clearTimeout(resT); menu(); };
    const pool = $('#pool', v), bks = $$('.bucket', v);
    const armed = on => bks.forEach(b => b.classList.toggle('armed', on));

    function drop(id, bi, chipEl){
      const it = set.items[id];
      if(it[1] === bi){
        placed++; const c = document.createElement('span'); c.className = 'chip good'; c.textContent = it[0];
        bks[bi].querySelector('.bin').appendChild(c);
        $('#bc'+bi, v).textContent = +$('#bc'+bi, v).textContent + 1;
        chipEl.remove(); sfx('ok'); $('#sP', v).textContent = placed;
        if(placed === set.items.length){
          clearInterval(tick);
          const secs = Math.round((Date.now()-t0)/1000), stars = miss === 0 ? 3 : miss <= 2 ? 2 : 1;
          ST.best.sort[set.id] = Math.max(ST.best.sort[set.id]||0, stars);
          if(miss === 0){ award('sortperfect'); addXP(30, bks[bi]); } else addXP(10, bks[bi]);
          saveNow();
          resT = setTimeout(() => {
            v.innerHTML = resultCard({ title: miss===0?'Hoàn hảo! (+30 XP)':'Hoàn thành!', stars, big: fmtTime(secs), line: set.items.length+' ý · '+miss+' lần sai' });
            wireRes(v, () => play(si), () => play((si+1)%sets.length), menu);
            confetti(); sfx('win');
          }, 350);
        }
      } else {
        miss++; $('#sM', v).textContent = miss;
        chipEl.classList.remove('bad'); void chipEl.offsetWidth; chipEl.classList.add('bad');
        bks[bi].classList.remove('flash-bad'); void bks[bi].offsetWidth; bks[bi].classList.add('flash-bad');
        flash('r'); sfx('bad');
      }
      selId = null; $$('.chip.sel', pool).forEach(c => c.classList.remove('sel')); armed(false);
    }

    bks.forEach(b => {
      b.onclick = () => { if(selId != null){ const ch = pool.querySelector('[data-id="'+selId+'"]'); if(ch) drop(selId, +b.dataset.b, ch); } };
      b.onkeydown = e => { if(e.key==='Enter'||e.key===' '){ e.preventDefault(); b.click(); } };
    });

    let drag = null, justDragged = false;
    pool.onclick = e => {
      const ch = e.target.closest('.chip'); if(!ch || justDragged) return;
      const id = +ch.dataset.id, was = selId === id;
      $$('.chip.sel', pool).forEach(c => c.classList.remove('sel'));
      selId = was ? null : id; if(!was) ch.classList.add('sel'); armed(!was); sfx('tick');
    };
    pool.addEventListener('pointerdown', e => {
      const ch = e.target.closest('.chip'); if(!ch || e.button > 0) return;
      drag = { ch, id:+ch.dataset.id, sx:e.clientX, sy:e.clientY, moved:false, g:null, ox:0, oy:0 };
      ch.setPointerCapture(e.pointerId);
    });
    pool.addEventListener('pointermove', e => {
      if(!drag) return;
      if(!drag.moved && Math.hypot(e.clientX-drag.sx, e.clientY-drag.sy) > 6){
        drag.moved = true; const r = drag.ch.getBoundingClientRect(); drag.ox = drag.sx - r.left; drag.oy = drag.sy - r.top;
        drag.g = drag.ch.cloneNode(true); drag.g.classList.add('drag-ghost'); drag.g.style.width = r.width+'px';
        document.body.appendChild(drag.g); drag.ch.classList.add('drag-src');
      }
      if(drag.moved){
        drag.g.style.left = (e.clientX - drag.ox)+'px'; drag.g.style.top = (e.clientY - drag.oy)+'px';
        const over = document.elementFromPoint(e.clientX, e.clientY); const b = over && over.closest('.bucket');
        bks.forEach(x => x.classList.toggle('over', x === b));
      }
    });
    const end = e => {
      if(!drag) return; const d = drag; drag = null;
      if(!d.moved) return;
      justDragged = true; setTimeout(() => { justDragged = false; }, 0);
      const over = e && document.elementFromPoint(e.clientX, e.clientY); const b = over && over.closest('.bucket');
      bks.forEach(x => x.classList.remove('over')); d.ch.classList.remove('drag-src');
      if(b){ d.g.remove(); drop(d.id, +b.dataset.b, d.ch); }
      else { d.g.remove(); }
    };
    pool.addEventListener('pointerup', end);
    pool.addEventListener('pointercancel', () => { if(drag){ if(drag.g) drag.g.remove(); drag.ch.classList.remove('drag-src'); drag = null; } });
  }
  menu();
}

function viewOrder(v){
  const sets = (D.games.order||[]).filter(matchBranch);
  if(!sets.length){ v.innerHTML = '<div class="empty">Chưa có bộ sắp xếp.</div>'; return; }
  const menu = () => picker(v, '🔢 Sắp xếp thứ tự', 'Kéo hoặc dùng nút ▲▼ để xếp đúng trình tự', sets, s => starStr(ST.best.order[s.id]||0), play);
  function play(si){
    const set = sets[si]; let tries = 0;
    let ord = shuffle(set.items.map((_,i) => i));
    while(set.items.length > 1 && ord.every((x,i) => x === i)) ord = shuffle(ord);
    v.innerHTML = '<div class="ghud"><div><div class="gtitle">'+esc(set.title)+'</div><div class="gsub">Xếp từ trên xuống dưới</div></div><span class="spacer"></span><span class="hud">Lượt: <span id="oT">0</span></span><button class="btn sm" id="oBack">☰</button></div><div class="olist" id="ol"></div><div class="row" style="margin-top:16px"><button class="btn blue" id="oChk">✔ Kiểm tra</button></div>';
    const ol = $('#ol', v);
    const paint = () => {
      ol.innerHTML = ord.map((ix,p) => '<div class="oitem" data-i="'+ix+'"><span class="pos">'+(p+1)+'</span><span class="tx">'+esc(set.items[ix])+'</span><span class="mv"><button aria-label="Lên" data-up="'+p+'">▲</button><button aria-label="Xuống" data-dn="'+p+'">▼</button></span></div>').join('');
    };
    paint();
    ol.onclick = e => {
      const u = e.target.closest('[data-up]'), d = e.target.closest('[data-dn]');
      if(u){ const p = +u.dataset.up; if(p > 0){ [ord[p-1],ord[p]] = [ord[p],ord[p-1]]; paint(); sfx('tick'); } }
      if(d){ const p = +d.dataset.dn; if(p < ord.length-1){ [ord[p+1],ord[p]] = [ord[p],ord[p+1]]; paint(); sfx('tick'); } }
    };
    let dr = null, resT = 0;
    const onMove = e => {
      if(!dr) return;
      const dy = e.clientY - dr.sy; dr.it.style.transform = 'translateY('+dy+'px) scale(1.02)';
      const els = $$('.oitem', ol), r = dr.it.getBoundingClientRect(), mid = r.top + r.height/2;
      const target = els.findIndex(el => { if(el === dr.it) return false; const b = el.getBoundingClientRect(); return mid > b.top && mid < b.bottom; });
      if(target >= 0){
        const v0 = ord.splice(dr.idx, 1)[0]; ord.splice(target, 0, v0);
        const keepTop = dr.it.getBoundingClientRect().top;
        paint();
        const nit = $$('.oitem', ol)[target]; nit.classList.add('dragging');
        try{ nit.setPointerCapture(e.pointerId); }catch(_){}
        const off = keepTop - nit.getBoundingClientRect().top;
        dr = { it:nit, sy:e.clientY - off, idx:target }; nit.style.transform = 'translateY('+off+'px) scale(1.02)'; sfx('tick');
      }
    };
    const up = () => { if(!dr) return; dr.it.style.transform = ''; dr.it.classList.remove('dragging'); dr = null; };
    const cleanDrag = () => {
      clearTimeout(resT);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('pointercancel', up);
    };
    registerCleanup(cleanDrag);
    ol.addEventListener('pointerdown', e => {
      const it = e.target.closest('.oitem');
      if(!it || e.target.closest('button') || e.button > 0) return;
      dr = { it, sy:e.clientY, idx: $$('.oitem', ol).indexOf(it) };
      try{ it.setPointerCapture(e.pointerId); }catch(_){}
      it.classList.add('dragging');
    });
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', up);
    document.addEventListener('pointercancel', up);
    $('#oBack', v).onclick = () => { cleanDrag(); menu(); };
    $('#oChk', v).onclick = e => {
      tries++; $('#oT', v).textContent = tries;
      const els = $$('.oitem', ol); let ok = 0;
      els.forEach((el,p) => { el.classList.remove('ok','no'); const good = ord[p] === p; el.classList.add(good?'ok':'no'); if(good) ok++; });
      if(ok === ord.length){
        sfx('win'); flash('g');
        const stars = tries === 1 ? 3 : tries === 2 ? 2 : 1;
        ST.best.order[set.id] = Math.max(ST.best.order[set.id]||0, stars);
        if(sets.every(s => ST.best.order[s.id])) award('order');
        if(typeof CFG.onOrderComplete === 'function') CFG.onOrderComplete(set, tries, ST, D);
        addXP(tries === 1 ? 30 : 12, e.currentTarget);
        saveNow();
        resT = setTimeout(() => {
          cleanDrag();
          v.innerHTML = resultCard({ title: tries===1?'Hoàn hảo ngay lần đầu! (+30 XP)':'Đúng trình tự!', stars, big: tries+' lượt', line: esc(set.title) });
          wireRes(v, () => play(si), () => play((si+1)%sets.length), menu);
          confetti();
        }, 500);
      } else { sfx('bad'); flash('r'); toast('🔁', 'Đúng '+ok+'/'+ord.length+' vị trí — sửa các mục màu đỏ.'); }
    };
  }
  menu();
}

function viewMatch(v){
  const sets = (D.games.match||[]).filter(matchBranch);
  if(!sets.length){ v.innerHTML = '<div class="empty">Chưa có bộ lật thẻ.</div>'; return; }
  const menu = () => picker(v, '🔗 Lật thẻ tìm cặp', 'Ghép đúng các cặp tương ứng', sets, s => ST.best.match[s.id] ? '🏆 '+ST.best.match[s.id]+' lượt' : '', play);
  function play(si){
    const set = sets[si];
    const cards = shuffle(set.pairs.flatMap((p,i) => [{ p:i, t:p[0], term:true }, { p:i, t:p[1], term:false }]));
    let open = [], moves = 0, found = 0, lock = false, t0 = 0, timers = [];
    v.innerHTML = '<div class="ghud"><div><div class="gtitle">'+esc(set.title)+'</div><div class="gsub">Tìm '+set.pairs.length+' cặp</div></div><span class="spacer"></span><span class="hud">⏱ <span id="mT">00:00</span></span><span class="hud">🔄 <span id="mM">0</span> lượt</span><span class="hud">💎 <span id="mF">0</span>/'+set.pairs.length+'</span><button class="btn sm" id="mBack">☰</button></div>' +
      '<div class="mgrid" id="mg">'+cards.map((c,i) => '<button class="mc" data-k="'+i+'" aria-label="Thẻ úp số '+(i+1)+'"><span class="mc-in" aria-hidden="true"><span class="mc-f">?</span><span class="mc-b'+(c.term?' term':'')+'">'+esc(c.t)+'</span></span></button>').join('')+'</div>';
    const tick = setInterval(() => { if(t0){ const e = $('#mT', v); if(e) e.textContent = fmtTime((Date.now()-t0)/1000); } }, 500);
    const clearAll = () => { clearInterval(tick); timers.forEach(clearTimeout); timers = []; };
    registerCleanup(clearAll);
    $('#mBack', v).onclick = () => { clearAll(); menu(); };
    $('#mg', v).onclick = e => {
      const b = e.target.closest('.mc'); if(!b || lock || b.classList.contains('up') || b.classList.contains('done')) return;
      if(!t0) t0 = Date.now();
      const cardData = cards[+b.dataset.k];
      b.classList.add('up'); b.setAttribute('aria-label', cardData.t); sfx('flip'); open.push(b);
      if(open.length === 2){
        moves++; $('#mM', v).textContent = moves; lock = true;
        const [a, c] = open, A = cards[+a.dataset.k], C = cards[+c.dataset.k];
        if(A.p === C.p && A.term !== C.term){
          timers.push(setTimeout(() => {
            a.classList.add('done'); c.classList.add('done'); found++; $('#mF', v).textContent = found;
            sfx('ok'); open = []; lock = false;
            if(found === set.pairs.length){
              clearAll();
              const n = set.pairs.length, stars = moves <= n+2 ? 3 : moves <= n*2 ? 2 : 1;
              if(!ST.best.match[set.id] || moves < ST.best.match[set.id]) ST.best.match[set.id] = moves;
              if(moves <= n+2) award('memory');
              addXP(stars === 3 ? 30 : 12, c);
              saveNow();
              timers.push(setTimeout(() => {
                v.innerHTML = resultCard({ title: stars===3?'Trí nhớ siêu đẳng! (+30 XP)':'Tìm đủ cặp!', stars, big: moves+' lượt', line: 'Tối thiểu '+n+' lượt' });
                wireRes(v, () => play(si), () => play((si+1)%sets.length), menu);
                confetti(); sfx('win');
              }, 450));
            }
          }, 350));
        } else {
          timers.push(setTimeout(() => { a.classList.add('miss'); c.classList.add('miss'); sfx('bad'); }, 350));
          timers.push(setTimeout(() => {
            a.classList.remove('up','miss'); c.classList.remove('up','miss');
            a.setAttribute('aria-label', 'Thẻ úp số '+(+a.dataset.k+1));
            c.setAttribute('aria-label', 'Thẻ úp số '+(+c.dataset.k+1));
            open = []; lock = false;
          }, 1000));
        }
      }
    };
  }
  menu();
}

function viewFill(v){
  const list = (D.games.fill||[]).filter(matchBranch);
  if(!list.length){ v.innerHTML = '<div class="empty">Chưa có bài điền khuyết cho phần này.</div>'; return; }
  const N = Math.min(5, list.length);
  function play(){
    const round = shuffle(list).slice(0, N);
    const sents = round.map(f => {
      const ans = [];
      const html = esc(f.t).replace(/\{(.+?)\}/g, (_, a) => { ans.push(a); return '\u0000'+(ans.length-1)+'\u0000'; });
      return { f, ans, html };
    });
    const answers = sents.flatMap(s => s.ans);
    const noise = shuffle((D.games.fillNoise||[]).filter(n => !answers.includes(n))).slice(0, 4);
    const bank = shuffle(answers.concat(noise));
    let focus = null, checked = false; const filled = {};
    v.innerHTML = '<div class="ghud"><div><div class="gtitle">🎯 Điền khuyết</div><div class="gsub">'+N+' câu nguyên văn · '+answers.length+' chỗ trống</div></div><span class="spacer"></span><button class="btn sm gold" id="fNew">🎲 Lượt mới</button></div>' +
      sents.map((s,si) => '<div class="fsent"><span class="fref">'+(s.f.ref||'CÂU '+(si+1))+'</span>'+s.html.replace(/\u0000(\d+)\u0000/g, (_, k) => '<button class="blank" data-s="'+si+'" data-k="'+k+'">&nbsp;</button>')+'</div>').join('') +
      '<div class="bank" id="bank">'+bank.map((w,i) => '<button class="chip" data-w="'+i+'">'+esc(w)+'</button>').join('')+'</div>' +
      '<div class="row" style="margin-top:14px"><button class="btn blue" id="fChk">✔ Kiểm tra</button></div>';

    const blanks = $$('.blank', v);
    const setFocus = b => { blanks.forEach(x => x.classList.toggle('focus', x === b)); focus = b; };
    setFocus(blanks[0]);
    const keyOf = b => b.dataset.s+':'+b.dataset.k;
    v.onclick = e => {
      const b = e.target.closest('.blank');
      if(b && !checked){
        if(filled[keyOf(b)] != null){ const wi = filled[keyOf(b)]; delete filled[keyOf(b)]; $('[data-w="'+wi+'"]', v).classList.remove('used'); b.innerHTML = '&nbsp;'; b.classList.remove('filled'); }
        setFocus(b); sfx('tick'); return;
      }
      const w = e.target.closest('#bank .chip');
      if(w && !checked){
        const tgt = focus && filled[keyOf(focus)] == null ? focus : blanks.find(x => filled[keyOf(x)] == null);
        if(!tgt) return;
        filled[keyOf(tgt)] = +w.dataset.w; w.classList.add('used'); tgt.textContent = bank[+w.dataset.w]; tgt.classList.add('filled'); sfx('flip');
        setFocus(blanks.find(x => filled[keyOf(x)] == null) || null);
      }
    };
    $('#fNew', v).onclick = play;
    $('#fChk', v).onclick = e => {
      if(checked){ play(); return; }
      if(blanks.some(b => filled[keyOf(b)] == null)){ toast('✏️', 'Còn chỗ trống chưa điền.'); return; }
      checked = true; let ok = 0;
      blanks.forEach(b => {
        const want = sents[+b.dataset.s].ans[+b.dataset.k], got = bank[filled[keyOf(b)]];
        if(got === want){ b.classList.add('ok'); ok++; }
        else { b.classList.add('no'); b.insertAdjacentHTML('afterend', '<span class="blank ok" style="min-width:0">'+esc(want)+'</span>'); }
        b.classList.remove('focus');
      });
      const pct = Math.round(ok / blanks.length * 100);
      if(pct > ST.best.fill) ST.best.fill = pct;
      addXP(pct === 100 ? 30 : ok*2, e.currentTarget);
      if(pct === 100){ award('fill'); confetti(); sfx('win'); flash('g'); }
      saveNow();
      toast('🎯', 'Đúng '+ok+'/'+blanks.length+' chỗ trống ('+pct+'%).');
      e.currentTarget.textContent = '↻ Lượt mới';
    };
  }
  play();
}

function viewSpeed(v){
  const poolSrc = (D.games.quiz||[]).filter(matchBranch);
  if(!poolSrc.length){ v.innerHTML = '<div class="empty">Chưa có câu hỏi tốc độ cho phần này.</div>'; return; }
  const DUR = 60;
  function intro(){
    v.innerHTML = '<div class="spd"><div class="bcard result"><h2>⚡ Thử thách tốc độ</h2><p class="line" style="margin-top:8px">'+poolSrc.length+' câu phản xạ nhanh · <b>60 giây</b> · <b>3 mạng</b> ❤️❤️❤️</p><p style="font-size:.86rem;color:var(--ink-2);margin-bottom:14px">Đúng: +10 × hệ số combo (tối đa ×4) và +2 giây. Phím tắt <b>1</b>–<b>4</b>.</p><div class="big" style="font-size:1.3rem">Kỷ lục: '+(ST.best.speed||0)+' điểm</div><br><button class="btn red" id="spGo">▶ BẮT ĐẦU</button></div></div>';
    $('#spGo', v).onclick = start;
  }
  function start(){
    const pool = shuffle(poolSrc); let qi = 0, score = 0, lives = 3, streak = 0, maxStreak = 0, right = 0, total = 0, left = DUR, busy = false, ended = false, stepT = 0;
    const wrongs = [];
    v.innerHTML = '<div class="spd"><div class="spd-top"><div class="tring" id="tr"><b id="tl">60</b></div><div><div class="hearts" id="hs">❤️❤️❤️</div><span class="combo" id="cb">×1</span></div><div class="score-big"><b id="sc">0</b><span>điểm</span></div></div><div class="prog"><i id="pb" style="width:0"></i></div><div class="bcard" id="qc" style="margin-top:16px"></div></div>';
    const tick = setInterval(() => {
      left = Math.max(0, left - .1);
      const tr = $('#tr', v); if(!tr) return;
      tr.style.background = 'conic-gradient('+(left<10?'var(--bad)':'var(--accent)')+' '+Math.min(100,left/DUR*100)+'%,var(--line) 0)';
      $('#tl', v).textContent = Math.ceil(left);
      if(left <= 0) end();
    }, 100);
    const mult = () => Math.min(4, 1 + Math.floor(streak/3));
    function show(){
      if(ended) return;
      if(qi >= pool.length) qi = 0;
      const q = pool[qi];
      const opts = shuffle(q.opts.map((t,i) => ({ t:String(t).replace(/^[A-D]\.\s*/,''), ok: i === (q.a != null ? q.a : q.ans) })));
      q._opts = opts;
      const qc = $('#qc', v); if(!qc) return;
      qc.innerHTML = '<span class="qtab">TỐC ĐỘ</span><div class="qtitle">'+fmtRich(q.q)+'</div><div class="opts">'+opts.map((o,i) => '<button class="opt" data-i="'+i+'"><span class="k">'+(i+1)+'</span><span>'+fmtRich(o.t)+'</span></button>').join('')+'</div>';
      const pb = $('#pb', v); if(pb) pb.style.width = Math.min(100, total / pool.length * 100) + '%';
      busy = false;
    }
    function ans(i){
      if(busy || left <= 0 || ended) return; busy = true; total++;
      const q = pool[qi], opts = q._opts, btns = $$('.opt', v), el = btns[i];
      btns.forEach(b => b.disabled = true);
      if(opts[i].ok){
        right++; streak++; maxStreak = Math.max(maxStreak, streak);
        const m = mult(), gain = 10*m; score += gain; left = Math.min(DUR, left + 2);
        el.classList.add('right'); flash('g'); sfx('ok');
        if(streak >= 10) award('combo10');
        $('#cb', v).textContent = '×' + m + (streak >= 3 ? ' 🔥 ' + streak : '');
      } else {
        lives--; streak = 0; el.classList.add('wrong');
        btns.forEach((b,k) => { if(opts[k].ok) b.classList.add('right'); });
        flash('r'); sfx('bad'); wrongs.push(q);
        $('#cb', v).textContent = '×1';
        $('#hs', v).innerHTML = '❤️'.repeat(Math.max(0,lives)) + '🖤'.repeat(Math.max(0,3-lives));
      }
      $('#sc', v).textContent = score;
      stepT = setTimeout(() => { if(ended) return; if(lives <= 0) end(); else { qi++; show(); } }, opts[i].ok ? 360 : 900);
    }
    $('#qc', v).onclick = e => { const b = e.target.closest('.opt'); if(b) ans(+b.dataset.i); };
    const onKey = e => { if(!isTypingTarget(e.target) && /^[1-4]$/.test(e.key)){ const b = $$('.opt', v)[+e.key-1]; if(b) ans(+e.key-1); } };
    addEventListener('keydown', onKey);
    const stop = () => { clearInterval(tick); clearTimeout(stepT); removeEventListener('keydown', onKey); };
    registerCleanup(stop);
    function end(){
      if(ended) return; ended = true; stop();
      if(score > (ST.best.speed||0)) ST.best.speed = score;
      if(score >= 200) award('speed');
      addXP(lives === 3 && right >= 5 ? 30 : Math.max(5, Math.round(score/15)), $('#sc', v));
      saveNow();
      v.innerHTML = '<div class="spd">'+resultCard({ title: lives<=0?'Hết mạng!':'Hết giờ!', big: score+' điểm', line: right+'/'+total+' đúng · combo dài nhất '+maxStreak })+'</div>';
      wireRes(v, start, start, intro);
      const nb = v.querySelector('[data-r="next"]'); if(nb) nb.remove();
      if(score >= 150){ confetti(); sfx('win'); }
    }
    show();
  }
  intro();
}

/* ================== THI THỬ (chuẩn ma trận đề) ================== */
function sparklineSVG(scores){
  if(!scores.length) return '';
  const w = 320, h = 54, pad = 6;
  const pts = scores.map((s,i) => {
    const x = scores.length === 1 ? w/2 : pad + i * (w - 2*pad) / (scores.length - 1);
    const y = h - pad - (Math.min(10, Math.max(0, s)) / 10) * (h - 2*pad);
    return x.toFixed(1)+','+y.toFixed(1);
  });
  return '<svg class="sparkline" viewBox="0 0 '+w+' '+h+'" aria-label="Biểu đồ tiến bộ 10 lần thi gần nhất"><polyline fill="none" stroke="var(--accent)" stroke-width="2.5" points="'+pts.join(' ')+'"/>' +
    pts.map((p,i) => { const [x,y] = p.split(','); return '<circle cx="'+x+'" cy="'+y+'" r="4" fill="var(--gold)" stroke="var(--ink)" stroke-width="1.5"><title>Lần '+(i+1)+': '+scores[i].toFixed(2)+' đ</title></circle>'; }).join('') + '</svg>';
}

function viewExam(v){
  if(typeof CFG.buildExam !== 'function'){ v.innerHTML = '<div class="empty">Môn này chưa cấu hình đề thi thử.</div>'; return; }
  function renderIntro(){
    const hist = ST.best.exams || [];
    v.innerHTML = '<div class="bcard"><h2>📝 Thi thử Cuối kì I</h2>' +
      '<p style="margin-top:8px;color:var(--ink-2)">'+esc(CFG.examDesc || 'Đề thi thử sinh ngẫu nhiên theo đúng ma trận đề chính thức.')+'</p>' +
      (hist.length ? '<div style="margin-top:16px"><b>Lịch sử '+hist.length+' lần thi gần nhất:</b>'+sparklineSVG(hist.map(e => e.score))+'<p style="font-size:.82rem;color:var(--ink-2)">Gần nhất: <b>'+hist[hist.length-1].score.toFixed(2)+' đ</b> · Cao nhất: <b>'+Math.max(...hist.map(e=>e.score)).toFixed(2)+' đ</b></p></div>' : '') +
      '<div class="row" style="margin-top:18px"><button class="btn blue" id="exStart">▶ Bắt đầu làm bài</button></div></div>';
    $('#exStart', v).onclick = startExam;
  }

  function startExam(){
    const ex = CFG.buildExam(D);
    let left = (ex.minutes || 60) * 60, submitted = false;
    const ans = { mcq:{}, tf:{}, short:{}, essay:{} };

    let html = '<div class="exam-hdr"><div><b>'+esc(ex.title)+'</b><div style="font-size:.78rem;color:var(--ink-2)">'+esc(ex.subtitle||'')+'</div></div><span class="spacer"></span><span class="timer-big" id="exTmr">'+fmtTime(left)+'</span><button class="btn green sm" id="exSub">✔ Nộp bài</button></div><div id="exBody">';
    ex.sections.forEach((sec, si) => {
      html += '<div class="sec-h"><h2>'+esc(sec.title)+'</h2><span class="line"></span><small>'+esc(sec.ptsLabel||'')+'</small></div>';
      sec.items.forEach((it, qi) => {
        const key = si+':'+qi;
        if(it.type === 'mcq'){
          const K = ['A','B','C','D'];
          html += '<div class="bcard exam-q" data-k="'+key+'"><span class="qtab">CÂU '+(qi+1)+'</span><div class="qtitle">'+fmtRich(it.q.q)+'</div>' +
            (it.q.fig?'<div class="fig-box">'+it.q.fig+'</div>':'') +
            '<div class="opts">'+it.q.opts.map((o,oi) => '<button class="opt" data-ex-mcq="'+key+'" data-oi="'+oi+'"><span class="k">'+K[oi]+'</span><span>'+fmtRich(String(o).replace(/^[A-D]\.\s*/,''))+'</span></button>').join('')+'</div><div class="ex-fb" hidden></div></div>';
        } else if(it.type === 'tf'){
          const L = ['a','b','c','d'];
          html += '<div class="bcard exam-q" data-k="'+key+'"><span class="qtab">Đ/S · CÂU '+(qi+1)+'</span><div class="qtitle" style="font-size:1rem">'+esc(it.q.stem)+'</div>' +
            (it.q.fig?'<div class="fig-box">'+it.q.fig+'</div>':'') +
            '<div class="tf-list">'+it.q.items.map((st,ii) => '<div class="tf-item" data-ii="'+ii+'"><div class="tf-row"><div class="tf-txt"><b>'+L[ii]+')</b> '+esc(st.t)+'</div><div class="tf-btns"><button class="tf-btn" data-ex-tf="'+key+'" data-ii="'+ii+'" data-v="true">Đúng</button><button class="tf-btn" data-ex-tf="'+key+'" data-ii="'+ii+'" data-v="false">Sai</button></div></div><div class="tf-why" hidden></div></div>').join('')+'</div></div>';
        } else if(it.type === 'short'){
          html += '<div class="bcard exam-q" data-k="'+key+'"><span class="qtab">TRẢ LỜI NGẮN</span><div class="qtitle">'+esc(it.q.q)+'</div>' +
            '<div class="short-row"><input class="short-inp" id="exS_'+si+'_'+qi+'" data-ex-short="'+key+'" type="text" inputmode="decimal" placeholder="Nhập số" aria-label="Đáp án trả lời ngắn"><span class="short-unit">'+esc(it.q.unit||'')+'</span></div><div class="ex-fb" hidden></div></div>';
        } else if(it.type === 'essay'){
          html += '<div class="bcard exam-q" data-k="'+key+'"><span class="qtab">TỰ LUẬN ('+it.pts.toFixed(2).replace('.',',')+' đ ước lượng)</span><div class="qtitle">'+esc(it.q.q)+'</div>' +
            '<textarea id="exE_'+si+'_'+qi+'" data-ex-essay="'+key+'" style="width:100%;min-height:130px;margin-top:10px;border:2px solid var(--ink);padding:10px;background:var(--surface)" placeholder="Viết ý trả lời của bạn…" aria-label="Bài làm tự luận"></textarea>' +
            '<div class="ex-fb" hidden></div></div>';
        }
      });
    });
    html += '</div><div id="exRes"></div>';
    v.innerHTML = html;

    const tt = setInterval(() => {
      left--; const el = $('#exTmr', v);
      if(el){ el.textContent = fmtTime(left); el.classList.toggle('warn', left <= 120); }
      if(left <= 0) submit(true);
    }, 1000);
    registerCleanup(() => clearInterval(tt));

    v.onclick = e => {
      if(submitted) return;
      const m = e.target.closest('[data-ex-mcq]');
      if(m){
        const k = m.dataset.exMcq, oi = +m.dataset.oi; ans.mcq[k] = oi;
        $$('[data-ex-mcq="'+k+'"]', v).forEach(x => x.classList.toggle('sel', x === m));
      }
      const tf = e.target.closest('[data-ex-tf]');
      if(tf){
        const k = tf.dataset.exTf, ii = +tf.dataset.ii, val = tf.dataset.v === 'true';
        ans.tf[k] = ans.tf[k] || {}; ans.tf[k][ii] = val;
        const row = tf.closest('.tf-item');
        $$('.tf-btn', row).forEach(x => x.classList.toggle('on', x === tf));
      }
    };
    $('#exSub', v).onclick = () => submit(false);

    function submit(auto){
      if(submitted) return;
      if(!auto){
        const hasAny = Object.keys(ans.mcq).length || Object.keys(ans.tf).length || $$('[data-ex-short],[data-ex-essay]', v).some(el => el.value.trim());
        if(!hasAny && !confirm('Bạn chưa trả lời câu nào. Vẫn muốn nộp bài?')) return;
      }
      submitted = true; clearInterval(tt);
      const sb = $('#exSub', v); if(sb){ sb.disabled = true; sb.textContent = '✓ Đã nộp bài'; }
      let tnScore = 0, tnMax = 0, tlEst = 0, tlMax = 0;
      ex.sections.forEach((sec, si) => {
        sec.items.forEach((it, qi) => {
          const key = si+':'+qi, box = $('[data-k="'+key+'"]', v);
          if(it.type === 'mcq'){
            tnMax += it.pts;
            const got = ans.mcq[key], right = got === it.q.ans;
            if(right) tnScore += it.pts;
            $$('.opt', box).forEach((b,oi) => { b.disabled = true; if(oi===it.q.ans) b.classList.add('right'); else if(oi===got && !right) b.classList.add('wrong'); });
            const fb = $('.ex-fb', box); fb.hidden = false;
            fb.innerHTML = '<div class="why-box '+(right?'ok':'no')+'"><b>'+(right?'✓ +'+it.pts+' đ':'✕ 0 đ — Đáp án '+['A','B','C','D'][it.q.ans])+'</b><br>'+fmtRich(it.q.why||'')+'</div>';
          } else if(it.type === 'tf'){
            tnMax += it.pts;
            const per = it.pts / 4, picks = ans.tf[key] || {};
            $$('.tf-item', box).forEach((el,ii) => {
              const want = it.q.items[ii].ans, got = picks[ii], good = got === want;
              if(good) tnScore += per;
              el.classList.add(good?'ok':'no');
              $$('.tf-btn', el).forEach(b => { b.disabled = true; const bv = b.dataset.v === 'true'; if(bv===want) b.classList.add('right'); else if(bv===got && !good) b.classList.add('wrong'); });
              const w = $('.tf-why', el); w.hidden = false; w.innerHTML = '<b>'+(want?'ĐÚNG':'SAI')+':</b> '+esc(it.q.items[ii].why||'');
            });
          } else if(it.type === 'short'){
            tnMax += it.pts;
            const inp = $('[data-ex-short="'+key+'"]', box); inp.disabled = true;
            const val = parseShortInput(inp.value), r = it.q.round != null ? it.q.round : 1, sc = Math.pow(10, r);
            const right = !Number.isNaN(val) && Math.abs(Math.round(val*sc) - Math.round(it.q.ans*sc)) <= Math.round((it.q.tol||0)*sc);
            if(right) tnScore += it.pts;
            const fb = $('.ex-fb', box); fb.hidden = false;
            fb.innerHTML = '<div class="why-box '+(right?'ok':'no')+'"><b>'+(right?'✓ +'+it.pts+' đ':'✕ Đáp số: '+it.q.ans.toFixed(r).replace('.',',')+' '+(it.q.unit||''))+'</b>'+(it.q.steps?'<br>'+esc(it.q.steps.join(' · ')):'')+'</div>';
          } else if(it.type === 'essay'){
            tlMax += it.pts;
            const tx = $('[data-ex-essay="'+key+'"]', box); tx.disabled = true;
            const res = gradeEssayIdeas(it.q, tx.value);
            const hit = res.filter(r => r.hit).length, ratio = res.length ? hit / res.length : 0;
            const est = Math.round(ratio * it.pts * 4) / 4;
            tlEst += est;
            const fb = $('.ex-fb', box); fb.hidden = false;
            fb.innerHTML = '<div class="why-box"><b>Tự luận (ước lượng): '+hit+'/'+res.length+' ý → '+est.toFixed(2).replace('.',',')+'/'+it.pts.toFixed(2).replace('.',',')+' đ</b>' +
              '<div class="ideas" style="margin:8px 0">'+res.map(r => '<div class="idea '+(r.hit?'hit':'miss')+'"><span class="ck">'+(r.hit?'✓':'✕')+'</span><span>'+esc(r.t)+'</span></div>').join('')+'</div>' +
              '<div class="rich" style="margin-top:8px">'+renderBlocks(it.q.model||[],'hl')+'</div></div>';
          }
        });
      });
      const total = Math.round((tnScore + tlEst) * 100) / 100;
      ST.best.exams.push({ ts:Date.now(), score:total, tn:tnScore, tl:tlEst });
      if(ST.best.exams.length > 10) ST.best.exams = ST.best.exams.slice(-10);
      if(total >= 9.0) award('exam9');
      addXP(Math.round(total * 5), $('#exSub', v));
      saveNow();
      $('#exRes', v).innerHTML = '<div class="bcard result" style="margin-top:18px"><h2>Kết quả bài thi thử</h2><div class="big">'+total.toFixed(2).replace('.',',')+' / 10</div><p class="line">Trắc nghiệm: <b>'+tnScore.toFixed(2).replace('.',',')+'/'+tnMax.toFixed(2).replace('.',',')+' đ</b>'+(tlMax?' · Tự luận (ước lượng): <b>'+tlEst.toFixed(2).replace('.',',')+'/'+tlMax.toFixed(2).replace('.',',')+' đ</b>':'')+'</p><button class="btn blue" id="exNew">↻ Làm đề mới</button></div>';
      $('#exNew', v).onclick = startExam;
      $('#exRes', v).scrollIntoView({ behavior: REDUCED?'auto':'smooth', block:'start' });
      if(total >= 8.0){ confetti(120); sfx('win'); }
    }
  }
  renderIntro();
}

/* ================== SHELL & BOOT ================== */
const BUILTIN_VIEWS = {
  'tong-quan': viewOverview,
  'so-tay': viewNotes,
  'the-nho': viewCards,
  'trac-nghiem': viewMCQ,
  'dung-sai': viewTF,
  'tra-loi-ngan': viewShort,
  'tu-luan': viewEssay,
  'phan-loai': viewSort,
  'sap-xep': viewOrder,
  'lat-the': viewMatch,
  'dien-khuyet': viewFill,
  'toc-do': viewSpeed,
  'thi-thu': viewExam
};

function paintModebar(cur){
  const bar = $('#modebar');
  bar.innerHTML = CFG.modes.map(m =>
    '<a class="mtab'+(m.id===cur?' on':'')+'" href="#/'+m.id+'"'+(m.id===cur?' aria-current="page"':'')+'><span class="ic" aria-hidden="true">'+m.ic+'</span>'+esc(m.name)+'</a>'
  ).join('');
  const on = $('.mtab.on', bar);
  if(on) bar.scrollLeft = Math.max(0, on.offsetLeft - bar.clientWidth/2 + on.offsetWidth/2);
}

const safeDec = s => { try{ return decodeURIComponent(s); }catch(e){ return s; } };

function route(){
  runCleanups();
  const parts = (location.hash.replace(/^#\/?/,'') || 'tong-quan').split('/');
  const id = CFG.modes.some(m => m.id === parts[0]) ? parts[0] : 'tong-quan';
  paintModebar(id);
  const app = $('#app');
  app.innerHTML = '';
  const v = document.createElement('div');
  v.className = 'view';
  app.appendChild(v);
  const fn = PLUGINS[id] || BUILTIN_VIEWS[id] || viewOverview;
  fn(v, parts.slice(1).map(safeDec));
  const mObj = CFG.modes.find(m => m.id === id);
  const schName = CFG.school || 'THCS FPT';
  document.title = (mObj ? mObj.name : 'Tổng quan') + ' · ' + CFG.title + ' — ' + schName;
}

function start(cfg){
  CFG = cfg; D = cfg.data; KEY = cfg.storageKey || ('fpt-ontap:' + cfg.code.toLowerCase() + ':v1');
  TOPIC = Object.fromEntries((D.topics||[]).map(t => [t.id, t]));
  loadST();

  const branchesHTML = CFG.branches ? (
    '<div class="branch-bar"><div class="wrap branch-in"><span class="branch-lbl">Phân môn:</span><div class="seg" id="branchSeg" role="group" aria-label="Chọn phân môn">' +
    CFG.branches.map(b => '<button type="button" data-b="'+esc(b.id)+'" class="'+(ST.branch===b.id?'on':'')+'">'+esc(b.name)+'</button>').join('') +
    '</div><span class="branch-note" id="branchNote"></span></div></div>'
  ) : '';

  document.body.innerHTML =
    '<a href="#app" class="skip">Bỏ qua tới nội dung chính</a>' +
    '<header class="lp-nav" aria-label="Thanh điều hướng"><div class="wrap lp-nav-in">' +
      '<a class="lp-brand" href="index.html" aria-label="FPT Ôn Tập — trang chủ"><svg class="lp-logo-svg" viewBox="0 0 168 38" role="img" aria-label="FPT Ôn Tập" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="lpFptGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0651A0"/><stop offset=".26" stop-color="#008DDE"/><stop offset=".52" stop-color="#53B848"/><stop offset=".78" stop-color="#F37124"/><stop offset="1" stop-color="#E11B22"/></linearGradient></defs><text x="0" y="28" font-family="Be Vietnam Pro,Inter,system-ui,sans-serif" font-size="27" font-weight="800" fill="url(#lpFptGrad)">FPT</text><text x="60" y="28" font-family="Be Vietnam Pro,Inter,system-ui,sans-serif" font-size="27" font-weight="700" fill="currentColor">Ôn Tập</text></svg></a>' +
      '<a class="nav-back" href="index.html">← Về trang chọn môn</a>' +
      '<nav class="lp-nav-r" aria-label="Tùy chọn">' +
        '<button type="button" id="themeBtn" aria-pressed="false" title="Chuyển chế độ sáng/tối">🌙<span class="hide-sm">Giao diện</span></button>' +
        '<button type="button" id="sndBtn" aria-pressed="false" title="Bật/tắt âm thanh hiệu ứng">🔇<span class="hide-sm">Âm thanh</span></button>' +
      '</nav>' +
    '</div></header>' +
    '<section class="hero" aria-labelledby="heroH"><div class="hero-grid" aria-hidden="true"></div><div class="hero-svg-bg" id="heroSvgBg" aria-hidden="true"></div>' +
      '<div class="wrap hero-in"><div>' +
        '<div class="crumbs"><a href="index.html">← Về trang chọn môn</a><span class="pill">'+esc(CFG.crumbPill || ((CFG.school || 'THCS FPT') + ' · Khối 9 · Cuối kì I'))+'</span></div>' +
        '<h1 id="heroH">'+esc(CFG.title)+'</h1>' +
        '<p class="lead">'+esc(CFG.lead||'')+'</p>' +
        (CFG.heroCta ? '<div class="hero-cta">'+CFG.heroCta.map((c,i) => '<a class="btn-hero '+(i===0?'primary':'ghost')+'" href="'+c.href+'">'+esc(c.label)+'</a>').join('')+'</div>' : '') +
      '</div><div class="stats" aria-label="Tiến độ học tập">' +
        '<div class="ring" id="mRing" style="--p:0"><div><b id="mPct">0%</b><small>THUỘC BÀI</small></div></div>' +
        '<div class="stat-list">' +
          '<div class="st"><b id="sLearned">0/0</b><span>Thuộc làu</span></div>' +
          '<div class="st"><b id="sStreak">0</b><span>Chuỗi ngày 🔥</span></div>' +
          '<div class="st"><b id="sXp">0</b><span>Điểm XP</span></div>' +
          '<div class="st"><b id="sBadges">0</b><span>Huy hiệu</span></div>' +
          '<div class="lvbar"><i id="lvFill"></i></div>' +
          '<div class="lvtxt"><span id="lvName">Cấp 1</span><span id="lvNext">0/120 XP</span></div>' +
        '</div>' +
      '</div></div>' +
    '</section>' +
    branchesHTML +
    '<nav class="modebar" aria-label="Chế độ học"><div class="wrap modebar-in" id="modebar"></div></nav>' +
    '<main class="wrap" id="app" tabindex="-1"></main>' +
    '<footer class="foot"><div class="wrap foot-in">' +
      '<div><h4>'+esc(CFG.school || 'THCS FPT')+' · '+esc(CFG.title)+'</h4><p>Ôn tập Cuối kì I · Khối 9 · Năm học 2026–2027. Giao diện 100% tiếng Việt, lưu tiến độ ngay trên trình duyệt của bạn.</p></div>' +
      '<div><h4>Điều hướng</h4><ul><li><a href="#/tong-quan">Tổng quan</a></li><li><a href="#/so-tay">Sổ tay kiến thức</a></li><li><a href="index.html">Về trang chọn môn</a></li></ul></div>' +
      '<div><h4>Cài đặt</h4><ul><li><button type="button" id="resetProgBtn" style="color:#FFB4BC;font-weight:700">Đặt lại tiến độ môn này</button></li></ul></div>' +
    '</div><div class="foot-bot">★ FPT Ôn Tập · '+esc(CFG.school || 'THCS FPT')+' Khối 9 · <a href="index.html">Trang chủ</a></div></footer>' +
    '<div class="toast" id="toast" role="status" aria-live="polite"><span class="ti" id="toastI">🏅</span><span id="toastT"></span></div>' +
    '<canvas id="confetti" aria-hidden="true"></canvas><div class="flash" id="flash" aria-hidden="true"></div>';

  // Theme & Dark mode
  setTheme(CFG.theme);
  let savedTheme = null; try{ savedTheme = localStorage.getItem('fpt-ontap:theme'); }catch(e){}
  applyThemeMode(savedTheme);
  $('#themeBtn').onclick = () => {
    const curDark = document.documentElement.getAttribute('data-theme') === 'dark' ||
      (!document.documentElement.hasAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
    const next = curDark ? 'light' : 'dark';
    try{ localStorage.setItem('fpt-ontap:theme', next); }catch(e){}
    applyThemeMode(next);
  };

  // Sound button
  const paintSnd = () => {
    const b = $('#sndBtn');
    b.firstChild.textContent = ST.sound ? '🔊' : '🔇';
    b.setAttribute('aria-pressed', ST.sound ? 'true' : 'false');
  };
  $('#sndBtn').onclick = () => { ST.sound = !ST.sound; saveNow(); paintSnd(); sfx('ok'); };
  paintSnd();

  let updateBranchUI = () => {};
  // Branch switcher
  if(CFG.branches){
    updateBranchUI = () => {
      $$('#branchSeg button').forEach(b => {
        const on = b.dataset.b === ST.branch;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      document.body.dataset.branch = ST.branch || 'all';
      const bObj = CFG.branches.find(b => b.id === ST.branch);
      if(bObj && bObj.theme) setTheme(bObj.theme);
      const bn = $('#branchNote'); if(bn) bn.textContent = bObj && bObj.note ? bObj.note : '';
    };
    updateBranchUI();
    $('#branchSeg').onclick = e => {
      const b = e.target.closest('button[data-b]'); if(!b) return;
      ST.branch = b.dataset.b; saveNow(); updateBranchUI(); route();
    };
  }

  // Global delegated Cloze (.cz) click & Enter/Space reveal for Notes & Flashcards
  if(!global._hubCzWired){
    global._hubCzWired = true;
    document.addEventListener('click', e => {
      const cz = e.target.closest('.cz');
      if(cz){ e.stopPropagation(); toggleCloze(cz); }
    });
    document.addEventListener('keydown', e => {
      const cz = e.target.closest && e.target.closest('.cz');
      if(cz && (e.key === 'Enter' || e.key === ' ')){
        e.preventDefault(); e.stopPropagation(); toggleCloze(cz);
      }
    });
  }

  $('#resetProgBtn').onclick = () => {
    if(!confirm('Xóa toàn bộ tiến độ và XP của môn ' + CFG.title + '?')) return;
    try{
      localStorage.removeItem(KEY);
      Object.keys(localStorage).forEach(k => { if(k.startsWith(KEY + ':draft:')) localStorage.removeItem(k); });
    }catch(e){}
    loadST(); updateBranchUI(); refreshStats(); route(); toast('🔄', 'Đã đặt lại tiến độ.');
  };

  addEventListener('hashchange', route);
  refreshStats();
  route();

  // Seasonal Holiday Layer (Xuân Đinh Mùi 2027 Studio)
  if(!global.FPTTet){
    if(!document.querySelector('script[src*="assets/tet.js"]')){
      const xs = document.createElement('script');
      xs.src = 'assets/tet.js';
      xs.defer = true;
      document.head.appendChild(xs);
    }
  } else if(typeof global.FPTTet.init === 'function') {
    global.FPTTet.init();
  }
}

global.HubEngine = {
  start,
  registerPlugin: (id, fn) => { PLUGINS[id] = fn; },
  registerCleanup,
  setTheme,
  utils: { $, $$, esc, fmtRich, norm, shuffle, plain, fmtTime, fmtMoney, parseShortInput, gradeEssayIdeas, matchBranch, filterTopics, topicObj, srcTagHTML, REDUCED },
  state: { getST: () => ST, getData: () => D, getKey: () => KEY, save, saveNow, boxOf, setBox, markWrong, clearWrong, addXP, award, refreshStats, touchStreak },
  fx: { toast, floatAt, flash, confetti, sfx },
  ui: { renderBlocks, resultCard, wireRes, picker, starStr, route },
  views: BUILTIN_VIEWS
};

})(window);
