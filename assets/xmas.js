/* =====================================================================
   FPT ÔN TẬP — WINTER WONDERLAND & NOEL STUDIO ENGINE
   Hỗ trợ mọi trang (Portal, HSK 3.0, THCS9 Hub, QTDADT, Câu chuyện)
   Chạy 100% offline (file://) & HTTPS · Không thư viện ngoài · 60fps Canvas
   ===================================================================== */
(function (global) {
  'use strict';
  if (global.__FPT_XMAS_LOADED) return;
  global.__FPT_XMAS_LOADED = true;

  const KEY = 'fpt-ontap:xmas';
  const REDUCED = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DEFAULT_ST = {
    preset: REDUCED ? 'cozy' : 'gala', // gala | aurora | cozy | focus
    sparkles: true,
    minimized: false,
    songIdx: 0,
    giftDate: ''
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

  /* ---------- 1. SCOPED LUXURY CSS ---------- */
  const CSS = `
  html.xmas-on { --xm-gold:#EAB308; --xm-champagne:#FDE68A; --xm-ruby:#E11D48; --xm-pine:#059669; }
  html[data-theme="dark"].xmas-on { --xm-gold:#FACC15; --xm-ruby:#FB7185; --xm-pine:#34D399; }

  #xmasSnowCv { position:fixed; inset:0; width:100%; height:100%; pointer-events:none; z-index:940; display:block; }
  html.xmas-focus #xmasSnowCv, html.xmas-focus .xm-garland, html.xmas-focus .xm-hero-aurora, html.xmas-focus .xm-countdown-pill { display:none!important; }

  /* Subtle sticky navbar festive frost trim */
  html.xmas-on .lp-nav, html.xmas-on .top-bar, html.xmas-on .cs-nav {
    border-bottom-color: rgba(234,179,8,.34)!important;
    box-shadow: 0 2px 14px rgba(14,165,233,.08), inset 0 -1px 0 rgba(253,230,138,.45)!important;
  }

  /* Interactive Hero Pine Garland + Glowing Fairy Lights */
  .xm-garland { position:relative; width:100%; max-width:100%; height:24px; overflow:hidden; pointer-events:none; z-index:6; margin-bottom:-24px; }
  .hero .xm-garland, .cs-hero .xm-garland { margin-bottom:-8px; }
  .xm-garland svg { width:100%; height:24px; display:block; overflow:hidden; }
  html.xmas-on .hero > *:not(.xm-hero-aurora):not(.hero-grid):not(.hero-svg-bg):not(.xm-garland),
  html.xmas-on .lp-hero > *:not(.xm-hero-aurora):not(.lp-mesh):not(.lp-spot):not(.lp-particles):not(.xm-garland),
  html.xmas-on .cs-hero > .cs-hero-in { position:relative; z-index:2; }
  .xm-bulb { pointer-events:auto; cursor:pointer; transform-box:fill-box; transform-origin:50% 0%; transition:filter .2s; }
  .xm-bulb:hover { filter:brightness(1.35) drop-shadow(0 0 8px currentColor); }
  .xm-bulb.swing { animation:xmSwing 1.4s cubic-bezier(.36,.07,.19,.97) both; }
  .xm-glow-pulse { animation:xmGlow 2.8s ease-in-out infinite alternate; }
  @keyframes xmSwing { 0%{transform:rotate(0)} 20%{transform:rotate(14deg)} 45%{transform:rotate(-11deg)} 70%{transform:rotate(6deg)} 88%{transform:rotate(-3deg)} 100%{transform:rotate(0)} }
  @keyframes xmGlow { from{opacity:.72} to{opacity:1} }

  /* Hero Aurora Borealis + Twinkling Starfield Layer */
  .xm-hero-aurora { position:absolute; inset:0; pointer-events:none; z-index:0; overflow:hidden; opacity:0; transition:opacity .5s ease; }
  html.xmas-on .xm-hero-aurora { opacity:1; }
  .xm-aurora-ribbon {
    position:absolute; inset:-25% -15%;
    background:
      radial-gradient(48% 55% at 18% 22%, rgba(52,211,153,.20), transparent 68%),
      radial-gradient(44% 50% at 82% 18%, rgba(56,189,248,.19), transparent 68%),
      radial-gradient(40% 48% at 52% 85%, rgba(250,204,21,.15), transparent 70%);
    filter:blur(26px); animation:xmAuroraDrift 20s ease-in-out infinite alternate; will-change:transform;
  }
  html.xmas-aurora .xm-aurora-ribbon {
    background:
      radial-gradient(52% 58% at 22% 22%, rgba(16,185,129,.32), transparent 68%),
      radial-gradient(48% 54% at 78% 18%, rgba(14,165,233,.30), transparent 68%),
      radial-gradient(45% 48% at 50% 80%, rgba(168,85,247,.20), transparent 70%);
  }
  html.xmas-cozy .xm-aurora-ribbon {
    background:
      radial-gradient(50% 56% at 25% 25%, rgba(251,191,36,.24), transparent 68%),
      radial-gradient(46% 52% at 80% 24%, rgba(244,63,94,.20), transparent 68%),
      radial-gradient(42% 48% at 52% 85%, rgba(16,185,129,.16), transparent 70%);
  }
  @keyframes xmAuroraDrift { from{transform:translate3d(-3%,-2%,0) scale(1)} to{transform:translate3d(4%,3%,0) scale(1.07)} }

  .xm-stars { position:absolute; inset:0; background-image:
    radial-gradient(1.5px 1.5px at 14% 28%, rgba(255,255,255,.85), transparent),
    radial-gradient(2px 2px at 28% 64%, rgba(253,230,138,.85), transparent),
    radial-gradient(1.5px 1.5px at 46% 18%, rgba(255,255,255,.75), transparent),
    radial-gradient(2px 2px at 68% 42%, rgba(186,230,253,.85), transparent),
    radial-gradient(1.5px 1.5px at 84% 72%, rgba(253,230,138,.85), transparent),
    radial-gradient(1.8px 1.8px at 92% 24%, rgba(255,255,255,.8), transparent);
    opacity:.65; animation:xmTwinkle 4s ease-in-out infinite alternate;
  }
  @keyframes xmTwinkle { from{opacity:.38} to{opacity:.85} }

  /* Portal Hero Winter Countdown Ribbon */
  .xm-countdown-pill {
    display:inline-flex; flex-wrap:wrap; align-items:center; gap:4px 8px; max-width:100%; padding:5px 13px; margin-bottom:12px;
    border-radius:999px; font-size:.78rem; font-weight:700; letter-spacing:.01em; text-align:left;
    background:linear-gradient(135deg, rgba(254,242,242,.92), rgba(255,251,235,.94));
    border:1.5px solid rgba(234,179,8,.55); color:#991B1B;
    box-shadow:0 4px 14px rgba(185,28,28,.09); cursor:pointer; transition:transform .2s, box-shadow .2s;
  }
  .xm-countdown-pill:hover { transform:translateY(-2px); box-shadow:0 8px 20px rgba(234,179,8,.22); }
  .xm-countdown-pill b { color:#047857; }
  html[data-theme="dark"] .xm-countdown-pill {
    background:linear-gradient(135deg, rgba(127,29,29,.42), rgba(120,53,15,.42));
    color:#FDE68A; border-color:rgba(250,204,21,.45);
  }
  html[data-theme="dark"] .xm-countdown-pill b { color:#6EE7B7; }

  /* Subtle Winter Card Sheen */
  html.xmas-on .pf-card[data-status="available"]:hover,
  html.xmas-on .card:hover {
    box-shadow: 0 10px 26px rgba(14,165,233,.12), 0 0 0 1px rgba(253,230,138,.45);
  }

  /* Santa Sleigh Flyby SVG */
  #xmasSleigh {
    position:fixed; top:11%; left:-280px; width:240px; height:74px; pointer-events:none; z-index:955;
    opacity:0; filter:drop-shadow(0 4px 12px rgba(250,204,21,.45));
  }
  #xmasSleigh.flying { animation:xmSleighFly 6.8s cubic-bezier(.35,.05,.65,.95) forwards; }
  @keyframes xmSleighFly {
    0%   { opacity:0; transform:translate3d(0, 26px, 0) rotate(-4deg) scale(.86); }
    10%  { opacity:.96; }
    50%  { transform:translate3d(calc(50vw + 80px), -28px, 0) rotate(2deg) scale(1); }
    90%  { opacity:.92; }
    100% { opacity:0; transform:translate3d(calc(100vw + 340px), -54px, 0) rotate(-3deg) scale(.82); }
  }

  /* Floating Frosted-Glass Holiday Control Dock */
  #xmasDock {
    position:fixed; left:14px; bottom:max(14px, env(safe-area-inset-bottom)); z-index:970;
    display:flex; align-items:center; gap:4px; padding:5px 7px; border-radius:999px;
    background:rgba(255,255,255,.86); -webkit-backdrop-filter:blur(14px) saturate(150%); backdrop-filter:blur(14px) saturate(150%);
    border:1.5px solid rgba(234,179,8,.45); box-shadow:0 8px 28px rgba(16,36,58,.16), 0 0 0 1px rgba(255,255,255,.5) inset;
    color:#10243A; font-family:inherit; max-width:calc(100vw - 84px); transition:transform .22s ease, opacity .22s ease;
  }
  html[data-theme="dark"] #xmasDock {
    background:rgba(20,30,46,.88); color:#F1F5F9; border-color:rgba(250,204,21,.42);
    box-shadow:0 10px 30px rgba(0,0,0,.45);
  }
  @media (prefers-color-scheme:dark) { html:not([data-theme="light"]) #xmasDock {
    background:rgba(20,30,46,.88); color:#F1F5F9; border-color:rgba(250,204,21,.42);
    box-shadow:0 10px 30px rgba(0,0,0,.45);
  }}
  #xmasDock.min { padding:4px; }
  #xmasDock.min .xm-dock-ext { display:none!important; }
  .xm-btn {
    display:inline-flex; align-items:center; gap:4px; padding:5px 9px; border-radius:999px; border:none;
    background:transparent; color:inherit; font-size:.77rem; font-weight:700; cursor:pointer; white-space:nowrap;
    transition:background .15s, transform .12s;
  }
  .xm-btn:hover { background:rgba(14,165,233,.12); }
  .xm-btn:active { transform:scale(.94); }
  .xm-btn.on { background:linear-gradient(135deg,#B91C1C,#DC2626); color:#fff; box-shadow:0 2px 8px rgba(185,28,28,.3); }
  .xm-btn.gold { background:linear-gradient(135deg,#FEF3C7,#FDE68A); color:#92400E; }
  .xm-btn-tree { width:30px; height:30px; padding:0; justify-content:center; border-radius:50%; background:linear-gradient(135deg,#047857,#065F46); color:#fff; font-size:.95rem; box-shadow:0 2px 8px rgba(4,120,87,.35); }
  @media(max-width:480px){ .xm-hide-xs { display:none; } .xm-btn { padding:5px 7px; font-size:.74rem; } }

  /* Music bars visualizer */
  .xm-eq { display:inline-flex; align-items:flex-end; gap:1.5px; height:10px; }
  .xm-eq i { width:2px; background:currentColor; border-radius:2px; animation:xmEq .7s ease-in-out infinite alternate; }
  .xm-eq i:nth-child(2){ animation-delay:.18s; }
  .xm-eq i:nth-child(3){ animation-delay:.36s; }
  @keyframes xmEq { from{height:3px} to{height:10px} }

  /* Luxury Noel Studio Modal */
  #xmasModal {
    position:fixed; inset:0; z-index:990; background:rgba(6,12,24,.62);
    -webkit-backdrop-filter:blur(7px); backdrop-filter:blur(7px);
    display:grid; place-items:center; padding:16px;
  }
  #xmasModal[hidden] { display:none!important; }
  .xm-dialog {
    width:min(540px, 100%); max-height:88vh; overflow:auto; border-radius:22px; padding:22px;
    background:linear-gradient(160deg,#FFFFFF 0%,#F8FAFC 100%); color:#0F172A;
    border:1.5px solid rgba(234,179,8,.55); box-shadow:0 24px 64px rgba(0,0,0,.35);
    position:relative;
  }
  html[data-theme="dark"] .xm-dialog {
    background:linear-gradient(160deg,#0F172A 0%,#162136 100%); color:#F1F5F9;
    border-color:rgba(250,204,21,.45);
  }
  .xm-d-head { display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px; }
  .xm-d-title { font-weight:800; font-size:1.08rem; display:flex; align-items:center; gap:8px; }
  .xm-d-close { width:32px; height:32px; border-radius:50%; border:1px solid rgba(148,163,184,.4); display:grid; place-items:center; font-weight:800; cursor:pointer; background:transparent; color:inherit; }
  .xm-d-close:hover { background:rgba(239,68,68,.12); color:#EF4444; }
  .xm-sec-lbl { font-size:.76rem; font-weight:800; text-transform:uppercase; letter-spacing:.08em; opacity:.72; margin:14px 0 8px; }
  .xm-presets { display:grid; grid-template-columns:repeat(2,1fr); gap:8px; }
  @media(max-width:440px){ .xm-presets { grid-template-columns:1fr; } }
  .xm-pre-card {
    text-align:left; padding:10px 12px; border-radius:14px; border:1.5px solid rgba(148,163,184,.3);
    background:rgba(148,163,184,.07); cursor:pointer; transition:all .16s; color:inherit; font-family:inherit;
  }
  .xm-pre-card:hover { border-color:#EAB308; transform:translateY(-1px); }
  .xm-pre-card.on { border-color:#B91C1C; background:linear-gradient(135deg,rgba(185,28,28,.12),rgba(234,179,8,.12)); }
  .xm-pre-card b { display:block; font-size:.86rem; }
  .xm-pre-card small { display:block; font-size:.74rem; opacity:.78; margin-top:2px; }

  /* Interactive 3D Tilt Snow Globe & Lucky Gift */
  .xm-globe-stage {
    margin-top:10px; border-radius:18px; padding:16px; text-align:center; position:relative; overflow:hidden;
    background:radial-gradient(circle at 50% 25%, #1E3A8A 0%, #0F172A 82%); color:#F8FAFC;
    border:1.5px solid rgba(250,204,21,.45); box-shadow:inset 0 0 32px rgba(56,189,248,.22);
  }
  .xm-globe-orb {
    width:116px; height:116px; margin:0 auto 10px; border-radius:50%; position:relative;
    background:radial-gradient(circle at 32% 28%, rgba(255,255,255,.35), rgba(56,189,248,.18) 55%, rgba(15,23,42,.85));
    border:2px solid rgba(253,230,138,.65); box-shadow:0 0 24px rgba(56,189,248,.35), inset 0 6px 14px rgba(255,255,255,.3);
    display:grid; place-items:center; cursor:pointer; user-select:none; transition:transform .3s cubic-bezier(.34,1.5,.64,1);
  }
  .xm-globe-orb:hover { transform:scale(1.06); }
  .xm-globe-orb.shake { animation:xmGlobeShake .55s ease-in-out; }
  @keyframes xmGlobeShake { 0%,100%{transform:rotate(0)} 20%{transform:rotate(-12deg) scale(1.08)} 45%{transform:rotate(10deg) scale(1.08)} 70%{transform:rotate(-6deg)} 85%{transform:rotate(4deg)} }
  .xm-globe-base { width:74px; height:14px; margin:-4px auto 10px; border-radius:4px 4px 10px 10px; background:linear-gradient(90deg,#991B1B,#D97706,#991B1B); border:1px solid #FDE68A; }
  .xm-actions-row { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-top:10px; }
  .xm-pill-btn {
    padding:7px 14px; border-radius:999px; border:1px solid rgba(255,255,255,.3); font-size:.8rem; font-weight:700;
    cursor:pointer; background:rgba(255,255,255,.14); color:#fff; transition:transform .12s, background .15s; font-family:inherit;
  }
  .xm-pill-btn:hover { background:rgba(255,255,255,.26); transform:translateY(-1px); }
  .xm-pill-btn.pri { background:linear-gradient(135deg,#DC2626,#B91C1C); border-color:#FDE68A; }
  .xm-wish-box { margin-top:10px; padding:10px 12px; border-radius:12px; background:rgba(255,255,255,.11); font-size:.84rem; line-height:1.5; border:1px dashed rgba(253,230,138,.55); }
  .xm-songs { display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
  .xm-song-btn { flex:1 1 auto; padding:7px 10px; border-radius:10px; border:1px solid rgba(148,163,184,.35); background:rgba(148,163,184,.08); font-size:.78rem; font-weight:700; cursor:pointer; color:inherit; font-family:inherit; }
  .xm-song-btn.on { background:linear-gradient(135deg,#047857,#065F46); color:#fff; border-color:transparent; }

  @media (prefers-reduced-motion:reduce) {
    .xm-aurora-ribbon, .xm-stars, .xm-glow-pulse, .xm-eq i { animation:none!important; }
  }
  `;

  /* ---------- 2. POLYPHONIC WEB AUDIO HOLIDAY SYNTHESIZER ---------- */
  const NOTES = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00
  };
  const SONGS = [
    {
      name: '🔔 Jingle Bells',
      tempo: 132,
      seq: [
        ['E5',1,'C4'],['E5',1],['E5',2], ['E5',1,'G4'],['E5',1],['E5',2],
        ['E5',1,'C4'],['G5',1],['C5',1.5],['D5',.5],['E5',4,'E4'],
        ['F5',1,'F4'],['F5',1],['F5',1.5],['F5',.5], ['F5',1,'C4'],['E5',1],['E5',1],['E5',.5],['E5',.5],
        ['E5',1,'G4'],['D5',1],['D5',1],['E5',1],['D5',2,'G4'],['G5',2],
        ['E5',1,'C4'],['E5',1],['E5',2], ['E5',1,'G4'],['E5',1],['E5',2],
        ['E5',1,'C4'],['G5',1],['C5',1.5],['D5',.5],['E5',4,'E4'],
        ['F5',1,'F4'],['F5',1],['F5',1.5],['F5',.5], ['F5',1,'C4'],['E5',1],['E5',1],['E5',.5],['E5',.5],
        ['G5',1,'G4'],['G5',1],['F5',1],['D5',1],['C5',4,'C4']
      ]
    },
    {
      name: '🎶 Merry Christmas',
      tempo: 146,
      seq: [
        ['D4',1,'G4'],['G4',1],['G4',.5],['A4',.5],['G4',.5],['F4',.5],['E4',1,'E4'],['E4',1],
        ['E4',1,'A4'],['A4',1],['A4',.5],['B4',.5],['A4',.5],['G4',.5],['F4',1,'D4'],['D4',1],
        ['D4',1,'B4'],['B4',1],['B4',.5],['C5',.5],['B4',.5],['A4',.5],['G4',1,'E4'],['E4',1],
        ['D4',.5],['D4',.5],['E4',1,'C4'],['A4',1,'D4'],['F4',1],['G4',3,'G4']
      ]
    },
    {
      name: '🌟 Silent Night',
      tempo: 88,
      seq: [
        ['G4',1.5,'C4'],['A4',.5],['G4',1],['E4',3,'C4'],
        ['G4',1.5,'C4'],['A4',.5],['G4',1],['E4',3,'C4'],
        ['D5',2,'G4'],['D5',1],['B4',3,'G4'],
        ['C5',2,'C4'],['C5',1],['G4',3,'E4'],
        ['A4',2,'F4'],['A4',1],['C5',1.5],['B4',.5],['A4',1],
        ['G4',1.5,'C4'],['A4',.5],['G4',1],['E4',3,'C4']
      ]
    }
  ];
  const CHIME_SCALE = ['E5','G5','C5','D5','E5','F5','E5','D5','C5','G5'];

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

  function playBell(freq, durSec, gainPeak, warmBassFreq) {
    ensureAudio().then(ctx => {
      if (!ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime, dest = masterOut || ctx.destination;
      const peak = gainPeak || 0.22;
      try {
        // Pure celesta/music-box bell: fundamental triangle + harmonic 2x shimmer
        const osc1 = ctx.createOscillator(), osc2 = ctx.createOscillator(), g = ctx.createGain();
        osc1.type = 'triangle'; osc1.frequency.setValueAtTime(freq, t);
        osc2.type = 'sine'; osc2.frequency.setValueAtTime(freq * 2, t);
        const g2 = ctx.createGain(); g2.gain.setValueAtTime(0.24, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + durSec);
        osc1.connect(g); osc2.connect(g2); g2.connect(g); g.connect(dest);
        osc1.start(t); osc2.start(t);
        osc1.stop(t + durSec + 0.02); osc2.stop(t + durSec + 0.02);

        if (warmBassFreq) {
          const b = ctx.createOscillator(), bg = ctx.createGain();
          b.type = 'sine'; b.frequency.setValueAtTime(warmBassFreq * 0.5, t);
          bg.gain.setValueAtTime(0.0001, t);
          bg.gain.linearRampToValueAtTime(0.11, t + 0.03);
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
      if (NOTES[note]) playBell(NOTES[note], Math.min(1.4, (ms / 1000) * 1.55), 0.22, bass ? NOTES[bass] : 0);
      stepIdx++;
      musicTimer = setTimeout(tick, ms);
    }
    ensureAudio().then(() => { if (musicPlaying) tick(); });
  }

  /* ---------- 3. CHRISTMAS BLESSINGS & DAILY FORTUNE ---------- */
  const BLESSINGS = [
    { badge: '🎄 Ngôi sao Bắc Đẩu', msg: 'Chúc bạn mùa Giáng Sinh 2026 giữ vững phong độ đỉnh cao — thi cuối kỳ & HSK 3.0 đạt điểm tối đa!', zh: '圣诞快乐 · 金榜题名 (Shèngdàn kuàilè · Jīnbǎng tímíng)' },
    { badge: '🦌 Tuần lộc Tăng tốc', msg: 'Mỗi thẻ Flashcard lật hôm nay là một món quà tri thức cho tương lai rực rỡ của bạn!', zh: '心想事成 · 学业有成 (Xīnxiǎng shìchéng)' },
    { badge: '⛄ Quả cầu Tuyết Bình an', msg: 'Giữa mùa đông se lạnh, chúc bạn một ly ca cao ấm nóng và sự tập trung 100% trước mọi đề thi khó.', zh: '平安喜乐 · 前程似锦 (Píng’ān xǐlè)' },
    { badge: '🔔 Chuông vàng Bứt phá', msg: 'Khoảnh khắc luyện đều đặn 15 phút mỗi ngày tạo nên kỳ tích đêm Giáng Sinh!', zh: '一帆风顺 · 功不唐捐 (Yīfān fēngshùn)' },
    { badge: '🎁 Hộp quà Ngôn ngữ', msg: 'Từ vựng HSK hôm nay nhớ sâu, bài thi THCS/Đại học ngày mai làm mượt không vấp một câu!', zh: '妙笔生花 · 得心应手 (Miàobǐ shēnghuā)' }
  ];

  function getCountdownLabel() {
    const now = new Date();
    const m = now.getMonth() + 1, d = now.getDate(), y = now.getFullYear();
    if (m === 12 && d <= 25) {
      const diff = 25 - d;
      return diff === 0
        ? '🎄 Hôm nay là Giáng Sinh · <b>Merry Christmas 2026!</b>'
        : `🎄 Mùa Giáng Sinh ${y} · <b>Còn ${diff} ngày tới Noel</b> · Ôn thi bứt phá!`;
    }
    if (m === 12 && d > 25) return `✨ Tuần Lễ Hội Giáng Sinh · <b>Chào năm mới ${y + 1}!</b>`;
    return `❄️ Không khí Giáng Sinh & Lễ hội · <b>Chúc bạn học tập rực rỡ!</b>`;
  }

  /* ---------- 4. MULTI-DEPTH PARALLAX SNOW + CRYSTAL FLAKES + MOUSE WIND ---------- */
  let cv = null, ctx = null, raf = 0, flakes = [], sparks = [], W = 0, H = 0, dpr = 1;
  let mouseX = -999, mouseY = -999, lastSparkT = 0, gust = 0;

  function targetFlakeCount() {
    if (ST.preset === 'focus') return 0;
    const base = Math.min(95, Math.max(28, Math.round(W / 16)));
    return ST.preset === 'aurora' ? Math.round(base * 1.45) : (ST.preset === 'cozy' ? Math.round(base * 0.72) : base);
  }

  function makeFlake(randomY) {
    const layer = Math.random(); // 0..1 depth (far -> near)
    const isCrystal = layer > 0.76 && ST.preset !== 'cozy';
    return {
      x: Math.random() * W,
      y: randomY ? Math.random() * H : -14 - Math.random() * 40,
      r: isCrystal ? (3.2 + layer * 3.4) : (1.2 + layer * 2.8),
      vy: (0.45 + layer * 1.15) * (ST.preset === 'aurora' ? 1.25 : 1),
      vx: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSp: (Math.random() - 0.5) * 0.025,
      alpha: 0.38 + layer * 0.52,
      isCrystal,
      goldTint: Math.random() < 0.14
    };
  }

  function syncFlakes() {
    const want = targetFlakeCount();
    while (flakes.length < want) flakes.push(makeFlake(true));
    if (flakes.length > want) flakes.length = want;
  }

  function resizeCv() {
    if (!cv) return;
    dpr = Math.min(2, global.devicePixelRatio || 1);
    W = global.innerWidth || document.documentElement.clientWidth || 1024;
    H = global.innerHeight || document.documentElement.clientHeight || 768;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncFlakes();
  }

  function isDarkPage() {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark') return true;
    if (attr === 'light') return false;
    return global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function drawCrystalArm(ctx, r) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const cx = Math.cos(a) * r, cy = Math.sin(a) * r;
      ctx.moveTo(0, 0);
      ctx.lineTo(cx, cy);
      // Tiny crystal branch tip
      const bLen = r * 0.36;
      ctx.moveTo(cx * 0.62, cy * 0.62);
      ctx.lineTo(cx * 0.62 + Math.cos(a + 0.6) * bLen, cy * 0.62 + Math.sin(a + 0.6) * bLen);
      ctx.moveTo(cx * 0.62, cy * 0.62);
      ctx.lineTo(cx * 0.62 + Math.cos(a - 0.6) * bLen, cy * 0.62 + Math.sin(a - 0.6) * bLen);
    }
    ctx.stroke();
  }

  let frameT = 0;
  function tickSnow() {
    raf = 0;
    if (!cv || ST.preset === 'focus' || document.hidden) {
      if (ctx) ctx.clearRect(0, 0, W, H);
      return;
    }
    frameT += 0.014;
    if (gust > 0.01) gust *= 0.96; else gust = 0;
    ctx.clearRect(0, 0, W, H);
    const dark = isDarkPage();

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      // Cursor wind swirl physics
      let pushX = 0, pushY = 0;
      if (mouseX > -500) {
        const dx = f.x - mouseX, dy = f.y - mouseY, d2 = dx * dx + dy * dy;
        if (d2 < 9000 && d2 > 4) {
          const force = (1 - d2 / 9000) * 0.75;
          pushX = (dx / Math.sqrt(d2)) * force;
          pushY = (dy / Math.sqrt(d2)) * force * 0.35;
        }
      }
      f.y += f.vy + pushY + gust * 1.4;
      f.x += Math.sin(frameT + f.phase) * 0.42 + f.vx + pushX + gust * 0.6;
      f.rot += f.rotSp;

      if (f.y > H + 16) { f.y = -14; f.x = Math.random() * W; }
      if (f.x > W + 16) f.x = -14;
      else if (f.x < -16) f.x = W + 14;

      ctx.save();
      ctx.globalAlpha = f.alpha;
      if (f.isCrystal) {
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.lineWidth = 1.15;
        ctx.strokeStyle = f.goldTint
          ? (dark ? 'rgba(253,230,138,.9)' : 'rgba(217,119,6,.68)')
          : (dark ? 'rgba(224,242,254,.92)' : 'rgba(14,116,184,.58)');
        drawCrystalArm(ctx, f.r);
      } else {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (f.goldTint) {
          ctx.fillStyle = dark ? '#FDE68A' : '#F59E0B';
        } else if (dark) {
          ctx.fillStyle = '#F8FAFC';
        } else {
          // Crisp arctic ice-crystal look clearly visible on bright paper backgrounds
          ctx.fillStyle = 'rgba(255,255,255,.95)';
          ctx.strokeStyle = 'rgba(56,189,248,.52)';
          ctx.lineWidth = 0.85;
          ctx.fill();
          ctx.stroke();
          ctx.restore();
          continue;
        }
        ctx.fill();
      }
      ctx.restore();
    }

    // Cursor / click golden stardust sparks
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

    raf = requestAnimationFrame(tickSnow);
  }

  function spawnStardust(x, y, count) {
    if (!ST.sparkles || ST.preset === 'focus' || REDUCED) return;
    const cols = ['#FACC15', '#FDE68A', '#7DD3FC', '#FB7185', '#FFFFFF'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, spd = 0.5 + Math.random() * 1.9;
      sparks.push({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 0.6,
        r: 1.8 + Math.random() * 2.2, life: 0.9 + Math.random() * 0.35,
        c: cols[i % cols.length]
      });
    }
    if (sparks.length > 90) sparks.splice(0, sparks.length - 90);
  }

  function startSnowLoop() {
    if (!raf && ST.preset !== 'focus' && !document.hidden) raf = requestAnimationFrame(tickSnow);
  }

  /* ---------- 5. INTERACTIVE HERO PINE GARLAND + AURORA + COUNTDOWN ---------- */
  function buildGarlandHTML(widthPx) {
    const colors = ['#FDE68A', '#F87171', '#34D399', '#7DD3FC', '#FBBF24', '#FB7185'];
    const WBOX = Math.max(320, Math.round(widthPx || W || 1024));
    const n = Math.max(6, Math.min(24, Math.round(WBOX / 64)));
    let wires = '', bulbs = '';
    for (let i = 0; i < n; i++) {
      const x1 = (i * WBOX) / n, x2 = ((i + 1) * WBOX) / n, mx = (x1 + x2) / 2;
      wires += `M ${x1.toFixed(1)} 2 Q ${mx.toFixed(1)} 16 ${x2.toFixed(1)} 2 `;
      const cx = mx.toFixed(1), col = colors[i % colors.length];
      bulbs += `<g class="xm-bulb" data-bi="${i}" style="color:${col}">
        <rect x="${(mx - 2.2).toFixed(1)}" y="7.5" width="4.4" height="3.5" rx="1" fill="#1E293B"/>
        <ellipse class="xm-glow-pulse" cx="${cx}" cy="16.2" rx="4.4" ry="5.8" fill="${col}" style="animation-delay:${(i * 0.21).toFixed(2)}s"/>
        <circle cx="${cx}" cy="14.2" r="1.4" fill="#FFFFFF" opacity=".84"/>
      </g>`;
    }
    return `<div class="xm-garland" aria-hidden="true">
      <svg viewBox="0 0 ${WBOX} 26" preserveAspectRatio="none">
        <path d="${wires}" fill="none" stroke="#065F46" stroke-width="3.2" stroke-linecap="round" opacity=".84"/>
        <path d="${wires}" fill="none" stroke="#10B981" stroke-width="1" stroke-dasharray="5 6" opacity=".68"/>
        ${bulbs}
      </svg>
    </div>`;
  }

  function wireBulbs(scope) {
    scope.querySelectorAll('.xm-bulb').forEach(b => {
      const chime = () => {
        b.classList.remove('swing');
        void b.getBoundingClientRect();
        b.classList.add('swing');
        const idx = +b.dataset.bi || 0;
        const rect = b.getBoundingClientRect();
        spawnStardust(rect.left + rect.width / 2, rect.top + rect.height / 2, 7);
        const noteName = CHIME_SCALE[idx % CHIME_SCALE.length];
        if (NOTES[noteName]) playBell(NOTES[noteName], 0.55, 0.085, 0);
      };
      b.addEventListener('click', e => { e.stopPropagation(); chime(); });
      b.addEventListener('mouseenter', chime);
    });
  }

  function decorateScene() {
    // 1. Mount hero Aurora & SVG Pine Garland inside hero sections cleanly
    const heroSelectors = ['.lp-hero', '.hero', '.cs-hero'];
    heroSelectors.forEach(sel => {
      const heroEl = document.querySelector(sel);
      if (!heroEl) return;
      if (!heroEl.querySelector('.xm-hero-aurora')) {
        const au = document.createElement('div');
        au.className = 'xm-hero-aurora';
        au.setAttribute('aria-hidden', 'true');
        au.innerHTML = '<div class="xm-aurora-ribbon"></div><div class="xm-stars"></div>';
        heroEl.insertBefore(au, heroEl.firstChild);
      }
      const prevGar = heroEl.querySelector('.xm-garland');
      const heroW = heroEl.clientWidth || W;
      if (!prevGar) {
        heroEl.insertAdjacentHTML('afterbegin', buildGarlandHTML(heroW));
        wireBulbs(heroEl.querySelector('.xm-garland'));
      } else if (prevGar.dataset.w !== String(heroW)) {
        prevGar.outerHTML = buildGarlandHTML(heroW);
        const curGar = heroEl.querySelector('.xm-garland');
        curGar.dataset.w = String(heroW);
        wireBulbs(curGar);
      }
    });

    // 2. Portal index.html Hero Countdown Ribbon above h1#lpHeroH
    const heroH = document.getElementById('lpHeroH');
    if (heroH && !document.getElementById('xmPortalRibbon')) {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.id = 'xmPortalRibbon';
      pill.className = 'xm-countdown-pill';
      pill.innerHTML = getCountdownLabel();
      pill.title = 'Nhấn để mở Không gian Giáng Sinh FPT';
      pill.onclick = openNoelModal;
      heroH.parentNode.insertBefore(pill, heroH);
    }
  }

  /* ---------- 6. SANTA SLEIGH FLYBY ---------- */
  function flySanta() {
    let sl = document.getElementById('xmasSleigh');
    if (!sl) {
      sl = document.createElement('div');
      sl.id = 'xmasSleigh';
      sl.setAttribute('aria-hidden', 'true');
      sl.innerHTML = `<svg viewBox="0 0 260 76" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 46 Q42 58 74 44 L78 58 Q46 68 14 58 Z" fill="#B91C1C" stroke="#FDE68A" stroke-width="1.6"/>
        <path d="M10 62 L84 62 M26 56 L26 62 M68 54 L68 62" stroke="#FACC15" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="42" cy="36" r="10" fill="#DC2626"/>
        <circle cx="42" cy="25" r="7" fill="#FDE68A"/>
        <path d="M35 23 L42 12 L49 23 Z" fill="#B91C1C"/><circle cx="42" cy="11" r="2.5" fill="#fff"/>
        <path d="M76 46 Q128 38 198 42" fill="none" stroke="#FDE68A" stroke-width="1" stroke-dasharray="3 3"/>
        <g fill="#92400E" stroke="#FDE68A" stroke-width=".9">
          <path d="M120 48 L138 44 L144 36 L149 38 L143 48 L145 58 L138 58 L137 50 L124 52 L122 59 L116 59 Z"/>
          <path d="M142 36 L140 28 M142 32 L147 29" stroke="#FDE68A" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M162 46 L180 42 L186 34 L191 36 L185 46 L187 56 L180 56 L179 48 L166 50 L164 57 L158 57 Z"/>
          <path d="M184 34 L182 26 M184 30 L189 27" stroke="#FDE68A" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M204 44 L222 40 L228 32 L234 34 L227 44 L229 54 L222 54 L221 46 L208 48 L206 55 L200 55 Z"/>
          <path d="M226 32 L224 24 M226 28 L231 25" stroke="#FDE68A" stroke-width="1.4" stroke-linecap="round"/>
        </g>
        <circle cx="235" cy="34" r="3" fill="#EF4444"/>
      </svg>`;
      document.body.appendChild(sl);
    }
    sl.classList.remove('flying');
    void sl.offsetWidth;
    sl.classList.add('flying');
    if (notesReadyCheck()) playBell(NOTES.G5, 0.7, 0.08, NOTES.C5);
    const trail = setInterval(() => {
      if (!sl.classList.contains('flying')) { clearInterval(trail); return; }
      const r = sl.getBoundingClientRect();
      if (r.right > 0 && r.left < W) spawnStardust(r.left + 32, r.top + 48, 3);
    }, 90);
    setTimeout(() => { clearInterval(trail); sl.classList.remove('flying'); }, 7000);
  }
  function notesReadyCheck() { return musicPlaying; }

  /* ---------- 7. FLOATING LUXURY DOCK + NOEL MODAL ---------- */
  function applyPresetClass() {
    const html = document.documentElement;
    html.classList.remove('xmas-on', 'xmas-gala', 'xmas-aurora', 'xmas-cozy', 'xmas-focus');
    if (ST.preset === 'focus') {
      html.classList.add('xmas-focus');
    } else {
      html.classList.add('xmas-on', 'xmas-' + ST.preset);
    }
    syncFlakes();
    startSnowLoop();
    syncDockUI();
  }

  function syncDockUI() {
    const dock = document.getElementById('xmasDock');
    if (!dock) return;
    dock.classList.toggle('min', !!ST.minimized);
    const snowBtn = document.getElementById('xmBtnSnow');
    if (snowBtn) {
      const on = ST.preset !== 'focus';
      snowBtn.classList.toggle('on', ST.preset === 'aurora');
      snowBtn.innerHTML = on
        ? `❄️ <span class="xm-hide-xs">${ST.preset === 'aurora' ? 'Bão tuyết' : 'Tuyết'}</span>`
        : '○ <span class="xm-hide-xs">Tắt tuyết</span>';
    }
    const musBtn = document.getElementById('xmBtnMusic');
    if (musBtn) {
      musBtn.classList.toggle('on', musicPlaying);
      musBtn.innerHTML = musicPlaying
        ? `<span class="xm-eq"><i></i><i></i><i></i></span> <span class="xm-hide-xs">Nhạc</span>`
        : `🔔 <span class="xm-hide-xs">Nhạc Noel</span>`;
    }
  }

  function mountDock() {
    if (document.getElementById('xmasDock')) return;
    const dock = document.createElement('div');
    dock.id = 'xmasDock';
    dock.setAttribute('aria-label', 'Điều khiển hiệu ứng Giáng Sinh');
    dock.innerHTML =
      `<button type="button" class="xm-btn xm-btn-tree" id="xmBtnToggleMin" title="Thu gọn / Mở thanh Giáng Sinh">🎄</button>` +
      `<button type="button" class="xm-btn xm-dock-ext" id="xmBtnSnow" title="Đổi mật độ tuyết rơi">❄️ <span class="xm-hide-xs">Tuyết</span></button>` +
      `<button type="button" class="xm-btn xm-dock-ext" id="xmBtnMusic" title="Phát nhạc hộp Giáng Sinh">🔔 <span class="xm-hide-xs">Nhạc Noel</span></button>` +
      `<button type="button" class="xm-btn gold xm-dock-ext" id="xmBtnOpen" title="Mở Không gian & Quà Giáng Sinh">✨ <span class="xm-hide-xs">Noel</span></button>`;
    document.body.appendChild(dock);

    document.getElementById('xmBtnToggleMin').onclick = () => {
      ST.minimized = !ST.minimized;
      saveST(); syncDockUI();
    };
    document.getElementById('xmBtnSnow').onclick = () => {
      const order = ['gala', 'aurora', 'cozy', 'focus'];
      const nxt = order[(order.indexOf(ST.preset) + 1) % order.length];
      ST.preset = nxt;
      if (nxt !== 'focus') gust = 2.6;
      saveST(); applyPresetClass();
    };
    document.getElementById('xmBtnMusic').onclick = () => {
      if (musicPlaying) stopMusic(); else startMusic();
    };
    document.getElementById('xmBtnOpen').onclick = openNoelModal;
    syncDockUI();
  }

  function openNoelModal() {
    let root = document.getElementById('xmasModal');
    if (!root) {
      root = document.createElement('div');
      root.id = 'xmasModal';
      document.body.appendChild(root);
    }
    const today = new Date().toISOString().slice(0, 10);
    const seed = Number(today.replace(/-/g, '')) % BLESSINGS.length;
    let curWish = BLESSINGS[seed];

    function paint() {
      root.hidden = false;
      const presetList = [
        ['gala', '✨ Lễ hội Sang trọng', 'Tuyết đa tầng + Đèn dây + Aurora dịu'],
        ['aurora', '❄️ Đêm Bắc Cực Aurora', 'Cực quang rực rỡ + Tuyết pha lê dày'],
        ['cozy', '🕯️ Noel Cổ điển', 'Ánh vàng champagne ấm + Tuyết nhẹ'],
        ['focus', '🪷 Tập trung Thi cử', 'Tạm tắt hiệu ứng khi làm bài thi']
      ];
      root.innerHTML = `<div class="xm-dialog" role="dialog" aria-modal="true" aria-label="Không gian Giáng Sinh FPT">
        <div class="xm-d-head">
          <div class="xm-d-title">🎄 Không gian Giáng Sinh · FPT Ôn Tập</div>
          <button type="button" class="xm-d-close" id="xmClose" aria-label="Đóng">✕</button>
        </div>
        <div class="xm-globe-stage">
          <div class="xm-globe-orb" id="xmGlobe" title="Nhấn để lắc Quả cầu tuyết!">
            <div style="font-size:2.4rem;line-height:1">🎄</div>
          </div>
          <div class="xm-globe-base"></div>
          <div style="font-weight:800;font-size:.92rem">${esc(getCountdownLabel().replace(/<[^>]+>/g, ''))}</div>
          <div class="xm-actions-row">
            <button type="button" class="xm-pill-btn pri" id="xmShake">🔮 Lắc quả cầu &amp; Mở lời chúc</button>
            <button type="button" class="xm-pill-btn" id="xmSleighBtn">🛷 Gọi tuần lộc bay</button>
            <button type="button" class="xm-pill-btn" id="xmSpkBtn">${ST.sparkles ? '✨ Bụi sao: Bật' : '✨ Bụi sao: Tắt'}</button>
          </div>
          <div class="xm-wish-box" id="xmWishBox">
            <b>${esc(curWish.badge)}:</b> ${esc(curWish.msg)}<br>
            <small style="color:#FDE68A">${esc(curWish.zh)}</small>
          </div>
        </div>
        <div class="xm-sec-lbl">Bầu không khí toàn trang</div>
        <div class="xm-presets">
          ${presetList.map(([id, t, d]) => `<button type="button" class="xm-pre-card ${ST.preset === id ? 'on' : ''}" data-xp="${id}"><b>${t}</b><small>${d}</small></button>`).join('')}
        </div>
        <div class="xm-sec-lbl">Hộp nhạc Chuông Giáng Sinh (Offline Web Audio)</div>
        <div class="xm-songs">
          ${SONGS.map((s, i) => `<button type="button" class="xm-song-btn ${musicPlaying && ST.songIdx === i ? 'on' : ''}" data-xs="${i}">${s.name}</button>`).join('')}
        </div>
      </div>`;

      const close = () => { root.hidden = true; };
      root.onclick = e => { if (e.target === root) close(); };
      document.getElementById('xmClose').onclick = close;
      const onEsc = e => { if (e.key === 'Escape' && !root.hidden) { close(); document.removeEventListener('keydown', onEsc); } };
      document.addEventListener('keydown', onEsc);

      const shakeGlobe = () => {
        const g = document.getElementById('xmGlobe');
        g.classList.remove('shake'); void g.offsetWidth; g.classList.add('shake');
        curWish = BLESSINGS[Math.floor(Math.random() * BLESSINGS.length)];
        document.getElementById('xmWishBox').innerHTML = `<b>${esc(curWish.badge)}:</b> ${esc(curWish.msg)}<br><small style="color:#FDE68A">${esc(curWish.zh)}</small>`;
        if (ST.preset === 'focus') { ST.preset = 'gala'; applyPresetClass(); }
        gust = 4.2;
        const rect = g.getBoundingClientRect();
        spawnStardust(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
        playBell(NOTES.C5, 0.5, 0.1, NOTES.C4);
        setTimeout(() => playBell(NOTES.E5, 0.5, 0.1, 0), 110);
        setTimeout(() => playBell(NOTES.G5, 0.8, 0.11, 0), 220);
      };
      document.getElementById('xmGlobe').onclick = shakeGlobe;
      document.getElementById('xmShake').onclick = shakeGlobe;
      document.getElementById('xmSleighBtn').onclick = () => { flySanta(); };
      document.getElementById('xmSpkBtn').onclick = () => { ST.sparkles = !ST.sparkles; saveST(); paint(); };

      root.querySelectorAll('[data-xp]').forEach(btn => btn.onclick = () => {
        ST.preset = btn.dataset.xp;
        saveST(); applyPresetClass(); paint();
      });
      root.querySelectorAll('[data-xs]').forEach(btn => btn.onclick = () => {
        const idx = +btn.dataset.xs;
        if (musicPlaying && ST.songIdx === idx) { stopMusic(); }
        else { ST.songIdx = idx; saveST(); startMusic(); }
        paint();
      });
    }
    paint();
  }

  /* ---------- 8. BOOTSTRAP ---------- */
  let wiredListeners = false;
  function init() {
    if (!document.body) return;
    if (!document.getElementById('xmasStyle')) {
      const st = document.createElement('style');
      st.id = 'xmasStyle';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (!document.getElementById('xmasSnowCv')) {
      cv = document.createElement('canvas');
      cv.id = 'xmasSnowCv';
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
    // Pointer wind + sparkle trail (throttled cleanly)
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
      if (!document.hidden) startSnowLoop();
    });
  }

  global.FPTXmas = {
    init,
    openModal: openNoelModal,
    flySanta,
    blizzard: () => { if (ST.preset === 'focus') ST.preset = 'gala'; gust = 4.5; applyPresetClass(); },
    toggleMusic: () => (musicPlaying ? stopMusic() : startMusic()),
    setPreset: p => { ST.preset = p; saveST(); applyPresetClass(); },
    getST: () => ST,
    decorateScene
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
