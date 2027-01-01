/* =====================================================================
   FPT ÔN TẬP — TOEIC 4-SKILL STUDIO VIEWS
   8 Views: overview | vocab | listen | read | grammar | sw | games | exam
   ===================================================================== */
(function (global) {
  'use strict';

  const C = global.TOEICCore;
  const D = global.TOEIC_DATA = global.TOEIC_DATA || {};
  const esc = C.esc;
  const VIEWS = {};
  let activeCleanup = null;

  function setCleanup(fn) {
    if (activeCleanup) { try { activeCleanup(); } catch (_) {} }
    activeCleanup = typeof fn === 'function' ? fn : null;
  }

  function renderGraphic(g) {
    if (!g) return '';
    return `<div class="tbl-wrap" style="margin:10px 0;background:var(--surface)">
      <div style="padding:7px 12px;background:var(--sapphire);color:#fff;font-weight:800;font-size:.78rem">${esc(g.title)}</div>
      <table><thead><tr>${g.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${g.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    </div>`;
  }

  /* =====================================================================
     1. OVERVIEW & ETS SIMULATOR
     ===================================================================== */
  VIEWS.overview = function (app) {
    setCleanup(null);
    const bp = D.BLUEPRINT;
    const latest = (C.ST.examHistory && C.ST.examHistory[0]) || null;
    const doneCount = Object.keys(C.ST.doneQ || {}).length;
    const mastered = Object.values(C.ST.srs).filter(s => s.rep >= 2).length;

    // 14-day heatmap cells
    const heat = [];
    for (let i = 13; i >= 0; i--) {
      const dt = new Date(Date.now() - i * 86400000);
      const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      const cnt = C.ST.activity[key] || 0;
      const cls = cnt >= 15 ? 'l3' : cnt >= 5 ? 'l2' : cnt >= 1 ? 'l1' : '';
      heat.push({ day: dt.getDate(), cnt, cls });
    }

    app.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <div class="card-h"><h2>🏮 Lộ trình TOEIC 4 Kỹ năng · Xuân Đinh Mùi 2027</h2><span class="badge b-gold">Target ${C.ST.targetScore || 800}</span></div>
          <p style="font-size:.86rem;color:var(--ink-2);margin-top:0">Chọn mục tiêu điểm chuẩn ETS để cá nhân hóa ưu tiên ôn luyện:</p>
          <div class="sub-pills" id="ovTargets">
            ${[[550,'550 · Chuẩn B1'],[750,'750 · Tuyển dụng B2'],[850,'850 · Xuất sắc'],[950,'950+ · Đỉnh cao C1']].map(([sc,lb]) =>
              `<button type="button" class="pill ${C.ST.targetScore===sc?'on':''}" data-tg="${sc}">${lb}</button>`).join('')}
          </div>
          <div class="grid-2" style="gap:10px;margin-top:8px">
            <div style="padding:12px;border-radius:12px;background:var(--paper-2);border:1px solid var(--line)">
              <b style="color:var(--accent);font-size:1.35rem">${mastered} / 600</b>
              <div style="font-size:.78rem;color:var(--ink-2)">Từ vựng đã thuộc vững (SM-2)</div>
            </div>
            <div style="padding:12px;border-radius:12px;background:var(--paper-2);border:1px solid var(--line)">
              <b style="color:var(--sapphire);font-size:1.35rem">${latest ? latest.total + ' / 990' : doneCount + ' / 170'}</b>
              <div style="font-size:.78rem;color:var(--ink-2)">${latest ? `Đề thi gần nhất (${latest.cefr})` : 'Câu L&amp;R đã giải đúng'}</div>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">
            <a href="#vocab" class="btn pri">📚 Học 600 Từ vựng SM-2</a>
            <a href="#listen" class="btn blue">🎧 Luyện Nghe Part 1–4</a>
            <a href="#read" class="btn gold">📖 Đọc hiểu Part 5–7</a>
            <a href="#sw" class="btn jade">🗣️ Nói &amp; Viết (19 Tasks)</a>
            <a href="#exam" class="btn">📝 Thi thử 10–990</a>
          </div>
        </div>

        <div class="card">
          <div class="card-h"><h3>🎯 Mô phỏng Điểm Quy đổi ETS (10 – 990) &amp; Chuỗi Khai Bút</h3><span class="badge b-red">14 ngày qua</span></div>
          <div style="display:grid;gap:10px;margin-bottom:12px">
            <label style="font-size:.82rem;font-weight:700">Listening đúng: <span id="simLVal">75</span>% (<span id="simLQ">75/100</span> câu)
              <input type="range" id="simL" min="0" max="100" value="75" style="width:100%;accent-color:var(--sapphire)">
            </label>
            <label style="font-size:.82rem;font-weight:700">Reading đúng: <span id="simRVal">72</span>% (<span id="simRQ">72/100</span> câu)
              <input type="range" id="simR" min="0" max="100" value="72" style="width:100%;accent-color:var(--accent)">
            </label>
          </div>
          <div id="simOut" style="padding:12px;border-radius:12px;background:var(--gold-lt);font-weight:800;text-align:center;font-size:1rem"></div>
          <div style="margin-top:12px">
            <div style="font-size:.76rem;font-weight:700;color:var(--ink-3)">Nhiệt độ luyện tập 14 ngày gần nhất:</div>
            <div class="heatmap">${heat.map(h => `<div class="hm-cell ${h.cls}" title="${h.cnt} lượt">${h.day}</div>`).join('')}</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-h"><h3>📋 Cấu trúc Đề thi TOEIC Chuẩn Quốc tế ETS (L&amp;R + S&amp;W)</h3><span class="badge b-blue">ETS Updated</span></div>
        <div class="tbl-wrap">
          <table>
            <thead><tr><th>Phân mục</th><th>Kỹ năng</th><th>Số câu</th><th>Trọng tâm &amp; Chiến thuật</th></tr></thead>
            <tbody>
              ${bp.lr.parts.map(p => `<tr><td><b>${esc(p.name)}</b><br><small>${esc(p.vi)}</small></td><td><span class="badge ${p.skill==='L'?'b-blue':'b-red'}">${p.skill==='L'?'Listening':'Reading'}</span></td><td><b>${p.q} câu</b></td><td>${esc(p.note)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="grid-2" style="margin-top:14px">
          <div class="tbl-wrap">
            <table><thead><tr><th colspan="3">🗣️ TOEIC Speaking (11 Câu · 0–200đ · ~20 phút)</th></tr></thead>
            <tbody>${bp.sw.speaking.map(s => `<tr><td><b>${s.q}</b></td><td>${esc(s.vi)} (${s.prep}s / ${s.speak}s)</td><td><small>${esc(s.focus)}</small></td></tr>`).join('')}</tbody></table>
          </div>
          <div class="tbl-wrap">
            <table><thead><tr><th colspan="3">✍️ TOEIC Writing (8 Câu · 0–200đ · ~60 phút)</th></tr></thead>
            <tbody>${bp.sw.writing.map(w => `<tr><td><b>${w.q}</b></td><td>${esc(w.vi)} (${w.time})</td><td><small>${esc(w.focus)}</small></td></tr>`).join('')}</tbody></table>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-h"><h3>🏅 Bảng Quy đổi TOEIC sang Khung Năng lực Ngoại ngữ CEFR (A1 – C1)</h3></div>
        <div class="tbl-wrap"><table><thead><tr><th>Bậc CEFR</th><th>Tổng L&amp;R tối thiểu</th><th>Nghe (L)</th><th>Đọc (R)</th><th>Mô tả năng lực công sở</th></tr></thead>
        <tbody>${D.CEFR.map(r => `<tr><td><span class="badge b-gold">${r.cefr}</span></td><td><b>${r.total}</b></td><td>${r.l}</td><td>${r.r}</td><td>${esc(r.desc)}</td></tr>`).join('')}</tbody></table></div>
      </div>`;

    app.querySelectorAll('#ovTargets button').forEach(b => b.onclick = () => {
      C.ST.targetScore = +b.dataset.tg; C.saveST(); C.updateHeaderStats(); VIEWS.overview(app);
      C.toast('🎯', 'Đã đặt mục tiêu ' + C.ST.targetScore + ' TOEIC!');
    });

    const simL = document.getElementById('simL'), simR = document.getElementById('simR'), simOut = document.getElementById('simOut');
    function updateSim() {
      const l = +simL.value, r = +simR.value;
      document.getElementById('simLVal').textContent = l; document.getElementById('simLQ').textContent = l + '/100';
      document.getElementById('simRVal').textContent = r; document.getElementById('simRQ').textContent = r + '/100';
      const sc = D.scaleScore(l / 100, r / 100);
      simOut.innerHTML = `L: <span style="color:var(--sapphire)">${sc.L}</span> + R: <span style="color:var(--accent)">${sc.R}</span> = <b style="font-size:1.25rem">${sc.total} / 990</b> <span class="badge b-jade" style="margin-left:6px">CEFR ${sc.cefr}</span>`;
    }
    simL.oninput = updateSim; simR.oninput = updateSim; updateSim();
  };

  /* =====================================================================
     2. VOCABULARY 600 + SM-2 FLASHCARDS & DRILL
     ===================================================================== */
  let vocTopic = 't01', vocBand = 'all', vocMode = 'list', vocQuery = '', fcIdx = 0, fcFlipped = false;

  VIEWS.vocab = async function (app) {
    setCleanup(null);
    await C.ensureVocabTopic(vocTopic);
    const all = C.allVocab();
    const list = all.filter(w => {
      if (vocTopic !== 'all' && w.topic !== vocTopic) return false;
      if (vocBand !== 'all' && String(w.band) !== vocBand) return false;
      if (vocQuery) {
        const q = vocQuery.toLowerCase();
        return w.word.toLowerCase().includes(q) || w.vi.toLowerCase().includes(q) || w.collocation.toLowerCase().includes(q);
      }
      return true;
    });
    const dueList = list.filter(w => !C.ST.srs[w.id] || C.ST.srs[w.id].due <= Date.now());
    const cardDeck = dueList.length ? dueList : list;
    if (fcIdx >= cardDeck.length) fcIdx = 0;

    app.innerHTML = `
      <div class="card">
        <div class="card-h">
          <h2>📚 600 Từ vựng Cốt lõi ETS (12 Chủ đề Doanh nghiệp · SM-2)</h2>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn sm ${vocMode==='list'?'pri':''}" data-vm="list">📋 Danh sách (${list.length})</button>
            <button type="button" class="btn sm ${vocMode==='fc'?'pri':''}" data-vm="fc">🃏 Flashcard SM-2 (${dueList.length} chờ ôn)</button>
            <button type="button" class="btn sm ${vocMode==='quiz'?'pri':''}" data-vm="quiz">⚡ Trắc nghiệm từ</button>
          </div>
        </div>
        <div class="sub-pills" id="vTopicBar">
          <button type="button" class="pill ${vocTopic==='all'?'on':''}" data-vt="all">Tất cả 12 Chủ đề (600)</button>
          ${D.TOPICS.map(t => {
            const masteredT = all.filter(w => w.topic === t.id && C.ST.srs[w.id] && C.ST.srs[w.id].rep >= 2).length;
            return `<button type="button" class="pill ${vocTopic===t.id?'on':''}" data-vt="${t.id}">${t.ic} ${t.num}. ${esc(t.vi)} (${masteredT}/50)</button>`;
          }).join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
          <input id="vSearch" type="search" value="${esc(vocQuery)}" placeholder="Lọc theo từ, nghĩa Việt, cụm từ..." style="flex:1 1 220px;padding:7px 12px;border-radius:10px;border:1px solid var(--line);background:var(--paper)">
          <div class="seg" id="vBandGrp">
            ${[['all','Mọi Band'],['450','450+'],['600','600+'],['750','750+'],['900','900+']].map(([b,l]) => `<button type="button" class="${vocBand===b?'on':''}" data-vb="${b}">${l}</button>`).join('')}
          </div>
        </div>
      </div>
      <div id="vocStage"></div>`;

    const stage = document.getElementById('vocStage');

    if (vocMode === 'list') {
      if (!list.length) {
        stage.innerHTML = `<div class="card" style="text-align:center">Không tìm thấy từ phù hợp bộ lọc.</div>`;
      } else {
        stage.innerHTML = `<div class="vocab-grid">${list.slice(0, 120).map(w => {
          const isBm = (C.ST.bookmarks || []).includes(w.id);
          const srs = C.ST.srs[w.id];
          return `<div class="v-card">
            <div style="display:flex;justify-content:space-between;align-items:start;gap:6px">
              <div><b style="font-size:1.05rem;color:var(--accent)">${esc(w.word)}</b> <span class="badge">${esc(w.pos)}</span>
              <div style="font-size:.8rem;color:var(--sapphire);font-family:monospace">${esc(w.ipa)}</div></div>
              <div style="display:flex;gap:4px">
                <button type="button" class="btn sm" data-vspk="${esc(w.word)}" title="Nghe phát âm">🔊</button>
                <button type="button" class="btn sm ${isBm?'gold':''}" data-vbm="${w.id}" title="Lưu vào Sổ tay">★</button>
              </div>
            </div>
            <div style="font-weight:700;font-size:.9rem">${esc(w.vi)}</div>
            <div style="font-size:.78rem;color:var(--jade)">📌 Collocation: <b>${esc(w.collocation)}</b></div>
            <div style="font-size:.79rem;color:var(--ink-2);line-height:1.45;border-top:1px dashed var(--line);padding-top:6px">
              <i>"${esc(w.exEn)}"</i><br><span style="opacity:.8">${esc(w.exVi)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:.72rem;opacity:.75;margin-top:auto">
              <span>Band ${w.band}+</span><span>${srs && srs.rep >= 2 ? '✅ Đã thuộc (' + srs.ivl + 'd)' : 'Chưa thuộc'}</span>
            </div>
          </div>`;
        }).join('')}</div>${list.length > 120 ? `<div class="card" style="text-align:center;margin-top:12px">Đang hiện 120/${list.length} từ — hãy chọn 1 Chủ đề phía trên hoặc dùng ô tìm kiếm để xem trọn vẹn!</div>` : ''}`;
      }
    } else if (vocMode === 'fc') {
      if (!cardDeck.length) {
        stage.innerHTML = `<div class="card" style="text-align:center">Không có thẻ nào trong bộ lọc.</div>`;
      } else {
        const w = cardDeck[fcIdx];
        stage.innerHTML = `<div class="card" style="text-align:center">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:.82rem">
            <span>Thẻ ${fcIdx + 1} / ${cardDeck.length} · Chủ đề ${w.topic} · Band ${w.band}+</span>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn sm" id="fcPrev">← Trước</button>
              <button type="button" class="btn sm" id="fcSay">🔊 Mỹ (US)</button>
              <button type="button" class="btn sm" id="fcSayUK">🇬🇧 Anh (UK)</button>
              <button type="button" class="btn sm" id="fcNext">Sau →</button>
            </div>
          </div>
          <div class="fc-wrap">
            <div class="fc-card ${fcFlipped?'flipped':''}" id="fcBox">
              <div class="fc-face">
                <span class="badge b-gold" style="margin-bottom:8px">${esc(w.pos)} · ${esc(w.collocation)}</span>
                <div class="fc-word">${esc(w.word)}</div>
                <div class="fc-ipa">${esc(w.ipa)}</div>
                <small style="margin-top:14px;opacity:.65">Nhấn vào thẻ để lật xem nghĩa &amp; câu ví dụ ↻</small>
              </div>
              <div class="fc-face fc-back">
                <div style="font-size:1.3rem;font-weight:800;color:var(--accent);margin-bottom:6px">${esc(w.vi)}</div>
                <div style="font-size:.88rem;color:var(--ink-2);max-width:44ch">${esc(w.exEn)}</div>
                <div style="font-size:.82rem;color:var(--ink-3);margin-top:4px">${esc(w.exVi)}</div>
                <button type="button" class="btn sm blue" id="fcSayEx" style="margin-top:10px">🔊 Nghe nguyên câu ví dụ</button>
              </div>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:10px">
            <button type="button" class="btn sm" style="border-color:#DC2626;color:#DC2626" data-gr="0">🔁 Chưa nhớ (Học lại)</button>
            <button type="button" class="btn sm" style="border-color:#D97706" data-gr="3">😓 Hơi khó (1 ngày)</button>
            <button type="button" class="btn sm jade" data-gr="4">👍 Nhớ tốt (SM-2)</button>
            <button type="button" class="btn sm blue" data-gr="5">⚡ Quá dễ (+XP)</button>
          </div>
        </div>`;

        document.getElementById('fcBox').onclick = e => {
          if (e.target.closest('button')) return;
          fcFlipped = !fcFlipped;
          document.getElementById('fcBox').classList.toggle('flipped', fcFlipped);
        };
        document.getElementById('fcSay').onclick = () => C.speak(w.word, { accent: 'US' });
        document.getElementById('fcSayUK').onclick = () => C.speak(w.word, { accent: 'UK' });
        document.getElementById('fcSayEx').onclick = () => C.speak(w.exEn, { accent: C.ST.accent });
        document.getElementById('fcPrev').onclick = () => { fcIdx = (fcIdx - 1 + cardDeck.length) % cardDeck.length; fcFlipped = false; VIEWS.vocab(app); };
        document.getElementById('fcNext').onclick = () => { fcIdx = (fcIdx + 1) % cardDeck.length; fcFlipped = false; VIEWS.vocab(app); };
        stage.querySelectorAll('[data-gr]').forEach(b => b.onclick = () => {
          C.gradeSM2(w.id, +b.dataset.gr);
          fcFlipped = false; fcIdx = (fcIdx + 1) % Math.max(1, cardDeck.length);
          C.sfx(+b.dataset.gr >= 3 ? 'ok' : 'bad');
          VIEWS.vocab(app);
        });
      }
    } else {
      // Quick Vocab MCQ Drill
      const pool = list.length >= 4 ? list : all;
      const target = pool[Math.floor(Math.random() * pool.length)];
      const distractors = all.filter(x => x.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [target, ...distractors].sort(() => Math.random() - 0.5);
      stage.innerHTML = `<div class="q-card">
        <div class="card-h"><h3>⚡ Đố nhanh Nghĩa &amp; Phát âm TOEIC</h3><button type="button" class="btn sm blue" id="vqSay">🔊 Nghe từ</button></div>
        <div style="font-size:1.45rem;font-weight:800;color:var(--accent)">${esc(target.word)} <small style="font-size:.86rem;color:var(--sapphire);font-family:monospace">${esc(target.ipa)}</small></div>
        <div style="font-size:.82rem;color:var(--ink-3);margin:4px 0 8px">Collocation: <b>${esc(target.collocation)}</b></div>
        <div class="opt-grid" id="vqOpts">
          ${opts.map((o, i) => `<button type="button" class="opt-btn" data-id="${o.id}"><span class="k">${'ABCD'[i]}</span><span>${esc(o.vi)}</span></button>`).join('')}
        </div>
        <div id="vqExp"></div>
      </div>`;
      document.getElementById('vqSay').onclick = () => C.speak(target.word);
      document.querySelectorAll('#vqOpts .opt-btn').forEach(b => b.onclick = () => {
        const right = b.dataset.id === target.id;
        document.querySelectorAll('#vqOpts .opt-btn').forEach(btn => {
          btn.disabled = true;
          if (btn.dataset.id === target.id) btn.classList.add('ok');
          else if (btn === b && !right) btn.classList.add('bad');
        });
        C.sfx(right ? 'ok' : 'bad');
        if (right) C.touchActivity(10);
        document.getElementById('vqExp').innerHTML = `<div class="exp-box"><b>${right ? '✅ Chính xác!' : '❌ Chưa đúng'}</b> — <i>${esc(target.exEn)}</i><br>${esc(target.exVi)}<div style="margin-top:8px"><button type="button" class="btn pri sm" id="vqNext">Câu tiếp theo →</button></div></div>`;
        document.getElementById('vqNext').onclick = () => VIEWS.vocab(app);
      });
    }

    app.querySelectorAll('[data-vm]').forEach(b => b.onclick = () => { vocMode = b.dataset.vm; fcFlipped = false; VIEWS.vocab(app); });
    app.querySelectorAll('[data-vt]').forEach(b => b.onclick = () => { vocTopic = b.dataset.vt; fcIdx = 0; fcFlipped = false; VIEWS.vocab(app); });
    app.querySelectorAll('[data-vb]').forEach(b => b.onclick = () => { vocBand = b.dataset.vb; fcIdx = 0; VIEWS.vocab(app); });
    const vs = document.getElementById('vSearch');
    if (vs) vs.oninput = e => { vocQuery = e.target.value; fcIdx = 0; clearTimeout(vs._t); vs._t = setTimeout(() => VIEWS.vocab(app), 220); };
    stage.querySelectorAll('[data-vspk]').forEach(b => b.onclick = () => C.speak(b.dataset.vspk));
    stage.querySelectorAll('[data-vbm]').forEach(b => b.onclick = () => {
      const id = b.dataset.vbm;
      if (C.ST.bookmarks.includes(id)) C.ST.bookmarks = C.ST.bookmarks.filter(x => x !== id);
      else C.ST.bookmarks.push(id);
      C.saveST(); VIEWS.vocab(app); C.toast('★', 'Đã cập nhật Sổ tay!');
    });
  };

  /* =====================================================================
     3. LISTENING STUDIO (PARTS 1–4 · BLIND MODE + MULTI-SPEAKER + GRAPHICS)
     ===================================================================== */
  let lisPart = 1, blindMode = true;

  VIEWS.listen = function (app) {
    setCleanup(() => C.stopSpeech());
    const pNames = [
      [1, `🖼️ Part 1 · Tranh (${D.PART1.length}Q)`],
      [2, `💬 Part 2 · Hỏi Đáp (${D.PART2.length}Q)`],
      [3, `👥 Part 3 · Hội thoại (${D.PART3.reduce((s,x)=>s+x.qs.length,0)}Q)`],
      [4, `🎙️ Part 4 · Bài nói (${D.PART4.reduce((s,x)=>s+x.qs.length,0)}Q)`]
    ];
    const strat = D.STRATEGIES[lisPart === 1 ? 0 : lisPart === 2 ? 1 : 2];

    app.innerHTML = `
      <div class="card">
        <div class="card-h">
          <h2>🎧 Phòng Luyện Nghe ETS Đa Giọng (90 Câu · Part 1–4)</h2>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <button type="button" class="btn sm ${blindMode?'blue':''}" id="toggleBlind">${blindMode ? '🙈 Đang ẩn Transcript (Chuẩn thi)' : '👁️ Đang hiện sẵn Transcript'}</button>
            <button type="button" class="btn sm" id="stopLisAudio">⏹️ Dừng phát</button>
          </div>
        </div>
        <div class="sub-pills" id="lisTabs">
          ${pNames.map(([n, l]) => `<button type="button" class="pill ${lisPart===n?'on':''}" data-lp="${n}">${l}</button>`).join('')}
        </div>
        <details style="background:var(--paper-2);border:1px solid var(--line);border-radius:12px;padding:10px 14px">
          <summary style="font-weight:800;font-size:.86rem;cursor:pointer">💡 Chiến thuật &amp; Bẫy ETS — ${esc(strat.part)}</summary>
          <div class="grid-2" style="margin-top:8px;font-size:.82rem">
            <div><b style="color:var(--jade)">✅ Quy trình làm bài:</b><ul style="margin:4px 0 0;padding-left:18px">${strat.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
            <div><b style="color:#DC2626">⚠️ Cạm bẫy kinh điển:</b><ul style="margin:4px 0 0;padding-left:18px">${strat.traps.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
          </div>
        </details>
      </div>
      <div id="lisStage"></div>`;

    document.getElementById('toggleBlind').onclick = () => { blindMode = !blindMode; VIEWS.listen(app); };
    document.getElementById('stopLisAudio').onclick = () => { C.stopSpeech(); C.toast('⏹️', 'Đã dừng phát Audio.'); };
    app.querySelectorAll('#lisTabs button').forEach(b => b.onclick = () => { lisPart = +b.dataset.lp; VIEWS.listen(app); });

    const stage = document.getElementById('lisStage');

    if (lisPart === 1) {
      stage.innerHTML = D.PART1.map((item, idx) => `
        <div class="q-card" data-p1="${item.id}">
          <div class="card-h">
            <b>Part 1 · Câu ${idx + 1}/${D.PART1.length} ${C.ST.doneQ[item.id] ? '✅' : ''}</b>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn pri sm p1-play">🔊 Nghe 4 câu (A–D)</button>
              <button type="button" class="btn sm p1-rev">👁️ Transcript</button>
            </div>
          </div>
          ${D.SVG_SCENES[item.svg]}
          <div class="opt-grid" style="grid-template-columns:repeat(4,1fr)">
            ${item.opts.map((txt, oi) => `<button type="button" class="opt-btn p1-opt" data-oi="${oi}"><span class="k">${'ABCD'[oi]}</span><span class="p1-otxt">${blindMode ? 'Nghe Audio để chọn' : esc(txt)}</span></button>`).join('')}
          </div>
          <div class="p1-out"></div>
        </div>`).join('');

      stage.querySelectorAll('[data-p1]').forEach((card, idx) => {
        const item = D.PART1[idx];
        card.querySelector('.p1-play').onclick = () => {
          const lines = item.opts.map((t, oi) => ({ accent: oi % 2 === 0 ? 'US' : 'UK', text: `Option ${'ABCD'[oi]}. ${t}` }));
          C.playConversation(lines);
        };
        const revealOpts = () => {
          card.querySelectorAll('.p1-otxt').forEach((el, oi) => { el.textContent = item.opts[oi]; });
        };
        card.querySelector('.p1-rev').onclick = revealOpts;
        card.querySelectorAll('.p1-opt').forEach(btn => btn.onclick = async () => {
          const pick = +btn.dataset.oi;
          card.querySelectorAll('.p1-opt').forEach(b => { b.disabled = true; });
          const res = await global.FPTSecure.grade('toeic', { id: item.id, pick });
          const ok = !!res.ok;
          revealOpts();
          card.querySelectorAll('.p1-opt').forEach((b, oi) => {
            if (oi === res.ans) b.classList.add('ok');
            else if (b === btn && !ok) b.classList.add('bad');
          });
          C.markQResult(item.id, ok);
          C.sfx(ok ? 'ok' : 'bad');
          card.querySelector('.p1-out').innerHTML = `<div class="exp-box"><b>${ok ? '✅ Chính xác!' : '❌ Chưa chính xác'} (Đáp án ${'ABCD'[res.ans]})</b><br>${esc(res.expVi)}<br><small style="color:var(--accent)">⚠️ ${esc(res.trap)}</small></div>`;
        });
      });
    } else if (lisPart === 2) {
      stage.innerHTML = D.PART2.map((item, idx) => `
        <div class="q-card" data-p2="${item.id}">
          <div class="card-h">
            <div><b>Part 2 · Câu ${idx + 1}/${D.PART2.length}</b> <span class="badge b-blue">${esc(item.cat)}</span> ${C.ST.doneQ[item.id] ? '✅' : ''}</div>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn pri sm p2-play">🔊 Nghe Câu hỏi + (A–C)</button>
              <button type="button" class="btn sm p2-rev">👁️ Transcript</button>
            </div>
          </div>
          <div class="p2-prompt" style="font-weight:700;margin-bottom:8px;${blindMode ? 'color:var(--ink-3);font-style:italic' : ''}">${blindMode ? '🎧 Bấm "Nghe Câu hỏi" để luyện phản xạ không nhìn chữ trước khi chọn đáp án...' : esc(item.q)}</div>
          <div class="opt-grid" style="grid-template-columns:repeat(3,1fr)">
            ${item.opts.map((t, oi) => `<button type="button" class="opt-btn p2-opt" data-oi="${oi}"><span class="k">${'ABC'[oi]}</span><span class="p2-otxt">${blindMode ? 'Nghe để chọn ' + 'ABC'[oi] : esc(t)}</span></button>`).join('')}
          </div>
          <div class="p2-out"></div>
        </div>`).join('');

      stage.querySelectorAll('[data-p2]').forEach((card, idx) => {
        const item = D.PART2[idx];
        card.querySelector('.p2-play').onclick = () => {
          const lines = [{ accent: idx % 2 ? 'UK' : 'US', text: item.q }].concat(item.opts.map((t, oi) => ({ accent: 'US', text: `${'ABC'[oi]}. ${t}` })));
          C.playConversation(lines);
        };
        const revealP2 = () => {
          const qp = card.querySelector('.p2-prompt');
          qp.textContent = item.q; qp.style.fontStyle = 'normal'; qp.style.color = '';
          card.querySelectorAll('.p2-otxt').forEach((el, oi) => { el.textContent = item.opts[oi]; });
        };
        card.querySelector('.p2-rev').onclick = revealP2;
        card.querySelectorAll('.p2-opt').forEach(btn => btn.onclick = async () => {
          const pick = +btn.dataset.oi;
          card.querySelectorAll('.p2-opt').forEach(b => { b.disabled = true; });
          const res = await global.FPTSecure.grade('toeic', { id: item.id, pick });
          const ok = !!res.ok;
          revealP2();
          card.querySelectorAll('.p2-opt').forEach((b, oi) => {
            if (oi === res.ans) b.classList.add('ok');
            else if (b === btn && !ok) b.classList.add('bad');
          });
          C.markQResult(item.id, ok);
          C.sfx(ok ? 'ok' : 'bad');
          card.querySelector('.p2-out').innerHTML = `<div class="exp-box"><b>${ok ? '✅ Chuẩn xác!' : '❌ Dính bẫy rồi'} (${'ABC'[res.ans]})</b> — ${esc(res.expVi)}<br><small style="color:var(--accent)">⚠️ ${esc(res.trap)}</small></div>`;
        });
      });
    } else {
      // Part 3 or Part 4
      const sets = lisPart === 3 ? D.PART3 : D.PART4;
      stage.innerHTML = sets.map((set, sIdx) => `
        <div class="card" data-lset="${set.id}">
          <div class="card-h">
            <h3>${lisPart===3?'👥 Hội thoại':'🎙️ Bài nói'} #${sIdx + 1}: ${esc(set.topic)}</h3>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="btn pri sm ls-play">▶ Phát Audio (${set.lines.map(l=>l.accent).filter((v,i,a)=>a.indexOf(v)===i).join('/')})</button>
              <button type="button" class="btn sm ls-toggle-tr">📜 Hiện/Ẩn Script</button>
            </div>
          </div>
          ${renderGraphic(set.graphic)}
          <div class="ls-script passage-box" ${blindMode ? 'hidden' : ''} style="margin-bottom:12px">
            ${set.lines.map((l, li) => `<div class="ls-line" data-li="${li}" style="padding:4px 6px;border-radius:8px"><b>${esc(l.spk)} (${l.accent}):</b> ${esc(l.text)}</div>`).join('')}
          </div>
          <div style="display:grid;gap:12px">
            ${set.qs.map((q, qi) => `<div class="q-card" style="margin:0" data-lqi="${qi}">
              <div style="font-weight:700;margin-bottom:8px">Câu ${qi + 1}: ${esc(q.q)}</div>
              <div class="opt-grid">
                ${q.opts.map((o, oi) => `<button type="button" class="opt-btn ls-opt" data-oi="${oi}"><span class="k">${'ABCD'[oi]}</span><span>${esc(o)}</span></button>`).join('')}
              </div>
              <div class="ls-out"></div>
            </div>`).join('')}
          </div>
        </div>`).join('');

      stage.querySelectorAll('[data-lset]').forEach((card, sIdx) => {
        const set = sets[sIdx];
        const scriptBox = card.querySelector('.ls-script');
        card.querySelector('.ls-toggle-tr').onclick = () => { scriptBox.hidden = !scriptBox.hidden; };
        card.querySelector('.ls-play').onclick = () => {
          C.playConversation(set.lines, {
            onLine: li => {
              card.querySelectorAll('.ls-line').forEach((el, k) => {
                el.style.background = k === li ? 'var(--gold-lt)' : '';
              });
            },
            onDone: () => card.querySelectorAll('.ls-line').forEach(el => { el.style.background = ''; })
          });
        };
        card.querySelectorAll('[data-lqi]').forEach((qEl, qi) => {
          const q = set.qs[qi];
          qEl.querySelectorAll('.ls-opt').forEach(btn => btn.onclick = async () => {
            const pick = +btn.dataset.oi, qKey = q.id || `${set.id}_${qi}`;
            qEl.querySelectorAll('.ls-opt').forEach(b => { b.disabled = true; });
            const res = await global.FPTSecure.grade('toeic', { id: qKey, pick });
            const ok = !!res.ok;
            qEl.querySelectorAll('.ls-opt').forEach((b, oi) => {
              if (oi === res.ans) b.classList.add('ok');
              else if (b === btn && !ok) b.classList.add('bad');
            });
            C.markQResult(qKey, ok);
            C.sfx(ok ? 'ok' : 'bad');
            qEl.querySelector('.ls-out').innerHTML = `<div class="exp-box"><b>${ok?'✅ Đúng!':'❌ Sai'} (${'ABCD'[res.ans]})</b> — ${esc(res.expVi)}</div>`;
          });
        });
      });
    }
  };

  /* =====================================================================
     4. READING STUDIO (PARTS 5–7 · SPLIT PASSAGE & GRAMMAR FILTER)
     ===================================================================== */
  let readPart = 5, p5Filter = 'all';

  VIEWS.read = function (app) {
    setCleanup(null);
    app.innerHTML = `
      <div class="card">
        <div class="card-h">
          <h2>📖 Phòng Luyện Đọc ETS Chuẩn Áp lực (80 Câu · Part 5–7)</h2>
          <span class="badge b-gold">Target Speed: Part 5 ≤ 25s/câu</span>
        </div>
        <div class="sub-pills" id="readTabs">
          <button type="button" class="pill ${readPart===5?'on':''}" data-rp="5">⚡ Part 5 · Câu đơn (${D.PART5.length}Q)</button>
          <button type="button" class="pill ${readPart===6?'on':''}" data-rp="6">📄 Part 6 · Điền đoạn (${D.PART6.reduce((s,x)=>s+x.qs.length,0)}Q)</button>
          <button type="button" class="pill ${readPart===7?'on':''}" data-rp="7">📑 Part 7 · Đọc hiểu Đa văn bản (${D.PART7.reduce((s,x)=>s+x.qs.length,0)}Q)</button>
        </div>
      </div>
      <div id="readStage"></div>`;

    app.querySelectorAll('#readTabs button').forEach(b => b.onclick = () => { readPart = +b.dataset.rp; VIEWS.read(app); });
    const stage = document.getElementById('readStage');

    if (readPart === 5) {
      const units = [['all','Tất cả (40)'],['voc','Từ vựng (Vocab)'], ...D.GRAMMAR_UNITS.map(g => [g.id, g.title.split('.')[0]])];
      const filtered = D.PART5.filter(x => p5Filter === 'all' || x.unit === p5Filter);
      stage.innerHTML = `
        <div class="card" style="padding:12px 16px">
          <div class="sub-pills" id="p5Filt" style="margin:0">
            ${units.map(([u, l]) => `<button type="button" class="pill ${p5Filter===u?'on':''}" data-u="${u}">${esc(l)}</button>`).join('')}
          </div>
        </div>
        ${filtered.map((q, i) => `
          <div class="q-card" data-p5="${q.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:.82rem">
              <b>Câu ${i + 1} · [${esc(q.unit.toUpperCase())}] ${C.ST.doneQ[q.id] ? '✅' : ''}</b>
              <button type="button" class="btn sm p5-say">🔊 Đọc câu mẫu</button>
            </div>
            <div style="font-weight:700;font-size:.96rem;margin-bottom:8px">${esc(q.q)}</div>
            <div class="opt-grid">
              ${q.opts.map((o, oi) => `<button type="button" class="opt-btn p5-opt" data-oi="${oi}"><span class="k">${'ABCD'[oi]}</span><span>${esc(o)}</span></button>`).join('')}
            </div>
            <div class="p5-out"></div>
          </div>`).join('')}`;

      stage.querySelectorAll('#p5Filt button').forEach(b => b.onclick = () => { p5Filter = b.dataset.u; VIEWS.read(app); });
      stage.querySelectorAll('[data-p5]').forEach((card, i) => {
        const item = filtered[i];
        card.querySelector('.p5-say').onclick = () => C.speak(item.ans !== undefined ? item.q.replace('_____', item.opts[item.ans]) : item.q.replace('_____', 'blank'));
        card.querySelectorAll('.p5-opt').forEach(btn => btn.onclick = async () => {
          const pick = +btn.dataset.oi;
          card.querySelectorAll('.p5-opt').forEach(b => { b.disabled = true; });
          const res = await global.FPTSecure.grade('toeic', { id: item.id, pick });
          item.ans = res.ans;
          const ok = !!res.ok;
          card.querySelectorAll('.p5-opt').forEach((b, oi) => {
            if (oi === res.ans) b.classList.add('ok');
            else if (b === btn && !ok) b.classList.add('bad');
          });
          C.markQResult(item.id, ok);
          C.sfx(ok ? 'ok' : 'bad');
          card.querySelector('.p5-out').innerHTML = `<div class="exp-box"><b>${ok?'✅ Đúng!':'❌ Sai'} (${'ABCD'[res.ans]}: ${esc(item.opts[res.ans])})</b><br>${esc(res.expVi)}</div>`;
        });
      });
    } else if (readPart === 6) {
      stage.innerHTML = D.PART6.map((p, idx) => {
        const htmlBody = esc(p.body).replace(/\[([1-4])\]\s*_____/g, '<span class="blank-chip">[$1] _____</span>');
        return `<div class="card" data-p6="${p.id}">
          <div class="card-h"><h3>📄 Part 6 · Đoạn ${idx + 1}/4: ${esc(p.kind)}</h3><span class="badge b-blue">4 chỗ trống</span></div>
          <div class="split-pane">
            <div class="passage-box"><div class="passage-head">${esc(p.title)}</div>${htmlBody}</div>
            <div style="display:grid;gap:10px">
              ${p.qs.map((q, qi) => `<div class="q-card" style="margin:0" data-p6q="${qi}">
                <div style="font-weight:700;font-size:.86rem;margin-bottom:6px">${esc(q.q)}</div>
                <div class="opt-grid" style="grid-template-columns:1fr">
                  ${q.opts.map((o, oi) => `<button type="button" class="opt-btn p6-opt" data-oi="${oi}"><span class="k">${'ABCD'[oi]}</span><span>${esc(o)}</span></button>`).join('')}
                </div>
                <div class="p6-out"></div>
              </div>`).join('')}
            </div>
          </div>
        </div>`;
      }).join('');

      stage.querySelectorAll('[data-p6]').forEach((card, pIdx) => {
        const p = D.PART6[pIdx];
        card.querySelectorAll('[data-p6q]').forEach((qEl, qi) => {
          const q = p.qs[qi];
          qEl.querySelectorAll('.p6-opt').forEach(btn => btn.onclick = async () => {
            const pick = +btn.dataset.oi, qKey = q.id || `${p.id}_${qi}`;
            qEl.querySelectorAll('.p6-opt').forEach(b => { b.disabled = true; });
            const res = await global.FPTSecure.grade('toeic', { id: qKey, pick });
            const ok = !!res.ok;
            qEl.querySelectorAll('.p6-opt').forEach((b, oi) => {
              if (oi === res.ans) b.classList.add('ok');
              else if (b === btn && !ok) b.classList.add('bad');
            });
            C.markQResult(qKey, ok);
            C.sfx(ok ? 'ok' : 'bad');
            qEl.querySelector('.p6-out').innerHTML = `<div class="exp-box"><b>${ok?'✅ Chuẩn!':'❌ Nhầm rồi'} (${'ABCD'[res.ans]})</b> — ${esc(res.expVi)}</div>`;
          });
        });
      });
    } else {
      stage.innerHTML = D.PART7.map((p, idx) => `
        <div class="card" data-p7="${p.id}">
          <div class="card-h"><h3>📑 Part 7 · Bộ ${idx + 1}/6: ${esc(p.type)}</h3><span class="badge b-gold">${p.passages.length} văn bản · ${p.qs.length} câu</span></div>
          <div class="split-pane">
            <div style="display:grid;gap:10px">
              ${p.passages.map(ps => `<div class="passage-box"><div class="passage-head">${esc(ps.head)}</div>${esc(ps.body)}</div>`).join('')}
            </div>
            <div style="display:grid;gap:10px">
              ${p.qs.map((q, qi) => `<div class="q-card" style="margin:0" data-p7q="${qi}">
                <div style="font-weight:700;font-size:.88rem;margin-bottom:6px">Câu ${qi + 1}: ${esc(q.q)}</div>
                <div class="opt-grid" style="grid-template-columns:1fr">
                  ${q.opts.map((o, oi) => `<button type="button" class="opt-btn p7-opt" data-oi="${oi}"><span class="k">${'ABCD'[oi]}</span><span>${esc(o)}</span></button>`).join('')}
                </div>
                <div class="p7-out"></div>
              </div>`).join('')}
            </div>
          </div>
        </div>`).join('');

      stage.querySelectorAll('[data-p7]').forEach((card, pIdx) => {
        const p = D.PART7[pIdx];
        card.querySelectorAll('[data-p7q]').forEach((qEl, qi) => {
          const q = p.qs[qi];
          qEl.querySelectorAll('.p7-opt').forEach(btn => btn.onclick = async () => {
            const pick = +btn.dataset.oi, qKey = q.id || `${p.id}_${qi}`;
            qEl.querySelectorAll('.p7-opt').forEach(b => { b.disabled = true; });
            const res = await global.FPTSecure.grade('toeic', { id: qKey, pick });
            const ok = !!res.ok;
            qEl.querySelectorAll('.p7-opt').forEach((b, oi) => {
              if (oi === res.ans) b.classList.add('ok');
              else if (b === btn && !ok) b.classList.add('bad');
            });
            C.markQResult(qKey, ok);
            C.sfx(ok ? 'ok' : 'bad');
            qEl.querySelector('.p7-out').innerHTML = `<div class="exp-box"><b>${ok?'✅ Đúng!':'❌ Chưa chuẩn'} (${'ABCD'[res.ans]})</b> — ${esc(res.expVi)}</div>`;
          });
        });
      });
    }
  };

  /* =====================================================================
     5. GRAMMAR MATRIX & CONFUSABLES STUDIO
     ===================================================================== */
  let gramSub = 'matrix';
  VIEWS.grammar = function (app) {
    setCleanup(null);
    app.innerHTML = `
      <div class="card">
        <div class="card-h">
          <h2>📐 Ma trận Ngữ pháp Cốt lõi &amp; Từ dễ Nhầm lẫn (ETS Traps)</h2>
        </div>
        <div class="sub-pills" id="grTabs">
          <button type="button" class="pill ${gramSub==='matrix'?'on':''}" data-gs="matrix">📐 12 Chuyên đề Part 5–6</button>
          <button type="button" class="pill ${gramSub==='confuse'?'on':''}" data-gs="confuse">⚠️ 16 Cặp từ Bẫy Kinh điển</button>
          <button type="button" class="pill ${gramSub==='strat'?'on':''}" data-gs="strat">🧭 Cẩm nang Chiến thuật 7 Parts</button>
        </div>
      </div>
      <div id="grStage"></div>`;

    app.querySelectorAll('#grTabs button').forEach(b => b.onclick = () => { gramSub = b.dataset.gs; VIEWS.grammar(app); });
    const stage = document.getElementById('grStage');

    if (gramSub === 'matrix') {
      stage.innerHTML = D.GRAMMAR_UNITS.map(g => `
        <div class="card">
          <div class="card-h"><h3>${esc(g.title)}</h3><a href="#read" class="btn sm blue">Luyện bài tập →</a></div>
          <div style="padding:10px 12px;border-radius:11px;background:var(--gold-lt);font-family:monospace;font-size:.82rem;font-weight:700;margin-bottom:8px">${esc(g.formula)}</div>
          <p style="font-size:.85rem;margin:0 0 6px">💡 <b>Mẹo làm nhanh:</b> ${esc(g.tips)}</p>
          <p style="font-size:.83rem;color:#DC2626;margin:0 0 10px">⚠️ <b>Cảnh báo bẫy:</b> ${esc(g.watch)}</p>
          <div class="grid-2">
            ${g.ex.map(e => `<div style="padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--paper-2);font-size:.82rem">
              <b>${esc(e.q.replace('_____', '[' + e.ans + ']'))}</b>
              <div style="margin-top:4px;color:var(--ink-2)">→ ${esc(e.why)}</div>
            </div>`).join('')}
          </div>
        </div>`).join('');
    } else if (gramSub === 'confuse') {
      stage.innerHTML = `<div class="grid-2">${D.CONFUSABLES.map(c => `
        <div class="card" style="margin:0">
          <div class="card-h"><h3 style="color:var(--accent)">${esc(c.pair)}</h3><button type="button" class="btn sm" data-cfspk="${esc(c.ex)}">🔊</button></div>
          <div style="font-size:.84rem;margin-bottom:4px">🔹 ${esc(c.a)}</div>
          <div style="font-size:.84rem;margin-bottom:8px">🔸 ${esc(c.b)}</div>
          <div style="font-size:.8rem;color:var(--sapphire);border-top:1px dashed var(--line);padding-top:6px"><i>"${esc(c.ex)}"</i></div>
        </div>`).join('')}</div>`;
      stage.querySelectorAll('[data-cfspk]').forEach(b => b.onclick = () => C.speak(b.dataset.cfspk));
    } else {
      stage.innerHTML = D.STRATEGIES.map(s => `
        <div class="card">
          <div class="card-h"><h3>${esc(s.part)}</h3><span class="badge b-gold">${esc(s.band)}</span></div>
          <div class="grid-2" style="font-size:.85rem">
            <div><b style="color:var(--jade)">✅ Quy trình vàng:</b><ul style="margin:6px 0 0;padding-left:18px">${s.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div><b style="color:#DC2626">⚠️ Bẫy loại trừ:</b><ul style="margin:6px 0 0;padding-left:18px">${s.traps.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
          </div>
        </div>`).join('');
    }
  };

  /* =====================================================================
     6. SPEAKING & WRITING STUDIO (ETS Q1–Q11 + Q1–Q8 W/ TIMERS & MIC)
     ===================================================================== */
  let swSub = 'speak', spkIdx = 0, wrtIdx = 0;

  VIEWS.sw = function (app) {
    let swTimer = null, recStream = null, mediaRec = null, lastAudioURL = null;
    setCleanup(() => {
      C.stopSpeech();
      clearInterval(swTimer);
      if (recStream) { try { recStream.getTracks().forEach(t => t.stop()); } catch (_) {} }
      if (lastAudioURL) { try { URL.revokeObjectURL(lastAudioURL); } catch (_) {} }
    });

    app.innerHTML = `
      <div class="card">
        <div class="card-h">
          <h2>🗣️ Xưởng Luyện Nói &amp; Viết TOEIC (Speaking Q1–11 · Writing Q1–8)</h2>
          <span class="badge b-gold">0–200 / Kỹ năng</span>
        </div>
        <div class="sub-pills" id="swTabs">
          <button type="button" class="pill ${swSub==='speak'?'on':''}" data-sw="speak">🎙️ TOEIC Speaking (11 Tasks)</button>
          <button type="button" class="pill ${swSub==='write'?'on':''}" data-sw="write">✍️ TOEIC Writing (8 Tasks)</button>
          <button type="button" class="pill ${swSub==='guide'?'on':''}" data-sw="guide">📘 Khung Mẫu 200/200</button>
        </div>
      </div>
      <div id="swStage"></div>`;

    app.querySelectorAll('#swTabs button').forEach(b => b.onclick = () => { swSub = b.dataset.sw; VIEWS.sw(app); });
    const stage = document.getElementById('swStage');

    if (swSub === 'speak') {
      const task = D.SPEAKING_TASKS[spkIdx];
      stage.innerHTML = `
        <div class="card">
          <div class="sub-pills" style="margin-bottom:12px">
            ${D.SPEAKING_TASKS.map((t, i) => `<button type="button" class="pill ${i===spkIdx?'on':''}" data-si="${i}">${t.qNum}</button>`).join('')}
          </div>
          <div class="card-h">
            <div><span class="badge b-blue">${esc(task.qNum)} · ${esc(task.type)}</span> <h3 style="display:inline;margin-left:6px">${esc(task.title)}</h3></div>
            <div class="timer-ring" id="spClock">⏱️ Chuẩn bị ${task.prep}s · Nói ${task.speak}s</div>
          </div>
          ${task.svg ? D.SVG_SCENES[task.svg] : ''}
          ${renderGraphic(task.graphic)}
          <div style="padding:14px;border-radius:12px;background:var(--paper-2);border:1px solid var(--line);font-size:.94rem;line-height:1.65;margin:10px 0">
            ${esc(task.prompt)}
          </div>
          ${task.tips ? `<div style="font-size:.82rem;color:var(--jade);margin-bottom:10px">💡 <b>Lưu ý ngắt nhịp:</b> ${esc(task.tips)}</div>` : ''}
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
            <button type="button" class="btn pri" id="spStartTimer">▶ Bắt đầu Thi (Đếm Prep → Speak)</button>
            <button type="button" class="btn blue" id="spListenPrompt">🔊 Nghe Đề / Mẫu Audio ${task.qNum==='Q10'?'(Tự phát 2 lần!)':''}</button>
            <button type="button" class="btn" id="spRecBtn">🎙️ Ghi âm tự kiểm tra</button>
            <button type="button" class="btn gold" id="spShowSample">📘 Xem Bài mẫu 200/200</button>
          </div>
          <div id="spRecOut" style="margin-top:10px"></div>
          <div id="spSampleBox" hidden class="exp-box" style="margin-top:12px">
            <b>🌟 Bài mẫu chuẩn ETS (Điểm cao nhất):</b>
            <div id="spSampleTxt" style="margin-top:6px;white-space:pre-line"></div>
            <button type="button" class="btn sm blue" id="spPlayModel" style="margin-top:8px">🔊 Nghe giọng mẫu AI</button>
          </div>
        </div>`;

      stage.querySelectorAll('[data-si]').forEach(b => b.onclick = () => { spkIdx = +b.dataset.si; VIEWS.sw(app); });
      document.getElementById('spListenPrompt').onclick = () => {
        if (task.qNum === 'Q10') {
          C.playConversation([
            { accent: task.accent || 'US', text: task.prompt },
            { accent: task.accent || 'US', text: 'Repeating the question one more time. ' + task.prompt }
          ]);
        } else {
          C.speak(task.prompt, { accent: task.accent || 'US' });
        }
      };
      document.getElementById('spShowSample').onclick = async () => {
        const bx = document.getElementById('spSampleBox');
        if (!task.sample) {
          const res = await global.FPTSecure.reveal('toeic_sw', { id: 'S_' + task.qNum });
          task.sample = res.sample || task.prompt;
        }
        document.getElementById('spSampleTxt').textContent = task.sample || task.prompt;
        bx.hidden = !bx.hidden;
      };
      document.getElementById('spPlayModel').onclick = () => C.speak(task.sample || task.prompt, { accent: task.accent || 'US' });

      document.getElementById('spStartTimer').onclick = () => {
        clearInterval(swTimer);
        let phase = 'prep', left = task.prep;
        const cl = document.getElementById('spClock');
        const drawClock = () => {
          cl.innerHTML = phase === 'prep' ? `🟡 Đang CHUẨN BỊ: <b>${left}s</b>` : `🔴 BẮT ĐẦU NÓI: <b>${left}s</b>`;
        };
        drawClock();
        swTimer = setInterval(() => {
          left--;
          if (left <= 0) {
            if (phase === 'prep') { phase = 'speak'; left = task.speak; C.sfx('ok'); }
            else { clearInterval(swTimer); cl.innerHTML = '✅ Hết giờ nói!'; C.sfx('win'); C.touchActivity(20); return; }
          }
          drawClock();
        }, 1000);
      };

      document.getElementById('spRecBtn').onclick = async function () {
        const out = document.getElementById('spRecOut');
        if (mediaRec && mediaRec.state === 'recording') {
          mediaRec.stop();
          this.textContent = '🎙️ Ghi âm tự kiểm tra';
          return;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          out.innerHTML = '<small style="color:#DC2626">Trình duyệt hoặc ngữ cảnh ngoại tuyến chưa cấp quyền micro.</small>';
          return;
        }
        try {
          recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const chunks = [];
          mediaRec = new MediaRecorder(recStream);
          mediaRec.ondataavailable = e => chunks.push(e.data);
          mediaRec.onstop = () => {
            recStream.getTracks().forEach(t => t.stop());
            const blob = new Blob(chunks, { type: 'audio/webm' });
            if (lastAudioURL) URL.revokeObjectURL(lastAudioURL);
            lastAudioURL = URL.createObjectURL(blob);
            out.innerHTML = `<b>🎧 Bản thu của bạn (tự đối chiếu phát âm &amp; ngắt nhịp):</b><br><audio controls src="${lastAudioURL}" style="margin-top:6px;width:100%"></audio>`;
            C.touchActivity(15);
          };
          mediaRec.start();
          this.textContent = '⏹️ Dừng ghi âm';
          out.innerHTML = '<span class="badge b-red">🔴 Đang ghi âm giọng nói của bạn... Bấm "Dừng ghi âm" để nghe lại!</span>';
        } catch (err) {
          out.innerHTML = `<small style="color:#DC2626">Không mở được Micro (${esc(err.message)}). Vẫn có thể luyện đếm giờ &amp; nghe bài mẫu bình thường!</small>`;
        }
      };
    } else if (swSub === 'write') {
      const task = D.WRITING_TASKS[wrtIdx];
      stage.innerHTML = `
        <div class="card">
          <div class="sub-pills" style="margin-bottom:12px">
            ${D.WRITING_TASKS.map((t, i) => `<button type="button" class="pill ${i===wrtIdx?'on':''}" data-wi="${i}">${t.qNum}</button>`).join('')}
          </div>
          <div class="card-h">
            <div><span class="badge b-red">${esc(task.qNum)} · ${esc(task.type)}</span> <h3 style="display:inline;margin-left:6px">${esc(task.title || task.type)}</h3></div>
            <div class="timer-ring" id="wrClock">⏱️ Quỹ giờ: ${task.minutes} phút</div>
          </div>
          <div class="split-pane">
            <div>
              ${task.svg ? D.SVG_SCENES[task.svg] : ''}
              ${task.inbox ? `<div class="passage-box" style="margin-bottom:10px"><div class="passage-head">Hộp thư Đề bài</div>${esc(task.inbox)}</div>` : ''}
              <div style="padding:12px;border-radius:12px;background:var(--paper-2);border:1px solid var(--line);font-size:.88rem">${esc(task.prompt)}</div>
              <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center">
                <span style="font-size:.78rem;font-weight:700">Từ khóa kiểm tra:</span>
                ${(task.kw || []).map(k => `<span class="badge" data-kw="${esc(k)}">${esc(k)}</span>`).join('')}
              </div>
            </div>
            <div>
              <textarea id="wrInput" class="txt-area" placeholder="Nhập bài viết tiếng Anh của bạn vào đây... Hệ thống tự động đếm số từ và đánh dấu từ khóa đạt yêu cầu theo thời gian thực."></textarea>
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:8px">
                <div style="font-size:.82rem;font-weight:700">Số từ: <span id="wrWC" style="color:var(--sapphire)">0</span> từ</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button type="button" class="btn pri sm" id="wrTimerBtn">▶ Bấm giờ (${task.minutes}m)</button>
                  <button type="button" class="btn gold sm" id="wrRevSample">📘 Xem Bài mẫu 200/200</button>
                </div>
              </div>
              <div id="wrSampleBox" hidden class="exp-box" style="margin-top:10px">
                <b>🌟 Đáp án Mẫu chuẩn ETS:</b>
                <div id="wrSampleTxt" style="margin-top:6px;white-space:pre-line"></div>
                <button type="button" class="btn sm blue" id="wrSpeakModel" style="margin-top:8px">🔊 Nghe đọc bài mẫu</button>
              </div>
            </div>
          </div>
        </div>`;

      stage.querySelectorAll('[data-wi]').forEach(b => b.onclick = () => { wrtIdx = +b.dataset.wi; VIEWS.sw(app); });
      const inp = document.getElementById('wrInput'), wc = document.getElementById('wrWC');
      inp.oninput = () => {
        const val = inp.value.trim();
        const count = val ? val.split(/\s+/).length : 0;
        wc.textContent = count;
        const low = val.toLowerCase();
        stage.querySelectorAll('[data-kw]').forEach(badge => {
          const hit = low.includes(badge.dataset.kw.toLowerCase().slice(0, 4));
          badge.className = 'badge ' + (hit ? 'b-jade' : '');
        });
      };
      document.getElementById('wrRevSample').onclick = async () => {
        const bx = document.getElementById('wrSampleBox');
        if (!task.sample) {
          const res = await global.FPTSecure.reveal('toeic_sw', { id: 'W_' + task.qNum });
          task.sample = res.sample || '';
        }
        document.getElementById('wrSampleTxt').textContent = task.sample;
        bx.hidden = !bx.hidden; C.touchActivity(10);
      };
      document.getElementById('wrSpeakModel').onclick = () => C.speak(task.sample);
      document.getElementById('wrTimerBtn').onclick = () => {
        clearInterval(swTimer);
        let left = task.minutes * 60;
        const cl = document.getElementById('wrClock');
        swTimer = setInterval(() => {
          left--;
          const m = Math.floor(left / 60), s = String(left % 60).padStart(2, '0');
          cl.textContent = `⏱️ Còn lại: ${m}:${s}`;
          if (left <= 0) { clearInterval(swTimer); cl.textContent = '✅ Hết giờ làm bài!'; C.sfx('win'); }
        }, 1000);
      };
    } else {
      stage.innerHTML = `<div class="grid-2">
        <div class="card"><div class="card-h"><h3>🗣️ Khung chiến thuật Speaking Q1–Q11</h3></div>
          ${D.SW_TEMPLATES.speaking.map(s => `<div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px dashed var(--line)">
            <b style="color:var(--accent)">${esc(s.part)}</b>
            <div style="font-size:.83rem;white-space:pre-line;margin:6px 0">${esc(s.frame)}</div>
            <div style="font-size:.8rem;color:var(--sapphire);background:var(--paper-2);padding:8px 10px;border-radius:9px"><i>Sample: ${esc(s.sample)}</i></div>
          </div>`).join('')}
        </div>
        <div class="card"><div class="card-h"><h3>✍️ Khung chiến thuật Writing Q1–Q8</h3></div>
          ${D.SW_TEMPLATES.writing.map(w => `<div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px dashed var(--line)">
            <b style="color:var(--sapphire)">${esc(w.part)}</b>
            <div style="font-size:.83rem;white-space:pre-line;margin:6px 0">${esc(w.frame)}</div>
            ${w.samples ? w.samples.map(sm => `<div style="font-size:.8rem;margin-top:4px">• <b>[${esc(sm.keywords)}]:</b> ${esc(sm.sentence)}</div>`).join('') : ''}
          </div>`).join('')}
        </div>
      </div>`;
    }
  };

  /* =====================================================================
     7. ARCADE MINI-GAMES (4 GAMES)
     ===================================================================== */
  let gameCur = 'blitz';
  VIEWS.games = function (app) {
    let gTimer = null;
    setCleanup(() => { C.stopSpeech(); clearInterval(gTimer); });

    app.innerHTML = `
      <div class="card">
        <div class="card-h">
          <h2>🎮 Phòng Game Phản xạ TOEIC (4 Chế độ Đua điểm)</h2>
          <span class="badge b-gold">High-score bắn Pháo hoa Tết!</span>
        </div>
        <div class="sub-pills" id="gmTabs">
          <button type="button" class="pill ${gameCur==='blitz'?'on':''}" data-gm="blitz">⚡ Blitz Từ vựng 60s</button>
          <button type="button" class="pill ${gameCur==='collo'?'on':''}" data-gm="collo">🧩 Ghép Collocation</button>
          <button type="button" class="pill ${gameCur==='trap2'?'on':''}" data-gm="trap2">🎧 Săn Bẫy Part 2</button>
          <button type="button" class="pill ${gameCur==='type'?'on':''}" data-gm="type">⌨️ Đánh máy Nhanh</button>
        </div>
      </div>
      <div id="gmStage"></div>`;

    app.querySelectorAll('#gmTabs button').forEach(b => b.onclick = () => { gameCur = b.dataset.gm; VIEWS.games(app); });
    const stage = document.getElementById('gmStage');
    const vocab = C.allVocab();

    if (gameCur === 'blitz') {
      let score = 0, streak = 0, time = 60, started = false;
      function renderBlitz() {
        if (!started) {
          stage.innerHTML = `<div class="card" style="text-align:center;padding:34px 20px">
            <h3>⚡ Vocabulary Blitz 60 Giây</h3>
            <p style="color:var(--ink-2)">Chọn đúng nghĩa tiếng Việt nhanh nhất trong 60 giây. Chuỗi đúng liên tiếp nhân hệ số điểm Combo!</p>
            <button type="button" class="btn pri" id="bzStart">🚀 Bắt đầu ngay!</button>
          </div>`;
          document.getElementById('bzStart').onclick = () => {
            started = true; score = 0; streak = 0; time = 60;
            gTimer = setInterval(() => {
              time--;
              const el = document.getElementById('bzTime');
              if (el) el.textContent = time + 's';
              if (time <= 0) {
                clearInterval(gTimer);
                C.touchActivity(Math.round(score / 10));
                if (score >= 120 && global.FPTTet) global.FPTTet.fireworks();
                C.sfx('win');
                stage.innerHTML = `<div class="card" style="text-align:center;padding:30px">
                  <div style="font-size:2.2rem">🏆</div><h3>Hoàn thành Blitz!</h3>
                  <p style="font-size:1.35rem;font-weight:800;color:var(--accent)">${score} điểm</p>
                  <button type="button" class="btn pri" id="bzAgain">Chơi lại</button></div>`;
                document.getElementById('bzAgain').onclick = () => VIEWS.games(app);
              }
            }, 1000);
            nextBzQ();
          };
          return;
        }
      }
      function nextBzQ() {
        const w = vocab[Math.floor(Math.random() * vocab.length)];
        const opts = [w, ...vocab.filter(x => x.id !== w.id).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
        stage.innerHTML = `<div class="card">
          <div class="card-h">
            <b>⚡ Điểm: <span style="color:var(--accent)">${score}</span> · Combo x${1 + Math.floor(streak / 3)}</b>
            <span class="timer-ring" id="bzTime">${time}s</span>
          </div>
          <div style="text-align:center;margin:14px 0">
            <div style="font-size:1.75rem;font-weight:800;color:var(--sapphire)">${esc(w.word)}</div>
            <div style="font-size:.86rem;color:var(--ink-3)">${esc(w.ipa)} · <i>${esc(w.collocation)}</i></div>
          </div>
          <div class="opt-grid">
            ${opts.map((o, i) => `<button type="button" class="opt-btn bz-o" data-id="${o.id}"><span class="k">${i + 1}</span><span>${esc(o.vi)}</span></button>`).join('')}
          </div>
        </div>`;
        stage.querySelectorAll('.bz-o').forEach(b => b.onclick = () => {
          const ok = b.dataset.id === w.id;
          if (ok) { streak++; score += 10 * (1 + Math.floor(streak / 3)); C.sfx('ok'); }
          else { streak = 0; C.sfx('bad'); }
          nextBzQ();
        });
      }
      renderBlitz();
    } else if (gameCur === 'collo') {
      const sample = vocab.filter(w => w.collocation && w.collocation.split(' ').length >= 2).sort(() => Math.random() - 0.5).slice(0, 6);
      let selA = null, matched = 0, tries = 0;
      const leftList = [...sample].sort(() => Math.random() - 0.5);
      const rightList = [...sample].sort(() => Math.random() - 0.5);
      stage.innerHTML = `<div class="card">
        <div class="card-h"><h3>🧩 Ghép Cụm Collocation Thương mại (6 Cặp)</h3><span id="clStat" class="badge b-blue">Đã ghép: 0/6</span></div>
        <div class="grid-2">
          <div style="display:grid;gap:8px" id="clL">${leftList.map(w => `<button type="button" class="btn" data-id="${w.id}">${esc(w.word)} <small style="opacity:.7">(${esc(w.vi)})</small></button>`).join('')}</div>
          <div style="display:grid;gap:8px" id="clR">${rightList.map(w => `<button type="button" class="btn" data-id="${w.id}">📌 ${esc(w.collocation)}</button>`).join('')}</div>
        </div>
      </div>`;
      stage.querySelectorAll('#clL button').forEach(b => b.onclick = () => {
        if (b.disabled) return;
        stage.querySelectorAll('#clL button').forEach(x => x.classList.remove('on'));
        b.classList.add('on'); selA = b;
      });
      stage.querySelectorAll('#clR button').forEach(b => b.onclick = () => {
        if (b.disabled || !selA) return;
        tries++;
        if (selA.dataset.id === b.dataset.id) {
          matched++; selA.disabled = true; b.disabled = true;
          selA.className = 'btn jade'; b.className = 'btn jade'; selA = null;
          C.sfx('ok');
          document.getElementById('clStat').textContent = `Đã ghép: ${matched}/6`;
          if (matched === 6) {
            C.touchActivity(25);
            if (global.FPTTet) global.FPTTet.fireworks();
            C.toast('🎉', `Xuất sắc! Hoàn thành sau ${tries} lượt ghép!`);
          }
        } else {
          C.sfx('bad');
          selA.classList.remove('on'); selA = null;
        }
      });
    } else if (gameCur === 'trap2') {
      const q = D.PART2[Math.floor(Math.random() * D.PART2.length)];
      stage.innerHTML = `<div class="card">
        <div class="card-h"><h3>🎧 Săn Bẫy Nghe Part 2 (${esc(q.cat)})</h3><button type="button" class="btn pri sm" id="tpPlay">🔊 Nghe câu hỏi</button></div>
        <p style="font-size:.86rem;color:var(--ink-2)">Đọc kỹ câu bẫy bên dưới — chỉ bấm "Nghe câu hỏi" rồi chọn nhanh A / B / C mà không suy nghĩ quá 5 giây!</p>
        <div style="font-weight:700;padding:10px;border-radius:10px;background:var(--paper-2);margin-bottom:10px">${esc(q.q)}</div>
        <div class="opt-grid" style="grid-template-columns:1fr">
          ${q.opts.map((o, oi) => `<button type="button" class="opt-btn tp-opt" data-oi="${oi}"><span class="k">${'ABC'[oi]}</span><span>${esc(o)}</span></button>`).join('')}
        </div>
        <div id="tpOut"></div>
      </div>`;
      document.getElementById('tpPlay').onclick = () => C.speak(q.q);
      stage.querySelectorAll('.tp-opt').forEach(b => b.onclick = async () => {
        stage.querySelectorAll('.tp-opt').forEach(btn => { btn.disabled = true; });
        const res = await global.FPTSecure.grade('toeic', { id: q.id, pick: +b.dataset.oi });
        const ok = !!res.ok;
        stage.querySelectorAll('.tp-opt').forEach((btn, oi) => { if (oi === res.ans) btn.classList.add('ok'); else if (btn === b && !ok) btn.classList.add('bad'); });
        C.sfx(ok ? 'ok' : 'bad');
        if (ok) C.touchActivity(10);
        document.getElementById('tpOut').innerHTML = `<div class="exp-box"><b>${ok?'✅ Tránh bẫy chuẩn xác!':'❌ Trúng bẫy ETS!'}</b> — ${esc(res.expVi)}<br><small>⚠️ ${esc(res.trap)}</small><div style="margin-top:8px"><button type="button" class="btn pri sm" id="tpNext">Ván mới →</button></div></div>`;
        document.getElementById('tpNext').onclick = () => VIEWS.games(app);
      });
    } else {
      const target = vocab.filter(w => !w.word.includes(' ')).sort(() => Math.random() - 0.5)[0];
      stage.innerHTML = `<div class="card">
        <div class="card-h"><h3>⌨️ Đánh máy Nghe – Hiểu – Viết Chính tả chuẩn</h3><button type="button" class="btn sm blue" id="tySay">🔊 Nghe từ</button></div>
        <div style="margin:12px 0">
          <div style="font-size:1.15rem;font-weight:800;color:var(--accent)">${esc(target.vi)}</div>
          <div style="font-size:.82rem;color:var(--sapphire)">Gợi ý: ${esc(target.ipa)} · Chữ cái đầu: <b>${esc(target.word[0].toUpperCase())}___ (${target.word.length} ký tự)</b></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input id="tyIn" type="text" autocomplete="off" placeholder="Gõ từ tiếng Anh chính xác..." style="flex:1 1 200px;padding:9px 12px;border-radius:10px;border:1.5px solid var(--line)">
          <button type="button" class="btn pri" id="tyCheck">Kiểm tra</button>
          <button type="button" class="btn" id="tySkip">Đáp án / Đổi từ</button>
        </div>
        <div id="tyOut"></div>
      </div>`;
      const checkFn = () => {
        const val = document.getElementById('tyIn').value.trim().toLowerCase();
        if (val === target.word.toLowerCase()) {
          C.sfx('ok'); C.touchActivity(15); C.speak(target.word);
          document.getElementById('tyOut').innerHTML = `<div class="exp-box"><b>✅ Tuyệt vời: ${esc(target.word)}!</b> — <i>${esc(target.exEn)}</i> <button type="button" class="btn pri sm" id="tyNext" style="margin-left:8px">Từ tiếp →</button></div>`;
          document.getElementById('tyNext').onclick = () => VIEWS.games(app);
        } else {
          C.sfx('bad');
          document.getElementById('tyOut').innerHTML = `<div class="exp-box" style="border-color:#DC2626">Chưa khớp hoàn toàn, thử lại hoặc bấm "Đáp án"!</div>`;
        }
      };
      document.getElementById('tySay').onclick = () => C.speak(target.word);
      document.getElementById('tyCheck').onclick = checkFn;
      document.getElementById('tyIn').onkeydown = e => { if (e.key === 'Enter') checkFn(); };
      document.getElementById('tySkip').onclick = () => {
        document.getElementById('tyOut').innerHTML = `<div class="exp-box">Đáp án: <b>${esc(target.word)}</b> (${esc(target.ipa)}) <button type="button" class="btn sm pri" id="tyNext2" style="margin-left:8px">Từ mới →</button></div>`;
        document.getElementById('tyNext2').onclick = () => VIEWS.games(app);
      };
    }
  };

  /* =====================================================================
     8. MOCK EXAMS & ETS 10–990 SCALED SCORE REPORT
     ===================================================================== */
  VIEWS.exam = function (app) {
    let exTimer = null;
    setCleanup(() => { C.stopSpeech(); clearInterval(exTimer); });

    function buildPool(mode) {
      const p1 = D.PART1.map((x, i) => ({ id: x.id, part: 1, skill: 'L', q: `Part 1 · Ảnh #${i + 1}`, svg: x.svg, audioLines: x.opts.map((t, oi) => ({ accent: 'US', text: `${'ABCD'[oi]}. ${t}` })), opts: x.opts, ans: x.ans, exp: x.expVi }));
      const p2 = D.PART2.map((x, i) => ({ id: x.id, part: 2, skill: 'L', q: `Part 2 · Câu #${i + 1} (${x.cat}) — Bấm nghe Audio để chọn A/B/C`, audioLines: [{ accent: 'US', text: x.q }, ...x.opts.map((t, oi) => ({ accent: 'US', text: `${'ABC'[oi]}. ${t}` }))], opts: x.opts, ans: x.ans, exp: x.expVi }));
      const p3 = D.PART3.flatMap(s => s.qs.map((q, qi) => ({ id: `${s.id}_${qi}`, part: 3, skill: 'L', q: `Part 3 (${s.topic}) · ${q.q}`, graphic: s.graphic, audioLines: s.lines, opts: q.opts, ans: q.ans, exp: q.expVi })));
      const p4 = D.PART4.flatMap(s => s.qs.map((q, qi) => ({ id: `${s.id}_${qi}`, part: 4, skill: 'L', q: `Part 4 (${s.topic}) · ${q.q}`, graphic: s.graphic, audioLines: s.lines, opts: q.opts, ans: q.ans, exp: q.expVi })));
      const p5 = D.PART5.map(x => ({ id: x.id, part: 5, skill: 'R', q: `Part 5 · ${x.q}`, opts: x.opts, ans: x.ans, exp: x.expVi }));
      const p6 = D.PART6.flatMap(s => s.qs.map((q, qi) => ({ id: `${s.id}_${qi}`, part: 6, skill: 'R', passageTitle: s.title, passageBody: s.body, q: `Part 6 · ${q.q}`, opts: q.opts, ans: q.ans, exp: q.expVi })));
      const p7 = D.PART7.flatMap(s => s.qs.map((q, qi) => ({ id: `${s.id}_${qi}`, part: 7, skill: 'R', multiPassages: s.passages, q: `Part 7 · ${q.q}`, opts: q.opts, ans: q.ans, exp: q.expVi })));

      if (mode === 'mini') return [...p1.slice(0, 3), ...p2.slice(0, 5), ...p3.slice(0, 3), ...p5.slice(0, 8), ...p6.slice(0, 2), ...p7.slice(0, 3)];
      if (mode === 'listen') return [...p1.slice(0, 6), ...p2.slice(0, 12), ...p3.slice(0, 6), ...p4.slice(0, 6)];
      if (mode === 'read') return [...p5.slice(0, 16), ...p6.slice(0, 8), ...p7.slice(0, 6)];
      return [...p1.slice(0, 6), ...p2.slice(0, 12), ...p3.slice(0, 6), ...p4.slice(0, 6), ...p5.slice(0, 16), ...p6.slice(0, 8), ...p7.slice(0, 6)];
    }

    function paintLobby() {
      clearInterval(exTimer);
      const hist = C.ST.examHistory || [];
      app.innerHTML = `
        <div class="card">
          <div class="card-h"><h2>📝 Phòng Thi thử TOEIC Chuẩn ETS (Quy đổi 10 – 990)</h2><span class="badge b-red">Chấm điểm tức thì</span></div>
          <p style="font-size:.87rem;color:var(--ink-2)">Chọn chế độ đề thi có đồng hồ đếm ngược, Audio chuẩn Nghe Phần 1–4, Đọc Phần 5–7 và bảng quy đổi điểm <b>Listening (5–495) + Reading (5–495) + CEFR</b>:</p>
          <div class="grid-4">
            <div class="q-card" style="margin:0;display:flex;flex-direction:column;gap:8px">
              <b>⚡ Mini Diagnostic (24Q)</b>
              <small style="color:var(--ink-2)">15 phút · Đánh giá nhanh đủ 6 phần L&amp;R</small>
              <button type="button" class="btn pri sm" style="margin-top:auto" data-exm="mini">Bắt đầu 24Q</button>
            </div>
            <div class="q-card" style="margin:0;display:flex;flex-direction:column;gap:8px">
              <b>🎧 Listening Intensive (30Q)</b>
              <small style="color:var(--ink-2)">22 phút · Toàn diện Part 1–4 + Graphic</small>
              <button type="button" class="btn blue sm" style="margin-top:auto" data-exm="listen">Bắt đầu Nghe</button>
            </div>
            <div class="q-card" style="margin:0;display:flex;flex-direction:column;gap:8px">
              <b>📖 Reading Intensive (30Q)</b>
              <small style="color:var(--ink-2)">25 phút · Part 5–7 đơn/kép/ba đoạn văn</small>
              <button type="button" class="btn gold sm" style="margin-top:auto" data-exm="read">Bắt đầu Đọc</button>
            </div>
            <div class="q-card" style="margin:0;display:flex;flex-direction:column;gap:8px">
              <b>🏆 Full Marathon Mock (60Q)</b>
              <small style="color:var(--ink-2)">45 phút · 30 Nghe + 30 Đọc quy đổi 990</small>
              <button type="button" class="btn jade sm" style="margin-top:auto" data-exm="full">Thi Tổng hợp 60Q</button>
            </div>
          </div>
        </div>
        ${hist.length ? `<div class="card">
          <div class="card-h"><h3>📈 Lịch sử Thi thử gần đây</h3></div>
          <div class="tbl-wrap"><table><thead><tr><th>Ngày</th><th>Chế độ</th><th>Listening</th><th>Reading</th><th>Tổng ETS</th><th>CEFR</th></tr></thead>
          <tbody>${hist.slice(0, 10).map(h => `<tr><td>${esc(h.date)}</td><td>${esc(h.mode)}</td><td><b>${h.L}</b>/495</td><td><b>${h.R}</b>/495</td><td><b style="color:var(--accent)">${h.total}</b>/990</td><td><span class="badge b-jade">${esc(h.cefr)}</span></td></tr>`).join('')}</tbody></table></div>
        </div>` : ''}`;

      app.querySelectorAll('[data-exm]').forEach(b => b.onclick = () => startExam(b.dataset.exm));
    }

    function startExam(mode) {
      const pool = buildPool(mode);
      const mins = mode === 'mini' ? 15 : mode === 'listen' ? 22 : mode === 'read' ? 25 : 45;
      let secsLeft = mins * 60, cur = 0;
      const answers = new Array(pool.length).fill(-1);

      function paintRunner() {
        const item = pool[cur];
        const answeredCount = answers.filter(a => a >= 0).length;
        app.innerHTML = `
          <div class="exam-sticky">
            <div><b>Câu ${cur + 1}/${pool.length}</b> · <span class="badge b-blue">Part ${item.part}</span> · Đã làm ${answeredCount}/${pool.length}</div>
            <div style="display:flex;gap:8px;align-items:center">
              <div class="timer-ring" id="exClock">⏱️ ${Math.floor(secsLeft / 60)}:${String(secsLeft % 60).padStart(2, '0')}</div>
              <button type="button" class="btn pri sm" id="exSubmit">Nộp bài &amp; Chấm điểm</button>
              <button type="button" class="btn sm" id="exQuit">Thoát</button>
            </div>
          </div>
          <div class="card">
            ${item.svg ? D.SVG_SCENES[item.svg] : ''}
            ${item.audioLines ? `<div class="audio-bar"><button type="button" class="btn pri sm" id="exPlayAudio">🔊 Phát Audio Phần Nghe</button><span style="font-size:.82rem;color:var(--ink-2)">Bấm để nghe thoại/câu mô tả Part ${item.part}</span></div>` : ''}
            ${renderGraphic(item.graphic)}
            ${item.passageBody ? `<div class="passage-box" style="margin-bottom:12px"><div class="passage-head">${esc(item.passageTitle)}</div>${esc(item.passageBody)}</div>` : ''}
            ${item.multiPassages ? `<div style="display:grid;gap:10px;margin-bottom:12px">${item.multiPassages.map(ps => `<div class="passage-box"><div class="passage-head">${esc(ps.head)}</div>${esc(ps.body)}</div>`).join('')}</div>` : ''}
            <div style="font-weight:800;font-size:1rem;margin-bottom:10px">${esc(item.q)}</div>
            <div class="opt-grid">
              ${item.opts.map((o, oi) => `<button type="button" class="opt-btn ${answers[cur]===oi?'ok':''}" data-eoi="${oi}"><span class="k">${'ABCD'[oi]}</span><span>${esc(item.part <= 2 ? 'Phương án ' + 'ABCD'[oi] + ' (Nghe Audio)' : o)}</span></button>`).join('')}
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:14px">
              <button type="button" class="btn sm" id="exPrev" ${cur===0?'disabled':''}>← Câu trước</button>
              <button type="button" class="btn sm blue" id="exNext">${cur===pool.length-1?'Xem lại bảng câu hỏi':'Câu tiếp theo →'}</button>
            </div>
            <div class="pal-grid">
              ${pool.map((_, i) => `<button type="button" class="pal-btn ${answers[i]>=0?'ans':''} ${i===cur?'cur':''}" data-pi="${i}">${i + 1}</button>`).join('')}
            </div>
          </div>`;

        if (document.getElementById('exPlayAudio')) {
          document.getElementById('exPlayAudio').onclick = () => C.playConversation(item.audioLines);
        }
        app.querySelectorAll('[data-eoi]').forEach(b => b.onclick = () => {
          answers[cur] = +b.dataset.eoi;
          C.sfx('ok');
          paintRunner();
        });
        document.getElementById('exPrev').onclick = () => { if (cur > 0) { C.stopSpeech(); cur--; paintRunner(); } };
        document.getElementById('exNext').onclick = () => { if (cur < pool.length - 1) { C.stopSpeech(); cur++; paintRunner(); } };
        app.querySelectorAll('[data-pi]').forEach(b => b.onclick = () => { C.stopSpeech(); cur = +b.dataset.pi; paintRunner(); });
        document.getElementById('exQuit').onclick = paintLobby;
        document.getElementById('exSubmit').onclick = finishExam;
      }

      async function finishExam() {
        clearInterval(exTimer); C.stopSpeech();
        const graded = await global.FPTSecure.gradeToeicExam(pool.map((item, i) => ({ id: item.id, part: item.part, pick: answers[i] })));
        const { L, R, total, cefr, lOk, lTot, rOk, rTot, partStats, wrongItems } = graded;
        pool.forEach((item, i) => {
          const isWrong = wrongItems.some(w => w.id === item.id);
          C.markQResult(item.id, answers[i] >= 0 && !isWrong);
        });

        C.ST.examHistory = [{
          date: C.todayStr(), mode: mode.toUpperCase(),
          L, R, total, cefr
        }, ...(C.ST.examHistory || [])].slice(0, 30);
        C.saveST(); C.updateHeaderStats();
        if (total >= 650 && global.FPTTet) global.FPTTet.fireworks();
        C.sfx('win');

        app.innerHTML = `<div class="card" style="text-align:center">
          <div style="font-size:2.4rem">🎓</div>
          <h2>Kết quả Đánh giá Năng lực ETS Quy đổi</h2>
          <div style="font-size:2.4rem;font-weight:900;color:var(--accent);margin:6px 0">${total} / 990 <span class="badge b-jade" style="font-size:.9rem;vertical-align:middle">CEFR ${esc(cefr)}</span></div>
          <div style="display:flex;justify-content:center;gap:18px;flex-wrap:wrap;font-size:.95rem;margin-bottom:14px">
            <span>🎧 Listening quy đổi: <b>${L}/495</b> (${lOk}/${lTot} đúng)</span>
            <span>📖 Reading quy đổi: <b>${R}/495</b> (${rOk}/${rTot} đúng)</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:14px">
            ${Object.entries(partStats).map(([pt, v]) => `<span class="badge b-gold">Part ${pt}: ${v.ok}/${v.tot} đúng</span>`).join('')}
          </div>
          <button type="button" class="btn pri" id="exBack">← Quay lại Phòng Thi</button>
        </div>
        ${wrongItems.length ? `<div class="card"><div class="card-h"><h3>🔍 Ôn lại ${wrongItems.length} Câu chưa đúng</h3></div>
          ${wrongItems.map(w => `<div style="padding:10px 0;border-bottom:1px solid var(--line)">
            <b>[Part ${w.part}] ${esc(w.q)}</b><br>
            <span style="color:var(--jade)">Đáp án đúng (${'ABCD'[w.ans]}): <b>${esc(w.ansText)}</b></span><br>
            <small style="color:var(--ink-2)">${esc(w.expVi)}</small>
          </div>`).join('')}
        </div>` : ''}`;
        document.getElementById('exBack').onclick = paintLobby;
      }

      exTimer = setInterval(() => {
        secsLeft--;
        const cl = document.getElementById('exClock');
        if (cl) cl.textContent = `⏱️ ${Math.floor(secsLeft / 60)}:${String(secsLeft % 60).padStart(2, '0')}`;
        if (secsLeft <= 0) finishExam();
      }, 1000);
      paintRunner();
    }

    paintLobby();
  };

  global.TOEICViews = VIEWS;
  global.TOEICViewsCleanup = () => setCleanup(null);
})(window);
