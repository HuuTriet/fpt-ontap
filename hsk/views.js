/* =====================================================================
   HSK 3.0 WORKSPACE VIEWS — 8 Interactive Learning Modules
   Overview · Phonetics & Audio · Vocab SM-2 · Hanzi Canvas · Grammar
   5 Learning Games · Graded Lessons Reader · HSK 1–9 Graded Mock Exams
   ===================================================================== */
(function(global){
'use strict';

const C = global.HSKCore;
const { $, $$, esc, shuffle, norm } = C;

/* Helper: generate valid accented Pinyin syllable + tone mark */
const PY_VOWEL_ORDER = ['a','e','o'];
const TONE_MAP = {
  a:['a','ā','á','ǎ','à'], e:['e','ē','é','ě','è'], i:['i','ī','í','ǐ','ì'],
  o:['o','ō','ó','ǒ','ò'], u:['u','ū','ú','ǔ','ù'], ü:['ü','ǖ','ǘ','ǚ','ǜ']
};
function markPinyinTone(syll, tone){
  if (!tone || tone < 1 || tone > 4) return syll;
  let target = -1;
  for (const ch of PY_VOWEL_ORDER) { const idx = syll.indexOf(ch); if (idx >= 0) { target = idx; break; } }
  if (target < 0) {
    // iu / ui -> second vowel takes tone; else first vowel
    if (syll.includes('iu')) target = syll.indexOf('u');
    else if (syll.includes('ui')) target = syll.indexOf('i');
    else {
      for (let i = 0; i < syll.length; i++) if (TONE_MAP[syll[i]]) { target = i; break; }
    }
  }
  if (target < 0) return syll;
  const ch = syll[target];
  return syll.slice(0, target) + (TONE_MAP[ch] ? TONE_MAP[ch][tone] : ch) + syll.slice(target + 1);
}

function formatCellSyll(init, final){
  let s = (init === 'Ø' ? '' : init) + final;
  if (['j','q','x','y'].includes(init)) s = s.replace('ü', 'u');
  if (init === 'y' && (final === 'u' || final === 'i' || final === 'in' || final === 'ing')) {
    if (final === 'u') return 'yu';
    if (final === 'i') return 'yi';
    if (final === 'in') return 'yin';
    if (final === 'ing') return 'ying';
  }
  if (init === 'w' && final === 'u') return 'wu';
  return s;
}

/* ==================== 1. OVERVIEW & HSK 1–9 ROADMAP ==================== */
function levelStats(lvObj, cards){
  const minOrd = lvObj.cumWords - lvObj.words + 1, maxOrd = lvObj.cumWords;
  let touched = 0, mastered = 0;
  for (const [id, v] of Object.entries(cards)) {
    const ord = parseInt(id.slice(5), 10);
    if (ord >= minOrd && ord <= maxOrd) {
      touched++;
      if (v[0] >= 2) mastered++;
    }
  }
  return { touched, mastered };
}

function renderOverview(host){
  const M = global.HSK_META;
  const ST = C.getST();
  const now = Date.now();
  const curWords = C.getLevelWords(ST.lv);
  const dueIds = Object.entries(ST.cards).filter(([,v]) => v[3] <= now).map(([id]) => id);
  const mastered = Object.values(ST.cards).filter(v => v[0] >= 2).length;
  const curDone = curWords.filter(w => (ST.cards[w.id]?.[0] || 0) >= 1).length;
  const wrongCnt = Object.keys(ST.wrong || {}).length;

  // Build 14-day local heatmap ending today
  const days14 = Array.from({ length: 14 }, (_, idx) => {
    const d = new Date(); d.setDate(d.getDate() - (13 - idx));
    const key = d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    const cnt = (ST.dailyLog && ST.dailyLog[key]) || 0;
    const cls = cnt >= 12 ? 'l3' : cnt >= 5 ? 'l2' : cnt > 0 ? 'l1' : '';
    return { key, day: d.getDate() + '/' + (d.getMonth()+1), cnt, cls };
  });

  let pnFilter = '';
  host.innerHTML =
    '<div class="grid-2">' +
      '<div class="card">' +
        '<div class="row" style="justify-content:space-between"><h3>🎯 Nhiệm vụ Ôn tập SM-2 hôm nay</h3><span class="tag new3">HSK '+esc(ST.lv)+'</span></div>' +
        '<p style="margin-top:8px;font-size:.9rem;color:var(--ink-2)">Đang kích hoạt <b>HSK '+esc(ST.lv)+'</b> ('+curWords.length+' từ đã tải · '+curDone+' từ đã chạm). Có <b>'+dueIds.length+'</b> thẻ đến hạn ôn SM-2'+(wrongCnt ? ` · <b style="color:var(--bad)">${wrongCnt}</b> từ trong Sổ hay sai` : '')+'.</p>' +
        '<div class="row" style="margin-top:14px">' +
          '<a class="btn pri" href="#vocab/flash">⚡ Flashcard SM-2</a>' +
          '<a class="btn jade" href="#vocab/dictation">🎧 Nghe gõ Pinyin &amp; Nói</a>' +
          '<a class="btn" href="#phonetics">🎙️ Phát âm Audio</a>' +
          '<a class="btn" href="#hanzi">✍️ Viết Ô Mễ</a>' +
          '<a class="btn" href="#exam">📝 Thi thử HSK '+esc(ST.lv)+'</a>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<div class="row" style="justify-content:space-between"><h3>📅 Biểu đồ Chăm chỉ 14 ngày &amp; Dữ liệu</h3><span class="tag jade">🔥 '+ (ST.streak.days || 0) +' ngày</span></div>' +
        '<div class="heat-grid" title="Hoạt động luyện tập 14 ngày gần nhất">' +
          days14.map(d => `<div class="heat-cell ${d.cls}" title="${esc(d.key)}: ${d.cnt} hoạt động">${esc(d.day)}</div>`).join('') +
        '</div>' +
        '<div style="margin-top:10px;font-size:.82rem;color:var(--ink-2)">Đã nhớ vững: <b>'+mastered+'</b> từ · Chữ viết chuẩn: <b>'+Object.keys(ST.written).length+'</b> · Đồng bộ <b>IndexedDB + LocalStorage</b></div>' +
        '<div class="row" style="margin-top:10px">' +
          '<button class="btn sm" id="ovLoadAll">📦 Tải đủ 11.000 từ</button>' +
          '<button class="btn sm sky" id="ovExp">⬇ Sao lưu JSON</button>' +
          '<label class="btn sm" style="cursor:pointer">⬆ Khôi phục<input type="file" id="ovImp" accept=".json" hidden></label>' +
          '<button class="btn sm" id="ovReset" style="color:var(--bad)">↺ Đặt lại</button>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="sec-head"><h2>Phân cấp Hệ thống HSK 3.0 Đầy đủ (3 Giai đoạn · 9 Cấp độ)</h2><span class="line"></span><small>Chuẩn CTI 2025/2026 &amp; GF0025-2021</small></div>' +
    '<div class="tbl-wrap card" style="padding:0"><table aria-label="Bảng phân cấp chuẩn HSK 3.0"><thead><tr><th>Cấp HSK</th><th>Giai đoạn / CEFR</th><th>Từ vựng &amp; Tiến độ</th><th>Chữ Hán</th><th>Chuẩn GF0025-2021 (Từ / Chữ / Ngữ pháp)</th><th>Thời gian · Điểm đỗ · Trọng tâm</th><th>Chọn học</th></tr></thead><tbody>' +
      M.levels.map(l => {
        const isOn = ST.lv === l.id;
        const { touched, mastered: mst } = levelStats(l, ST.cards);
        const pct = Math.min(100, Math.round(touched / l.words * 100));
        return `<tr style="${isOn?'background:color-mix(in srgb,'+l.color+' 10%,transparent)':''}">` +
          `<td><b style="color:${l.color}">${esc(l.code)}</b></td>` +
          `<td>${esc(l.band)}<br><span class="tag">${esc(l.cefr)}</span></td>` +
          `<td><b>+${l.words.toLocaleString('vi-VN')}</b> (${l.cumWords.toLocaleString('vi-VN')})<div style="font-size:.74rem;color:var(--ink-2)">Đã chạm ${touched} · Vững ${mst} (${pct}%)</div><div class="prog-track"><div class="prog-fill" style="width:${pct}%;background:${l.color}"></div></div></td>` +
          `<td>+${l.chars} (${l.cumChars.toLocaleString('vi-VN')})</td>` +
          `<td>${l.gfWords.toLocaleString('vi-VN')} / ${l.gfChars.toLocaleString('vi-VN')} / ${l.gfGrammar}</td>` +
          `<td style="font-size:.82rem"><b>${l.timeMin} phút</b> · ${l.scoreMax ? ('Đỗ '+l.passScore+'/'+l.scoreMax) : 'Xếp hạng Band 7–8–9'}<br><span style="color:var(--ink-2)">${esc(l.skills)}</span></td>` +
          `<td><button class="btn sm ${isOn?'pri':''}" data-picklv="${l.id}">${isOn?'✓ Đang học':'Chọn cấp'}</button></td>` +
        `</tr>`;
      }).join('') +
    '</tbody></table></div>' +

    '<div class="sec-head"><h2>Danh mục 231 Tên riêng chính thức Phụ lục HSK 3.0</h2><span class="line"></span></div>' +
    '<div class="card">' +
      '<div class="row" style="margin-bottom:10px"><input class="sel" id="pnSearch" style="min-width:260px" placeholder="Tìm tên riêng (Bắc Kinh, Tết Nguyên Đán, Khổng Tử...)"><span id="pnCount" style="font-size:.82rem;color:var(--ink-2)"></span></div>' +
      '<div id="pnList" class="grid-3"></div>' +
    '</div>';

  $$('[data-picklv]', host).forEach(b => b.onclick = () => global.__HSK_SET_LV(b.dataset.picklv));

  $('#ovLoadAll', host).onclick = async (e) => {
    const btn = e.currentTarget; btn.disabled = true; btn.textContent = 'Đang nạp toàn bộ 7 cấp...';
    await Promise.all(['1','2','3','4','5','6','7-9'].map(k => C.ensureLevel(k)));
    btn.textContent = '✓ Đã nạp đủ ' + C.getAllWords().length.toLocaleString('vi-VN') + ' từ!';
    C.toast('Đã nạp đầy đủ cả 11.000 từ vào thanh tìm kiếm nhanh.');
  };

  $('#ovExp', host).onclick = () => {
    const blob = new Blob([JSON.stringify(ST, null, 2)], { type:'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'hsk30-progress-' + C.todayStr() + '.json'; a.click();
  };
  $('#ovImp', host).onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(rd.result);
        Object.assign(ST, d); C.saveStateNow(); C.toast('Đã khôi phục tiến độ!'); renderOverview(host);
      } catch(_) { C.toast('File JSON không hợp lệ.'); }
    };
    rd.readAsText(f);
  };
  $('#ovReset', host).onclick = () => {
    if (!confirm('Xóa toàn bộ tiến độ SM-2, luyện viết và điểm trò chơi?')) return;
    localStorage.removeItem('hsk30:studio:v1'); location.reload();
  };

  function paintPN(){
    const q = norm(pnFilter);
    const items = M.properNouns.filter(p => !q || p[0].includes(pnFilter.trim()) || norm(p[1]+' '+p[2]+' '+p[3]+' '+p[4]).includes(q));
    $('#pnCount', host).textContent = `Hiển thị ${Math.min(items.length, 36)} / ${items.length} mục`;
    $('#pnList', host).innerHTML = items.slice(0, 36).map(p =>
      `<div class="vocab-row"><div><div class="row"><span class="hz" style="font-size:1.3rem;font-weight:900">${esc(p[0])}</span><b>${esc(p[1])}</b><button class="spk-btn" data-say="${esc(p[0])}">🔊</button></div>` +
      `<div style="font-size:.8rem;color:var(--amber);font-weight:700">[${esc(p[2])}] · ${esc(p[4])}</div>` +
      `<div style="font-size:.82rem;color:var(--ink-2)">${esc(p[3] || p[5])}</div></div></div>`
    ).join('');
    $$('[data-say]', $('#pnList', host)).forEach(b => b.onclick = () => C.speak(b.dataset.say));
  }
  $('#pnSearch', host).oninput = e => { pnFilter = e.target.value; paintPN(); };
  paintPN();
}

/* ==================== 2. PHONETICS, 405 PINYIN CHART & TONE LAB ==================== */
function renderPhonetics(host){
  const PH = global.HSK_PHONETICS;
  let tab = 'sounds'; // sounds | chart | tones
  let chartTone = 1;

  function draw(){
    host.innerHTML =
      '<div class="row" style="justify-content:space-between;margin-bottom:14px">' +
        '<div class="seg" id="phSeg">' +
          '<button type="button" data-t="sounds" class="'+(tab==='sounds'?'on':'')+'">🗣️ Thanh mẫu (21) &amp; Vận mẫu (36)</button>' +
          '<button type="button" data-t="chart" class="'+(tab==='chart'?'on':'')+'">🔠 Bảng ghép Pinyin ('+PH.chartRows.reduce((s,[,m])=>s+PH.chartCols.filter(c=>m[c]).length,0)+' ô)</button>' +
          '<button type="button" data-t="tones" class="'+(tab==='tones'?'on':'')+'">〰️ 5 Thanh điệu &amp; Biến điệu</button>' +
          '<button type="button" data-t="pairs" class="'+(tab==='pairs'?'on':'')+'">🎯 Cặp Âm Khó &amp; Ghép 2 Thanh</button>' +
        '</div>' +
      '</div><div id="phBody"></div>';

    $('#phSeg', host).onclick = e => { const b = e.target.closest('[data-t]'); if(b){ tab = b.dataset.t; draw(); } };
    const b = $('#phBody', host);

    if (tab === 'sounds') {
      b.innerHTML =
        '<div class="card" style="background:var(--amber-soft);border-color:color-mix(in srgb,var(--amber) 35%,transparent)">' +
          '<b>💡 Bí quyết Phát âm chuẩn cho người Việt:</b> Chú ý <b>6 cặp âm bật hơi vs không bật hơi</b> (b–p, d–t, g–k, j–q, zh–ch, z–c) và phân biệt rõ 3 nhóm dễ nhầm: <b>j/q/x</b> (mặt lưỡi ép ngạc cứng, KHÔNG cong lưỡi), <b>zh/ch/sh/r</b> (cong đầu lưỡi lên vòm cứng), <b>z/c/s</b> (đầu lưỡi tì chân răng thẳng).' +
        '</div>' +
        '<div class="sec-head"><h2>I. 21 Thanh mẫu (Phụ âm đầu)</h2><span class="line"></span></div>' +
        PH.initials.map(g =>
          `<div class="card" style="margin-bottom:12px"><b style="color:${g.color}">${esc(g.group)}</b><div class="grid-2" style="margin-top:10px">` +
          g.items.map(it =>
            `<div class="vocab-row"><div><div class="row"><b style="font-size:1.3rem;color:${g.color}">${esc(it.py)}</b> <span class="tag">${esc(it.ipa)}</span>` +
            `<span class="tag ${it.asp?'new3':''}">${it.asp?'💨 Bật hơi mạnh':'Không bật hơi'}</span>` +
            `<button class="spk-btn" data-say="${esc(it.ex.split(' ')[0])}">🔊 ${esc(it.ex)}</button></div>` +
            `<p style="font-size:.84rem;color:var(--ink-2);margin-top:5px">${esc(it.tip)}</p></div></div>`
          ).join('') + '</div></div>'
        ).join('') +
        '<div class="sec-head"><h2>II. 36 Vận mẫu &amp; 16 Vần đọc liền (整体认读音节)</h2><span class="line"></span></div>' +
        PH.finals.map(g =>
          `<div class="card" style="margin-bottom:12px"><b>${esc(g.group)}</b><div class="grid-3" style="margin-top:10px">` +
          g.items.map(it => `<div style="padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface-2)"><b style="color:var(--sky);font-size:1rem">${esc(it.py)}</b><div style="font-size:.8rem;color:var(--ink-2);margin-top:3px">${esc(it.tip)}</div></div>`).join('') +
          '</div></div>'
        ).join('') +
        '<div class="card"><b>16 Âm tiết đọc liền (không đánh vần tách thanh–vận):</b> <div class="row" style="margin-top:8px">' +
        PH.wholeSyllables.map(s => `<button class="btn sm" data-saypy="${esc(markPinyinTone(s, 1))}">${esc(markPinyinTone(s, 1))}</button>`).join('') +
        '</div></div>';
      $$('[data-say]', b).forEach(btn => btn.onclick = () => C.speak(btn.dataset.say));
      $$('[data-saypy]', b).forEach(btn => btn.onclick = () => { C.playToneContour(1); C.speak(btn.dataset.saypy); });
    }
    else if (tab === 'chart') {
      b.innerHTML =
        '<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:10px"><div><b>Bấm vào bất kỳ ô âm tiết hợp lệ nào để nghe cách đọc</b><div style="font-size:.8rem;color:var(--ink-2)">Lưu ý: j, q, x, y đi với ü tự động bỏ 2 chấm thành ju, qu, xu, yu.</div></div>' +
          '<div class="seg" id="chTone">' + [1,2,3,4].map(t => `<button type="button" data-ct="${t}" class="${chartTone===t?'on':''}">Thanh ${t} (${['','ˉ','ˊ','ˇ','ˋ'][t]})</button>`).join('') + '</div>' +
        '</div>' +
        '<div class="tbl-wrap"><table style="font-size:.76rem"><thead><tr><th>Thanh \\ Vận</th>' + PH.chartCols.map(c => `<th>${esc(c)}</th>`).join('') + '</tr></thead><tbody>' +
          PH.chartRows.map(([init, map]) =>
            `<tr><th>${esc(init)}</th>` + PH.chartCols.map(col => {
              if (!map[col]) return '<td><span class="py-cell empty">·</span></td>';
              const raw = formatCellSyll(init, col);
              const marked = markPinyinTone(raw, chartTone);
              return `<td><button type="button" class="py-cell" data-cell="${esc(marked)}" data-tr="${chartTone}">${esc(marked)}</button></td>`;
            }).join('') + '</tr>'
          ).join('') +
        '</tbody></table></div></div>';
      $('#chTone', b).onclick = e => { const x = e.target.closest('[data-ct]'); if(x){ chartTone = +x.dataset.ct; draw(); } };
      $$('[data-cell]', b).forEach(btn => btn.onclick = () => {
        C.playToneContour(+btn.dataset.tr);
        C.speak(btn.dataset.cell, { tone: +btn.dataset.tr });
      });
    }
    else if (tab === 'tones') {
      b.innerHTML =
        '<div class="sec-head"><h2>Đồ thị Cao độ 5 Thanh điệu (Nhấn để nghe đường cong cao độ)</h2><span class="line"></span></div>' +
        '<div class="grid-3">' + PH.tones.map(tn =>
          `<div class="tone-box"><div class="row" style="justify-content:space-between"><b style="color:${tn.color}">${esc(tn.label)}</b><button class="spk-btn" data-tplay="${tn.t}">🎵 Nghe cao độ [${esc(tn.pitch)}]</button></div>` +
          `<svg viewBox="0 0 120 84" style="width:100%;height:78px;background:var(--surface-2);border-radius:8px;margin:8px 0">` +
            `<line x1="10" y1="16" x2="110" y2="16" stroke="#CBD5E1" stroke-dasharray="2 2"/>` +
            `<line x1="10" y1="45" x2="110" y2="45" stroke="#CBD5E1" stroke-dasharray="2 2"/>` +
            `<line x1="10" y1="74" x2="110" y2="74" stroke="#CBD5E1" stroke-dasharray="2 2"/>` +
            `<polyline fill="none" stroke="${tn.color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" points="${tn.pts}"/>` +
          `</svg>` +
          `<p style="font-size:.82rem;color:var(--ink-2)">${esc(tn.desc)}</p>` +
          `<div class="row" style="margin-top:8px">` + tn.ex.map(([py, hz, vi]) => `<button class="btn sm" data-exsay="${esc(hz)}" data-extn="${tn.t}"><span class="hz">${esc(hz)}</span> ${esc(py)} (${esc(vi)})</button>`).join('') + `</div></div>`
        ).join('') + '</div>' +
        '<div class="sec-head"><h2>4 Quy tắc Biến điệu Chuẩn Bắc Kinh</h2><span class="line"></span></div>' +
        '<div class="grid-2">' + PH.sandhi.map(r =>
          `<div class="card"><b>${esc(r.title)}</b><p style="font-size:.84rem;color:var(--ink-2);margin:6px 0">${esc(r.desc)}</p>` +
          r.examples.map(([zh, py, vi]) => `<div class="vocab-row" style="margin-top:6px;padding:8px 10px"><div><span class="hz" style="font-size:1.15rem;font-weight:800">${esc(zh)}</span> · <b>${esc(py)}</b><div style="font-size:.78rem;color:var(--ink-2)">${esc(vi)}</div></div><button class="spk-btn" data-say="${esc(zh.split('/')[0].trim())}">🔊</button></div>`).join('') +
          '</div>'
        ).join('') + '</div>';

      $$('[data-tplay]', b).forEach(btn => btn.onclick = () => C.playToneContour(+btn.dataset.tplay));
      $$('[data-exsay]', b).forEach(btn => btn.onclick = () => C.speak(btn.dataset.exsay, { tone:+btn.dataset.extn }));
      $$('[data-say]', b).forEach(btn => btn.onclick = () => C.speak(btn.dataset.say));
    }
    else {
      // Tab 4: Minimal Pairs (Vietnamese Learner Ear Training) + 20 Tone Combos
      const allMp = (PH.minimalPairs || []).flatMap(g => g.items.map(it => it.c ? [it.a, it.b, it.c] : [it.a, it.b]));
      let chalSet = allMp[0] || [['爸','bà','bố'],['怕','pà','sợ']];
      let chalTarget = chalSet[0];
      b.innerHTML =
        '<div class="card" style="margin-bottom:14px;background:var(--sky-soft);border-color:color-mix(in srgb,var(--sky) 30%,transparent)">' +
          '<div class="row" style="justify-content:space-between"><b>🎯 Thử thách Tai nghe Cặp âm Khó (Nghe &amp; đoán đúng chữ vừa phát)</b><button class="btn sm pri" id="mpNew">🎲 Cặp mới</button></div>' +
          '<div id="mpQuizArea" style="margin-top:10px"></div>' +
        '</div>' +
        '<div class="sec-head"><h2>I. Đối chiếu các Cặp Âm Dễ Nhầm cho Người Việt</h2><span class="line"></span></div>' +
        (PH.minimalPairs || []).map(g =>
          `<div class="card" style="margin-bottom:12px"><b>${esc(g.group)}</b><div class="grid-2" style="margin-top:10px">` +
          g.items.map(it => {
            const cols = [it.a, it.b, it.c].filter(Boolean);
            return `<div class="vocab-row"><div><div class="row">${cols.map(x => `<button type="button" class="btn sm" data-say="${esc(x[0])}">🔊 <span class="hz" style="font-size:1.1rem">${esc(x[0])}</span> <b>${esc(x[1])}</b> (${esc(x[2])})</button>`).join('')}</div><div style="font-size:.8rem;color:var(--ink-2);margin-top:6px">💡 ${esc(it.note)}</div></div></div>`;
          }).join('') + `</div></div>`
        ).join('') +
        '<div class="sec-head"><h2>II. 20 Tổ hợp 2 Thanh điệu Liên tiếp trong Từ đôi</h2><span class="line"></span></div>' +
        '<div class="grid-4">' + (PH.toneCombos || []).map((tc, idx) =>
          `<button type="button" class="tone-box" data-tc="${idx}" style="text-align:left;cursor:pointer"><div class="row" style="justify-content:space-between"><span class="tag new3">${esc(tc.p)}</span><span>🔊</span></div><div class="hz" style="font-size:1.6rem;font-weight:900;margin-top:6px">${C.toneColorHz(tc.hz, tc.py.split('(')[0])}</div><div style="font-weight:800;color:var(--sky);font-size:.86rem">${esc(tc.py)}</div><div style="font-size:.8rem;color:var(--ink-2)">${esc(tc.vi)}</div></button>`
        ).join('') + '</div>';

      const paintEarChal = () => {
        chalSet = allMp[Math.floor(Math.random() * allMp.length)];
        chalTarget = chalSet[Math.floor(Math.random() * chalSet.length)];
        const qa = $('#mpQuizArea', b);
        qa.innerHTML = `<div class="row"><button class="spk-btn" id="mpPlay">🔊 Nghe âm bí mật</button>` +
          chalSet.map((x, idx) => `<button type="button" class="btn sm" data-mp="${idx}"><span class="hz">${esc(x[0])}</span> ${esc(x[1])} (${esc(x[2])})</button>`).join('') +
          `<span id="mpMsg" style="font-weight:800;font-size:.86rem"></span></div>`;
        $('#mpPlay', qa).onclick = () => C.speak(chalTarget[0]);
        $$('[data-mp]', qa).forEach(btn => btn.onclick = () => {
          const picked = chalSet[+btn.dataset.mp];
          const ok = picked[0] === chalTarget[0];
          if (ok) C.addXP(6);
          $('#mpMsg', qa).innerHTML = ok ? `<span style="color:var(--ok)">✓ Chuẩn! Chính là ${esc(picked[0])} (${esc(picked[1])})</span>` : `<span style="color:var(--bad)">✕ Đáp án: ${esc(chalTarget[0])} (${esc(chalTarget[1])})</span>`;
        });
      };
      paintEarChal();
      $('#mpNew', b).onclick = () => { paintEarChal(); C.speak(chalTarget[0]); };
      $$('[data-say]', b).forEach(btn => btn.onclick = () => C.speak(btn.dataset.say));
      $$('[data-tc]', b).forEach(btn => btn.onclick = () => {
        const tc = PH.toneCombos[+btn.dataset.tc];
        C.playToneContour(tc.t[0]);
        setTimeout(() => C.playToneContour(tc.t[1]), 340);
        C.speak(tc.hz);
      });
    }
  }
  draw();
}

/* ==================== 3. VOCABULARY, SM-2 & DICTATION/SPEAKING ==================== */
function pickUniqueDistractors(pool, cur, count){
  const seenVi = new Set([cur.vi.split(';')[0].trim()]);
  const out = [];
  for (const cand of shuffle(pool)) {
    if (cand.id === cur.id) continue;
    const v = cand.vi.split(';')[0].trim();
    if (!seenVi.has(v)) {
      seenVi.add(v);
      out.push(cand);
      if (out.length >= count) break;
    }
  }
  return out;
}

function renderVocab(host, arg){
  const ST = C.getST(), M = global.HSK_META;
  let sub = arg === 'flash' ? 'flash' : arg === 'dictation' ? 'dictation' : 'list'; // list | flash | quiz | dictation
  let filterTag = 'all', filterChg = 'all', starOnly = false, wrongOnly = false, qText = '', page = 0;
  let scopeAll = false;
  let fcReverse = false, fcHidePy = false;

  // SM-2 deck state
  let deck = [], dPos = 0, flipped = false;

  function filteredWords(){
    let list = scopeAll ? C.getAllWords() : C.getLevelWords(ST.lv);
    const qq = qText.trim(), qn = norm(qq);
    return list.filter(w => {
      if (filterTag !== 'all' && !w.tags.includes(filterTag)) return false;
      if (filterChg !== 'all' && w.chg !== filterChg) return false;
      if (starOnly && !ST.cards[w.id]?.[6]) return false;
      if (wrongOnly && !(ST.wrong && ST.wrong[w.id])) return false;
      if (qq) {
        if (w.hz.includes(qq) || w.td.includes(qq)) return true;
        if (norm(w.py + ' ' + w.pn + ' ' + w.hv + ' ' + w.vi + ' ' + w.en).includes(qn)) return true;
        return false;
      }
      return true;
    });
  }

  function render(){
    const ws = filteredWords();
    const wrongTotal = Object.keys(ST.wrong || {}).length;
    host.innerHTML =
      '<div class="row" style="justify-content:space-between;margin-bottom:12px">' +
        '<div class="seg" id="vbSeg">' +
          '<button type="button" data-s="list" class="'+(sub==='list'?'on':'')+'">📖 Kho Từ ('+ws.length+')</button>' +
          '<button type="button" data-s="flash" class="'+(sub==='flash'?'on':'')+'">🃏 Flashcard SM-2</button>' +
          '<button type="button" data-s="quiz" class="'+(sub==='quiz'?'on':'')+'">🧠 Quiz 10 câu</button>' +
          '<button type="button" data-s="dictation" class="'+(sub==='dictation'?'on':'')+'">🎧 Nghe gõ &amp; Nói</button>' +
        '</div>' +
        '<div class="row">' +
          '<select class="sel" id="vbTag"><option value="all">Tất cả 22 chủ đề</option>'+Object.entries(M.topics).map(([k,v])=>`<option value="${k}"${filterTag===k?' selected':''}>${esc(v)}</option>`).join('')+'</select>' +
          '<select class="sel" id="vbChg"><option value="all">HSK 3.0 &amp; 2.0</option><option value="new"'+(filterChg==='new'?' selected':'')+'>🆕 Từ MỚI (HSK 3.0)</option><option value="level_up"'+(filterChg==='level_up'?' selected':'')+'>⬆️ Tăng cấp</option><option value="level_down"'+(filterChg==='level_down'?' selected':'')+'>⬇️ Hạ cấp</option><option value="same"'+(filterChg==='same'?' selected':'')+'>✓ Giữ nguyên</option></select>' +
          '<button class="btn sm '+(starOnly?'amber':'')+'" id="vbStar">★ Yêu thích</button>' +
          '<button class="btn sm '+(wrongOnly?'pri':'')+'" id="vbWrong" title="Ôn các từ từng trả lời sai hoặc Quên SM-2">❌ Hay sai ('+wrongTotal+')</button>' +
          '<button class="btn sm sky" id="vbAnki" title="Xuất bộ từ đang lọc ra file TSV nhập vào Anki/Quizlet">⬇ Anki .TSV</button>' +
        '</div>' +
      '</div>' +
      (sub === 'list' ? '<div class="row" style="margin-bottom:12px"><input class="sel" id="vbQ" style="flex:1;min-width:220px" value="'+esc(qText)+'" placeholder="Lọc theo Hán tự, Pinyin (ai4), Hán-Việt, Nghĩa..."><label style="font-size:.82rem;font-weight:700;display:flex;align-items:center;gap:5px"><input type="checkbox" id="vbAll"'+(scopeAll?' checked':'')+'> Gộp mọi cấp đã tải</label></div>' : '') +
      '<div id="vbStage"></div>';

    $('#vbSeg', host).onclick = e => { const b = e.target.closest('[data-s]'); if(b){ sub = b.dataset.s; dPos=0; flipped=false; render(); } };
    $('#vbTag', host).onchange = e => { filterTag = e.target.value; page = 0; dPos = 0; render(); };
    $('#vbChg', host).onchange = e => { filterChg = e.target.value; page = 0; dPos = 0; render(); };
    $('#vbStar', host).onclick = () => { starOnly = !starOnly; page = 0; dPos = 0; render(); };
    $('#vbWrong', host).onclick = () => { wrongOnly = !wrongOnly; page = 0; dPos = 0; render(); };
    $('#vbAnki', host).onclick = () => { C.exportAnkiTSV(ws, `hsk-${ST.lv}-${C.todayStr()}.tsv`); C.toast(`Đã xuất ${ws.length} thẻ ra định dạng Anki TSV!`); };

    const st = $('#vbStage', host);
    if (sub === 'list') {
      $('#vbQ', host).oninput = e => { qText = e.target.value; page = 0; paintList(); };
      $('#vbAll', host).onchange = e => { scopeAll = e.target.checked; page = 0; render(); };
      paintList();
    } else if (sub === 'flash') {
      paintFlash(ws);
    } else if (sub === 'quiz') {
      paintQuickQuiz(ws);
    } else {
      paintDictationSpeaking(ws);
    }

    function migrationBadge(w){
      if (w.chg === 'new') return `<span class="tag new3">Mới 3.0</span>`;
      if (w.chg === 'level_up' && w.h2) return `<span class="tag">↑ HSK 2.0: Cấp ${esc(w.h2)}</span>`;
      if (w.chg === 'level_down' && w.h2) return `<span class="tag jade">↓ HSK 2.0: Cấp ${esc(w.h2)}</span>`;
      return '';
    }

    function paintList(){
      const list = filteredWords();
      const PER = 40, pages = Math.max(1, Math.ceil(list.length / PER));
      page = Math.max(0, Math.min(page, pages - 1));
      const slice = list.slice(page * PER, (page + 1) * PER);
      st.innerHTML =
        (slice.length ? '<div class="grid-2">' + slice.map(w => {
          const cardSt = ST.cards[w.id];
          const isStar = !!(cardSt && cardSt[6]);
          const missCnt = (ST.wrong && ST.wrong[w.id]) || 0;
          const charsBtn = [...w.hz].filter(c => /[\u4e00-\u9fff]/.test(c)).map(c => `<button type="button" class="tag" data-char="${esc(c)}" title="Xem chiết tự & luyện viết ${esc(c)}">${esc(c)}</button>`).join('');
          return `<div class="vocab-row"><div style="flex:1">` +
            `<div class="row"><span class="hz" style="font-size:1.55rem;font-weight:900">${C.toneColorHz(w.hz, w.py)}</span>` +
              (w.td ? `<span class="hz" style="opacity:.55;font-size:1rem">(${esc(w.td)})</span>` : '') +
              `<b style="color:var(--sky)">${esc(w.py)}</b>` +
              `<button class="spk-btn" data-say="${esc(w.hz)}">🔊 Từ</button>` +
              migrationBadge(w) +
              (w.hv ? `<span class="tag hv">${esc(w.hv)}</span>` : '') +
              (cardSt && cardSt[0] > 0 ? `<span class="tag jade">✓ Ôn ${cardSt[0]}×</span>` : '') +
              (missCnt > 0 ? `<span class="tag new3">✕ Sai ${missCnt}×</span>` : '') +
            `</div>` +
            `<div style="margin-top:4px;font-size:.94rem"><b>${esc(w.vi)}</b> <span style="color:var(--ink-3);font-size:.82rem">· ${esc(w.en)}</span></div>` +
            (w.cl ? `<div style="font-size:.78rem;color:var(--jade);font-weight:700;margin-top:2px">Lượng từ: <span class="hz">${esc(w.cl)}</span></div>` : '') +
            (w.exz ? `<div style="margin-top:6px;padding:6px 9px;border-radius:8px;background:var(--surface-2);font-size:.82rem">` +
              `<span class="hz" style="font-weight:700">${esc(w.exz)}</span> <button class="spk-btn" data-say="${esc(w.exz)}" style="padding:1px 7px">🔊</button><br>` +
              `<span style="color:var(--ink-2)">${esc(w.exp)} — ${esc(w.exe)}</span></div>` : '') +
            `<div class="row" style="margin-top:6px"><small style="color:var(--ink-3);font-weight:700">Chữ Hán:</small>${charsBtn}</div>` +
          `</div><button class="btn sm ${isStar?'amber':''}" data-star="${esc(w.id)}" title="Đánh dấu sao">${isStar?'★':'☆'}</button></div>`;
        }).join('') + '</div>' : '<div class="card" style="text-align:center">Không tìm thấy từ phù hợp bộ lọc.</div>') +
        `<div class="row" style="justify-content:center;margin-top:16px"><button class="btn sm" id="pgPrev"${page===0?' disabled':''}>← Trang trước</button><span style="font-size:.84rem;font-weight:800">Trang ${page+1} / ${pages} (${list.length} từ)</span><button class="btn sm" id="pgNext"${page>=pages-1?' disabled':''}>Trang sau →</button></div>`;

      $$('[data-say]', st).forEach(b => b.onclick = () => C.speak(b.dataset.say));
      $$('[data-char]', st).forEach(b => b.onclick = () => C.openCharModal(b.dataset.char));
      $$('[data-star]', st).forEach(b => b.onclick = () => { C.toggleStar(b.dataset.star); paintList(); });
      if ($('#pgPrev', st)) $('#pgPrev', st).onclick = () => { page--; paintList(); scrollTo({ top:0, behavior:'smooth' }); };
      if ($('#pgNext', st)) $('#pgNext', st).onclick = () => { page++; paintList(); scrollTo({ top:0, behavior:'smooth' }); };
    }

    function paintFlash(pool){
      const sig = `${pool.length}:${ST.lv}:${filterTag}:${filterChg}:${scopeAll}:${wrongOnly}:${starOnly}:${qText}`;
      if (!deck.length || deck._sig !== sig) {
        const now = Date.now();
        const due = pool.filter(w => ST.cards[w.id] && ST.cards[w.id][3] <= now);
        const fresh = pool.filter(w => !ST.cards[w.id]);
        const rest = pool.filter(w => ST.cards[w.id] && ST.cards[w.id][3] > now);
        deck = due.concat(shuffle(fresh), rest).slice(0, 30);
        deck._sig = sig;
        dPos = 0; flipped = false;
      }
      if (!deck.length) { st.innerHTML = '<div class="card">Không có thẻ nào khớp bộ lọc.</div>'; return; }
      if (dPos >= deck.length) {
        st.innerHTML = `<div class="card fc-wrap" style="text-align:center"><h2>🎉 Hoàn thành phiên SM-2!</h2><p style="margin:10px 0;color:var(--ink-2)">Bạn đã ôn xong <b>${deck.length}</b> thẻ HSK ${esc(ST.lv)}.</p><button class="btn pri" id="fcNew">↻ Bắt đầu phiên mới</button></div>`;
        $('#fcNew', st).onclick = () => { deck = []; paintFlash(pool); };
        return;
      }
      const w = deck[dPos], cs = ST.cards[w.id] || [0,0,2.5,0,0,0,0];
      const isStar = !!cs[6];
      const dHard = cs[0]===0 ? 1 : cs[0]===1 ? 3 : Math.max(1, Math.round(cs[1]*cs[2]*0.8));
      const dGood = cs[0]===0 ? 1 : cs[0]===1 ? 6 : Math.round(cs[1]*cs[2]);
      const dEasy = cs[0]===0 ? 4 : cs[0]===1 ? 8 : Math.round(cs[1]*cs[2]*1.3);

      const frontBody = !fcReverse
        ? `<div class="fc-big-hz">${C.toneColorHz(w.hz, w.py)}</div>` +
          (w.td ? `<div class="hz" style="font-size:1.1rem;opacity:.6;margin-top:4px">Phồn thể: ${esc(w.td)}</div>` : '')
        : `<div style="font-size:1.45rem;font-weight:900;color:var(--ink)">${esc(w.vi)}</div>` +
          (w.hv ? `<div class="tag hv" style="margin-top:6px">Hán-Việt: ${esc(w.hv)}</div>` : '') +
          (!fcHidePy ? `<div style="margin-top:6px;color:var(--sky);font-weight:700">${esc(w.py)}</div>` : '');

      const front = `<div style="display:flex;justify-content:space-between;align-items:center"><span class="tag">Thẻ ${dPos+1}/${deck.length} · HSK ${esc(w.lv)}</span><div class="row"><button type="button" class="btn sm ${isStar?'amber':''}" id="fcStar" title="Đánh dấu yêu thích">${isStar?'★':'☆'}</button><button type="button" class="spk-btn" id="fcSay">🔊 Nghe phát âm</button></div></div>` +
        `<div style="margin:auto;text-align:center;padding-block:28px">${frontBody}` +
        `<div style="margin-top:12px;font-size:.82rem;color:var(--ink-3);font-weight:700">${fcReverse?'Nhớ mặt chữ Hán · Bấm thẻ hoặc nhấn Space để đối chiếu':'Bấm thẻ hoặc nhấn Space để xem Nghĩa · Pinyin · Hán-Việt · Ví dụ'}</div></div>` +
        `<div style="text-align:center;font-size:.76rem;color:var(--ink-3)">Chuỗi nhớ SM-2: ${cs[0]} lần · EF ${cs[2]}</div>`;
      const back = `<div style="display:flex;justify-content:space-between;align-items:center"><span class="tag new3">${fcHidePy ? 'Đang ẩn Pinyin' : esc(w.py)}</span><div class="row"><button type="button" class="btn sm ${isStar?'amber':''}" id="fcStar" title="Đánh dấu yêu thích">${isStar?'★':'☆'}</button><button type="button" class="spk-btn" id="fcSay">🔊 Đọc Từ &amp; Ví dụ</button></div></div>` +
        `<div style="text-align:center;margin:14px 0"><div class="hz" style="font-size:2.4rem;font-weight:900">${C.toneColorHz(w.hz, w.py)}</div>` +
        (w.hv ? `<div class="tag hv" style="margin-top:4px">Hán-Việt: ${esc(w.hv)}</div>` : '') +
        `<div style="font-size:1.2rem;font-weight:900;margin-top:8px">${esc(w.vi)}</div>` +
        `<div style="font-size:.86rem;color:var(--ink-2)">${esc(w.en)}</div></div>` +
        (w.exz ? `<div style="padding:10px 12px;border-radius:10px;background:var(--surface-2);font-size:.86rem"><div class="hz" style="font-weight:800">${esc(w.exz)}</div>` + (!fcHidePy ? `<div style="color:var(--sky);font-weight:700">${esc(w.exp)}</div>` : '') + `<div style="color:var(--ink-2)">${esc(w.exe)}</div></div>` : '') +
        `<div class="row" style="justify-content:center;margin-top:10px">` + [...w.hz].filter(c=>/[\u4e00-\u9fff]/.test(c)).map(c=>`<button type="button" class="tag" data-char="${esc(c)}">✍️ Viết ${esc(c)}</button>`).join('') + `</div>`;

      st.innerHTML = `<div class="fc-wrap"><div class="row" style="justify-content:center;margin-bottom:10px"><button class="btn sm ${fcReverse?'sky':''}" id="fcRev">⇄ ${fcReverse?'Nghĩa → Chữ Hán':'Chữ Hán → Nghĩa'}</button><button class="btn sm ${fcHidePy?'amber':''}" id="fcHP">👁 ${fcHidePy?'Đang ẩn Pinyin':'Ẩn Pinyin (HSK 3–9)'}</button></div><div class="fc-card" id="fcBox" tabindex="0">${flipped ? back : front}</div>` +
        (flipped ? `<div class="sm2-bar" id="sm2Btns">` +
          `<button class="sm2-btn q0" data-q="0">1 · Quên<small>Ôn lại ngay</small></button>` +
          `<button class="sm2-btn q1" data-q="1">2 · Khó<small>~${dHard} ngày</small></button>` +
          `<button class="sm2-btn q2" data-q="2">3 · Nhớ tốt<small>~${dGood} ngày</small></button>` +
          `<button class="sm2-btn q3" data-q="3">4 · Quá dễ<small>~${dEasy} ngày</small></button></div>` : `<div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="fcFlip">👁 Lật đáp án (Space)</button></div>`) +
      `</div>`;

      $('#fcRev', st).onclick = () => { fcReverse = !fcReverse; paintFlash(pool); };
      $('#fcHP', st).onclick = () => { fcHidePy = !fcHidePy; paintFlash(pool); };
      $('#fcStar', st).onclick = e => { e.stopPropagation(); C.toggleStar(w.id); paintFlash(pool); };
      $('#fcSay', st).onclick = e => { e.stopPropagation(); C.speak(flipped && w.exz ? (w.hz + '。' + w.exz) : w.hz); };
      $('#fcBox', st).onclick = e => { if (e.target.closest('button')) return; flipped = !flipped; paintFlash(pool); };
      if ($('#fcFlip', st)) $('#fcFlip', st).onclick = () => { flipped = true; paintFlash(pool); };
      $$('[data-char]', st).forEach(b => b.onclick = e => { e.stopPropagation(); C.openCharModal(b.dataset.char); });
      const gradePick = q => {
        C.gradeSM2(w.id, q);
        if (q === 0) deck.splice(Math.min(dPos + 3, deck.length), 0, w);
        dPos++; flipped = false; paintFlash(pool);
      };
      if ($('#sm2Btns', st)) $('#sm2Btns', st).onclick = e => {
        const b = e.target.closest('[data-q]'); if (b) gradePick(+b.dataset.q);
      };
      document.onkeydown = e => {
        if (!st.isConnected || !$('#fcBox', st)) { document.onkeydown = null; return; }
        if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
        if (e.code === 'Space') { e.preventDefault(); flipped = !flipped; paintFlash(pool); }
        else if (flipped && ['Digit1','Digit2','Digit3','Digit4'].includes(e.code)) {
          e.preventDefault(); gradePick(+e.code.slice(-1) - 1);
        }
      };
    }

    function paintQuickQuiz(pool){
      if (pool.length < 4) { st.innerHTML = '<div class="card">Cần tối thiểu 4 từ phù hợp bộ lọc để tạo trắc nghiệm.</div>'; return; }
      let dir = 'zh2vi', showPyQ = true; // dir: zh2vi | vi2zh | mix
      let qs = shuffle(pool).slice(0, 10), qi = 0, score = 0;

      function restart(){ qs = shuffle(pool).slice(0, 10); qi = 0; score = 0; showQ(); }
      function showQ(){
        if (qi >= qs.length) {
          st.innerHTML = `<div class="card fc-wrap" style="text-align:center"><h2>Hoàn thành ${score}/${qs.length}!</h2><button class="btn pri" style="margin-top:12px" id="qqAg">↻ Đề khác</button></div>`;
          $('#qqAg', st).onclick = restart;
          return;
        }
        const cur = qs[qi];
        const curDir = dir === 'mix' ? (qi % 2 === 0 ? 'zh2vi' : 'vi2zh') : dir;
        const dists = pickUniqueDistractors(pool, cur, 3);
        const opts = shuffle([cur, ...dists]);
        st.innerHTML = `<div class="card fc-wrap"><div class="row" style="justify-content:space-between;margin-bottom:10px">` +
          `<div class="seg" id="qqDir"><button type="button" data-d="zh2vi" class="${dir==='zh2vi'?'on':''}">中 → Việt</button><button type="button" data-d="vi2zh" class="${dir==='vi2zh'?'on':''}">Việt → 中</button><button type="button" data-d="mix" class="${dir==='mix'?'on':''}">🔀 Trộn</button></div>` +
          `<div class="row"><button type="button" class="btn sm ${showPyQ?'sky':''}" id="qqPyBtn">Pinyin</button><span class="tag">Câu ${qi+1}/${qs.length} · Đúng ${score}</span><button class="spk-btn" id="qqSpk">🔊 Nghe</button></div></div>` +
          (curDir === 'zh2vi'
            ? `<div class="hz" style="font-size:2.8rem;font-weight:900;text-align:center;margin:14px 0">${C.toneColorHz(cur.hz, cur.py)}</div>` +
              (showPyQ ? `<div style="text-align:center;color:var(--sky);font-weight:800;margin-bottom:8px">${esc(cur.py)}</div>` : '')
            : `<div style="font-size:1.35rem;font-weight:900;text-align:center;margin:18px 0">${esc(cur.vi)}</div>` +
              (cur.hv ? `<div style="text-align:center;margin-bottom:8px"><span class="tag hv">Hán-Việt: ${esc(cur.hv)}</span></div>` : '')
          ) +
          `<div class="opt-grid" id="qqOpts">` + opts.map((o, i) =>
            curDir === 'zh2vi'
              ? `<button class="opt" data-id="${esc(o.id)}"><span class="k">${['A','B','C','D'][i]}</span><span>${showPyQ?`<b>${esc(o.py)}</b> — `:''}${esc(o.vi)}</span></button>`
              : `<button class="opt" data-id="${esc(o.id)}"><span class="k">${['A','B','C','D'][i]}</span><span><b class="hz" style="font-size:1.25rem">${esc(o.hz)}</b> ${showPyQ?`<small style="color:var(--sky)">(${esc(o.py)})</small>`:''}</span></button>`
          ).join('') + `</div>` +
          `<div id="qqNx" style="margin-top:12px"></div></div>`;

        $('#qqDir', st).onclick = e => { const b = e.target.closest('[data-d]'); if (b) { dir = b.dataset.d; restart(); } };
        $('#qqPyBtn', st).onclick = () => { showPyQ = !showPyQ; showQ(); };
        $('#qqSpk', st).onclick = () => C.speak(cur.hz, { py: cur.py });
        if (curDir === 'zh2vi') C.speak(cur.hz, { py: cur.py });
        $('#qqOpts', st).onclick = e => {
          const b = e.target.closest('.opt'); if (!b || b.disabled) return;
          $$('.opt', st).forEach(x => { x.disabled = true; if (x.dataset.id === cur.id) x.classList.add('ok'); });
          const ok = b.dataset.id === cur.id;
          C.recordWrong(cur.id, ok);
          if (ok) { score++; C.addXP(8); } else b.classList.add('no');
          $('#qqNx', st).innerHTML = `<button class="btn pri" id="qqGo">${qi===qs.length-1?'Xem kết quả':'Câu tiếp →'}</button>`;
          $('#qqGo', st).onclick = () => { qi++; showQ(); };
        };
      }
      showQ();
    }

    function paintDictationSpeaking(pool){
      if (!pool.length) { st.innerHTML = '<div class="card">Không có từ nào khớp bộ lọc.</div>'; return; }
      const list = shuffle(pool).slice(0, 20);
      let idx = 0, subMode = 'dict', showHintHz = false, typeScope = 'word'; // subMode: dict | hanzi | speak
      let lastRes = null, lastHzRes = null, recBlobUrl = null, recorder = null, mediaStream = null, recChunks = [], isRec = false;

      function stopMedia(){
        try { if (recorder && recorder.state !== 'inactive') recorder.stop(); } catch(_) {}
        if (mediaStream) { mediaStream.getTracks().forEach(t => t.stop()); mediaStream = null; }
        isRec = false;
      }

      function paint(){
        if (!st.isConnected) { stopMedia(); return; }
        const w = list[idx % list.length];
        const SpeechRec = global.SpeechRecognition || global.webkitSpeechRecognition;
        const sentReady = !!(w.exz && w.exe);
        const effScope = typeScope === 'sent' && sentReady ? 'sent' : 'word';
        const targetHz = effScope === 'sent' ? w.exz : w.hz;
        const targetHint = effScope === 'sent' ? w.exe : w.vi.split(';')[0];
        const targetPy = effScope === 'sent' ? w.exp : w.py;

        st.innerHTML = `<div class="card fc-wrap"><div class="row" style="justify-content:space-between;margin-bottom:10px">` +
          `<div class="seg" id="dsMode"><button type="button" data-m="dict" class="${subMode==='dict'?'on':''}">⌨️ Nghe &amp; Gõ Pinyin</button><button type="button" data-m="hanzi" class="${subMode==='hanzi'?'on':''}">✍️ Gõ Chữ Hán (Dịch)</button><button type="button" data-m="speak" class="${subMode==='speak'?'on':''}">🎙️ Luyện Nói</button></div>` +
          `<span class="tag">Từ ${(idx%list.length)+1}/${list.length} · HSK ${esc(w.lv)}</span></div>` +
          (subMode === 'dict'
            ? `<div style="text-align:center;margin:14px 0"><button class="btn pri" id="dsPlay">🔊 Phát Audio chuẩn Bắc Kinh</button> <button class="btn sm" id="dsSlow">🐢 Nghe chậm 0.6×</button> <button class="btn sm ${showHintHz?'amber':''}" id="dsHintHz">👁 ${showHintHz?'Ẩn chữ Hán':'Gợi ý chữ Hán'}</button>` +
              (showHintHz ? `<div class="hz" style="font-size:2.1rem;font-weight:900;margin-top:8px">${esc(w.hz)}</div>` : '') +
              `<div style="margin-top:8px;font-size:.86rem;color:var(--ink-2)">Gợi ý nghĩa: <b>${esc(w.vi.split(';')[0])}</b></div></div>` +
              `<form id="dsForm" class="row" style="justify-content:center"><input class="sel" id="dsInp" style="flex:1;min-width:210px" placeholder="Gõ Pinyin có số thanh (vd: ni3 hao3 hoặc nihao, v=ü)..." autocomplete="off"><button type="submit" class="btn jade">✔ Chấm âm</button><button type="button" class="btn" id="dsNext">Từ tiếp →</button></form>` +
              `<div id="dsFb" style="margin-top:12px"></div>`
            : subMode === 'hanzi'
              ? `<div class="row" style="justify-content:space-between;margin-bottom:10px"><div class="seg" id="hzScope"><button type="button" data-sc="word" class="${effScope==='word'?'on':''}">✏️ Gõ Từ đơn</button><button type="button" data-sc="sent" class="${effScope==='sent'?'on':''}"${sentReady?'':' disabled'}>📝 Dịch Câu mẫu</button></div><button type="button" class="spk-btn" id="hzSpk">🔊 Nghe</button></div>` +
                `<div style="text-align:center;margin:12px 0"><div style="font-size:1.25rem;font-weight:900">${esc(targetHint)}</div>` +
                `<div style="margin-top:6px"><button type="button" class="btn sm ${showHintHz?'sky':''}" id="hzShowPy">👁 ${showHintHz?esc(targetPy):'Xem gợi ý Pinyin'}</button></div></div>` +
                `<form id="hzForm" class="row" style="justify-content:center"><input class="sel hz" id="hzInp" style="flex:1;min-width:210px;font-size:1.2rem" placeholder="Dùng bộ gõ tiếng Trung (Pinyin IME) gõ Hán tự chính xác..." autocomplete="off"><button type="submit" class="btn jade">✔ Kiểm tra</button><button type="button" class="btn" id="hzNext">Tiếp →</button></form>` +
                `<div id="hzFb" style="margin-top:12px"></div>`
              : `<div style="text-align:center;margin:14px 0"><div class="hz" style="font-size:2.6rem;font-weight:900">${C.toneColorHz(w.hz, w.py)}</div><div style="color:var(--sky);font-weight:800">${esc(w.py)}</div><div style="font-size:.9rem;color:var(--ink-2);margin-top:4px">${esc(w.vi)}</div>` +
                `<div class="row" style="justify-content:center;margin-top:12px"><button class="spk-btn" id="spListen">🔊 Nghe mẫu</button>` +
                (SpeechRec ? `<button class="btn pri" id="spSTT">🎙️ Nói &amp; Chấm AI trình duyệt</button>` : '') +
                `<button class="btn jade" id="spMic">${isRec ? '⏹ Dừng ghi âm' : '⏺ Thu âm đối chiếu giọng mình'}</button>` +
                (recBlobUrl ? `<button class="btn sm sky" id="spMe">▶ Nghe giọng của tôi</button>` : '') +
                `<button class="btn sm" id="spNext">Từ tiếp →</button></div></div><div id="spFb" style="margin-top:10px"></div>`
          ) + `</div>`;

        $('#dsMode', st).onclick = e => { const x = e.target.closest('[data-m]'); if(x){ stopMedia(); subMode = x.dataset.m; lastRes = null; lastHzRes = null; showHintHz = false; paint(); } };

        if (subMode === 'dict') {
          const inp = $('#dsInp', st);
          const sayCur = (rate) => C.speak(w.hz, { rate: rate || undefined, py: w.py });
          $('#dsPlay', st).onclick = () => sayCur();
          $('#dsSlow', st).onclick = () => sayCur(0.6);
          $('#dsHintHz', st).onclick = () => { showHintHz = !showHintHz; paint(); };
          $('#dsNext', st).onclick = () => { idx++; lastRes = null; showHintHz = false; paint(); setTimeout(() => { const el=$('#dsInp',st); if(el) el.focus(); }, 40); };
          $('#dsForm', st).onsubmit = e => {
            e.preventDefault();
            const val = inp.value.trim(); if (!val) return;
            lastRes = C.comparePinyin(val, w.py);
            C.recordWrong(w.id, lastRes.allOk);
            if (lastRes.allOk) C.addXP(12);
            paintDiff();
          };
          const paintDiff = () => {
            if (!lastRes) return;
            const chips = lastRes.parts.map(p => `<span class="syl-chip ${p.status}">${p.status==='ok'?'✓':(p.status==='tone'?'⚠ Lệch thanh':'✕')} ${esc(p.target)}</span>`).join(' ');
            $('#dsFb', st).innerHTML = `<div style="padding:12px;border-radius:10px;background:var(--surface-2)"><div class="row">${chips}</div>` +
              `<div style="margin-top:8px"><span class="hz" style="font-size:1.5rem;font-weight:900">${C.toneColorHz(w.hz, w.py)}</span> · <b>${esc(w.py)}</b> <span class="tag hv">${esc(w.hv)}</span></div>` +
              (w.exz ? `<div style="font-size:.82rem;color:var(--ink-2);margin-top:4px">${esc(w.exz)} (${esc(w.exe)})</div>` : '') +
              `<div style="font-size:.78rem;color:var(--ink-3);margin-top:6px">Mẹo: Gõ số 1–5 sau từng âm tiết (vd: xue2xi2) để kiểm tra cả độ chính xác thanh điệu!</div></div>`;
          };
          if (lastRes) paintDiff();
          else setTimeout(() => { if(st.isConnected) sayCur(); }, 120);
        } else if (subMode === 'hanzi') {
          const stripPunct = s => String(s || '').replace(/[\s.,!?;:，。？！；：、“”"'（）()\-]/g, '');
          $('#hzScope', st).onclick = e => { const x = e.target.closest('[data-sc]'); if(x && !x.disabled){ typeScope = x.dataset.sc; lastHzRes = null; paint(); } };
          $('#hzSpk', st).onclick = () => C.speak(targetHz, { py: targetPy });
          $('#hzShowPy', st).onclick = () => { showHintHz = !showHintHz; paint(); };
          $('#hzNext', st).onclick = () => { idx++; lastHzRes = null; showHintHz = false; paint(); setTimeout(() => { const el=$('#hzInp',st); if(el) el.focus(); }, 40); };
          const paintHzFb = () => {
            if (!lastHzRes) return;
            $('#hzFb', st).innerHTML = `<div style="padding:12px;border-radius:10px;background:${lastHzRes.ok?'var(--ok-bg)':'var(--bad-bg)'}"><b>${lastHzRes.ok?'🎉 Chính xác tuyệt đối (+12 XP)!':'✕ Đáp án chuẩn:'}</b> <span class="hz" style="font-size:1.3rem;font-weight:900">${esc(targetHz)}</span> <span style="color:var(--sky);font-weight:700">(${esc(targetPy)})</span></div>`;
          };
          $('#hzForm', st).onsubmit = e => {
            e.preventDefault();
            const val = stripPunct($('#hzInp', st).value);
            if (!val) return;
            const ok = val === stripPunct(targetHz) || (effScope === 'word' && w.td && val === stripPunct(w.td));
            lastHzRes = { ok, val };
            C.recordWrong(w.id, ok);
            if (ok) C.addXP(12);
            paintHzFb();
          };
          if (lastHzRes) paintHzFb();
        } else {
          $('#spListen', st).onclick = () => C.speak(w.hz);
          $('#spNext', st).onclick = () => { stopMedia(); recBlobUrl = null; idx++; paint(); };
          if ($('#spMe', st)) $('#spMe', st).onclick = () => { new Audio(recBlobUrl).play(); };
          if ($('#spSTT', st)) $('#spSTT', st).onclick = () => {
            const sr = new SpeechRec(); sr.lang = 'zh-CN'; sr.interimResults = false; sr.maxAlternatives = 3;
            $('#spFb', st).innerHTML = '<div style="padding:10px;border-radius:8px;background:var(--amber-soft);font-weight:700">🎙️ Đang lắng nghe tiếng Trung... Hãy đọc to rõ chữ trên màn hình!</div>';
            sr.onresult = ev => {
              const alts = [...ev.results[0]].map(a => a.transcript.replace(/[。，、！？\s]/g,''));
              const matched = alts.some(t => t.includes(w.hz) || w.hz.includes(t) && t.length > 0);
              if (matched) C.addXP(15);
              $('#spFb', st).innerHTML = `<div style="padding:10px;border-radius:8px;background:${matched?'var(--ok-bg)':'var(--amber-soft)'}"><b>${matched?'🎉 Tuyệt vời! Nhận diện khớp 100% (+15 XP)!':'🔍 Máy nghe được: “'+esc(alts[0]||'...')+'”'}</b> · Đáp án chuẩn: <b class="hz">${esc(w.hz)}</b> (${esc(w.py)})</div>`;
            };
            sr.onerror = ev => { $('#spFb', st).innerHTML = `<div style="padding:10px;border-radius:8px;background:var(--bad-bg)">Không nhận diện được micro (${esc(ev.error)}). Bạn vẫn có thể dùng nút "Thu âm đối chiếu giọng mình" bên cạnh!</div>`; };
            try { sr.start(); } catch(_) {}
          };
          $('#spMic', st).onclick = async () => {
            if (isRec) { recorder.stop(); isRec = false; return; }
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !global.MediaRecorder) {
              C.toast('Trình duyệt chưa hỗ trợ thu âm trực tiếp MediaRecorder.'); return;
            }
            try {
              mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
              recChunks = [];
              recorder = new MediaRecorder(mediaStream);
              recorder.ondataavailable = ev => { if (ev.data.size) recChunks.push(ev.data); };
              recorder.onstop = () => {
                recBlobUrl = URL.createObjectURL(new Blob(recChunks));
                stopMedia();
                if (st.isConnected) paint();
              };
              recorder.start(); isRec = true; paint();
            } catch(_) {
              C.toast('Chưa được cấp quyền Micro trên trình duyệt.');
            }
          };
        }
      }
      paint();
    }
  }
  render();
}

/* ==================== 4. HANZI WRITER, 3088 CHARS & 214 RADICALS ==================== */
function renderHanzi(host){
  const CHARS = global.HSK_CHARS || [];
  const RADS = global.HSK_RADS || {};
  const ST = C.getST();
  let tab = 'write'; // write | dict | rads | strokes | lookalike
  let chQuery = '', radFilter = 'all', lvType = 'clv'; // clv (Đọc) | wlv (Viết tay)
  const curList = () => CHARS.filter(c => c[6] === ST.lv || ST.lv === '7-9' && c[6] === '7-9');
  let activeChar = (curList()[0] || CHARS[0] || ['爱'])[0];

  function draw(){
    host.innerHTML =
      '<div class="row" style="justify-content:space-between;margin-bottom:12px">' +
        '<div class="seg" id="hzSeg">' +
          '<button type="button" data-t="write" class="'+(tab==='write'?'on':'')+'">✍️ Luyện viết Ô Mễ</button>' +
          '<button type="button" data-t="dict" class="'+(tab==='dict'?'on':'')+'">🀄 Kho 3.088 Chữ</button>' +
          '<button type="button" data-t="rads" class="'+(tab==='rads'?'on':'')+'">🧱 Bộ thủ ('+Object.keys(RADS).length+')</button>' +
          '<button type="button" data-t="strokes" class="'+(tab==='strokes'?'on':'')+'">📏 8 Nét &amp; Bút thuận</button>' +
          '<button type="button" data-t="lookalike" class="'+(tab==='lookalike'?'on':'')+'">🔍 Chữ giống nhau (形近字)</button>' +
        '</div>' +
      '</div><div id="hzBody"></div>';
    $('#hzSeg', host).onclick = e => { const b = e.target.closest('[data-t]'); if(b){ tab = b.dataset.t; draw(); } };
    const b = $('#hzBody', host);

    if (tab === 'write') {
      const lvChars = CHARS.filter(c => c[6] === ST.lv || c[7] === ST.lv);
      const qChars = lvChars.slice(0, 60);
      b.innerHTML =
        '<div class="card" style="margin-bottom:14px">' +
          '<div class="row" style="justify-content:space-between;margin-bottom:10px"><div class="row"><input class="sel" id="wSearch" placeholder="Gõ 1 chữ Hán (爱, 好, 国...)" style="width:200px"><span style="font-size:.84rem;color:var(--ink-2)">Hoặc chọn chữ Hán cấp HSK '+esc(ST.lv)+' (✓ = đã hoàn thành):</span></div>' +
          '<button type="button" class="btn sm sky" id="wPrint">🖨️ In Phiếu Ô Mễ A4 (12 chữ)</button></div>' +
          '<div class="row" id="wQuick" style="max-height:110px;overflow:auto">' +
            qChars.map(c => `<button type="button" class="btn sm ${c[0]===activeChar?'pri':''} ${ST.written[c[0]]?'jade':''}" data-pickc="${esc(c[0])}" style="min-width:40px;font-family:var(--font-zh)">${esc(c[0])}${ST.written[c[0]]?'✓':''}</button>`).join('') +
          '</div>' +
        '</div><div class="card" id="wCanvasHost"></div>';

      $('#wPrint', b).onclick = () => C.openPrintSheet(qChars.slice(0, 12).map(c => c[0]), `HSK ${ST.lv}`);

      $('#wSearch', b).oninput = e => {
        const ch = [...e.target.value.trim()].find(x => /[\u4e00-\u9fff]/.test(x));
        if (ch && ch !== activeChar) { activeChar = ch; C.drawMizigeWidget($('#wCanvasHost', b), activeChar, () => draw()); }
      };
      $('#wQuick', b).onclick = e => {
        const btn = e.target.closest('[data-pickc]');
        if (btn) { activeChar = btn.dataset.pickc; draw(); }
      };
      C.drawMizigeWidget($('#wCanvasHost', b), activeChar, () => draw());
    }
    else if (tab === 'dict') {
      const filtered = CHARS.filter(c => {
        const matchLv = (lvType === 'clv' ? c[6] : c[7]) === ST.lv;
        const matchRad = radFilter === 'all' || c[4] === radFilter;
        const qq = chQuery.trim();
        const matchQ = !qq || c[0] === qq || norm(c[1]+' '+c[2]+' '+c[3]).includes(norm(qq));
        return matchLv && matchRad && matchQ;
      });
      b.innerHTML =
        '<div class="card" style="margin-bottom:12px"><div class="row">' +
          `<select class="sel" id="dcType"><option value="clv"${lvType==='clv'?' selected':''}>Lọc theo Cấp Đọc (HSK ${esc(ST.lv)})</option><option value="wlv"${lvType==='wlv'?' selected':''}>Lọc theo Cấp Viết tay bắt buộc HSK 3.0 (HSK ${esc(ST.lv)})</option></select>` +
          `<input class="sel" id="dcQ" value="${esc(chQuery)}" placeholder="Tìm chữ, pinyin, Hán-Việt...">` +
          (radFilter !== 'all' ? `<button class="btn sm amber" id="dcClrRad">✕ Bỏ lọc bộ ${esc(radFilter)}</button>` : '') +
          `<span style="font-size:.84rem;font-weight:800;color:var(--ink-2)">${filtered.length} chữ Hán</span>` +
        '</div></div>' +
        '<div class="grid-3">' + filtered.slice(0, 60).map(c =>
          `<div class="vocab-row" style="cursor:pointer" data-opench="${esc(c[0])}">` +
            `<div><div class="row"><span class="hz" style="font-size:2rem;font-weight:900">${esc(c[0])}</span><div><b>${esc(c[1])}</b><div style="font-size:.8rem;color:var(--amber);font-weight:700">${esc(c[2])} · ${esc(c[5])} nét · Bộ ${esc(c[4])}</div></div></div>` +
            `<div style="font-size:.84rem;margin-top:4px">${esc(c[3])}</div></div>` +
            `<span class="tag">${c[7]===ST.lv?'Viết '+c[7]:'Đọc '+c[6]}</span>` +
          `</div>`
        ).join('') + '</div>';
      $('#dcType', b).onchange = e => { lvType = e.target.value; draw(); };
      $('#dcQ', b).oninput = e => { chQuery = e.target.value; draw(); };
      if ($('#dcClrRad', b)) $('#dcClrRad', b).onclick = () => { radFilter = 'all'; draw(); };
      $$('[data-opench]', b).forEach(el => el.onclick = () => C.openCharModal(el.dataset.opench));
    }
    else if (tab === 'rads') {
      const entries = Object.entries(RADS);
      b.innerHTML =
        `<div class="card" style="margin-bottom:12px"><input class="sel" id="rdQ" style="min-width:260px" placeholder="Tìm bộ thủ (Thủy, Mộc, Khẩu, Tâm...)"><span style="margin-left:10px;font-size:.84rem;color:var(--ink-2)">Tổng <b>${entries.length}</b> bộ thủ &amp; biến thể bộ thủ (bấm vào bộ để lọc chữ)</span></div>` +
        '<div class="grid-3" id="rdGrid"></div>';
      const paintRad = q => {
        const nq = norm(q);
        const list = entries.filter(([k,v]) => !nq || k.includes(q.trim()) || norm(v[0]+' '+v[1]+' '+v[2]).includes(nq));
        $('#rdGrid', b).innerHTML = list.slice(0, 90).map(([k,v]) =>
          `<div class="vocab-row" style="cursor:pointer" data-pickrad="${esc(k)}"><div><div class="row"><span class="hz" style="font-size:1.85rem;font-weight:900;color:var(--accent)">${esc(k)}</span><b>${esc(v[0])}</b></div>` +
          `<div style="font-size:.84rem;margin-top:3px">${esc(v[1])}</div>` +
          (v[2] ? `<div style="font-size:.78rem;color:var(--ink-2);margin-top:2px">💡 ${esc(v[2])}</div>` : '') +
          `</div></div>`
        ).join('');
        $$('[data-pickrad]', b).forEach(el => el.onclick = () => { radFilter = el.dataset.pickrad; tab = 'dict'; draw(); });
      };
      $('#rdQ', b).oninput = e => paintRad(e.target.value);
      paintRad('');
    }
    else if (tab === 'strokes') {
      b.innerHTML =
        '<div class="grid-2">' +
          '<div class="card"><h3>8 Nét cơ bản trong Chữ Hán (永字八法)</h3><div class="tbl-wrap" style="margin-top:10px"><table><thead><tr><th>Nét</th><th>Tên Tiếng Việt</th><th>Tên Hán</th><th>Chiều viết</th></tr></thead><tbody>' +
          [['丶','Chấm (Điểm)','点 diǎn','Trên xuống phải / trái'],
           ['一','Ngang (Hoành)','横 héng','Trái sang phải'],
           ['丨','Sổ thẳng (Thụ)','竖 shù','Thẳng từ trên xuống dưới'],
           ['丿','Phẩy (Phiệt)','撇 piě','Phải trên xiên xuống trái dưới'],
           ['㇏','Mác (Nạt)','捺 nà','Trái trên xiên xuống phải dưới'],
           ['㇀','Hất (Đề)','提 tí','Trái dưới hất xéo lên phải'],
           ['乛 / 𠃍','Gập (Chiết)','折 zhé','Chuyển hướng tại góc (như 口)'],
           ['亅 / 乚','Móc (Câu)','钩 gōu','Cuối nét hất nhẹ lên móc vào']].map(r => `<tr><td class="hz" style="font-size:1.4rem;font-weight:900">${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('') +
          '</tbody></table></div></div>' +
          '<div class="card"><h3>7 Quy tắc Bút thuận Vàng</h3><ol style="margin:12px 0 0 18px;font-size:.9rem;line-height:1.75">' +
          '<li><b>Ngang trước, Sổ sau:</b> 十 (ngang rồi sổ), 干, 王.</li>' +
          '<li><b>Phẩy trước, Mác sau:</b> 人, 八, 大, 文.</li>' +
          '<li><b>Trên trước, Dưới sau:</b> 三, 言, 高, 意.</li>' +
          '<li><b>Trái trước, Phải sau:</b> 你, 们, 好, 明.</li>' +
          '<li><b>Ngoài trước, Trong sau:</b> 月, 同, 问, 凤.</li>' +
          '<li><b>Vào nhà rồi mới đóng cửa:</b> 国, 日, 回 (nét đáy dưới viết CUỐI CÙNG!).</li>' +
          '<li><b>Giữa trước, Hai bên sau (đối xứng):</b> 小, 水, 永, 办.</li>' +
          '</ol></div>' +
        '</div>';
    }
    else {
      const chClusters = (global.HSK_GRAMMAR && global.HSK_GRAMMAR.confusableHanzi) || [];
      b.innerHTML =
        '<div class="sec-head"><h2>14 Cụm Chữ Hán Gần Giống Dễ Viết Nhầm (形近字) — Bấm chữ để luyện Ô Mễ</h2><span class="line"></span></div>' +
        '<div class="grid-2">' + chClusters.map(cl => {
          const chars = [...cl.group].filter(c => /[\u4e00-\u9fff]/.test(c));
          return `<div class="card"><div class="row">` +
            chars.map(c => `<button type="button" class="btn sm pri" data-opench="${esc(c)}" style="font-family:var(--font-zh);font-size:1.35rem;padding:4px 12px">${esc(c)}</button>`).join('') +
            `</div><p style="margin-top:8px;font-size:.88rem;color:var(--ink-2)">${esc(cl.tip)}</p></div>`;
        }).join('') + '</div>';
      $$('[data-opench]', b).forEach(el => el.onclick = () => C.openCharModal(el.dataset.opench));
    }
  }
  draw();
}

/* ==================== 5. GRAMMAR & SENTENCE BUILDER ==================== */
function renderGrammar(host){
  const GR = global.HSK_GRAMMAR, ST = C.getST();
  let tab = 'rules', showAllLvs = false; // rules | synonyms | build
  let si = 0, picked = [], checked = false;

  function draw(){
    const pts = showAllLvs ? GR.points : GR.points.filter(g => g.lv === ST.lv);
    const syns = GR.confusableWords || [];
    host.innerHTML =
      '<div class="row" style="justify-content:space-between;margin-bottom:12px">' +
        '<div class="seg" id="grSeg">' +
          '<button type="button" data-t="rules" class="'+(tab==='rules'?'on':'')+'">📐 Ngữ pháp Cấp '+esc(ST.lv)+'</button>' +
          '<button type="button" data-t="synonyms" class="'+(tab==='synonyms'?'on':'')+'">⚖️ Phân biệt Từ dễ nhầm ('+syns.length+')</button>' +
          '<button type="button" data-t="build" class="'+(tab==='build'?'on':'')+'">🧱 Luyện Sắp xếp Câu (书写)</button>' +
        '</div>' +
        (tab==='rules' ? `<label style="font-size:.84rem;font-weight:700;display:flex;gap:6px;align-items:center"><input type="checkbox" id="grAll"${showAllLvs?' checked':''}> Hiện trọn bộ HSK 1 → HSK 7–9 (${GR.points.length} chủ điểm)</label>` : '') +
      '</div><div id="grBody"></div>';
    $('#grSeg', host).onclick = e => { const b = e.target.closest('[data-t]'); if(b){ tab = b.dataset.t; draw(); } };
    const b = $('#grBody', host);

    if (tab === 'rules') {
      $('#grAll', host).onchange = e => { showAllLvs = e.target.checked; draw(); };
      b.innerHTML = pts.map(g =>
        `<div class="card"><div class="row" style="justify-content:space-between"><span class="tag new3">HSK ${esc(g.lv)} · ${esc(g.cat)}</span></div>` +
        `<h3 style="margin-top:8px">${esc(g.title)}</h3>` +
        `<div style="margin:8px 0;padding:8px 12px;border-left:4px solid var(--accent);background:var(--surface-2);font-weight:800;font-size:.9rem" class="hz">${esc(g.formula)}</div>` +
        `<p style="font-size:.9rem;white-space:pre-line">${esc(g.explain)}</p>` +
        `<div style="margin:8px 0;padding:8px 12px;border-radius:8px;background:var(--amber-soft);font-size:.84rem"><b>⚠️ Lưu ý bẫy người Việt:</b> ${esc(g.trap)}</div>` +
        g.ex.map(([zh, py, vi]) => {
          const sayTxt = (zh.includes('→') ? zh.split('→').pop() : zh).replace(/\[(?:SAI|ĐÚNG)\]\s*/g, '').trim();
          return `<div class="vocab-row" style="margin-top:6px;padding:8px 10px"><div><div class="hz" style="font-weight:800;font-size:1rem">${esc(zh)}</div><div style="font-size:.82rem;color:var(--sky)">${esc(py)}</div><div style="font-size:.84rem;color:var(--ink-2)">${esc(vi)}</div></div><button class="spk-btn" data-say="${esc(sayTxt)}">🔊</button></div>`;
        }).join('') +
        `</div>`
      ).join('');
      $$('[data-say]', b).forEach(btn => btn.onclick = () => C.speak(btn.dataset.say));
    } else if (tab === 'synonyms') {
      b.innerHTML = syns.map(s =>
        `<div class="card"><div class="row" style="justify-content:space-between"><span class="tag new3">HSK ${esc(s.lv)} · Bẫy Từ dễ nhầm</span></div>` +
        `<h3 style="margin-top:8px" class="hz">${esc(s.title)}</h3>` +
        `<p style="margin:6px 0;font-size:.9rem">${esc(s.rule)}</p>` +
        s.ex.map(([zh, py, vi]) => `<div class="vocab-row" style="margin-top:6px;padding:8px 10px"><div><div class="hz" style="font-weight:800">${esc(zh)}</div><div style="font-size:.8rem;color:var(--sky)">${esc(py)}</div><div style="font-size:.82rem;color:var(--ink-2)">${esc(vi)}</div></div><button class="spk-btn" data-say="${esc(zh.split('·')[0].trim())}">🔊</button></div>`).join('') +
        `</div>`
      ).join('');
      $$('[data-say]', b).forEach(btn => btn.onclick = () => C.speak(btn.dataset.say));
    } else {
      const sents = GR.sentences;
      if (si >= sents.length) si = 0;
      const cur = sents[si];
      const shuf = cur._shuf || (cur._shuf = shuffle(cur.tokens.map((t, i) => ({ t, i }))));
      const used = new Set(picked);
      const builtStr = picked.map(i => cur.tokens[i]).join('');
      const isOk = checked && builtStr === cur.ans;

      b.innerHTML = `<div class="card fc-wrap"><div class="row" style="justify-content:space-between"><span class="tag new3">Câu ${si+1}/${sents.length} · HSK ${esc(cur.lv)}</span><button class="btn sm" id="sbNext">Câu khác →</button></div>` +
        `<p style="margin:10px 0;font-weight:800">Nghĩa gợi ý: <span style="color:var(--accent)">${esc(cur.vi)}</span></p>` +
        `<div class="chip-pool" id="sbPool">${shuf.map(x => `<button type="button" class="wchip${used.has(x.i)?' used':''}" data-ti="${x.i}">${esc(x.t)}</button>`).join('')}</div>` +
        `<div class="built-box hz" style="font-size:1.15rem;font-weight:800;${checked?(isOk?'border-color:var(--ok);background:var(--ok-bg)':'border-color:var(--bad);background:var(--bad-bg)'):''}">${builtStr ? esc(builtStr) : '<span style="font-family:var(--font);font-size:.84rem;color:var(--ink-3)">Chạm các mảnh từ trên để ghép thành câu tiếng Trung đúng trật tự…</span>'}</div>` +
        `<div class="row" style="margin-top:12px"><button class="btn pri" id="sbChk">✔ Kiểm tra</button><button class="btn" id="sbUndo">⌫ Lùi 1 từ</button><button class="btn" id="sbClr">↺ Xếp lại</button><button class="spk-btn" id="sbSay" style="margin-left:auto">🔊 Nghe đáp án</button></div>` +
        (checked ? `<div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:var(--surface-2)"><b style="color:${isOk?'var(--ok)':'var(--bad)'}">${isOk?'✓ Chính xác (+12 XP)!':'✕ Chưa khớp hoàn toàn.'}</b> <div class="hz" style="font-weight:800;margin-top:4px">${esc(cur.ans)}</div><div style="font-size:.82rem;color:var(--sky)">${esc(cur.py)}</div><div style="font-size:.82rem;color:var(--ink-2)">📌 ${esc(cur.rule)}</div></div>` : '') +
      `</div>`;

      $('#sbPool', b).onclick = e => { const x = e.target.closest('.wchip'); if(x && !checked){ picked.push(+x.dataset.ti); draw(); } };
      $('#sbUndo', b).onclick = () => { if(!checked && picked.length){ picked.pop(); draw(); } };
      $('#sbClr', b).onclick = () => { picked = []; checked = false; draw(); };
      $('#sbNext', b).onclick = () => { si = (si + 1) % sents.length; picked = []; checked = false; draw(); };
      $('#sbSay', b).onclick = () => C.speak(cur.ans);
      $('#sbChk', b).onclick = () => {
        if (!picked.length) return;
        checked = true;
        if (builtStr === cur.ans) C.addXP(12);
        draw();
      };
    }
  }
  draw();
}

/* ==================== 6. FIVE INTERACTIVE GAMES ==================== */
function renderGames(host){
  const ST = C.getST();
  let gMode = 'tone'; // tone | alchemy | match | cloze | blitz | shooter | escape

  function draw(){
    host.innerHTML =
      '<div class="row" style="justify-content:space-between;margin-bottom:14px">' +
        '<div class="seg" id="gmSeg">' +
          '<button type="button" data-g="tone" class="'+(gMode==='tone'?'on':'')+'">🎧 1. Thanh điệu</button>' +
          '<button type="button" data-g="alchemy" class="'+(gMode==='alchemy'?'on':'')+'">⚗️ 2. Bộ thủ</button>' +
          '<button type="button" data-g="match" class="'+(gMode==='match'?'on':'')+'">🃏 3. Ghép cặp</button>' +
          '<button type="button" data-g="cloze" class="'+(gMode==='cloze'?'on':'')+'">🎯 4. Điền câu</button>' +
          '<button type="button" data-g="blitz" class="'+(gMode==='blitz'?'on':'')+'">⚡ 5. Blitz 60s</button>' +
          '<button type="button" data-g="shooter" class="'+(gMode==='shooter'?'on':'')+'">🚀 6. Bắn Phi Thuyền</button>' +
          '<button type="button" data-g="escape" class="'+(gMode==='escape'?'on':'')+'">🏃 7. Lẻn Ra Lớp</button>' +
        '</div>' +
        '<span class="tag new3">Cấp: HSK '+esc(ST.lv)+'</span>' +
      '</div><div id="gmBody"></div>';
    $('#gmSeg', host).onclick = e => { const b = e.target.closest('[data-g]'); if(b){ gMode = b.dataset.g; draw(); } };
    const b = $('#gmBody', host);
    if (gMode === 'tone') playToneHunter(b);
    else if (gMode === 'alchemy') playAlchemy(b);
    else if (gMode === 'match') playMatch(b);
    else if (gMode === 'cloze') playCloze(b);
    else if (gMode === 'blitz') playBlitz(b);
    else if (gMode === 'shooter') playShooter(b);
    else playEscape(b);
  }

  function playToneHunter(b){
    const items = global.HSK_PHONETICS.tonePairs[0].items;
    let score = 0, round = 0;
    function nextR(){
      if (!b.isConnected) return;
      const cur = items[Math.floor(Math.random() * items.length)];
      round++;
      b.innerHTML = `<div class="card fc-wrap"><div class="row" style="justify-content:space-between"><span class="tag">Lượt ${round} · Chuỗi đúng: ${score} · Kỷ lục: ${ST.games.toneBest}</span><button class="spk-btn" id="thReplay">🔊 Nghe lại (Cao độ + Giọng)</button></div>` +
        `<div style="text-align:center;margin:18px 0"><div style="font-size:.9rem;color:var(--ink-2)">Âm tiết đang thử thách (chú ý nghe thanh điệu):</div><div class="hz" style="font-size:2.4rem;font-weight:900;margin-top:6px">${esc(cur.hanzi)} · <span style="color:var(--sky)">${esc(cur.vi)}</span></div></div>` +
        `<div class="sm2-bar" id="thBtns">` + [1,2,3,4].map(t => `<button class="btn" data-pt="${t}"><b>Thanh ${t}</b><small>${['','ˉ 55 Ngang','ˊ 35 Lên','ˇ 214 Võng','ˋ 51 Rơi'][t]}</small></button>`).join('') + `</div>` +
        `<div id="thFb" style="margin-top:12px"></div></div>`;
      const fireAudio = () => { C.playToneContour(cur.t); C.speak(cur.hanzi, { tone:cur.t }); };
      $('#thReplay', b).onclick = fireAudio;
      fireAudio();
      $('#thBtns', b).onclick = e => {
        const btn = e.target.closest('[data-pt]'); if (!btn || btn.disabled) return;
        $$('#thBtns button', b).forEach(x => x.disabled = true);
        const pick = +btn.dataset.pt, ok = pick === cur.t;
        if (ok) { score++; ST.games.toneBest = Math.max(ST.games.toneBest, score); C.addXP(10); } else score = 0;
        C.saveState();
        $('#thFb', b).innerHTML = `<div style="padding:10px;border-radius:10px;background:${ok?'var(--ok-bg)':'var(--bad-bg)'}"><b>${ok?'✓ Chính xác!':'✕ Đáp án: Thanh '+cur.t}</b> — ${esc(cur.hanzi)} (<b>${esc(cur.py)}</b>: ${esc(cur.vi)}) <button class="btn sm pri" id="thGo" style="margin-left:10px">Câu tiếp →</button></div>`;
        $('#thGo', b).onclick = nextR;
      };
    }
    nextR();
  }

  function playAlchemy(b){
    const bank = shuffle(global.HSK_GRAMMAR.alchemy);
    let idx = 0, hits = 0;
    function show(){
      if (!b.isConnected) return;
      const cur = bank[idx % bank.length];
      const others = shuffle(bank.filter(x => x.out !== cur.out)).slice(0, 3);
      const opts = shuffle([cur, ...others]);
      b.innerHTML = `<div class="card fc-wrap"><div class="row" style="justify-content:space-between"><span class="tag new3">Chiết tự Ghép Bộ · Đã giải: ${hits}</span><button class="btn sm" id="alSkip">Đổi chữ →</button></div>` +
        `<div style="text-align:center;margin:18px 0"><div style="font-size:.86rem;color:var(--ink-2)">Ghép hai thành phần sau tạo thành chữ Hán nào?</div>` +
          `<div class="row" style="justify-content:center;margin-top:12px;gap:14px">` +
            `<div class="tone-box"><b class="hz" style="font-size:2.4rem">${esc(cur.p1)}</b><div style="font-size:.78rem">${esc(cur.n1)}</div></div>` +
            `<b style="font-size:1.5rem">+</b>` +
            `<div class="tone-box"><b class="hz" style="font-size:2.4rem">${esc(cur.p2)}</b><div style="font-size:.78rem">${esc(cur.n2)}</div></div>` +
          `</div>` +
        `</div>` +
        `<div class="opt-grid" id="alOpts">` + opts.map((o,i) => `<button class="opt" data-out="${esc(o.out)}"><span class="k">${['A','B','C','D'][i]}</span><span class="hz" style="font-size:1.35rem;font-weight:900">${esc(o.out)}</span> <span>${esc(o.py)} [${esc(o.hv)}] — ${esc(o.vi.split('(')[0])}</span></button>`).join('') + `</div>` +
        `<div id="alFb" style="margin-top:12px"></div></div>`;
      $('#alSkip', b).onclick = () => { idx++; show(); };
      $('#alOpts', b).onclick = e => {
        const btn = e.target.closest('.opt'); if(!btn || btn.disabled) return;
        $$('.opt', b).forEach(x => { x.disabled = true; if(x.dataset.out===cur.out) x.classList.add('ok'); });
        const ok = btn.dataset.out === cur.out;
        if(ok){ hits++; ST.games.alchemyOk++; C.addXP(12); C.speak(cur.out); } else btn.classList.add('no');
        $('#alFb', b).innerHTML = `<div style="padding:10px;border-radius:10px;background:${ok?'var(--ok-bg)':'var(--bad-bg)'}"><b>${ok?'🎉 Chuẩn xác!':'✕ Đúng phải là: '+cur.out}</b> — ${esc(cur.vi)} <button class="btn sm pri" id="alNx" style="margin-left:8px">Chữ tiếp →</button></div>`;
        $('#alNx', b).onclick = () => { idx++; show(); };
      };
    }
    show();
  }

  function playMatch(b){
    const pool = C.getLevelWords(ST.lv);
    let pairs = shuffle(pool).slice(0, 6), tiles = [], sel = null, done = 0, sec = 0, tmr = 0;
    function start(){
      clearInterval(tmr);
      pairs = shuffle(pool).slice(0, 6);
      done = 0; sel = null; sec = 0;
      tiles = shuffle([
        ...pairs.map(p => ({ id:p.id, kind:'hz', txt:p.hz, py:p.py })),
        ...pairs.map(p => ({ id:p.id, kind:'vi', txt:p.vi.split(';')[0].slice(0, 42), py:p.py }))
      ]);
      tmr = setInterval(() => {
        if (!b.isConnected) { clearInterval(tmr); return; }
        sec++; const el = $('#mtSec', b); if (el) el.textContent = sec + 's';
      }, 1000);
      paint();
    }
    function paint(){
      b.innerHTML = `<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:12px"><b>Ghép cặp Chữ Hán ↔ Nghĩa (HSK ${esc(ST.lv)})</b><div>⏱ <b id="mtSec">${sec}s</b> · Đã ghép: <b>${done}/6</b> <button class="btn sm" id="mtNew">↻ Bộ mới</button></div></div>` +
        `<div class="match-grid" id="mtGrid">` + tiles.map((t,i) => `<button type="button" class="m-tile${t.done?' done':''}${sel===i?' sel':''}" data-i="${i}"><span class="${t.kind==='hz'?'hz':''}" style="font-size:${t.kind==='hz'?'1.5rem':'.86rem'}">${esc(t.txt)}</span>${t.kind==='hz'&&ST.lv==='1'?`<small style="color:var(--ink-3)">${esc(t.py)}</small>`:''}</button>`).join('') + `</div></div>`;
      $('#mtNew', b).onclick = start;
      $('#mtGrid', b).onclick = e => {
        const el = e.target.closest('.m-tile'); if (!el) return;
        const idx = +el.dataset.i; if (tiles[idx].done) return;
        if (tiles[idx].kind === 'hz') C.speak(tiles[idx].txt);
        if (sel === null) { sel = idx; paint(); return; }
        if (sel === idx) { sel = null; paint(); return; }
        const a = tiles[sel], c = tiles[idx];
        if (a.id === c.id && a.kind !== c.kind) {
          a.done = c.done = true; sel = null; done++; C.addXP(5);
          if (done === 6) { clearInterval(tmr); ST.games.matchBest = ST.games.matchBest ? Math.min(ST.games.matchBest, sec) : sec; C.addXP(20); C.toast(`🏆 Hoàn thành trong ${sec} giây!`); }
          paint();
        } else {
          el.classList.add('bad');
          setTimeout(() => { sel = null; paint(); }, 320);
        }
      };
    }
    start();
  }

  function playCloze(b){
    const pool = C.getLevelWords(ST.lv).filter(w => w.exz && w.exz.includes(w.hz));
    if (!pool.length) { b.innerHTML = '<div class="card">Chưa có câu ví dụ cho cấp này.</div>'; return; }
    let okCnt = 0;
    function next(){
      if (!b.isConnected) return;
      const cur = pool[Math.floor(Math.random() * pool.length)];
      const masked = cur.exz.replace(cur.hz, ' ______ ');
      const opts = shuffle([cur, ...pickUniqueDistractors(pool, cur, 3)]);
      b.innerHTML = `<div class="card fc-wrap"><div class="row" style="justify-content:space-between"><span class="tag">HSK ${esc(ST.lv)} Context Cloze · Đúng: ${okCnt}</span><button class="spk-btn" id="clSpk">🔊 Đọc đáp án</button></div>` +
        `<div class="hz" style="font-size:1.5rem;font-weight:800;margin:16px 0 6px;line-height:1.5">${esc(masked)}</div>` +
        `<div style="font-size:.88rem;color:var(--ink-2)">Gợi ý nghĩa câu: ${esc(cur.exe)}</div>` +
        `<div class="opt-grid" id="clOpts">` + opts.map((o,i) => `<button class="opt" data-id="${esc(o.id)}"><span class="k">${['A','B','C','D'][i]}</span><span class="hz" style="font-size:1.2rem;font-weight:800">${esc(o.hz)}</span> <span>(${esc(o.py)}) — ${esc(o.vi.split(';')[0])}</span></button>`).join('') + `</div>` +
        `<div id="clFb" style="margin-top:12px"></div></div>`;
      $('#clSpk', b).onclick = () => C.speak(cur.exz);
      $('#clOpts', b).onclick = e => {
        const btn = e.target.closest('.opt'); if (!btn || btn.disabled) return;
        $$('.opt', b).forEach(x => { x.disabled = true; if (x.dataset.id === cur.id) x.classList.add('ok'); });
        const ok = btn.dataset.id === cur.id;
        C.recordWrong(cur.id, ok);
        if (ok) { okCnt++; ST.games.clozeOk++; C.addXP(10); } else btn.classList.add('no');
        C.speak(cur.exz);
        $('#clFb', b).innerHTML = `<div style="padding:10px;border-radius:10px;background:${ok?'var(--ok-bg)':'var(--bad-bg)'}"><div class="hz" style="font-weight:800">${esc(cur.exz)}</div><div>${esc(cur.exp)}</div><button class="btn sm pri" style="margin-top:8px" id="clNx">Câu tiếp →</button></div>`;
        $('#clNx', b).onclick = next;
      };
    }
    next();
  }

  function playBlitz(b){
    const pool = C.getLevelWords(ST.lv);
    let left = 60, lives = 3, score = 0, combo = 0, tmr = 0, active = false;
    function intro(){
      b.innerHTML = `<div class="card fc-wrap" style="text-align:center"><h2>⚡ Blitz 60 Giây — Phản xạ HSK ${esc(ST.lv)}</h2><p style="margin:8px 0 14px;color:var(--ink-2)">3 mạng ❤️❤️❤️ · Trả lời đúng cộng +2 giây và nhân combo ×4 · Kỷ lục: <b>${ST.games.blitzBest} đ</b></p><button class="btn pri" id="bzGo">▶ Bắt đầu ngay</button></div>`;
      $('#bzGo', b).onclick = run;
    }
    function run(){
      left = 60; lives = 3; score = 0; combo = 0; active = true;
      tmr = setInterval(() => {
        if (!b.isConnected || !active) { clearInterval(tmr); return; }
        left = Math.max(0, left - 1);
        const tl = $('#bzT', b); if (tl) tl.textContent = left + 's';
        if (left <= 0) finish();
      }, 1000);
      nextQ();
    }
    function nextQ(){
      if (!active || !b.isConnected) return;
      const cur = pool[Math.floor(Math.random() * pool.length)];
      const opts = shuffle([cur, ...pickUniqueDistractors(pool, cur, 3)]);
      b.innerHTML = `<div class="card fc-wrap"><div class="row" style="justify-content:space-between"><span>${'❤️'.repeat(lives)}${'🖤'.repeat(3-lives)}</span><b>⏱ <span id="bzT">${left}s</span></b><span>🔥 Combo ×${Math.min(4,1+Math.floor(combo/3))} · <b>${score} đ</b></span></div>` +
        `<div style="text-align:center;margin:14px 0"><div class="hz" style="font-size:2.5rem;font-weight:900">${esc(cur.hz)}</div><div style="color:var(--sky);font-weight:700">${esc(cur.py)}</div></div>` +
        `<div class="opt-grid" id="bzOpts">` + opts.map((o,i) => `<button class="opt" data-id="${esc(o.id)}"><span class="k">${['1','2','3','4'][i]}</span><span>${esc(o.vi.split(';')[0])}</span></button>`).join('') + `</div></div>`;
      $('#bzOpts', b).onclick = e => {
        const btn = e.target.closest('.opt'); if (!btn || !active) return;
        const ok = btn.dataset.id === cur.id;
        C.recordWrong(cur.id, ok);
        if (ok) { combo++; const m = Math.min(4, 1 + Math.floor(combo/3)); score += 10 * m; left = Math.min(60, left + 2); btn.classList.add('ok'); setTimeout(nextQ, 220); }
        else { lives--; combo = 0; btn.classList.add('no'); if (lives <= 0) finish(); else setTimeout(nextQ, 450); }
      };
    }
    function finish(){
      active = false; clearInterval(tmr);
      if (score > ST.games.blitzBest) ST.games.blitzBest = score;
      C.addXP(Math.max(5, Math.round(score / 8)));
      C.saveStateNow();
      b.innerHTML = `<div class="card fc-wrap" style="text-align:center"><h2>Hết lượt Blitz!</h2><div style="font-size:2.6rem;font-weight:900;color:var(--accent);margin:8px 0">${score} điểm</div><p style="color:var(--ink-2)">Kỷ lục cao nhất: <b>${ST.games.blitzBest} điểm</b></p><button class="btn pri" style="margin-top:12px" id="bzAg">↻ Chơi lại</button></div>`;
      $('#bzAg', b).onclick = run;
    }
    intro();
  }

  function playShooter(b){
    const pool = C.getLevelWords(ST.lv);
    let score = 0, lives = 3, ships = [], raf = 0, lastT = 0, spawnT = 0, paused = false, running = false, showHint = true;
    const stripPy = s => String(s || '').split('/')[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9üv]/g, '').replace(/v/g, 'ü');

    function stop(){ running = false; if (raf) cancelAnimationFrame(raf); }
    function intro(){
      stop();
      b.innerHTML = `<div class="card fc-wrap" style="text-align:center"><h2>🚀 Bắn Phi Thuyền — Gõ Pinyin HSK ${esc(ST.lv)}</h2><p style="margin:8px 0 14px;color:var(--ink-2)">Chữ Hán rơi từ bầu trời — gõ nhanh <b>Pinyin</b> (không cần dấu thanh) rồi <b>Enter</b> hoặc gõ khớp tự động để bắn hạ trước khi chạm vạch đỏ! Kỷ lục: <b>${ST.games.shooterBest} đ</b></p><button class="btn pri" id="shGo">▶ Cất cánh ngay</button></div>`;
      $('#shGo', b).onclick = start;
    }
    function start(){
      score = 0; lives = 3; ships = []; paused = false; running = true; lastT = performance.now(); spawnT = 0;
      b.innerHTML = `<div class="card fc-wrap"><div class="row" style="justify-content:space-between"><span id="shLives">❤️❤️❤️</span><b>Điểm: <span id="shSc">0</span> (Kỷ lục ${ST.games.shooterBest})</b><div class="row"><button class="btn sm" id="shPy">${showHint?'🙈 Ẩn Pinyin':'👁 Hiện Pinyin'}</button><button class="btn sm" id="shPause">⏸</button></div></div>` +
        `<div class="shooter-arena" id="shArena"></div>` +
        `<form id="shForm" class="row"><input class="sel" id="shInp" style="flex:1;font-size:1.05rem" placeholder="Gõ Pinyin tàu đang rơi (vd: ai, baobao, xuexi)..." autocomplete="off"><button class="btn pri" type="submit">🔥 Bắn</button></form></div>`;
      const inp = $('#shInp', b); inp.focus();
      $('#shPy', b).onclick = () => { showHint = !showHint; $('#shPy', b).textContent = showHint ? '🙈 Ẩn Pinyin' : '👁 Hiện Pinyin'; };
      $('#shPause', b).onclick = () => { paused = !paused; $('#shPause', b).textContent = paused ? '▶' : '⏸'; if (!paused) { lastT = performance.now(); raf = requestAnimationFrame(tick); inp.focus(); } };
      const shootWord = val => {
        const clean = stripPy(val); if (!clean) return false;
        const idx = ships.findIndex(s => s.key === clean || s.key.replace(/[1-5]/g, '') === clean);
        if (idx >= 0) {
          const hit = ships.splice(idx, 1)[0];
          C.speak(hit.w.hz, { py: hit.w.py });
          score += 15; C.addXP(4);
          $('#shSc', b).textContent = score;
          inp.value = '';
          return true;
        }
        return false;
      };
      inp.oninput = () => shootWord(inp.value);
      $('#shForm', b).onsubmit = e => { e.preventDefault(); if (!shootWord(inp.value)) { inp.value = ''; } };

      function spawn(){
        const w = pool[Math.floor(Math.random() * pool.length)];
        const key = stripPy(w.pn || w.py).replace(/[1-5]/g, '');
        ships.push({ w, key, x: 14 + Math.random() * 72, y: 6, speed: 24 + Math.min(35, score * 0.15) });
      }
      function tick(now){
        if (!b.isConnected || !running) { stop(); return; }
        if (paused) return;
        const dt = Math.min(0.06, (now - lastT) / 1000); lastT = now;
        spawnT -= dt;
        if (spawnT <= 0 && ships.length < 4) { spawn(); spawnT = Math.max(1.5, 3.0 - score * 0.006); }
        const arena = $('#shArena', b); if (!arena) { stop(); return; }
        for (let i = ships.length - 1; i >= 0; i--) {
          ships[i].y += ships[i].speed * dt;
          if (ships[i].y >= 305) {
            const missed = ships.splice(i, 1)[0];
            C.recordWrong(missed.w.id, false);
            lives--;
            $('#shLives', b).textContent = '❤️'.repeat(Math.max(0, lives)) + '🖤'.repeat(Math.max(0, 3 - lives));
            if (lives <= 0) { endGame(); return; }
          }
        }
        arena.innerHTML = ships.map(s =>
          `<div class="sh-ship" style="left:${s.x}%;top:${Math.round(s.y)}px"><div class="hz">${esc(s.w.hz)}</div><small>${esc(s.w.vi.split(';')[0].slice(0, 24))}${showHint?' · '+esc(s.w.py):''}</small></div>`
        ).join('');
        raf = requestAnimationFrame(tick);
      }
      spawn();
      raf = requestAnimationFrame(tick);
    }
    function endGame(){
      stop();
      if (score > ST.games.shooterBest) ST.games.shooterBest = score;
      C.saveStateNow();
      b.innerHTML = `<div class="card fc-wrap" style="text-align:center"><h2>Kết thúc Bắn Phi Thuyền!</h2><div style="font-size:2.4rem;font-weight:900;color:var(--accent);margin:8px 0">${score} điểm</div><p style="color:var(--ink-2)">Kỷ lục: <b>${ST.games.shooterBest} điểm</b></p><button class="btn pri" style="margin-top:12px" id="shRe">↻ Chơi lại</button></div>`;
      $('#shRe', b).onclick = start;
    }
    intro();
  }

  function playEscape(b){
    const pool = C.getLevelWords(ST.lv);
    let dist = 0, lives = 3, rounds = 0, watching = false, quizActive = false, tmr = 0, qTmr = 0;
    function clearTimers(){ clearInterval(tmr); clearInterval(qTmr); }
    function intro(){
      clearTimers();
      b.innerHTML = `<div class="card fc-wrap" style="text-align:center"><h2>🏃‍♂️ Lẻn Ra Khỏi Lớp — HSK ${esc(ST.lv)} Quiz</h2><p style="margin:8px 0 14px;color:var(--ink-2)">Bấm liên tục <b>"🏃 Lẻn ra cửa"</b> khi thầy cô đang quay lưng viết bảng. Mỗi khi thầy cô bất ngờ quay lại hỏi 1 từ vựng, hãy trả lời đúng trong 5 giây để không bị phạt lui bàn! Kỷ lục thoát lớp: <b>${ST.games.escapeBest} lần</b></p><button class="btn pri" id="esGo">🚪 Vào lớp ngay</button></div>`;
      $('#esGo', b).onclick = start;
    }
    function start(){
      dist = 0; lives = 3; rounds = 0; watching = false; quizActive = false;
      paintStage();
      clearTimers();
      tmr = setInterval(() => {
        if (!b.isConnected) { clearTimers(); return; }
        if (!quizActive && Math.random() < 0.28) triggerQuiz();
      }, 1000);
    }
    function paintStage(){
      b.innerHTML = `<div class="card fc-wrap"><div class="row" style="justify-content:space-between"><span>${'❤️'.repeat(lives)}${'🖤'.repeat(3-lives)}</span><b>Tiến độ ra cửa: <span id="esPct">${dist}%</span></b><span>🏆 Đã trốn thoát: ${ST.games.escapeBest} lần</span></div>` +
        `<div class="esc-stage"><div style="display:flex;justify-content:space-between;font-size:1.3rem;font-weight:800"><span>🧑‍🏫 ${watching?'👀 Thầy quay lại kiểm tra!':'✍️ Thầy đang quay lưng viết bảng...'}</span><span>🚪 Cửa lớp</span></div>` +
        `<div class="esc-track"><div class="esc-fill" id="esBar" style="width:${dist}%"></div></div>` +
        `<div class="row" style="justify-content:center"><button class="btn pri" id="esRun"${quizActive?' disabled':''}>🏃‍♂️ Lẻn ra cửa (+12%)</button></div></div><div id="esQz"></div></div>`;
      $('#esRun', b).onclick = () => {
        if (quizActive) return;
        dist = Math.min(100, dist + 12);
        $('#esPct', b).textContent = dist + '%';
        $('#esBar', b).style.width = dist + '%';
        if (dist >= 100) win();
      };
    }
    function triggerQuiz(){
      quizActive = true; watching = true; rounds++;
      const cur = pool[Math.floor(Math.random() * pool.length)];
      const opts = shuffle([cur, ...pickUniqueDistractors(pool, cur, 3)]);
      let leftSec = 5;
      paintStage();
      $('#esQz', b).innerHTML = `<div class="card" style="background:var(--amber-soft)"><div class="row" style="justify-content:space-between"><b>⚠️ Thầy gọi trả bài! Trả lời trong <span id="esSec">5s</span>:</b><button class="spk-btn" id="esSp">🔊</button></div>` +
        `<div class="hz" style="font-size:2rem;font-weight:900;text-align:center;margin:8px 0">${esc(cur.hz)} <small style="font-family:var(--font);font-size:.9rem;color:var(--sky)">(${esc(cur.py)})</small></div>` +
        `<div class="opt-grid" id="esOpts">` + opts.map((o,i)=>`<button class="opt" data-id="${esc(o.id)}"><span class="k">${['A','B','C','D'][i]}</span><span>${esc(o.vi.split(';')[0])}</span></button>`).join('') + `</div></div>`;
      $('#esSp', b).onclick = () => C.speak(cur.hz, { py: cur.py });
      const resolveQ = (ok) => {
        clearInterval(qTmr); quizActive = false; watching = false;
        C.recordWrong(cur.id, ok);
        if (ok) { C.addXP(10); C.toast('✓ Qua trót lọt! Chạy tiếp!'); }
        else { lives--; dist = Math.max(0, dist - 20); C.toast('✕ Bị thầy phát hiện! Lùi 20% & mất 1 tim!'); }
        if (lives <= 0) { lose(); return; }
        paintStage();
      };
      clearInterval(qTmr);
      qTmr = setInterval(() => {
        if (!b.isConnected || !quizActive) { clearInterval(qTmr); return; }
        leftSec--;
        const sl = $('#esSec', b); if (sl) sl.textContent = leftSec + 's';
        if (leftSec <= 0) resolveQ(false);
      }, 1000);
      $('#esOpts', b).onclick = e => { const x = e.target.closest('.opt'); if (x) resolveQ(x.dataset.id === cur.id); };
    }
    function win(){
      clearTimers(); ST.games.escapeBest++; C.addXP(35); C.saveStateNow();
      b.innerHTML = `<div class="card fc-wrap" style="text-align:center"><h2>🎉 Trốn thoát khỏi lớp thành công (+35 XP)!</h2><p style="margin:8px 0;color:var(--ink-2)">Vượt qua <b>${rounds}</b> lần kiểm tra bất ngờ của thầy cô · Tổng thắng: <b>${ST.games.escapeBest}</b> lần!</p><button class="btn pri" id="esRe">↻ Chơi màn mới</button></div>`;
      $('#esRe', b).onclick = start;
    }
    function lose(){
      clearTimers();
      b.innerHTML = `<div class="card fc-wrap" style="text-align:center"><h2>👨‍🏫 Bị mời lên bảng viết phạt rồi!</h2><p style="margin:8px 0;color:var(--ink-2)">Đã tới được <b>${dist}%</b> cửa lớp.</p><button class="btn pri" id="esRe">↻ Thử lại</button></div>`;
      $('#esRe', b).onclick = start;
    }
    intro();
  }
  draw();
}

/* ==================== 7. LESSONS READER & DIALOGUE DICTATION ==================== */
function renderLessons(host){
  const LS = global.HSK_CURRICULUM.lessons, ST = C.getST();
  let showPy = ST.lv === '1' || ST.lv === '2', showVi = true, playingAll = false, curLineIdx = -1, dictMode = false;
  let lineAnswers = {};
  let lessonId = (LS.find(x => x.lv === ST.lv) || LS[0]).id;

  function draw(){
    const cur = LS.find(x => x.id === lessonId) || LS[0];
    const isDone = !!(ST.readLessons && ST.readLessons[cur.id]);
    host.innerHTML =
      '<div class="lesson-split">' +
        '<div class="card"><b>Giáo trình chuẩn HSK 1 → HSK 7–9</b><div style="display:flex;flex-direction:column;gap:6px;margin-top:10px">' +
          LS.map(l => `<button type="button" class="btn sm ${l.id===cur.id?'pri':''}" style="justify-content:flex-start;text-align:left" data-lid="${esc(l.id)}"><span class="tag">${esc(l.lv)}</span> <span>${esc(l.unit)}${ST.readLessons[l.id]?' ✓':''}</span></button>`).join('') +
        '</div></div>' +
        '<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:10px"><div><span class="tag new3">HSK '+esc(cur.lv)+'</span> <b style="margin-left:6px">'+esc(cur.unit)+'</b></div>' +
          '<div class="row"><button class="btn sm '+(showPy?'sky':'')+'" id="lsPy">Pinyin</button><button class="btn sm '+(showVi?'jade':'')+'" id="lsVi">Dịch Việt</button><button class="btn sm '+(dictMode?'amber':'')+'" id="lsDict">🎙️ Nghe chép thoại</button><button class="btn sm pri" id="lsPlayAll">'+(playingAll?'⏹ Dừng đọc':'▶ Nghe toàn bài')+'</button></div></div>' +
          `<div class="row" style="justify-content:space-between;margin-bottom:8px"><h2 class="hz" style="font-size:1.45rem">${esc(cur.title)}</h2><button class="btn sm ${isDone?'jade':''}" id="lsDone">${isDone?'✓ Đã học xong':'✔ Đánh dấu đã học'}</button></div>` +
          `<div class="row" style="margin-bottom:14px"><small style="font-weight:800;color:var(--ink-2)">Từ mới trọng tâm:</small>` + cur.vocab.map(v => `<button class="tag" data-vsay="${esc(v)}">${esc(v)} 🔊</button>`).join('') + `</div>` +
          cur.lines.map((ln, idx) => {
            const ans = lineAnswers[cur.id + ':' + idx];
            const cleanTarget = ln.zh.replace(/[\s.,!?;:，。？！；：、“”"'（）()]/g, '');
            const isExact = ans !== undefined && ans.replace(/[\s.,!?;:，。？！；：、“”"'（）()]/g, '') === cleanTarget;
            return `<div class="vocab-row" style="margin-bottom:8px;${curLineIdx===idx?'border-color:var(--accent);background:var(--accent-soft)':''}">` +
              `<div style="flex:1"><div class="row"><span class="tag">${esc(ln.spk)}</span><button class="spk-btn" data-lsay="${idx}">🔊 Nghe câu</button></div>` +
              (dictMode
                ? `<div class="row" style="margin-top:8px"><input class="sel hz" data-dinp="${idx}" value="${esc(ans||'')}" placeholder="Nghe audio rồi gõ lại câu tiếng Trung (hoặc để xem đáp án)..." style="flex:1;min-width:200px"><button class="btn sm sky" data-dchk="${idx}">Đối chiếu</button></div>` +
                  (ans !== undefined ? `<div style="margin-top:6px;padding:7px 10px;border-radius:8px;background:${isExact?'var(--ok-bg)':'var(--surface-2)'}"><b class="hz">${esc(ln.zh)}</b>${isExact?' <span style="color:var(--ok);font-weight:800">✓ Chính xác 100%!</span>':''}<div style="font-size:.8rem;color:var(--sky)">${esc(ln.py)}</div></div>` : '')
                : `<div class="hz" style="font-size:1.18rem;font-weight:800;margin-top:5px">${esc(ln.zh)}</div>` +
                  (showPy ? `<div style="font-size:.84rem;color:var(--sky);font-weight:700">${esc(ln.py)}</div>` : '')
              ) +
              (showVi ? `<div style="font-size:.84rem;color:var(--ink-2);margin-top:3px">${esc(ln.vi)}</div>` : '') +
            `</div></div>`;
          }).join('') +
        '</div>' +
      '</div>';

    $$('[data-lid]', host).forEach(b => b.onclick = () => { playingAll = false; curLineIdx = -1; lessonId = b.dataset.lid; C.addXP(4); draw(); });
    $$('[data-vsay]', host).forEach(b => b.onclick = () => C.speak(b.dataset.vsay));
    $$('[data-lsay]', host).forEach(b => b.onclick = () => { curLineIdx = +b.dataset.lsay; C.speak(cur.lines[curLineIdx].zh, { py: cur.lines[curLineIdx].py }); draw(); });
    $('#lsPy', host).onclick = () => { showPy = !showPy; draw(); };
    $('#lsVi', host).onclick = () => { showVi = !showVi; draw(); };
    $('#lsDict', host).onclick = () => { dictMode = !dictMode; draw(); };
    $('#lsDone', host).onclick = () => { ST.readLessons[cur.id] = !isDone; if (!isDone) C.addXP(15); C.saveStateNow(); draw(); };
    $$('[data-dchk]', host).forEach(b => b.onclick = () => {
      const idx = +b.dataset.dchk;
      const val = $(`[data-dinp="${idx}"]`, host).value.trim();
      lineAnswers[cur.id + ':' + idx] = val;
      const cleanT = cur.lines[idx].zh.replace(/[\s.,!?;:，。？！；：、“”"'（）()]/g, '');
      if (val.replace(/[\s.,!?;:，。？！；：、“”"'（）()]/g, '') === cleanT) C.addXP(10);
      draw();
    });
    $('#lsPlayAll', host).onclick = () => {
      if (playingAll) { playingAll = false; curLineIdx = -1; if (global.speechSynthesis) speechSynthesis.cancel(); draw(); return; }
      playingAll = true; curLineIdx = 0;
      const step = () => {
        if (!playingAll || !host.isConnected || curLineIdx >= cur.lines.length) { playingAll = false; curLineIdx = -1; if(host.isConnected) draw(); return; }
        draw();
        C.speak(cur.lines[curLineIdx].zh, { py: cur.lines[curLineIdx].py, onend: () => { curLineIdx++; setTimeout(step, 350); } });
      };
      step();
    };
  }
  draw();
}

/* ==================== 8. GRADED HSK 1–9 MOCK EXAM CENTER ==================== */
function renderExam(host){
  const EXAMS = global.HSK_CURRICULUM.exams, ST = C.getST();
  let genCount = 10, genFocus = 'mix'; // mix | listen | read

  function buildGeneratedExam(){
    const pool = shuffle(C.getLevelWords(ST.lv));
    const qs = [];
    for (const w of pool.slice(0, Math.min(genCount, pool.length))) {
      const dists = pickUniqueDistractors(pool, w, 3);
      const opts = shuffle([w, ...dists]);
      const useListen = genFocus === 'listen' || (genFocus === 'mix' && qs.length < Math.ceil(genCount * 0.4));
      qs.push({
        wid: w.id,
        type: useListen ? 'listen' : 'read',
        audio: w.exz || w.hz,
        q: useListen ? `[Nghe & chọn nghĩa đúng] Nghe câu/từ đọc chuẩn Bắc Kinh:` : `[Từ vựng HSK ${ST.lv}] Từ “${w.hz}”${ST.lv==='1'||ST.lv==='2'?` (${w.py})`:''} có nghĩa là gì?`,
        opts: opts.map((o,i) => `${['A','B','C','D'][i]}. ${o.vi.split(';')[0]}`),
        ans: opts.findIndex(o => o.id === w.id),
        why: `${w.hz} (${w.py}) [${w.hv}] = ${w.vi}. Ví dụ: ${w.exz} (${w.exe})`
      });
    }
    return { title:`Đề Ngẫu Nhiên HSK ${ST.lv} (${qs.length} câu từ kho từ vựng thật)`, timeMin: Math.max(10, Math.round(qs.length * 1.2)), qs };
  }

  function renderIntro(){
    const curMeta = global.HSK_META.levels.find(x => x.id === ST.lv);
    host.innerHTML = `<div class="card fc-wrap"><span class="tag new3">ĐỀ THI CHUẨN ${esc(curMeta.code)}</span><h2 style="margin-top:8px">Phòng Thi thử Phân cấp HSK ${esc(ST.lv)}</h2>` +
      `<p style="margin-top:6px;color:var(--ink-2);font-size:.9rem">${esc(curMeta.skills)}</p>` +
      `<div class="row" style="margin-top:14px"><select class="sel" id="exCnt"><option value="10"${genCount===10?' selected':''}>10 câu nhanh</option><option value="20"${genCount===20?' selected':''}>20 câu tiêu chuẩn</option><option value="30"${genCount===30?' selected':''}>30 câu luyện sức bền</option></select>` +
      `<select class="sel" id="exFoc"><option value="mix"${genFocus==='mix'?' selected':''}>Nghe + Đọc tổng hợp</option><option value="listen"${genFocus==='listen'?' selected':''}>🎧 Chuyên Nghe hiểu</option><option value="read"${genFocus==='read'?' selected':''}>📖 Chuyên Đọc &amp; Nghĩa</option></select></div>` +
      `<div class="row" style="margin-top:14px"><button class="btn pri" id="exOf">📝 Thi Đề mẫu Chuẩn Định dạng HSK ${esc(ST.lv)}</button><button class="btn jade" id="exAuto">🎲 Sinh Đề ${genCount} Câu (11.000 từ)</button></div>` +
      (ST.exams.length ? `<div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line)"><b>Lịch sử gần nhất:</b> ` + ST.exams.slice(-6).map(e => `<span class="tag">${esc(e.lv)}: ${e.score}/${e.max}</span>`).join(' ') + `</div>` : '') +
    `</div>`;
    $('#exCnt', host).onchange = e => { genCount = +e.target.value; renderIntro(); };
    $('#exFoc', host).onchange = e => { genFocus = e.target.value; };
    $('#exOf', host).onclick = () => startPaper(EXAMS[ST.lv]);
    $('#exAuto', host).onclick = () => startPaper(buildGeneratedExam());
  }

  function startPaper(paper){
    let picks = {}, submitted = false, secLeft = paper.timeMin * 60;
    const tmr = setInterval(() => {
      if (!host.isConnected || submitted) { clearInterval(tmr); return; }
      secLeft = Math.max(0, secLeft - 1);
      const tEl = $('#exClk', host); if (tEl) tEl.textContent = Math.floor(secLeft/60)+':'+String(secLeft%60).padStart(2,'0');
      if (secLeft <= 0) submit();
    }, 1000);

    function paint(){
      const navDots = paper.qs.map((q, qi) => {
        const picked = picks[qi];
        let cls = picked !== undefined ? 'picked' : '';
        if (submitted) cls = picked === q.ans ? 'ok' : 'no';
        return `<a href="#exq-${qi}" class="q-dot ${cls}" data-jump="${qi}">${qi+1}</a>`;
      }).join('');
      host.innerHTML =
        `<div class="card exam-sticky"><div class="row" style="justify-content:space-between"><b>${esc(paper.title)}</b><div class="row"><span class="tag new3">⏱ <b id="exClk">${Math.floor(secLeft/60)}:${String(secLeft%60).padStart(2,'0')}</b></span>${submitted?'<button class="btn sm" id="exBack">← Chọn đề khác</button>':'<button class="btn pri sm" id="exSub">✔ Nộp bài ('+Object.keys(picks).length+'/'+paper.qs.length+')</button>'}</div></div><div class="q-nav">${navDots}</div></div>` +
        paper.qs.map((q, qi) => {
          const picked = picks[qi];
          return `<div class="card" id="exq-${qi}"><div class="row" style="justify-content:space-between"><span class="tag">${q.type==='listen'?'🎧 Nghe Audio':'📖 Đọc & Ngữ pháp'} · Câu ${qi+1}/${paper.qs.length}</span>` +
            (q.audio ? `<button type="button" class="spk-btn" data-esay="${esc(q.audio)}">🔊 Nghe đoạn âm</button>` : '') + `</div>` +
            `<div style="margin-top:8px;font-weight:800;font-size:.96rem" class="hz">${esc(q.q)}</div>` +
            `<div class="opt-grid">` + q.opts.map((o, oi) => {
              let cls = picked === oi ? 'ok' : '';
              if (submitted) cls = oi === q.ans ? 'ok' : (oi === picked ? 'no' : '');
              return `<button type="button" class="opt ${cls}" data-qi="${qi}" data-oi="${oi}"${submitted?' disabled':''}><span class="k">${['A','B','C','D'][oi]}</span><span class="hz">${esc(o.replace(/^[A-D]\.\s*/,''))}</span></button>`;
            }).join('') + `</div>` +
            (submitted ? `<div style="margin-top:10px;padding:9px 12px;border-radius:8px;background:${picked===q.ans?'var(--ok-bg)':'var(--bad-bg)'};font-size:.86rem"><b>${picked===q.ans?'✓ Chính xác!':'✕ Đáp án: '+['A','B','C','D'][q.ans]}</b> — ${esc(q.why)}</div>` : '') +
          `</div>`;
        }).join('') + `<div id="exRes"></div>`;

      $$('[data-jump]', host).forEach(a => a.onclick = e => { e.preventDefault(); const t = document.getElementById('exq-' + a.dataset.jump); if (t) t.scrollIntoView({ behavior:'smooth', block:'center' }); });
      $$('[data-esay]', host).forEach(b => b.onclick = () => C.speak(b.dataset.esay));
      $$('.opt', host).forEach(b => b.onclick = () => { if (!submitted) { picks[+b.dataset.qi] = +b.dataset.oi; paint(); } });
      if ($('#exSub', host)) $('#exSub', host).onclick = submit;
      if ($('#exBack', host)) $('#exBack', host).onclick = renderIntro;
    }

    async function submit(){
      if (submitted) return;
      submitted = true; clearInterval(tmr);
      if (paper.qs.length && paper.qs[0].ans === undefined && global.FPTSecure) {
        const res = await Promise.all(paper.qs.map((q, qi) =>
          global.FPTSecure.grade('hsk_exam', { id: ST.lv + '_' + qi, pick: picks[qi] }).catch(() => ({ ans: 0, why: '' }))
        ));
        res.forEach((r, qi) => { paper.qs[qi].ans = r.ans; paper.qs[qi].why = r.why; });
      }
      let ok = 0;
      paper.qs.forEach((q, qi) => {
        const hit = picks[qi] === q.ans;
        if (hit) ok++;
        if (q.wid) C.recordWrong(q.wid, hit);
      });
      ST.exams.push({ lv:'HSK '+ST.lv, ts:Date.now(), score:ok, max:paper.qs.length });
      C.addXP(ok * 8); C.saveStateNow();
      paint();
      $('#exRes', host).innerHTML = `<div class="card" style="margin-top:16px;text-align:center"><h2>Kết quả: ${ok} / ${paper.qs.length} câu đúng!</h2><p style="color:var(--ink-2);margin-top:6px">Tỉ lệ chính xác: <b>${Math.round(ok/paper.qs.length*100)}%</b> (${ok/paper.qs.length>=0.6?'🎉 Đạt chuẩn 60%+':'Cần ôn thêm cấp độ này'})</p><div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="exRetry">↻ Làm đề mới</button><a class="btn jade" href="#vocab">Xem Sổ từ hay sai →</a></div></div>`;
      $('#exRetry', host).onclick = renderIntro;
    }
    paint();
  }
  renderIntro();
}

global.HSKViews = {
  overview: renderOverview,
  phonetics: renderPhonetics,
  vocab: renderVocab,
  hanzi: renderHanzi,
  grammar: renderGrammar,
  games: renderGames,
  lessons: renderLessons,
  exam: renderExam
};
})(window);
