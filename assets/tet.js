/* =====================================================================
   FPT ÔN TẬP — XUÂN ĐINH MÙI 2027 · TẾT WONDERLAND STUDIO ENGINE
   Hoa Mai 5 cánh · Hoa Đào · Đèn Lồng Tương Tác · Pháo Hoa 60fps
   Bao Lì Xì Khai Bút · Nhạc Xuân Ngũ Cung Web Audio (100% Offline)
   ===================================================================== */
(function (global) {
  'use strict';
  if (global.__FPT_TET_LOADED) return;
  global.__FPT_TET_LOADED = true;

  const KEY = 'fpt-ontap:tet2027';
  const DEFAULT_ST = {
    preset: 'xuan', // xuan | giaothua | khaibut | focus
    sparkles: true,
    minimized: false,
    songIdx: 0,
    lixiIdx: -1
  };

  function loadST() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      return { ...DEFAULT_ST, ...(raw && typeof raw === 'object' ? raw : {}) };
    } catch (_) {
      return { ...DEFAULT_ST };
    }
  }
  function saveST() {
    try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (_) {}
  }
  const ST = loadST();

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- 1. SCOPED EDITORIAL TẾT CSS ---------- */
  const CSS = `
  html.tet-on { --tet-red:#B91C1C; --tet-lacquer:#7F1D1D; --tet-gold:#D97706; --tet-champagne:#FDE68A; --tet-peach:#F472B6; --tet-jade:#059669; }
  html[data-theme="dark"].tet-on { --tet-gold:#FBBF24; --tet-red:#EF4444; --tet-jade:#34D399; }

  #tetFxCv { position:fixed; inset:0; width:100%; height:100%; pointer-events:none; z-index:940; display:block; }
  html.tet-focus #tetFxCv, html.tet-focus .tet-garland, html.tet-focus .tet-hero-aura, html.tet-focus .tet-countdown-pill { display:none!important; }

  /* Subtle Lacquer-Gold Sticky Navbar Trim */
  html.tet-on .lp-nav, html.tet-on .top-bar, html.tet-on .cs-nav {
    border-bottom-color: rgba(217,119,6,.36)!important;
    box-shadow: 0 2px 14px rgba(185,28,28,.07), inset 0 -1px 0 rgba(253,230,138,.65)!important;
  }

  /* Interactive Hero Silk Lanterns + Apricot Garland */
  .tet-garland { position:relative; width:100%; max-width:100%; height:36px; overflow:hidden; pointer-events:none; z-index:6; margin-bottom:-34px; }
  .hero .tet-garland, .cs-hero .tet-garland { margin-bottom:-10px; }
  .tet-garland svg { width:100%; height:36px; display:block; overflow:hidden; }
  html.tet-on .hero > *:not(.tet-hero-aura):not(.hero-grid):not(.hero-svg-bg):not(.tet-garland),
  html.tet-on .lp-hero > *:not(.tet-hero-aura):not(.lp-mesh):not(.lp-spot):not(.lp-particles):not(.tet-garland),
  html.tet-on .cs-hero > .cs-hero-in { position:relative; z-index:2; }

  .tet-lantern { pointer-events:auto; cursor:pointer; transform-box:fill-box; transform-origin:50% 0%; transition:filter .2s; }
  .tet-lantern:hover { filter:brightness(1.22) drop-shadow(0 0 8px rgba(251,191,36,.8)); }
  .tet-lantern.swing { animation:tetSwing 1.5s cubic-bezier(.36,.07,.19,.97) both; }
  .tet-lan-glow { animation:tetLanGlow 3s ease-in-out infinite alternate; }
  @keyframes tetSwing { 0%{transform:rotate(0)} 20%{transform:rotate(14deg)} 45%{transform:rotate(-11deg)} 70%{transform:rotate(6deg)} 88%{transform:rotate(-3deg)} 100%{transform:rotate(0)} }
  @keyframes tetLanGlow { from{opacity:.82} to{opacity:1} }

  /* Hero Warm Spring Sunrise + Gold Sparkles Backdrop */
  .tet-hero-aura { position:absolute; inset:0; pointer-events:none; z-index:0; overflow:hidden; opacity:0; transition:opacity .5s ease; }
  html.tet-on .tet-hero-aura { opacity:1; }
  .tet-aura-ribbon {
    position:absolute; inset:-22% -12%;
    background:
      radial-gradient(48% 55% at 16% 22%, rgba(251,191,36,.18), transparent 68%),
      radial-gradient(44% 52% at 84% 20%, rgba(244,63,94,.16), transparent 68%),
      radial-gradient(42% 48% at 52% 86%, rgba(16,185,129,.12), transparent 70%);
    filter:blur(26px); animation:tetAurora 20s ease-in-out infinite alternate; will-change:transform;
  }
  html.tet-giaothua .tet-aura-ribbon {
    background:
      radial-gradient(52% 58% at 22% 24%, rgba(239,68,68,.24), transparent 68%),
      radial-gradient(48% 54% at 78% 18%, rgba(250,204,21,.28), transparent 68%),
      radial-gradient(46% 50% at 50% 82%, rgba(244,114,182,.18), transparent 70%);
  }
  html.tet-khaibut .tet-aura-ribbon {
    background:
      radial-gradient(50% 56% at 25% 25%, rgba(253,230,138,.20), transparent 68%),
      radial-gradient(44% 50% at 80% 24%, rgba(5,150,105,.15), transparent 68%);
  }
  @keyframes tetAurora { from{transform:translate3d(-3%,-2%,0) scale(1)} to{transform:translate3d(4%,3%,0) scale(1.06)} }

  .tet-sparks { position:absolute; inset:0; background-image:
    radial-gradient(1.8px 1.8px at 14% 28%, rgba(253,230,138,.88), transparent),
    radial-gradient(2.2px 2.2px at 28% 64%, rgba(251,191,36,.85), transparent),
    radial-gradient(1.6px 1.6px at 46% 18%, rgba(255,255,255,.78), transparent),
    radial-gradient(2px 2px at 68% 42%, rgba(253,164,175,.85), transparent),
    radial-gradient(1.8px 1.8px at 84% 72%, rgba(253,230,138,.88), transparent),
    radial-gradient(2px 2px at 92% 24%, rgba(251,191,36,.85), transparent);
    opacity:.68; animation:tetTwinkle 3.8s ease-in-out infinite alternate;
  }
  @keyframes tetTwinkle { from{opacity:.4} to{opacity:.9} }

  /* Portal Tết Đinh Mùi 2027 Countdown Pill */
  .tet-countdown-pill {
    display:inline-flex; flex-wrap:wrap; align-items:center; gap:4px 8px; max-width:100%; padding:5px 14px; margin-bottom:12px;
    border-radius:999px; font-size:.78rem; font-weight:700; letter-spacing:.01em; text-align:left;
    background:linear-gradient(135deg, rgba(254,242,242,.95), rgba(254,249,195,.95));
    border:1.5px solid rgba(217,119,6,.62); color:#991B1B;
    box-shadow:0 4px 16px rgba(185,28,28,.12), inset 0 1px 0 rgba(255,255,255,.8); cursor:pointer; transition:transform .2s, box-shadow .2s;
  }
  .tet-countdown-pill:hover { transform:translateY(-2px); box-shadow:0 8px 22px rgba(217,119,6,.26); }
  .tet-countdown-pill b { color:#B45309; }
  html[data-theme="dark"] .tet-countdown-pill {
    background:linear-gradient(135deg, rgba(127,29,29,.52), rgba(146,64,14,.46));
    color:#FEF08A; border-color:rgba(251,191,36,.52);
  }
  html[data-theme="dark"] .tet-countdown-pill b { color:#FDE047; }

  /* Subtle Spring Lacquer Sheen on Cards */
  html.tet-on .pf-card[data-status="available"]:hover,
  html.tet-on .card:hover {
    box-shadow: 0 12px 28px rgba(185,28,28,.10), 0 0 0 1.5px rgba(217,119,6,.48);
  }

  /* Floating Frosted Lacquer-Gold Tết Control Dock */
  #tetDock {
    position:fixed; left:14px; bottom:max(14px, env(safe-area-inset-bottom)); z-index:970;
    display:flex; align-items:center; gap:4px; padding:5px 7px; border-radius:999px;
    background:rgba(255,251,242,.90); -webkit-backdrop-filter:blur(14px) saturate(150%); backdrop-filter:blur(14px) saturate(150%);
    border:1.5px solid rgba(217,119,6,.55); box-shadow:0 8px 28px rgba(127,29,29,.18), 0 0 0 1px rgba(255,255,255,.6) inset;
    color:#450A0A; font-family:inherit; max-width:calc(100vw - 84px); transition:transform .22s ease, opacity .22s ease;
  }
  html[data-theme="dark"] #tetDock {
    background:rgba(30,14,18,.90); color:#FEF3C7; border-color:rgba(251,191,36,.48);
    box-shadow:0 10px 30px rgba(0,0,0,.5);
  }
  @media (prefers-color-scheme:dark) { html:not([data-theme="light"]) #tetDock {
    background:rgba(30,14,18,.90); color:#FEF3C7; border-color:rgba(251,191,36,.48);
    box-shadow:0 10px 30px rgba(0,0,0,.5);
  }}
  #tetDock.min { padding:4px; }
  #tetDock.min .tet-dock-ext { display:none!important; }
  .tet-btn {
    display:inline-flex; align-items:center; gap:4px; padding:5px 9px; border-radius:999px; border:none;
    background:transparent; color:inherit; font-size:.77rem; font-weight:700; cursor:pointer; white-space:nowrap;
    transition:background .15s, transform .12s;
  }
  .tet-btn:hover { background:rgba(217,119,6,.14); }
  .tet-btn:active { transform:scale(.94); }
  .tet-btn.on { background:linear-gradient(135deg,#B91C1C,#DC2626); color:#FEF08A; box-shadow:0 2px 8px rgba(185,28,28,.34); }
  .tet-btn.gold { background:linear-gradient(135deg,#FEF08A,#FBBF24); color:#7F1D1D; box-shadow:0 2px 8px rgba(217,119,6,.25); }
  .tet-btn-main { width:30px; height:30px; padding:0; justify-content:center; border-radius:50%; background:linear-gradient(135deg,#B91C1C,#991B1B); color:#FEF08A; font-size:.96rem; box-shadow:0 2px 10px rgba(185,28,28,.42); border:1px solid rgba(253,230,138,.65); }
  @media(max-width:480px){ .tet-hide-xs { display:none; } .tet-btn { padding:5px 7px; font-size:.74rem; } }

  /* Music Equalizer */
  .tet-eq { display:inline-flex; align-items:flex-end; gap:1.5px; height:10px; }
  .tet-eq i { width:2px; background:currentColor; border-radius:2px; animation:tetEq .68s ease-in-out infinite alternate; }
  .tet-eq i:nth-child(2){ animation-delay:.18s; }
  .tet-eq i:nth-child(3){ animation-delay:.36s; }
  @keyframes tetEq { from{height:3px} to{height:10px} }

  /* Luxury Tết Modal */
  #tetModal {
    position:fixed; inset:0; z-index:990; background:rgba(24,6,8,.66);
    -webkit-backdrop-filter:blur(8px); backdrop-filter:blur(8px);
    display:grid; place-items:center; padding:16px;
  }
  #tetModal[hidden] { display:none!important; }
  .tet-dialog {
    width:min(550px, 100%); max-height:90vh; overflow:auto; border-radius:22px; padding:22px;
    background:linear-gradient(160deg,#FFFDF7 0%,#FEF3C7 100%); color:#450A0A;
    border:2px solid rgba(217,119,6,.65); box-shadow:0 24px 64px rgba(0,0,0,.42); position:relative;
  }
  html[data-theme="dark"] .tet-dialog {
    background:linear-gradient(160deg,#1F0B10 0%,#2B1116 100%); color:#FEF3C7;
    border-color:rgba(251,191,36,.52);
  }
  .tet-d-head { display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px; }
  .tet-d-title { font-weight:800; font-size:1.08rem; display:flex; align-items:center; gap:8px; }
  .tet-d-close { width:32px; height:32px; border-radius:50%; border:1px solid rgba(217,119,6,.45); display:grid; place-items:center; font-weight:800; cursor:pointer; background:transparent; color:inherit; }
  .tet-d-close:hover { background:rgba(185,28,28,.16); color:#DC2626; }
  .tet-sec-lbl { font-size:.75rem; font-weight:800; text-transform:uppercase; letter-spacing:.08em; opacity:.75; margin:14px 0 8px; }
  .tet-presets { display:grid; grid-template-columns:repeat(2,1fr); gap:8px; }
  @media(max-width:440px){ .tet-presets { grid-template-columns:1fr; } }
  .tet-pre-card {
    text-align:left; padding:10px 12px; border-radius:14px; border:1.5px solid rgba(217,119,6,.32);
    background:rgba(255,255,255,.55); cursor:pointer; transition:all .16s; color:inherit; font-family:inherit;
  }
  html[data-theme="dark"] .tet-pre-card { background:rgba(255,255,255,.06); }
  .tet-pre-card:hover { border-color:#D97706; transform:translateY(-1px); }
  .tet-pre-card.on { border-color:#B91C1C; background:linear-gradient(135deg,rgba(185,28,28,.14),rgba(251,191,36,.20)); }
  .tet-pre-card b { display:block; font-size:.86rem; }
  .tet-pre-card small { display:block; font-size:.74rem; opacity:.8; margin-top:2px; }

  /* Interactive Bao Lì Xì Khai Bút */
  .tet-lixi-stage {
    margin-top:8px; border-radius:18px; padding:18px 16px; text-align:center; position:relative; overflow:hidden;
    background:radial-gradient(circle at 50% 20%, #B91C1C 0%, #7F1D1D 72%, #450A0A 100%); color:#FEF3C7;
    border:1.5px solid rgba(253,230,138,.62); box-shadow:inset 0 0 36px rgba(251,191,36,.20);
  }
  .tet-lixi-env {
    width:96px; height:126px; margin:0 auto 12px; border-radius:14px; position:relative;
    background:linear-gradient(160deg,#EF4444,#991B1B); border:2px solid #FDE68A;
    box-shadow:0 12px 26px rgba(0,0,0,.38), inset 0 0 18px rgba(253,230,138,.25);
    display:grid; place-items:center; cursor:pointer; user-select:none; transition:transform .28s cubic-bezier(.34,1.5,.64,1);
  }
  .tet-lixi-env::before {
    content:""; position:absolute; top:0; left:0; right:0; height:42px;
    border-radius:12px 12px 50% 50%; background:linear-gradient(180deg,#DC2626,#B91C1C);
    border-bottom:2px solid #FDE68A;
  }
  .tet-lixi-seal {
    position:relative; z-index:2; width:38px; height:38px; border-radius:50%; margin-top:-6px;
    background:radial-gradient(circle,#FEF08A,#D97706); color:#7F1D1D; font-weight:900; font-size:1.15rem;
    display:grid; place-items:center; box-shadow:0 2px 8px rgba(0,0,0,.3); border:1.5px solid #FFFBEB;
  }
  .tet-lixi-env:hover { transform:translateY(-3px) scale(1.05); }
  .tet-lixi-env.pop { animation:tetLixiPop .55s ease; }
  @keyframes tetLixiPop { 0%{transform:scale(1)} 30%{transform:scale(1.12) rotate(-6deg)} 65%{transform:scale(1.08) rotate(5deg)} 100%{transform:scale(1)} }
  .tet-actions-row { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-top:10px; }
  .tet-pill-btn {
    padding:7px 14px; border-radius:999px; border:1px solid rgba(253,230,138,.45); font-size:.8rem; font-weight:700;
    cursor:pointer; background:rgba(255,255,255,.14); color:#FFFBEB; transition:transform .12s, background .15s; font-family:inherit;
  }
  .tet-pill-btn:hover { background:rgba(255,255,255,.25); transform:translateY(-1px); }
  .tet-pill-btn.pri { background:linear-gradient(135deg,#FBBF24,#D97706); color:#450A0A; border-color:#FEF08A; }
  .tet-wish-box { margin-top:12px; padding:11px 13px; border-radius:12px; background:rgba(0,0,0,.22); font-size:.85rem; line-height:1.55; border:1px dashed rgba(253,230,138,.55); }
  .tet-songs { display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
  .tet-song-btn { flex:1 1 auto; padding:7px 10px; border-radius:10px; border:1px solid rgba(217,119,6,.36); background:rgba(217,119,6,.08); font-size:.78rem; font-weight:700; cursor:pointer; color:inherit; font-family:inherit; }
  .tet-song-btn.on { background:linear-gradient(135deg,#B91C1C,#991B1B); color:#FEF08A; border-color:transparent; }

  html.lp-reduce .tet-aura-ribbon, html.lp-reduce .tet-sparks, html.lp-reduce .tet-lan-glow, html.lp-reduce .tet-eq i { animation:none!important; }
  `;

  /* ---------- 2. PENTATONIC VIETNAMESE SPRING WEB AUDIO SYNTHESIZER ---------- */
  const NOTES = {
    C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.00, A4: 440.00,
    C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.00, C6: 1046.50
  };
  const CHIME_PENTA = ['C5','D5','E5','G5','A5','C6','A5','G5'];
  const SONGS = [
    {
      name: '🏮 Ngũ Cung Đón Xuân',
      tempo: 132,
      seq: [
        ['E5',1,'C4'],['G5',1],['E5',1],['D5',1], ['C5',1.5,'G4'],['D5',.5],['E5',2],
        ['G5',1,'C4'],['A5',1],['G5',1],['E5',1], ['D5',2,'G4'],['C5',2,'C4'],
        ['E5',1,'C4'],['G5',1],['A5',1.5],['C6',.5], ['A5',1,'G4'],['G5',1],['E5',2],
        ['D5',1,'G4'],['E5',1],['G5',1],['E5',1], ['D5',1.5],['C5',2.5,'C4']
      ]
    },
    {
      name: '🧧 Cung Hỷ Xuân Sang',
      tempo: 148,
      seq: [
        ['E5',1,'C4'],['E5',1],['E5',1.5],['D5',.5], ['C5',1,'G4'],['D5',1],['E5',2],
        ['G5',1,'C4'],['G5',1],['G5',1.5],['E5',.5], ['D5',1,'G4'],['C5',1],['D5',2],
        ['A5',1,'G4'],['G5',1],['E5',1],['D5',1], ['C5',1,'C4'],['D5',1],['E5',2],
        ['G5',1,'G4'],['E5',1],['D5',1],['C5',1], ['C5',3,'C4'],['G4',1]
      ]
    },
    {
      name: '🎋 Đàn Tranh Khai Bút',
      tempo: 94,
      seq: [
        ['C5',1.5,'C4'],['E5',.5],['G5',2], ['A5',1.5,'G4'],['G5',.5],['E5',2],
        ['D5',1,'G4'],['E5',1],['G5',2], ['E5',1.5,'C4'],['D5',.5],['C5',2],
        ['G5',1.5,'C4'],['A5',.5],['C6',2], ['A5',1,'G4'],['G5',1],['E5',2],
        ['D5',1.5,'G4'],['E5',.5],['D5',1],['C5',3,'C4']
      ]
    }
  ];

  let audioCtx = null, masterOut = null, audioUnlocked = false, musicPlaying = false, musicTimer = 0, stepIdx = 0;
  const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  function unlockAudioOutput() {
    try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (_) {}
    if (!audioUnlocked && typeof Audio !== 'undefined') {
      audioUnlocked = true;
      try {
        const a = new Audio(SILENT_WAV);
        a.setAttribute('playsinline', '');
        a.volume = 0.01;
        const p = a.play();
        if (p && p.catch) p.catch(() => { audioUnlocked = false; });
      } catch (_) {}
    }
  }
  if (typeof document !== 'undefined') {
    ['pointerdown', 'touchstart'].forEach(ev =>
      document.addEventListener(ev, unlockAudioOutput, { once: true, passive: true })
    );
  }

  function ensureAudio() {
    unlockAudioOutput();
    if (!audioCtx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (AC) {
        audioCtx = new AC();
        try {
          masterOut = audioCtx.createDynamicsCompressor();
          masterOut.connect(audioCtx.destination);
        } catch (_) { masterOut = audioCtx.destination; }
      }
    }
    if (audioCtx && audioCtx.state !== 'running') {
      return audioCtx.resume().catch(() => {}).then(() => audioCtx);
    }
    return Promise.resolve(audioCtx);
  }

  function playZither(freq, durSec, gainPeak, warmBassFreq) {
    ensureAudio().then(ctx => {
      if (!ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime, dest = masterOut || ctx.destination;
      const peak = gainPeak || 0.22;
      try {
        // Pluck envelope mimicking Vietnamese Đàn Tranh / Bell resonance
        const osc1 = ctx.createOscillator(), osc2 = ctx.createOscillator(), g = ctx.createGain();
        osc1.type = 'triangle'; osc1.frequency.setValueAtTime(freq, t);
        osc2.type = 'sine'; osc2.frequency.setValueAtTime(freq * 2, t);
        const g2 = ctx.createGain(); g2.gain.setValueAtTime(0.24, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + durSec);
        osc1.connect(g); osc2.connect(g2); g2.connect(g); g.connect(dest);
        osc1.start(t); osc2.start(t);
        osc1.stop(t + durSec + 0.02); osc2.stop(t + durSec + 0.02);

        if (warmBassFreq) {
          const b = ctx.createOscillator(), bg = ctx.createGain();
          b.type = 'sine'; b.frequency.setValueAtTime(warmBassFreq * 0.5, t);
          bg.gain.setValueAtTime(0.0001, t);
          bg.gain.linearRampToValueAtTime(0.11, t + 0.025);
          bg.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(durSec * 1.4, 1.1));
          b.connect(bg); bg.connect(dest);
          b.start(t); b.stop(t + 1.15);
        }
      } catch (_) {}
    });
  }

  function stopMusic() {
    musicPlaying = false;
    clearTimeout(musicTimer);
    syncDockUI();
  }

  function startMusic() {
    musicPlaying = true;
    stepIdx = 0;
    syncDockUI();
    function tick() {
      if (!musicPlaying) return;
      const song = SONGS[ST.songIdx % SONGS.length];
      const [note, beats, bass] = song.seq[stepIdx % song.seq.length];
      const ms = (60000 / song.tempo) * beats;
      if (NOTES[note]) playZither(NOTES[note], Math.min(1.4, (ms / 1000) * 1.55), 0.22, bass ? NOTES[bass] : 0);
      stepIdx++;
      musicTimer = setTimeout(tick, ms);
    }
    ensureAudio().then(() => { if (musicPlaying) tick(); });
  }

  /* ---------- 3. TẾT ĐINH MÙI 2027 FORTUNES & COUNTDOWN ---------- */
  // Mùng 1 Tết Đinh Mùi 2027 = Thứ Bảy, 06/02/2027 (Giao Thừa = 05/02/2027)
  const FORTUNES = [
    { calli: '金榜題名 · Kim Bảng Đề Danh', msg: 'Khai bút Xuân Đinh Mùi 2027: Thi TOEIC vượt mốc 850+, HSK bứt phá cấp cao và đạt điểm tối đa mọi môn học!', en: 'May knowledge bloom like golden apricot blossoms in 2027!' },
    { calli: '馬到成功 · Mã Đáo Thành Công', msg: 'Lộc học vấn gõ cửa đầu năm: Mỗi thẻ flashcard lật hôm nay là một bước tiến vững chắc tới ước mơ đại học & sự nghiệp.', en: 'Wishing you effortless focus and 990-ready confidence!' },
    { calli: '萬事亨通 · Vạn Sự Hanh Thông', msg: 'Chúc bạn năm mới Đinh Mùi 2027 sáng suốt bình tâm — gặp đề khó hóa dễ, nghe rõ từng chữ, đọc nhanh chuẩn xác!', en: 'Peaceful mind, sharp memory, and brilliant exam scores!' },
    { calli: '學業有成 · Học Nghiệp Hữu Thành', msg: 'Xuân sang rạng rỡ: Duy trì chuỗi luyện 15 phút mỗi ngày — tích tiểu thành đại, gặt hái trọn vẹn mùa thi 2027!', en: 'Small daily habits forge extraordinary New Year victories!' },
    { calli: '大展宏圖 · Đại Triển Hồng Đồ', msg: 'Lì xì tri thức đặc biệt: Cả Ngoại ngữ (Anh TOEIC · Trung HSK) lẫn kiến thức nền tảng đều bùng nổ ngoạn mục!', en: 'Happy Lunar New Year of the Fire Goat 2027!' }
  ];

  function getTetCountdownLabel() {
    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tetDay = new Date(2027, 1, 6); // 06/02/2027 = Mùng 1 Tết Đinh Mùi 2027
    const diffDays = Math.round((tetDay - todayMidnight) / 86400000);
    if (diffDays > 0 && diffDays <= 60) {
      return `🏮 Xuân Đinh Mùi 2027 · <b>Còn ${diffDays} ngày tới Giao Thừa &amp; Mùng 1 (06/02)</b> · Khai Bút Bứt Phá!`;
    }
    if (diffDays <= 0 && diffDays >= -9) {
      return `🧧 Chúc Mừng Năm Mới <b>Đinh Mùi 2027</b> · An Khang – Khai Bút Đỗ Đạt!`;
    }
    return `🌸 Khí Xuân Rực Rỡ 2027 · <b>Khai Bút Ôn Thi – Vạn Sự Hanh Thông!</b>`;
  }

  /* ---------- 4. 60FPS BLOSSOM PETALS (HOA MAI + HOA ĐÀO) + FIREWORKS ENGINE ---------- */
  let cv = null, ctx = null, raf = 0, petals = [], sparks = [], fwParts = [], W = 0, H = 0, dpr = 1;
  let mouseX = -999, mouseY = -999, lastSparkT = 0, gust = 0;

  function targetPetalCount() {
    if (ST.preset === 'focus') return 0;
    const base = Math.min(58, Math.max(20, Math.round(W / 24)));
    return ST.preset === 'giaothua' ? Math.round(base * 1.45) : (ST.preset === 'khaibut' ? Math.round(base * 0.65) : base);
  }

  function makePetal(randomY) {
    const isMai = Math.random() < 0.56; // 56% Hoa Mai vàng + 44% Hoa Đào hồng phai
    const layer = Math.random();
    return {
      x: Math.random() * W,
      y: randomY ? Math.random() * H : -20 - Math.random() * 40,
      size: 4.5 + layer * 5.2,
      vy: (0.48 + layer * 1.05) * (ST.preset === 'giaothua' ? 1.2 : 1),
      vx: (Math.random() - 0.5) * 0.45,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSp: (Math.random() - 0.5) * 0.032,
      tilt: Math.random() * Math.PI * 2,
      tiltSp: 0.02 + Math.random() * 0.035,
      alpha: 0.58 + layer * 0.36,
      isMai,
      fullFlower: layer > 0.72 // Near-layer renders full 5-petal blossom!
    };
  }

  function syncPetals() {
    const want = targetPetalCount();
    while (petals.length < want) petals.push(makePetal(true));
    if (petals.length > want) petals.length = want;
  }

  function resizeCv() {
    if (!cv) return;
    dpr = Math.min(2, global.devicePixelRatio || 1);
    W = global.innerWidth || document.documentElement.clientWidth || 1024;
    H = global.innerHeight || document.documentElement.clientHeight || 768;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncPetals();
  }

  function drawBlossom(ctx, p) {
    const r = p.size;
    const petalFill = p.isMai ? '#FBBF24' : '#FDA4AF';
    const petalEdge = p.isMai ? '#D97706' : '#E11D48';
    const coreFill = p.isMai ? '#B45309' : '#BE123C';

    ctx.fillStyle = petalFill;
    ctx.strokeStyle = petalEdge;
    ctx.lineWidth = 0.7;

    if (p.fullFlower) {
      // Full 5-petal Vietnamese Hoa Mai / Hoa Đào blossom
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.62, r * 0.36, r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
      ctx.fillStyle = coreFill;
      ctx.fill();
    } else {
      // Single gracefully fluttering petal
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.7);
      ctx.bezierCurveTo(r * 0.6, -r * 0.3, r * 0.5, r * 0.6, 0, r * 0.75);
      ctx.bezierCurveTo(-r * 0.5, r * 0.6, -r * 0.6, -r * 0.3, 0, -r * 0.7);
      ctx.fill();
      ctx.stroke();
    }
  }

  function spawnFirework(x, y, count) {
    if (ST.preset === 'focus') { ST.preset = 'xuan'; applyPresetClass(); }
    const cx = x != null ? x : (W * (0.18 + Math.random() * 0.64));
    const cy = y != null ? y : (H * (0.15 + Math.random() * 0.38));
    const cols = ['#FBBF24', '#FDE047', '#EF4444', '#FB7185', '#34D399', '#FFFFFF'];
    const n = count || 42;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.25;
      const spd = 1.6 + Math.random() * 4.8;
      fwParts.push({
        x: cx, y: cy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        r: 1.8 + Math.random() * 2.2, alpha: 1, decay: 0.014 + Math.random() * 0.012,
        c: cols[i % cols.length]
      });
    }
    if (fwParts.length > 260) fwParts.splice(0, fwParts.length - 260);
    startFxLoop();
  }

  function launchSalvo() {
    for (let i = 0; i < 4; i++) {
      setTimeout(() => spawnFirework(W * (0.2 + i * 0.2), H * (0.18 + (i % 2) * 0.14), 48), i * 180);
    }
    playZither(NOTES.C6, 0.7, 0.18, NOTES.C4);
  }

  function spawnStardust(x, y, count) {
    if (!ST.sparkles || ST.preset === 'focus') return;
    const cols = ['#FBBF24', '#FDE047', '#FB7185', '#EF4444', '#FFFFFF'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, spd = 0.5 + Math.random() * 1.9;
      sparks.push({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 0.5,
        r: 1.8 + Math.random() * 2.2, life: 0.9 + Math.random() * 0.35, c: cols[i % cols.length]
      });
    }
    if (sparks.length > 90) sparks.splice(0, sparks.length - 90);
  }

  let frameT = 0;
  function tickFx() {
    raf = 0;
    if (!cv || (ST.preset === 'focus' && fwParts.length === 0) || document.hidden) {
      if (ctx) ctx.clearRect(0, 0, W, H);
      return;
    }
    frameT += 0.015;
    if (gust > 0.01) gust *= 0.96; else gust = 0;
    ctx.clearRect(0, 0, W, H);

    // Falling apricot & peach blossoms
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      let pushX = 0, pushY = 0;
      if (mouseX > -500) {
        const dx = p.x - mouseX, dy = p.y - mouseY, d2 = dx * dx + dy * dy;
        if (d2 < 9600 && d2 > 4) {
          const force = (1 - d2 / 9600) * 0.9;
          pushX = (dx / Math.sqrt(d2)) * force;
          pushY = (dy / Math.sqrt(d2)) * force * 0.35;
        }
      }
      p.y += p.vy + pushY + gust * 1.3;
      p.x += Math.sin(frameT + p.phase) * 0.55 + p.vx + pushX + gust * 0.65;
      p.rot += p.rotSp;
      p.tilt += p.tiltSp;

      if (p.y > H + 24) { p.y = -18; p.x = Math.random() * W; }
      if (p.x > W + 24) p.x = -18;
      else if (p.x < -24) p.x = W + 18;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(p.tilt)));
      drawBlossom(ctx, p);
      ctx.restore();
    }

    // Fireworks particles
    for (let i = fwParts.length - 1; i >= 0; i--) {
      const f = fwParts[i];
      f.vx *= 0.96; f.vy *= 0.96; f.vy += 0.065;
      f.x += f.vx; f.y += f.vy; f.alpha -= f.decay;
      if (f.alpha <= 0) { fwParts.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.max(0, f.alpha);
      ctx.fillStyle = f.c;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Cursor golden stardust sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx; sp.y += sp.vy; sp.vy += 0.03; sp.life -= 0.028;
      if (sp.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.max(0, sp.life);
      ctx.fillStyle = sp.c;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    raf = requestAnimationFrame(tickFx);
  }

  function startFxLoop() {
    if (!raf && !document.hidden && (ST.preset !== 'focus' || fwParts.length > 0)) {
      raf = requestAnimationFrame(tickFx);
    }
  }

  /* ---------- 5. INTERACTIVE HERO RED SILK LANTERN GARLAND ---------- */
  function buildLanternHTML(widthPx) {
    const WBOX = Math.max(320, Math.round(widthPx || W || 1024));
    const n = Math.max(5, Math.min(18, Math.round(WBOX / 85)));
    let wires = '', lanterns = '';
    for (let i = 0; i < n; i++) {
      const x1 = (i * WBOX) / n, x2 = ((i + 1) * WBOX) / n, mx = (x1 + x2) / 2;
      wires += `M ${x1.toFixed(1)} 2 Q ${mx.toFixed(1)} 11 ${x2.toFixed(1)} 2 `;
      const cx = mx.toFixed(1), isAlt = i % 2 === 0;
      const bodyCol = isAlt ? '#DC2626' : '#E11D48';
      lanterns += `<g class="tet-lantern" data-li="${i}">
        <line x1="${cx}" y1="6.5" x2="${cx}" y2="11" stroke="#FBBF24" stroke-width="1.3"/>
        <rect x="${(mx - 3).toFixed(1)}" y="11" width="6" height="2" rx=".8" fill="#FBBF24"/>
        <ellipse class="tet-lan-glow" cx="${cx}" cy="19.5" rx="6.5" ry="7.2" fill="${bodyCol}" stroke="#FDE68A" stroke-width="1.1" style="animation-delay:${(i * 0.25).toFixed(2)}s"/>
        <line x1="${cx}" y1="12.5" x2="${cx}" y2="26.5" stroke="#FDE68A" stroke-width=".6" opacity=".6"/>
        <rect x="${(mx - 2.6).toFixed(1)}" y="26.2" width="5.2" height="1.8" rx=".7" fill="#FBBF24"/>
        <line x1="${cx}" y1="28" x2="${cx}" y2="34" stroke="#F59E0B" stroke-width="1.4" stroke-linecap="round"/>
      </g>`;
    }
    return `<div class="tet-garland" aria-hidden="true">
      <svg viewBox="0 0 ${WBOX} 36" preserveAspectRatio="none">
        <path d="${wires}" fill="none" stroke="#B45309" stroke-width="2.4" stroke-linecap="round" opacity=".82"/>
        <path d="${wires}" fill="none" stroke="#FDE68A" stroke-width=".9" stroke-dasharray="4 5" opacity=".75"/>
        ${lanterns}
      </svg>
    </div>`;
  }

  function wireLanterns(scope) {
    if (!scope) return;
    scope.querySelectorAll('.tet-lantern').forEach(b => {
      const chime = () => {
        b.classList.remove('swing');
        void b.getBoundingClientRect();
        b.classList.add('swing');
        const idx = +b.dataset.li || 0;
        const rect = b.getBoundingClientRect();
        spawnStardust(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
        const noteName = CHIME_PENTA[idx % CHIME_PENTA.length];
        if (NOTES[noteName]) playZither(NOTES[noteName], 0.65, 0.16, 0);
      };
      b.addEventListener('click', e => { e.stopPropagation(); chime(); });
      b.addEventListener('mouseenter', chime);
    });
  }

  function decorateScene() {
    ['.lp-hero', '.hero', '.cs-hero'].forEach(sel => {
      const heroEl = document.querySelector(sel);
      if (!heroEl) return;
      if (!heroEl.querySelector('.tet-hero-aura')) {
        const au = document.createElement('div');
        au.className = 'tet-hero-aura';
        au.setAttribute('aria-hidden', 'true');
        au.innerHTML = '<div class="tet-aura-ribbon"></div><div class="tet-sparks"></div>';
        heroEl.insertBefore(au, heroEl.firstChild);
      }
      const prevGar = heroEl.querySelector('.tet-garland');
      const heroW = heroEl.clientWidth || W;
      if (!prevGar) {
        heroEl.insertAdjacentHTML('afterbegin', buildLanternHTML(heroW));
        const g = heroEl.querySelector('.tet-garland');
        if (g) g.dataset.w = String(heroW);
        wireLanterns(g);
      } else if (prevGar.dataset.w !== String(heroW)) {
        prevGar.outerHTML = buildLanternHTML(heroW);
        const curGar = heroEl.querySelector('.tet-garland');
        if (curGar) curGar.dataset.w = String(heroW);
        wireLanterns(curGar);
      }
    });

    const heroH = document.getElementById('lpHeroH');
    if (heroH && !document.getElementById('tetPortalRibbon')) {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.id = 'tetPortalRibbon';
      pill.className = 'tet-countdown-pill';
      pill.innerHTML = getTetCountdownLabel();
      pill.title = 'Nhấn để mở Không Gian Tết Đinh Mùi 2027 & Bốc Lì Xì';
      pill.onclick = openTetModal;
      heroH.parentNode.insertBefore(pill, heroH);
    }
  }

  /* ---------- 6. FLOATING LACQUER DOCK & TẾT MODAL ---------- */
  function applyPresetClass() {
    const html = document.documentElement;
    html.classList.remove('tet-on', 'tet-xuan', 'tet-giaothua', 'tet-khaibut', 'tet-focus');
    if (ST.preset === 'focus') html.classList.add('tet-focus');
    else html.classList.add('tet-on', 'tet-' + ST.preset);
    syncPetals();
    startFxLoop();
    syncDockUI();
  }

  function syncDockUI() {
    const dock = document.getElementById('tetDock');
    if (!dock) return;
    dock.classList.toggle('min', !!ST.minimized);
    const petalBtn = document.getElementById('tetBtnPetals');
    if (petalBtn) {
      const on = ST.preset !== 'focus';
      petalBtn.classList.toggle('on', ST.preset === 'giaothua');
      petalBtn.innerHTML = on
        ? `🌸 <span class="tet-hide-xs">${ST.preset === 'giaothua' ? 'Giao thừa' : 'Hoa Xuân'}</span>`
        : '○ <span class="tet-hide-xs">Tắt hoa</span>';
    }
    const musBtn = document.getElementById('tetBtnMusic');
    if (musBtn) {
      musBtn.classList.toggle('on', musicPlaying);
      musBtn.innerHTML = musicPlaying
        ? `<span class="tet-eq"><i></i><i></i><i></i></span> <span class="tet-hide-xs">Nhạc</span>`
        : `🏮 <span class="tet-hide-xs">Nhạc Xuân</span>`;
    }
  }

  function mountDock() {
    if (document.getElementById('tetDock')) return;
    const dock = document.createElement('div');
    dock.id = 'tetDock';
    dock.setAttribute('aria-label', 'Điều khiển hiệu ứng Tết Đinh Mùi 2027');
    dock.innerHTML =
      `<button type="button" class="tet-btn tet-btn-main" id="tetBtnToggleMin" title="Thu gọn / Mở thanh Tết 2027">🏮</button>` +
      `<button type="button" class="tet-btn tet-dock-ext" id="tetBtnPetals" title="Đổi hiệu ứng Hoa Mai / Hoa Đào">🌸 <span class="tet-hide-xs">Hoa Xuân</span></button>` +
      `<button type="button" class="tet-btn tet-dock-ext" id="tetBtnFw" title="Bắn pháo hoa chúc mừng">🎆</button>` +
      `<button type="button" class="tet-btn tet-dock-ext" id="tetBtnMusic" title="Phát nhạc Xuân ngũ cung">🏮 <span class="tet-hide-xs">Nhạc Xuân</span></button>` +
      `<button type="button" class="tet-btn gold tet-dock-ext" id="tetBtnOpen" title="Mở Bao Lì Xì &amp; Không Gian Tết">🧧 <span class="tet-hide-xs">Tết 2027</span></button>`;
    document.body.appendChild(dock);

    document.getElementById('tetBtnToggleMin').onclick = () => { ST.minimized = !ST.minimized; saveST(); syncDockUI(); };
    document.getElementById('tetBtnPetals').onclick = () => {
      const order = ['xuan', 'giaothua', 'khaibut', 'focus'];
      const nxt = order[(order.indexOf(ST.preset) + 1) % order.length];
      ST.preset = nxt;
      if (nxt !== 'focus') gust = 2.5;
      saveST(); applyPresetClass();
    };
    document.getElementById('tetBtnFw').onclick = launchSalvo;
    document.getElementById('tetBtnMusic').onclick = () => { if (musicPlaying) stopMusic(); else startMusic(); };
    document.getElementById('tetBtnOpen').onclick = openTetModal;
    syncDockUI();
  }

  function openTetModal() {
    let root = document.getElementById('tetModal');
    if (!root) {
      root = document.createElement('div');
      root.id = 'tetModal';
      document.body.appendChild(root);
    }
    const daySeed = new Date().getDate() % FORTUNES.length;
    let curF = FORTUNES[ST.lixiIdx >= 0 ? (ST.lixiIdx % FORTUNES.length) : daySeed];

    function paint() {
      root.hidden = false;
      const presets = [
        ['xuan', '🌸 Xuân Rực Rỡ (Mặc định)', 'Hoa Mai vàng & Hoa Đào hồng rơi 60fps + Đèn lồng'],
        ['giaothua', '🎆 Đêm Giao Thừa', 'Mưa hoa rực rỡ + Ánh đèn lồng & Cực quang ấm'],
        ['khaibut', '🖋️ Khai Bút Thanh Tịnh', 'Cánh hoa thưa nhẹ nhàng tập trung ôn luyện'],
        ['focus', '🪷 Tập trung Thi cử', 'Tạm tắt toàn bộ hiệu ứng hoa khi làm đề thi']
      ];
      root.innerHTML = `<div class="tet-dialog" role="dialog" aria-modal="true" aria-label="Không Gian Tết Đinh Mùi 2027">
        <div class="tet-d-head">
          <div class="tet-d-title">🏮 Không Gian Tết Đinh Mùi 2027 · FPT Ôn Tập</div>
          <button type="button" class="tet-d-close" id="tetClose" aria-label="Đóng">✕</button>
        </div>
        <div class="tet-lixi-stage">
          <div class="tet-lixi-env" id="tetLixiBtn" title="Bấm để Bốc Lì Xì Khai Bút 2027!">
            <div class="tet-lixi-seal">福</div>
          </div>
          <div style="font-weight:800;font-size:.92rem">${esc(getTetCountdownLabel().replace(/<[^>]+>/g, ''))}</div>
          <div class="tet-actions-row">
            <button type="button" class="tet-pill-btn pri" id="tetPickLixi">🧧 Mở Bao Lì Xì Khai Bút</button>
            <button type="button" class="tet-pill-btn" id="tetModalFw">🎆 Bắn Pháo Hoa</button>
            <button type="button" class="tet-pill-btn" id="tetSpkBtn">${ST.sparkles ? '✨ Bụi vàng: Bật' : '✨ Bụi vàng: Tắt'}</button>
          </div>
          <div class="tet-wish-box" id="tetWishBox">
            <b style="color:#FDE047;font-size:.95rem">${esc(curF.calli)}</b><br>
            <span>${esc(curF.msg)}</span><br>
            <small style="color:#FDE68A;font-style:italic">${esc(curF.en)}</small>
          </div>
        </div>
        <div class="tet-sec-lbl">Bầu không khí Tết toàn hệ thống</div>
        <div class="tet-presets">
          ${presets.map(([id, t, d]) => `<button type="button" class="tet-pre-card ${ST.preset === id ? 'on' : ''}" data-tp="${id}"><b>${t}</b><small>${d}</small></button>`).join('')}
        </div>
        <div class="tet-sec-lbl">Hộp Nhạc Xuân Ngũ Cung (Chạy 100% Offline)</div>
        <div class="tet-songs">
          ${SONGS.map((s, i) => `<button type="button" class="tet-song-btn ${musicPlaying && ST.songIdx === i ? 'on' : ''}" data-ts="${i}">${s.name}</button>`).join('')}
        </div>
      </div>`;

      const close = () => { root.hidden = true; };
      root.onclick = e => { if (e.target === root) close(); };
      document.getElementById('tetClose').onclick = close;
      const onEsc = e => { if (e.key === 'Escape' && !root.hidden) { close(); document.removeEventListener('keydown', onEsc); } };
      document.addEventListener('keydown', onEsc);

      const drawLixi = () => {
        const env = document.getElementById('tetLixiBtn');
        env.classList.remove('pop'); void env.offsetWidth; env.classList.add('pop');
        const nxtIdx = (Math.floor(Math.random() * FORTUNES.length));
        ST.lixiIdx = nxtIdx; saveST();
        curF = FORTUNES[nxtIdx];
        document.getElementById('tetWishBox').innerHTML =
          `<b style="color:#FDE047;font-size:.95rem">${esc(curF.calli)}</b><br><span>${esc(curF.msg)}</span><br><small style="color:#FDE68A;font-style:italic">${esc(curF.en)}</small>`;
        const r = env.getBoundingClientRect();
        spawnFirework(r.left + r.width / 2, r.top + r.height / 2, 36);
        gust = 3.2;
        playZither(NOTES.C5, 0.55, 0.18, NOTES.C4);
        setTimeout(() => playZither(NOTES.E5, 0.55, 0.18, 0), 110);
        setTimeout(() => playZither(NOTES.G5, 0.75, 0.20, 0), 220);
      };
      document.getElementById('tetLixiBtn').onclick = drawLixi;
      document.getElementById('tetPickLixi').onclick = drawLixi;
      document.getElementById('tetModalFw').onclick = launchSalvo;
      document.getElementById('tetSpkBtn').onclick = () => { ST.sparkles = !ST.sparkles; saveST(); paint(); };

      root.querySelectorAll('[data-tp]').forEach(btn => btn.onclick = () => {
        ST.preset = btn.dataset.tp;
        saveST(); applyPresetClass(); paint();
      });
      root.querySelectorAll('[data-ts]').forEach(btn => btn.onclick = () => {
        const idx = +btn.dataset.ts;
        if (musicPlaying && ST.songIdx === idx) stopMusic();
        else { ST.songIdx = idx; saveST(); startMusic(); }
        paint();
      });
    }
    paint();
  }

  /* ---------- 7. BOOTSTRAP ---------- */
  let wiredListeners = false;
  function init() {
    if (!document.body) return;
    if (!document.getElementById('tetStyle')) {
      const st = document.createElement('style');
      st.id = 'tetStyle';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (!document.getElementById('tetFxCv')) {
      cv = document.createElement('canvas');
      cv.id = 'tetFxCv';
      cv.setAttribute('aria-hidden', 'true');
      document.body.appendChild(cv);
      ctx = cv.getContext('2d');
      resizeCv();
    }
    decorateScene();
    mountDock();
    applyPresetClass();

    if (wiredListeners) return;
    wiredListeners = true;
    document.addEventListener('pointermove', e => {
      mouseX = e.clientX; mouseY = e.clientY;
      const now = performance.now();
      if (ST.sparkles && now - lastSparkT > 65) {
        lastSparkT = now;
        spawnStardust(e.clientX, e.clientY, 1);
      }
    }, { passive: true });
    document.addEventListener('pointerdown', e => {
      if (ST.sparkles && !e.target.closest('canvas')) spawnStardust(e.clientX, e.clientY, 6);
    }, { passive: true });
    global.addEventListener('resize', () => { resizeCv(); decorateScene(); }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) startFxLoop();
    });
  }

  global.FPTTet = {
    init,
    openModal: openTetModal,
    fireworks: launchSalvo,
    spawnFirework,
    toggleMusic: () => (musicPlaying ? stopMusic() : startMusic()),
    setPreset: p => { ST.preset = p; saveST(); applyPresetClass(); },
    getST: () => ST,
    decorateScene
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
