/* =====================================================================
   CN9 — Công nghệ 9 (Lắp đặt mạng điện trong nhà, KNTT) · THCS FPT
   Nguồn: "8. Công nghệ.pdf" (9 trang: 40 câu TN + 3 bài tự luận)
   Lí thuyết Sổ tay tổng hợp từ SGK Công nghệ 9 Kết nối tri thức (src: 'sgk').
   ===================================================================== */
(function(){

/* Kí hiệu điện chuẩn TCVN theo SGK Công nghệ 9 KNTT */
const SYMBOLS = [
  { id:'den', name:'Bóng đèn', cat:'Đồ dùng điện', desc:'Thiết bị chiếu sáng; kí hiệu vòng tròn có dấu × ở giữa.',
    svg:'<svg viewBox="0 0 120 70" width="120" height="70" xmlns="http://www.w3.org/2000/svg"><line x1="12" y1="35" x2="40" y2="35" stroke="currentColor" stroke-width="2.5"/><line x1="80" y1="35" x2="108" y2="35" stroke="currentColor" stroke-width="2.5"/><circle cx="60" cy="35" r="20" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="46" y1="21" x2="74" y2="49" stroke="currentColor" stroke-width="2.5"/><line x1="74" y1="21" x2="46" y2="49" stroke="currentColor" stroke-width="2.5"/></svg>' },
  { id:'ocam', name:'Ổ cắm điện (Ổ lấy điện)', cat:'Thiết bị lấy điện', desc:'Cấp điện cho đồ dùng điện qua phích cắm; vòng tròn có 2 chấm tròn bên trong.',
    svg:'<svg viewBox="0 0 120 70" width="120" height="70" xmlns="http://www.w3.org/2000/svg"><line x1="12" y1="35" x2="40" y2="35" stroke="currentColor" stroke-width="2.5"/><line x1="80" y1="35" x2="108" y2="35" stroke="currentColor" stroke-width="2.5"/><circle cx="60" cy="35" r="20" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="52" cy="35" r="3.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="68" cy="35" r="3.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>' },
  { id:'ct2', name:'Công tắc hai cực', cat:'Thiết bị đóng cắt', desc:'Đóng cắt một nhánh mạch (thường điều khiển 1 đèn hoặc 1 nhóm đèn); 1 cực động, 1 cực tĩnh.',
    svg:'<svg viewBox="0 0 120 70" width="120" height="70" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="35" r="20" fill="none" stroke="currentColor" stroke-width="2.3"/><line x1="46" y1="35" x2="72" y2="23" stroke="currentColor" stroke-width="2.5"/><circle cx="46" cy="35" r="2.8" fill="currentColor"/><circle cx="74" cy="35" r="2.8" fill="none" stroke="currentColor" stroke-width="2"/></svg>' },
  { id:'ct3', name:'Công tắc ba cực', cat:'Thiết bị đóng cắt', desc:'Có 1 cực động và 2 cực tĩnh; dùng trong mạch đèn cầu thang hoặc điều khiển 2 đèn luân phiên.',
    svg:'<svg viewBox="0 0 120 70" width="120" height="70" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="35" r="20" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="46" cy="35" r="2.8" fill="currentColor"/><circle cx="72" cy="25" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="72" cy="45" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><line x1="46" y1="35" x2="71" y2="25" stroke="currentColor" stroke-width="2.4"/></svg>' },
  { id:'cc', name:'Cầu chì', cat:'Thiết bị bảo vệ', desc:'Tự động đứt dây chảy khi quá tải hoặc ngắn mạch; hình chữ nhật nhỏ có đường dây đi xuyên qua.',
    svg:'<svg viewBox="0 0 120 70" width="120" height="70" xmlns="http://www.w3.org/2000/svg"><line x1="12" y1="35" x2="108" y2="35" stroke="currentColor" stroke-width="2.3"/><rect x="38" y="23" width="44" height="24" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>' },
  { id:'cb1', name:'Aptomat 1 cực', cat:'Thiết bị bảo vệ & đóng cắt', desc:'Đóng cắt và tự động ngắt 1 dây pha khi quá tải hoặc ngắn mạch; 1 vạch đứng có dấu ×.',
    svg:'<svg viewBox="0 0 120 80" width="120" height="80" xmlns="http://www.w3.org/2000/svg"><line x1="60" y1="10" x2="60" y2="28" stroke="currentColor" stroke-width="2.5"/><path d="M56 24l8 8M64 24l-8 8" stroke="currentColor" stroke-width="2"/><line x1="51" y1="34" x2="60" y2="54" stroke="currentColor" stroke-width="2.6"/><line x1="60" y1="54" x2="60" y2="72" stroke="currentColor" stroke-width="2.5"/></svg>' },
  { id:'cb2', name:'Aptomat 2 cực', cat:'Thiết bị bảo vệ & đóng cắt', desc:'Hai tiếp điểm có dấu × nối liên động bằng nét đứt; bảo vệ đồng thời cả hai dây.',
    svg:'<svg viewBox="0 0 120 80" width="120" height="80" xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="10" x2="46" y2="28" stroke="currentColor" stroke-width="2.4"/><line x1="74" y1="10" x2="74" y2="28" stroke="currentColor" stroke-width="2.4"/><path d="M42 24l8 8M50 24l-8 8M70 24l8 8M78 24l-8 8" stroke="currentColor" stroke-width="2"/><line x1="37" y1="34" x2="46" y2="54" stroke="currentColor" stroke-width="2.5"/><line x1="65" y1="34" x2="74" y2="54" stroke="currentColor" stroke-width="2.5"/><line x1="41" y1="44" x2="69" y2="44" stroke="currentColor" stroke-width="1.8" stroke-dasharray="4 3"/><line x1="46" y1="54" x2="46" y2="72" stroke="currentColor" stroke-width="2.4"/><line x1="74" y1="54" x2="74" y2="72" stroke="currentColor" stroke-width="2.4"/></svg>' },
  { id:'cd', name:'Cầu dao', cat:'Thiết bị đóng cắt', desc:'Đóng cắt nguồn điện bằng tay (không tự động bảo vệ nếu thiếu cầu chì).',
    svg:'<svg viewBox="0 0 120 80" width="120" height="80" xmlns="http://www.w3.org/2000/svg"><line x1="44" y1="10" x2="44" y2="28" stroke="currentColor" stroke-width="2.4"/><line x1="76" y1="10" x2="76" y2="28" stroke="currentColor" stroke-width="2.4"/><circle cx="44" cy="28" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="76" cy="28" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><line x1="34" y1="34" x2="44" y2="54" stroke="currentColor" stroke-width="2.5"/><line x1="66" y1="34" x2="76" y2="54" stroke="currentColor" stroke-width="2.5"/><line x1="39" y1="44" x2="71" y2="44" stroke="currentColor" stroke-width="2"/><line x1="44" y1="54" x2="44" y2="72" stroke="currentColor" stroke-width="2.4"/><line x1="76" y1="54" x2="76" y2="72" stroke="currentColor" stroke-width="2.4"/></svg>' },
  { id:'quat', name:'Quạt trần', cat:'Đồ dùng điện', desc:'Kí hiệu hình nơ (hai cánh đối xứng) ở hai đầu dây nối.',
    svg:'<svg viewBox="0 0 120 70" width="120" height="70" xmlns="http://www.w3.org/2000/svg"><line x1="12" y1="35" x2="40" y2="35" stroke="currentColor" stroke-width="2.4"/><line x1="80" y1="35" x2="108" y2="35" stroke="currentColor" stroke-width="2.4"/><polygon points="40,23 60,35 40,47" fill="none" stroke="currentColor" stroke-width="2.4"/><polygon points="80,23 60,35 80,47" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>' },
  { id:'pha', name:'Dây pha (A)', cat:'Đường dây nguồn', desc:'Kí hiệu chữ A (thường tô màu đỏ); mang điện áp 220 V so với dây trung tính.',
    svg:'<svg viewBox="0 0 120 60" width="120" height="60" xmlns="http://www.w3.org/2000/svg"><text x="16" y="36" font-size="18" font-weight="900" fill="#E11B22">A</text><line x1="38" y1="30" x2="108" y2="30" stroke="#E11B22" stroke-width="3.2"/></svg>' },
  { id:'trungtinh', name:'Dây trung tính (O)', cat:'Đường dây nguồn', desc:'Kí hiệu chữ O (thường tô màu xanh lam); hoàn thành mạch kín cho dòng điện xoay chiều.',
    svg:'<svg viewBox="0 0 120 60" width="120" height="60" xmlns="http://www.w3.org/2000/svg"><text x="16" y="36" font-size="18" font-weight="900" fill="#0651A0">O</text><line x1="38" y1="30" x2="108" y2="30" stroke="#0651A0" stroke-width="3.2"/></svg>' },
  { id:'noiday', name:'Điểm nối dây', cat:'Kết nối dây dẫn', desc:'Hai dây giao nhau có chấm tròn đặc tại giao điểm biểu thị có đấu nối điện.',
    svg:'<svg viewBox="0 0 120 70" width="120" height="70" xmlns="http://www.w3.org/2000/svg"><line x1="16" y1="35" x2="104" y2="35" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="12" x2="60" y2="58" stroke="currentColor" stroke-width="2.5"/><circle cx="60" cy="35" r="5" fill="currentColor"/></svg>' },
  { id:'giaocheo', name:'Dây giao chéo không nối', cat:'Kết nối dây dẫn', desc:'Hai dây đi chéo qua nhau không chấm đặc (không nối điện với nhau).',
    svg:'<svg viewBox="0 0 120 70" width="120" height="70" xmlns="http://www.w3.org/2000/svg"><line x1="16" y1="35" x2="104" y2="35" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="12" x2="60" y2="28" stroke="currentColor" stroke-width="2.5"/><path d="M60 28 A7 7 0 0 1 60 42" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="42" x2="60" y2="58" stroke="currentColor" stroke-width="2.5"/></svg>' }
];

/* Hình vẽ trong các câu 14, 15, 16, 22, 23 (từ PDF trang 2–3) */
const FIG_C14 = `<svg viewBox="0 0 160 80" width="160" height="80" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kí hiệu câu 14"><rect width="160" height="80" rx="8" fill="#fff"/><line x1="20" y1="40" x2="55" y2="40" stroke="#10243A" stroke-width="2.5"/><line x1="105" y1="40" x2="140" y2="40" stroke="#10243A" stroke-width="2.5"/><circle cx="80" cy="40" r="24" fill="none" stroke="#10243A" stroke-width="2.5"/><line x1="63" y1="23" x2="97" y2="57" stroke="#10243A" stroke-width="2.5"/><line x1="97" y1="23" x2="63" y2="57" stroke="#10243A" stroke-width="2.5"/></svg>`;
const FIG_C15 = `<svg viewBox="0 0 140 100" width="140" height="100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kí hiệu câu 15"><rect width="140" height="100" rx="8" fill="#fff"/><line x1="54" y1="12" x2="54" y2="34" stroke="#10243A" stroke-width="2.4"/><line x1="86" y1="12" x2="86" y2="34" stroke="#10243A" stroke-width="2.4"/><path d="M50 30l8 8M58 30l-8 8M82 30l8 8M90 30l-8 8" stroke="#10243A" stroke-width="2"/><line x1="44" y1="40" x2="54" y2="62" stroke="#10243A" stroke-width="2.5"/><line x1="76" y1="40" x2="86" y2="62" stroke="#10243A" stroke-width="2.5"/><line x1="49" y1="51" x2="81" y2="51" stroke="#10243A" stroke-width="1.8" stroke-dasharray="4 3"/><line x1="54" y1="62" x2="54" y2="88" stroke="#10243A" stroke-width="2.4"/><line x1="86" y1="62" x2="86" y2="88" stroke="#10243A" stroke-width="2.4"/></svg>`;
const FIG_C16 = `<svg viewBox="0 0 160 80" width="160" height="80" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kí hiệu câu 16"><rect width="160" height="80" rx="8" fill="#fff"/><line x1="20" y1="40" x2="55" y2="40" stroke="#10243A" stroke-width="2.5"/><line x1="105" y1="40" x2="140" y2="40" stroke="#10243A" stroke-width="2.5"/><circle cx="80" cy="40" r="24" fill="none" stroke="#10243A" stroke-width="2.5"/><circle cx="70" cy="40" r="4" fill="none" stroke="#10243A" stroke-width="2.2"/><circle cx="90" cy="40" r="4" fill="none" stroke="#10243A" stroke-width="2.2"/></svg>`;

const FIG_C22 = `<svg viewBox="0 0 380 200" width="380" height="200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ câu 22"><rect width="380" height="200" rx="8" fill="#fff"/>
  <text x="58" y="20" font-size="13" font-weight="900" fill="#0651A0">O</text><line x1="74" y1="16" x2="318" y2="16" stroke="#0651A0" stroke-width="2.4"/>
  <text x="58" y="42" font-size="13" font-weight="900" fill="#E11B22">A</text><line x1="74" y1="38" x2="108" y2="38" stroke="#E11B22" stroke-width="2.4"/>
  <!-- Khung nét đứt bảng điện -->
  <rect x="84" y="64" width="104" height="122" fill="none" stroke="#10243A" stroke-width="1.6" stroke-dasharray="5 4"/>
  <!-- Cầu chì -->
  <line x1="108" y1="38" x2="108" y2="164" stroke="#E11B22" stroke-width="2"/><rect x="101" y="76" width="14" height="28" fill="#fff" stroke="#10243A" stroke-width="2"/>
  <!-- CT 2 cực + CT 3 cực -->
  <line x1="108" y1="122" x2="132" y2="122" stroke="#E11B22" stroke-width="2"/><circle cx="144" cy="122" r="12" fill="#fff" stroke="#10243A" stroke-width="1.8"/><circle cx="137" cy="122" r="2.2" fill="#10243A"/><circle cx="152" cy="122" r="2.2" fill="none" stroke="#10243A" stroke-width="1.6"/><line x1="137" y1="122" x2="151" y2="115" stroke="#10243A" stroke-width="2"/>
  <line x1="108" y1="164" x2="132" y2="164" stroke="#E11B22" stroke-width="2"/><circle cx="144" cy="164" r="12" fill="#fff" stroke="#10243A" stroke-width="1.8"/><circle cx="136" cy="164" r="2.2" fill="#10243A"/><circle cx="151" cy="157" r="2.1" fill="none" stroke="#10243A" stroke-width="1.5"/><circle cx="151" cy="171" r="2.1" fill="none" stroke="#10243A" stroke-width="1.5"/><line x1="136" y1="164" x2="151" y2="157" stroke="#10243A" stroke-width="2"/>
  <!-- 2 bóng đèn -->
  <line x1="156" y1="122" x2="215" y2="122" stroke="#E11B22" stroke-width="2"/><line x1="215" y1="122" x2="215" y2="74" stroke="#E11B22" stroke-width="2"/>
  <line x1="156" y1="160" x2="318" y2="160" stroke="#E11B22" stroke-width="2"/><line x1="318" y1="160" x2="318" y2="74" stroke="#E11B22" stroke-width="2"/>
  <line x1="215" y1="16" x2="215" y2="50" stroke="#0651A0" stroke-width="2"/><line x1="318" y1="16" x2="318" y2="50" stroke="#0651A0" stroke-width="2"/>
  <circle cx="215" cy="62" r="12" fill="#fff" stroke="#10243A" stroke-width="2"/><path d="M207 54l16 16M223 54l-16 16" stroke="#10243A" stroke-width="2"/>
  <circle cx="318" cy="62" r="12" fill="#fff" stroke="#10243A" stroke-width="2"/><path d="M310 54l16 16M326 54l-16 16" stroke="#10243A" stroke-width="2"/>
</svg>`;

const FIG_C23 = `<svg viewBox="0 0 340 190" width="340" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ nguyên lí câu 23"><rect width="340" height="190" rx="8" fill="#fff"/>
  <text x="54" y="22" font-size="13" font-weight="900" fill="#0651A0">O</text><line x1="72" y1="18" x2="270" y2="18" stroke="#0651A0" stroke-width="2.4"/>
  <text x="54" y="44" font-size="13" font-weight="900" fill="#E11B22">A</text><line x1="72" y1="40" x2="88" y2="40" stroke="#E11B22" stroke-width="2.4"/>
  <line x1="88" y1="40" x2="88" y2="148" stroke="#E11B22" stroke-width="2"/>
  <rect x="81" y="64" width="14" height="28" fill="#fff" stroke="#10243A" stroke-width="2"/>
  <line x1="88" y1="148" x2="122" y2="148" stroke="#E11B22" stroke-width="2"/>
  <circle cx="134" cy="148" r="12" fill="#fff" stroke="#10243A" stroke-width="1.8"/><line x1="128" y1="148" x2="142" y2="141" stroke="#10243A" stroke-width="2"/>
  <line x1="146" y1="148" x2="178" y2="148" stroke="#E11B22" stroke-width="2"/>
  <circle cx="192" cy="148" r="13" fill="#fff" stroke="#10243A" stroke-width="1.8"/><line x1="184" y1="148" x2="200" y2="141" stroke="#10243A" stroke-width="2"/>
  <line x1="204" y1="141" x2="245" y2="112" stroke="#E11B22" stroke-width="2"/>
  <line x1="204" y1="155" x2="245" y2="155" stroke="#E11B22" stroke-width="2"/>
  <circle cx="258" cy="112" r="13" fill="#fff" stroke="#10243A" stroke-width="2"/><path d="M249 103l18 18M267 103l-18 18" stroke="#10243A" stroke-width="2"/>
  <circle cx="258" cy="155" r="13" fill="#fff" stroke="#10243A" stroke-width="2"/><path d="M249 146l18 18M267 146l-18 18" stroke="#10243A" stroke-width="2"/>
  <line x1="270" y1="18" x2="270" y2="155" stroke="#0651A0" stroke-width="2"/>
</svg>`;

/* Bảng đơn giá nguyên văn từ PDF trang 6 */
const PRICE_LIST = [
  { id:'cb10', name:'Aptomat 10 A', unit:'Cái', price:85000 },
  { id:'cb20', name:'Aptomat 20 A', unit:'Cái', price:105000 },
  { id:'cc', name:'Cầu chì và đế cầu chì', unit:'Bộ', price:25000 },
  { id:'ct2', name:'Công tắc hai cực 5 A', unit:'Cái', price:25000 },
  { id:'ct3', name:'Công tắc ba cực', unit:'Cái', price:35000 },
  { id:'oc20', name:'Ổ cắm điện 20 A', unit:'Cái', price:30000 },
  { id:'led', name:'Bóng đèn LED', unit:'Cái', price:40000 },
  { id:'dui', name:'Đui đèn', unit:'Cái', price:15000 },
  { id:'bd', name:'Bảng điện nhựa', unit:'Cái', price:20000 },
  { id:'d15', name:'Dây dẫn điện đơn 1,5 mm²', unit:'m', price:6000 },
  { id:'d25', name:'Dây dẫn điện đơn 2,5 mm²', unit:'m', price:9000 },
  { id:'ong', name:'Ống luồn dây PVC (cây dài 3 m)', unit:'Cây', price:24000 },
  { id:'bdinh', name:'Băng dính cách điện', unit:'Cuộn', price:10000 }
];
const PRICE_MAP = Object.fromEntries(PRICE_LIST.map(x => [x.id, x]));

/* Hàm giải bài dự trù chi phí BẰNG SỐ NGUYÊN (tránh lỗi 20*1.1 = 22.000000000000004) */
function ceilWire10Pct(len){ return Math.ceil((len * 11) / 10); } // hoặc Math.floor((len*11 + 9)/10)
function ceilPipes3m(len){ return Math.ceil(len / 3); }
function roundI2(P, U){ return Math.round((P * 100) / (U || 220)) / 100; }

function solveCostProblem(spec){
  // spec: { powerW, wire25Len, wire15Len, pipeLen, items:[{ id, qtyExpr?, qty }] }
  const U = 220;
  const I = roundI2(spec.powerW, U);
  const w25 = ceilWire10Pct(spec.wire25Len || 0);
  const w15 = ceilWire10Pct(spec.wire15Len || 0);
  const pipes = ceilPipes3m(spec.pipeLen || 0);
  const rows = spec.rows.map(r => {
    let qty = r.qty;
    if(r.kind === 'w25') qty = w25;
    else if(r.kind === 'w15') qty = w15;
    else if(r.kind === 'pipe') qty = pipes;
    const p = PRICE_MAP[r.id];
    const subtotal = qty * p.price;
    return { id:r.id, name:r.label || p.name, unit:p.unit, qty, price:p.price, subtotal, kind:r.kind||'fixed', rawLen: r.kind==='w25'?spec.wire25Len:(r.kind==='w15'?spec.wire15Len:(r.kind==='pipe'?spec.pipeLen:null)), note:r.note||'' };
  });
  const total = rows.reduce((s,r) => s + r.subtotal, 0);
  return { P: spec.powerW, U, I, w25Raw: spec.wire25Len||0, w15Raw: spec.wire15Len||0, pipeRaw: spec.pipeLen||0, w25, w15, pipes, rows, total };
}

window.CN9 = {
  meta: { code:'CN9', title:'Công nghệ 9 — Lắp đặt mạng điện trong nhà', grade:9, term:'CKI', year:'2026–2027' },
  symbols: SYMBOLS,
  priceList: PRICE_LIST,
  ceilWire10Pct,
  ceilPipes3m,
  solveCostProblem,

  topics: [
    { id:'b1', lesson:'Bài 1', name:'Thiết bị đóng cắt & lấy điện', color:'#F2A900' },
    { id:'b2', lesson:'Bài 2', name:'Dụng cụ đo điện cơ bản', color:'#E67E22' },
    { id:'b3', lesson:'Bài 3', name:'Thiết kế mạng điện trong nhà', color:'#0651A0' },
    { id:'b4', lesson:'Bài 4', name:'Vật liệu, thiết bị & dụng cụ', color:'#1E9E5A' },
    { id:'b5', lesson:'Bài 5', name:'Tính toán chi phí mạng điện', color:'#8E44AD' },
    { id:'b6', lesson:'Bài 6', name:'Thực hành lắp đặt mạng điện', color:'#C0392B' }
  ],

  /* Sổ tay tóm tắt từ SGK Công nghệ 9 Kết nối tri thức (src: 'sgk') */
  notes: [
    {
      id:'cn-n1', topic:'b1', src:'sgk',
      title:'Bài 1: Thiết bị đóng cắt và lấy điện trong gia đình',
      blocks: [
        { h:'1. Thiết bị đóng cắt' },
        { ul: [
          '[[Công tắc điện]]: dùng để đóng, cắt dòng điện cho từng nhánh đồ dùng điện (đèn, quạt…). Gồm 3 bộ phận chính: [[nút bật tắt]], [[vỏ]] cách điện và [[các cực nối điện]] (thường làm bằng [[đồng]] để tiếp xúc dẫn điện tốt, nối trực tiếp với dây dẫn).',
          '[[Cầu dao]]: đóng cắt điện bằng tay cho toàn mạch hoặc nhánh lớn; không tự động cắt khi sự cố nên thường cần lắp kèm [[cầu chì]].',
          '[[Aptomat (CB)]]: đóng cắt điện và có khả năng [[tự động cắt mạch]] khi gặp sự cố [[ngắn mạch hoặc quá tải]].'
        ] },
        { h:'2. Thiết bị lấy điện & Thông số kĩ thuật' },
        { ul: [
          '[[Thiết bị lấy điện]]: gồm [[ổ cắm điện]] (cố định trên tường/bảng điện) và [[phích cắm điện]] (nối với đồ dùng điện).',
          '[[Thông số kĩ thuật]] (ví dụ 6 A – 250 V): chỉ [[dòng điện định mức 6 A]] và [[điện áp định mức 250 V]]. Khi lựa chọn cần bảo đảm thông số thiết bị lớn hơn dòng điện làm việc thực tế.'
        ] }
      ]
    },
    {
      id:'cn-n2', topic:'b2', src:'sgk',
      title:'Bài 2: Dụng cụ đo điện cơ bản',
      blocks: [
        { kv: [
          ['Công tơ điện 1 pha', 'Đo lượng [[điện năng tiêu thụ]] của hộ gia đình (đơn vị kWh).'],
          ['Ampe kìm', 'Đo [[cường độ dòng điện xoay chiều]] mà [[không cần cắt đứt mạch]]. Khi đo: mở hàm kẹp, [[đưa thẳng một dây dẫn]] (pha hoặc trung tính) vào trong rồi đóng lại. Nếu kẹp cả 2 dây cùng lúc, từ trường triệt tiêu làm số chỉ bằng 0.'],
          ['Đồng hồ vạn năng (VOM)', 'Đo được nhiều đại lượng: điện áp xoay chiều (V~), một chiều (V⎓), cường độ dòng điện (A), [[điện trở (Ω)]].']
        ] },
        { note: 'Quy tắc an toàn VOM: Que đo màu [[đen luôn cắm vào giắc COM]]; que đỏ vào giắc V/Ω (hoặc mA, 20A). Khi đo [[điện trở (Ω)]], BẮT BUỘC phải [[ngắt hoàn toàn nguồn điện]] khỏi mạch để đảm bảo an toàn và tránh làm hỏng đồng hồ!' }
      ]
    },
    {
      id:'cn-n3', topic:'b3', src:'sgk',
      title:'Bài 3: Thiết kế mạng điện trong nhà',
      blocks: [
        { h:'1. Quy ước kí hiệu & nguyên tắc vẽ' },
        { ul: [
          'Đường dây nguồn theo tiêu chuẩn Việt Nam: chữ [[“A” là dây pha]], chữ [[“O” là dây trung tính]].',
          'Khi vẽ [[sơ đồ nguyên lí]]: công tắc luôn vẽ ở trạng thái [[ngắt mạch]], thiết bị đóng cắt và bảo vệ đặt ở [[bên trái]] và luôn mắc trên [[dây pha (A)]] để [[cách li hoàn toàn đồ dùng điện với dây pha]] khi ngắt mạch.'
        ] },
        { h:'2. Phân biệt Sơ đồ nguyên lí và Sơ đồ lắp đặt' },
        { table: { head:['Loại sơ đồ','Mục đích & đặc điểm'], rows:[
          ['[[Sơ đồ nguyên lí]]','Chỉ thể hiện [[mối liên hệ điện]] giữa các thiết bị; dùng để tìm hiểu nguyên lí làm việc và làm cơ sở vẽ sơ đồ lắp đặt.'],
          ['[[Sơ đồ lắp đặt]]','Thể hiện rõ [[vị trí thực tế]] của bảng điện, thiết bị và tuyến đi dây; dùng để [[dự trù vật liệu]] và thi công lắp đặt.']
        ] } },
        { h:'3. Các bước thiết kế' },
        { ul: [
          '[[Thiết kế sơ đồ nguyên lí]]: (1) Xác định nhiệm vụ thiết kế → (2) Xác định thiết bị, ước tính công suất tải từng khu vực và mối liên hệ điện → (3) Vẽ sơ đồ nguyên lí.',
          '[[Thiết kế sơ đồ lắp đặt]]: (1) [[Nghiên cứu sơ đồ nguyên lí]] (nắm số lượng và cách kết nối thiết bị) → (2) Xác định vị trí lắp đặt thực tế → (3) Vẽ sơ đồ lắp đặt.'
        ] }
      ]
    },
    {
      id:'cn-n4', topic:'b4', src:'sgk',
      title:'Bài 4: Vật liệu, thiết bị và dụng cụ lắp đặt',
      blocks: [
        { ul: [
          '[[Tiết diện dây dẫn điện]]: chọn dựa theo [[cường độ dòng điện tiêu thụ]] (I = P : U với U = 220 V).',
          '[[Băng dính cách điện]]: dùng để bọc cách điện các mối nối dây dẫn.',
          '[[Ống luồn dây PVC]]: bảo vệ dây dẫn; ở khu vực ẩm và nhiệt độ cao (bếp, phòng tắm) ưu tiên vật liệu [[chịu nhiệt, chống ẩm tốt, độ bền cơ học cao]] và nguồn gốc rõ ràng.',
          '[[Kìm tuốt dây]]: dụng cụ đúng kĩ thuật để bóc lớp vỏ cách điện mà không làm xước hay đứt lõi đồng.',
          '[[Mạch điện cầu thang]]: mạch [[hai công tắc ba cực điều khiển một đèn]].'
        ] }
      ]
    },
    {
      id:'cn-n5', topic:'b5', src:'sgk',
      title:'Bài 5: Tính toán chi phí mạng điện trong nhà',
      blocks: [
        { h:'Quy trình 3 bước tính toán chi phí' },
        { flow: [
          { k:'Bước 1', t:'[[Nghiên cứu sơ đồ lắp đặt]]', items:['Xác định thiết bị, bảng điện', 'Đo chiều dài các đoạn dây'] },
          { k:'Bước 2', t:'[[Lập bảng kê số lượng]]', items:['Tổng hợp vật tư, thiết bị', 'Cộng thêm 10% dây dự phòng'] },
          { k:'Bước 3', t:'[[Lập bảng tính toán chi phí]]', items:['Tra đơn giá, tính thành tiền', 'Cộng dự phòng biến động giá'] }
        ] },
        { note: 'Chiều dài dây dự trù cần mua được tính dư thêm 10% (nhân 1,1 rồi làm tròn lên mét nguyên) để [[bù phần dây cho mối nối, đầu đấu nối và các đoạn uốn góc]].' }
      ]
    },
    {
      id:'cn-n6', topic:'b6', src:'sgk',
      title:'Bài 6: Thực hành lắp đặt mạng điện trong nhà',
      blocks: [
        { h:'Quy trình 5 công đoạn kĩ thuật' },
        { ul: [
          '1. [[Tìm hiểu sơ đồ nguyên lí]] → 2. [[Vẽ sơ đồ lắp đặt]] → 3. [[Dự trù vật liệu, dụng cụ, thiết bị]] → 4. [[Lắp đặt mạng điện]] → 5. [[Kiểm tra, thử nghiệm]] hoạt động của mạng điện.'
        ] },
        { h:'Yêu cầu nối dây & kiểm tra' },
        { ul: [
          '[[Nối dây trên bảng điện]]: mối nối [[chắc chắn, tiếp xúc tốt và cách điện an toàn]].',
          '[[Khi chưa cấp điện]]: kiểm tra các [[mối nối dây]] và dùng đồng hồ vạn năng ở thang đo [[điện trở (Ω)]] để kiểm tra thông mạch / hở mạch.',
          '[[Khi đã cấp điện]]: kiểm tra điện áp nguồn, đầu ra CB, ổ cắm bằng VOM thang AC hoặc bút thử điện; bật công tắc kiểm tra hoạt động theo nguyên lí.'
        ] }
      ]
    }
  ],

  /* 40 câu trắc nghiệm NGUYÊN VĂN từ "8. Công nghệ.pdf" trang 1–5 */
  mcq: [
    { id:'cn-1', topic:'b1', src:'tl', q:'Câu 1. Thiết bị được dùng để đóng cắt điện cho toàn bộ hoặc một phần mạng điện trong nhà và có khả năng tự động cắt mạch khi gặp sự cố ngắn mạch hoặc quá tải là gì?',
      opts:['A. Công tắc hai cực.','B. Ổ cắm điện.','C. Aptomat (CB).','D. Phích cắm điện.'], ans:2,
      why:'Aptomat (CB) vừa đóng cắt điện bằng tay vừa tự động cắt mạch khi xảy ra sự cố ngắn mạch hoặc quá tải (Bài 1).' },
    { id:'cn-2', topic:'b1', src:'tl', q:'Câu 2. Công tắc điện hai cực gồm 3 bộ phận: nút bật tắt, vỏ và các cực nối điện. Bộ phận nào được nối trực tiếp với dây dẫn để dòng điện đi qua công tắc?',
      opts:['A. Nút bật tắt.','B. Vỏ công tắc.','C. Các cực nối điện.','D. Ốc vít bắt công tắc lên bảng điện.'], ans:2,
      why:'Các cực nối điện (làm bằng đồng) là nơi nối trực tiếp dây dẫn để dẫn dòng điện đi qua công tắc (Bài 1).' },
    { id:'cn-3', topic:'b1', src:'tl', q:'Câu 3. Các cực nối điện (bộ phận tiếp điện) của công tắc điện và ổ cắm điện thường được làm bằng vật liệu nào?',
      opts:['A. Nhựa cách điện.','B. Sứ chịu nhiệt.','C. Đồng.','D. Cao su tổng hợp.'], ans:2,
      why:'Đồng có tính dẫn điện tốt, bền nên được dùng làm các cực tiếp điện; nhựa, sứ, cao su là vật liệu cách điện (Bài 1).' },
    { id:'cn-4', topic:'b1', src:'tl', q:'Câu 4. Thiết bị nào sau đây thuộc nhóm thiết bị lấy điện trong gia đình?',
      opts:['A. Cầu dao và aptomat.','B. Ổ cắm điện và phích cắm điện.','C. Công tắc hai cực và công tắc ba cực.','D. Cầu chì và công tơ điện.'], ans:1,
      why:'Ổ cắm điện và phích cắm điện thuộc nhóm thiết bị lấy điện; cầu dao, công tắc, aptomat thuộc nhóm đóng cắt (Bài 1).' },
    { id:'cn-5', topic:'b1', src:'tl', q:'Câu 5. Điểm khác biệt cơ bản về chức năng bảo vệ giữa aptomat (CB) và cầu dao thông thường là gì?',
      opts:['A. Aptomat tự động cắt mạch khi gặp sự cố, còn cầu dao cần thêm cầu chì.','B. Cầu dao có thể tự động ngắt mạch khi quá tải, còn aptomat chỉ đóng cắt bằng tay.','C. Aptomat chỉ dùng cho mạng điện công nghiệp, còn cầu dao chỉ dùng cho gia đình.','D. Cầu dao đo được điện năng tiêu thụ, còn aptomat không đo được.'], ans:0,
      why:'Aptomat có khả năng tự động cắt mạch khi quá tải/ngắn mạch, còn cầu dao thông thường phải lắp thêm cầu chì để bảo vệ (Bài 1).' },
    { id:'cn-6', topic:'b1', src:'tl', q:'Câu 6. Trên vỏ một công tắc điện có ghi thông số kĩ thuật 6 A – 250 V. Ý nghĩa của thông số này là gì?',
      opts:['A. Dòng điện tối thiểu 6 A và điện áp tối thiểu 250 V.','B. Dòng điện định mức 6 A và điện áp định mức 250 V.','C. Công suất định mức 6 W và điện trở định mức 250 Ω.','D. Dòng điện ngắn mạch 6 A và điện áp chịu đựng 250 V.'], ans:1,
      why:'Thông số 6 A – 250 V biểu thị cường độ dòng điện định mức 6 A và điện áp định mức 250 V (Bài 1).' },
    { id:'cn-7', topic:'b2', src:'tl', q:'Câu 7. Công tơ điện một pha có chức năng chính là gì?',
      opts:['A. Đo điện trở của mạng điện.','B. Đo lượng điện năng tiêu thụ của hộ gia đình.','C. Đo điện áp xoay chiều của mạng điện.','D. Đo cường độ dòng điện chạy qua dây dẫn.'], ans:1,
      why:'Công tơ điện một pha dùng để đo lượng điện năng tiêu thụ (kWh) của hộ gia đình (Bài 2).' },
    { id:'cn-8', topic:'b2', src:'tl', q:'Câu 8. Dụng cụ đo điện nào cho phép đo cường độ dòng điện xoay chiều chạy qua một đoạn dây dẫn mà không cần cắt đứt mạch điện?',
      opts:['A. Công tơ điện.','B. Bút thử điện.','C. Ampe kìm.','D. Ôm kế.'], ans:2,
      why:'Ampe kìm kẹp hàm quanh một dây dẫn nên đo được dòng điện xoay chiều mà không cần cắt đứt mạch (Bài 2).' },
    { id:'cn-9', topic:'b2', src:'tl', q:'Câu 9. Khi sử dụng đồng hồ vạn năng, que đo màu đen luôn được cắm vào giắc cắm nào?',
      opts:['A. Giắc V/Ω.','B. Giắc mA.','C. Giắc 20A.','D. Giắc COM.'], ans:3,
      why:'Theo quy chuẩn sử dụng đồng hồ vạn năng, que đo màu đen luôn cắm vào giắc COM (Bài 2).' },
    { id:'cn-10', topic:'b2', src:'tl', q:'Câu 10. Vì sao khi sử dụng đồng hồ vạn năng để đo điện trở của một đoạn dây dẫn hoặc phần tử điện, ta bắt buộc phải ngắt hoàn toàn nguồn điện khỏi mạch?',
      opts:['A. Để tiết kiệm pin cho đồng hồ vạn năng.','B. Để số liệu trên màn hình hiển thị nhanh hơn.','C. Để đảm bảo an toàn điện cho người đo và tránh làm hỏng đồng hồ.','D. Vì đồng hồ vạn năng chỉ đo được điện trở khi không có dây dẫn nối vào.'], ans:2,
      why:'Nếu mạch còn điện mà đo điện trở (Ω), điện áp mạng điện xông vào mạch đo của đồng hồ gây cháy hỏng đồng hồ và mất an toàn điện (Bài 2).' },
    { id:'cn-11', topic:'b2', src:'tl', q:'Câu 11. Khi sử dụng ampe kìm để đo cường độ dòng điện xoay chiều của một thiết bị đang hoạt động, thao tác nào sau đây đúng kĩ thuật?',
      opts:['A. Kẹp hàm kẹp vào cả hai dây dẫn (dây pha và dây trung tính) cùng một lúc.','B. Mở hàm kẹp, đưa thẳng một dây dẫn vào trong rồi đóng lại.','C. Tuốt bỏ lớp vỏ cách điện của dây dẫn trước khi đưa vào hàm kẹp.','D. Cắm hai que đo nối tiếp vào ổ cắm điện.'], ans:1,
      why:'Ampe kìm chỉ kẹp 1 dây dẫn; nếu kẹp cả hai dây pha và trung tính, dòng điện ngược chiều làm từ trường triệt tiêu, kết quả bằng 0 (Bài 2).' },
    { id:'cn-12', topic:'b2', src:'tl', q:'Câu 12. Khi kiểm tra mạch điện đã cấp nguồn tại ổ cắm điện, một học sinh vặn núm xoay đồng hồ vạn năng sang thang đo điện trở (Ω) rồi cắm hai que đo vào hai lỗ ổ cắm. Hậu quả nào sẽ xảy ra?',
      opts:['A. Đồng hồ hiển thị chính xác giá trị điện áp 220 V.','B. Đồng hồ hiển thị giá trị điện trở của dây dẫn trong tường.','C. Làm hỏng đồng hồ và gây mất an toàn điện.','D. Aptomat tự động tăng điện áp lên 380 V.'], ans:2,
      why:'Cắm thang đo Ω trực tiếp vào ổ cắm có điện 220 V sẽ làm hỏng đồng hồ và gây mất an toàn điện (Bài 2).' },
    { id:'cn-13', topic:'b3', src:'tl', q:'Câu 13. Trong sơ đồ mạng điện trong nhà theo tiêu chuẩn Việt Nam, kí hiệu chữ cái “A” và “O” lần lượt biểu thị cho hai đường dây nào?',
      opts:['A. Dây trung tính và dây pha.','B. Dây pha và dây trung tính.','C. Dây tiếp địa và dây pha.','D. Dây trung tính và dây bảo vệ.'], ans:1,
      why:'Theo tiêu chuẩn Việt Nam, “A” kí hiệu dây pha và “O” kí hiệu dây trung tính (Bài 3).' },
    { id:'cn-14', topic:'b3', src:'tl', q:'Câu 14. Kí hiệu hình vẽ dưới đây là kí hiệu của thiết bị điện nào?', fig:FIG_C14,
      opts:['A. Ổ lấy điện.','B. Bóng đèn.','C. Vôn kế.','D. Công tắc hai cực.'], ans:1,
      why:'Vòng tròn có dấu × là kí hiệu của bóng đèn (Bài 3).' },
    { id:'cn-15', topic:'b3', src:'tl', q:'Câu 15. Kí hiệu hình vẽ dưới đây là kí hiệu của thiết bị nào trong mạng điện?', fig:FIG_C15,
      opts:['A. Aptomat 1 cực.','B. Aptomat 2 cực.','C. Aptomat 3 cực.','D. Cầu dao.'], ans:1,
      why:'Hai tiếp điểm có dấu × nối liên động bằng nét đứt là kí hiệu của aptomat 2 cực (Bài 3).' },
    { id:'cn-16', topic:'b3', src:'tl', q:'Câu 16. Kí hiệu hình vẽ dưới đây là kí hiệu của thiết bị nào trong mạng điện?', fig:FIG_C16,
      opts:['A. Ổ lấy điện.','B. Công tắc điện.','C. Cầu dao.','D. Bóng đèn.'], ans:0,
      why:'Vòng tròn có 2 lỗ nhỏ bên trong là kí hiệu của ổ lấy điện / ổ cắm điện (Bài 3).' },
    { id:'cn-17', topic:'b3', src:'tl', q:'Câu 17. Trước khi thi công lắp đặt mạng điện trong nhà, người thợ điện cần dự trù vật liệu, xác định vị trí thực tế của bảng điện và tuyến đi dây dẫn. Loại sơ đồ nào sau đây được sử dụng để thực hiện các công việc đó?',
      opts:['A. Sơ đồ nguyên lí, vì nó chỉ thể hiện mối liên hệ điện giữa các thiết bị.','B. Sơ đồ lắp đặt, vì nó thể hiện rõ vị trí thực tế của thiết bị.','C. Sơ đồ khối, vì nó mô tả trình tự hoạt động của nguồn điện.','D. Sơ đồ cấu tạo, vì nó thể hiện chi tiết các bộ phận bên trong từng thiết bị.'], ans:1,
      why:'Sơ đồ lắp đặt thể hiện rõ vị trí thực tế của thiết bị và đường đi dây dẫn, làm căn cứ dự trù vật liệu và thi công (Bài 3).' },
    { id:'cn-18', topic:'b3', src:'tl', q:'Câu 18. Khi vẽ sơ đồ nguyên lí mạng điện trong nhà theo đúng quy ước kĩ thuật trong SGK Công nghệ 9, cần tuân thủ nguyên tắc nào sau đây?',
      opts:['A. Công tắc luôn được vẽ ở trạng thái đóng mạch điện để thể hiện mạch đang hoạt động.','B. Các thiết bị đóng cắt, bảo vệ được đặt ở bên phải đồ dùng điện.','C. Công tắc vẽ ở trạng thái ngắt, thiết bị đóng cắt đặt bên trái.','D. Mạch nguồn luôn phải vẽ thẳng đứng và nối trực tiếp dây pha với dây trung tính.'], ans:2,
      why:'Quy ước vẽ sơ đồ nguyên lí: công tắc vẽ ở trạng thái ngắt, thiết bị đóng cắt và bảo vệ đặt bên trái (Bài 3).' },
    { id:'cn-19', topic:'b3', src:'tl', q:'Câu 19. Trong Bước 2 của quy trình thiết kế sơ đồ nguyên lí mạng điện trong nhà, vì sao người thiết kế cần ước tính công suất tải của các đồ dùng điện trong từng khu vực?',
      opts:['A. Để xác định số lượng và loại ổ cắm cần thiết.','B. Để quyết định màu sắc vỏ ngoài của bảng điện và công tắc.','C. Để tính chính xác chiều cao treo bóng đèn so với mặt sàn.','D. Để thay thế hoàn toàn việc sử dụng thiết bị bảo vệ trong mạch.'], ans:0,
      why:'Ước tính công suất tải giúp lựa chọn thiết bị đóng cắt, bảo vệ, dây dẫn và xác định số lượng, loại ổ cắm cần thiết (Bài 3).' },
    { id:'cn-20', topic:'b3', src:'tl', q:'Câu 20. Bước 1 của thiết kế sơ đồ lắp đặt là nghiên cứu sơ đồ nguyên lí. Việc nghiên cứu sơ đồ nguyên lí giúp người thiết kế biết được điều gì?',
      opts:['A. Giá thành của các thiết bị điện cần mua.','B. Số lượng và cách kết nối các thiết bị, đồ dùng điện trong mạng điện.','C. Chiều dài chính xác của từng đoạn dây dẫn trong nhà.','D. Màu sắc của vỏ dây dẫn và ống luồn dây.'], ans:1,
      why:'Sơ đồ nguyên lí cho biết số lượng và cách kết nối điện giữa các thiết bị, đồ dùng điện trong mạch (Bài 3).' },
    { id:'cn-21', topic:'b3', src:'tl', q:'Câu 21. Khi thiết kế sơ đồ mạng điện trong nhà, vì sao các thiết bị đóng cắt và bảo vệ (aptomat, cầu chì, công tắc) luôn được mắc trên dây pha (A) mà không mắc trên dây trung tính (O)?',
      opts:['A. Để giảm bớt tổng chiều dài dây dẫn điện cần sử dụng khi thi công lắp đặt mạng điện trong nhà.','B. Để các đồ dùng điện như bóng đèn chiếu sáng hoạt động ổn định và sáng rõ hơn khi bật công tắc.','C. Để cách li hoàn toàn đồ dùng điện với dây pha khi ngắt mạch.','D. Vì dây trung tính không bao giờ có dòng điện chạy qua.'], ans:2,
      why:'Mắc thiết bị đóng cắt/bảo vệ trên dây pha A giúp cách li hoàn toàn đồ dùng điện khỏi nguồn điện áp cao khi ngắt mạch, đảm bảo an toàn khi sửa chữa hay thay thế (Bài 3).' },
    { id:'cn-22', topic:'b3', src:'tl', q:'Câu 22. Quan sát sơ đồ mạch điện dưới đây và cho biết: Đây là loại sơ đồ nào và trên bảng điện (phần khung nét đứt) gồm những thiết bị nào?', fig:FIG_C22,
      opts:['A. Sơ đồ nguyên lí; gồm 1 cầu chì, 1 ổ cắm điện và 1 công tắc ba cực.','B. Sơ đồ lắp đặt; gồm 1 cầu chì, 1 công tắc hai cực và 1 công tắc ba cực.','C. Sơ đồ lắp đặt; gồm 1 aptomat, 2 công tắc hai cực và 2 bóng đèn.','D. Sơ đồ nguyên lí; gồm 1 cầu chì, 2 công tắc ba cực và 2 bóng đèn.'], ans:1,
      why:'Sơ đồ có khung nét đứt là bảng điện và đường dây theo vị trí thực nên là sơ đồ lắp đặt; trên bảng gồm 1 cầu chì, 1 công tắc hai cực và 1 công tắc ba cực (Bài 3).' },
    { id:'cn-23', topic:'b3', src:'tl', q:'Câu 23. Quan sát sơ đồ mạch điện dưới đây và cho biết: Đây là loại sơ đồ gì và có mục đích gì?', fig:FIG_C23,
      opts:['A. Sơ đồ lắp đặt; dùng để điều khiển một bóng đèn từ hai vị trí khác nhau (mạch đèn cầu thang).','B. Sơ đồ nguyên lí; dùng để điều khiển hai bóng đèn sáng tắt luân phiên.','C. Sơ đồ nguyên lí; dùng để cấp điện cho hai bóng đèn luôn bật sáng và tắt cùng một lúc.','D. Sơ đồ lắp đặt; dùng để cấp điện độc lập cho hai bóng đèn và một ổ cắm điện.'], ans:1,
      why:'Không có khung bảng điện nên là sơ đồ nguyên lí; cầu chì → công tắc hai cực → công tắc ba cực chia ra 2 bóng đèn để điều khiển hai bóng đèn sáng tắt luân phiên (Bài 3).' },
    { id:'cn-24', topic:'b4', src:'tl', q:'Câu 24. Vật liệu nào sau đây được dùng để bọc cách điện cho các mối nối dây dẫn trong mạng điện trong nhà?',
      opts:['A. Ống nhựa PVC.','B. Băng dính cách điện.','C. Nẹp nhựa vuông.','D. Dây dẫn điện.'], ans:1,
      why:'Băng dính cách điện dùng để quấn bọc cách điện các mối nối dây dẫn (Bài 4).' },
    { id:'cn-25', topic:'b4', src:'tl', q:'Câu 25. Tiêu chí cơ bản để lựa chọn tiết diện dây dẫn điện cho mạng điện trong nhà là gì?',
      opts:['A. Màu sắc của vỏ dây dẫn.','B. Chiều dài của cuộn dây dẫn.','C. Cường độ dòng điện tiêu thụ.','D. Giá thành của vật liệu cách điện.'], ans:2,
      why:'Chọn tiết diện dây dẫn điện phải dựa vào cường độ dòng điện tiêu thụ của nhánh mạch để tránh quá tải gây nóng cháy (Bài 4).' },
    { id:'cn-26', topic:'b4', src:'tl', q:'Câu 26. Một nhánh mạch điện gia đình sử dụng điện áp U = 220 V cấp điện đồng thời cho 3 đồ dùng điện gồm: 1 đèn chiếu sáng (200 W), 1 nồi cơm điện (800 W) và 1 quạt điện (100 W). Tổng cường độ dòng điện tiêu thụ của nhánh mạch trên là bao nhiêu?',
      opts:['A. 4 A.','B. 5 A.','C. 6 A.','D. 10 A.'], ans:1,
      why:'Tổng công suất P = 200 + 800 + 100 = 1100 W → I = P : U = 1100 : 220 = 5 A (Bài 4).' },
    { id:'cn-27', topic:'b4', src:'tl', q:'Câu 27. Một nồi cơm điện có thông số định mức 220 V – 880 W hoạt động bình thường ở mạng điện gia đình có điện áp U = 220 V. Cường độ dòng điện tiêu thụ của nồi cơm điện là bao nhiêu?',
      opts:['A. 2 A.','B. 4 A.','C. 6 A.','D. 8 A.'], ans:1,
      why:'I = P : U = 880 : 220 = 4 A (Bài 4).' },
    { id:'cn-28', topic:'b4', src:'tl', q:'Câu 28. Khi cần bóc lớp vỏ nhựa cách điện ở đầu dây dẫn mà không làm xước hoặc đứt sợi lõi đồng bên trong, người thợ điện nên lựa chọn dụng cụ nào là phù hợp và đúng kĩ thuật nhất?',
      opts:['A. Kìm tuốt dây.','B. Tua vít dẹt.','C. Cưa tay.','D. Cờ lê cán cách điện.'], ans:0,
      why:'Kìm tuốt dây được thiết kế chuyên dụng để bóc vỏ cách điện đúng cỡ lõi mà không làm đứt, xước lõi đồng (Bài 4).' },
    { id:'cn-29', topic:'b4', src:'tl', q:'Câu 29. Khi lựa chọn ống luồn dây điện đi nổi ở khu vực nhà bếp hoặc phòng tắm (nơi có độ ẩm và nhiệt độ cao), ngoài tiêu chí kích thước ống, cần ưu tiên đặc tính nào của vật liệu cách điện?',
      opts:['A. Vỏ ống có cấu tạo thật mỏng và mềm dẻo, dễ dàng uốn cong bằng tay khi thi công.','B. Chịu nhiệt, chống ẩm tốt, độ bền cơ học cao và có nguồn gốc xuất xứ rõ ràng.','C. Vật liệu làm ống có khả năng dẫn điện tốt nhằm hỗ trợ giảm sụt áp cho toàn bộ đường dây dẫn.','D. Màu sắc sặc sỡ để dễ nhận biết.'], ans:1,
      why:'Môi trường nhà bếp, phòng tắm có độ ẩm và nhiệt độ cao nên ống luồn dây phải chịu nhiệt, chống ẩm tốt, bền cơ học và rõ nguồn gốc (Bài 4).' },
    { id:'cn-30', topic:'b4', src:'tl', q:'Câu 30. Mạch điện cầu thang là tên gọi khác của mạch điện nào sau đây?',
      opts:['A. Mạch điện hai công tắc hai cực điều khiển hai đèn.','B. Mạch điện hai công tắc ba cực điều khiển một đèn.','C. Mạch điện đèn ống huỳnh quang.','D. Mạch điện một công tắc ba cực điều khiển hai đèn.'], ans:1,
      why:'Mạch điện cầu thang dùng hai công tắc ba cực để bật, tắt một bóng đèn từ hai vị trí khác nhau (Bài 4).' },
    { id:'cn-31', topic:'b5', src:'tl', q:'Câu 31. Bước đầu tiên trong quy trình tính toán chi phí mạng điện trong nhà là gì?',
      opts:['A. Tính tổng chi phí và dự phòng phát sinh.','B. Lập bảng kê số lượng thiết bị, vật liệu.','C. Nghiên cứu sơ đồ lắp đặt mạng điện.','D. Xác định đơn giá của từng loại vật liệu.'], ans:2,
      why:'Theo SGK Công nghệ 9 Kết nối tri thức (Bài 5): Bước 1 là Nghiên cứu sơ đồ lắp đặt mạng điện → Bước 2: Lập bảng kê số lượng thiết bị, vật liệu → Bước 3: Lập bảng tính toán chi phí.' },
    { id:'cn-32', topic:'b5', src:'tl', q:'Câu 32. Trong bảng kê vật liệu lắp đặt mạng điện trong nhà, vì sao chiều dài dây dẫn điện dự trù mua sắm thường được tính dư thêm một phần so với kích thước đo thẳng trên sơ đồ lắp đặt?',
      opts:['A. Để làm tăng chi phí dự toán cho công trình.','B. Để bù phần dây dùng cho các mối nối, đầu đấu nối vào thiết bị và các đoạn uốn góc.','C. Vì dây dẫn điện bị co ngắn lại sau một thời gian sử dụng.','D. Để thay thế cho ống luồn dây điện.'], ans:1,
      why:'Cộng thêm 10% dự phòng nhằm bù phần dây cho các mối nối, đầu đấu nối vào thiết bị và các đoạn uốn góc (Bài 5).' },
    { id:'cn-33', topic:'b5', src:'tl', q:'Câu 33. Khi lập bảng dự toán chi phí lắp đặt mạng điện cho một phòng học, việc cộng thêm một khoản chi phí dự phòng phát sinh vào tổng giá trị vật liệu, thiết bị nhằm mục đích gì?',
      opts:['A. Dự phòng biến động giá và vật tư phát sinh khi thi công.','B. Bắt buộc phải mua dư thêm các thiết bị đóng cắt đắt tiền để cất trữ.','C. Thay thế cho bước lập bảng kê số lượng thiết bị, vật liệu.','D. Giảm bớt số lượng thiết bị bảo vệ cần lắp đặt trong mạch.'], ans:0,
      why:'Chi phí dự phòng phát sinh giúp ứng phó với biến động giá thị trường và vật tư phát sinh thực tế khi thi công (Bài 5).' },
    { id:'cn-34', topic:'b6', src:'tl', q:'Câu 34. Trong quy trình lắp đặt mạng điện trong nhà, vì sao phải vẽ sơ đồ lắp đặt trước rồi mới dự trù vật liệu, dụng cụ, thiết bị?',
      opts:['A. Vì vẽ sơ đồ lắp đặt giúp giảm giá thành của thiết bị điện.','B. Vì sơ đồ lắp đặt được dùng để thay thế cho sơ đồ nguyên lí.','C. Vì dựa vào sơ đồ lắp đặt mới xác định được số lượng thiết bị và chiều dài dây dẫn cần dùng.','D. Vì sau khi vẽ sơ đồ lắp đặt thì không cần kiểm tra mạch điện nữa.'], ans:2,
      why:'Sơ đồ lắp đặt thể hiện vị trí thực tế và tuyến đi dây nên mới xác định chính xác số lượng thiết bị và chiều dài dây dẫn cần dự trù (Bài 6).' },
    { id:'cn-35', topic:'b6', src:'tl', q:'Câu 35. Trong quy trình lắp đặt mạng điện trong nhà, trình tự các công đoạn kĩ thuật nào sau đây là hợp lí nhất?',
      opts:[
        'A. Tìm hiểu sơ đồ nguyên lí → Vẽ sơ đồ lắp đặt → Dự trù vật liệu, dụng cụ, thiết bị cho lắp đặt → Lắp đặt mạng điện → Kiểm tra, thử nghiệm hoạt động của mạng điện.',
        'B. Tìm hiểu sơ đồ nguyên lí → Vẽ sơ đồ lắp đặt → Lắp đặt mạng điện → Dự trù vật liệu, dụng cụ, thiết bị cho lắp đặt → Kiểm tra, thử nghiệm hoạt động của mạng điện.',
        'C. Vẽ sơ đồ lắp đặt → Tìm hiểu sơ đồ nguyên lí → Lắp đặt mạng điện → Dự trù vật liệu, dụng cụ, thiết bị cho lắp đặt → Kiểm tra, thử nghiệm hoạt động của mạng điện.',
        'D. Vẽ sơ đồ lắp đặt → Tìm hiểu sơ đồ nguyên lí → Dự trù vật liệu, dụng cụ, thiết bị cho lắp đặt → Lắp đặt mạng điện → Kiểm tra, thử nghiệm hoạt động của mạng điện.'
      ], ans:0,
      why:'Quy trình chuẩn gồm 5 bước: Tìm hiểu sơ đồ nguyên lí → Vẽ sơ đồ lắp đặt → Dự trù vật liệu, dụng cụ, thiết bị → Lắp đặt mạng điện → Kiểm tra, thử nghiệm (Bài 6).' },
    { id:'cn-36', topic:'b6', src:'tl', q:'Câu 36. Trong bước kiểm tra mạch điện khi chưa cấp điện, thao tác nào sau đây được thực hiện để kiểm tra hiện tượng hở mạch hoặc thông mạch?',
      opts:['A. Bật lần lượt các công tắc điều khiển trên bảng điện để quan sát độ sáng thực tế của bóng đèn.','B. Dùng bút thử điện chạm vào hai lỗ của ổ cắm điện.','C. Dùng đồng hồ vạn năng ở thang đo điện trở kiểm tra thông mạch.','D. Dùng đồng hồ vạn năng ở thang đo điện áp xoay chiều (AC) đo đầu ra của CB.'], ans:2,
      why:'Khi chưa cấp điện, dùng VOM ở thang đo điện trở (Ω) hoặc thông mạch để kiểm tra mạch có hở mạch hay thông mạch (Bài 6).' },
    { id:'cn-37', topic:'b6', src:'tl', q:'Câu 37. Trong quy trình lắp đặt mạng điện trong nhà, bước đầu tiên cần thực hiện là gì?',
      opts:['A. Vẽ sơ đồ lắp đặt.','B. Chuẩn bị thiết bị, dụng cụ, vật liệu.','C. Tìm hiểu sơ đồ nguyên lí.','D. Lắp đặt mạng điện.'], ans:2,
      why:'Bước đầu tiên trong quy trình lắp đặt là tìm hiểu sơ đồ nguyên lí để hiểu kết nối điện của mạch (Bài 6).' },
    { id:'cn-38', topic:'b6', src:'tl', q:'Câu 38. Nội dung nào sau đây thuộc bước kiểm tra mạch điện khi chưa cấp điện?',
      opts:['A. Kiểm tra các mối nối dây.','B. Kiểm tra điện áp nguồn trước và sau CB bằng VOM hoặc bút thử điện.','C. Kiểm tra điện áp sau CB hoặc tại ổ cắm điện bằng VOM hoặc bút thử điện.','D. Kiểm tra hoạt động của mạch điện theo nguyên lí.'], ans:0,
      why:'Kiểm tra các mối nối dây thực hiện khi chưa cấp điện; đo điện áp và vận hành đèn thuộc bước sau khi đã cấp điện (Bài 6).' },
    { id:'cn-39', topic:'b6', src:'tl', q:'Câu 39. Tiêu chuẩn nào sau đây là yêu cầu quan trọng nhất đối với việc nối dây trên bảng điện?',
      opts:['A. Lựa chọn và sử dụng các loại dây dẫn điện có nhiều màu sắc đẹp mắt, nổi bật trên bảng điện.','B. Nối dây thật căng để tiết kiệm chiều dài.','C. Mối nối chắc chắn, tiếp xúc tốt và cách điện an toàn.','D. Quấn và dán băng dính cách điện thành nhiều lớp thật dày lên toàn bộ phần vỏ nhựa của dây dẫn.'], ans:2,
      why:'Yêu cầu kĩ thuật của mối nối dây điện là chắc chắn, tiếp xúc tốt (điện trở tiếp xúc nhỏ) và cách điện an toàn (Bài 6).' },
    { id:'cn-40', topic:'b6', src:'tl', q:'Câu 40. Một nhánh mạch điện trong nhà sử dụng nguồn điện xoay chiều có điện áp U = 220 V để cấp điện cho một bình đun nước siêu tốc có công suất định mức P = 2200 W. Cường độ dòng điện tiêu thụ của bình đun nước siêu tốc khi hoạt động bình thường là bao nhiêu?',
      opts:['A. 5 A.','B. 8 A.','C. 10 A.','D. 12 A.'], ans:2,
      why:'I = P : U = 2200 : 220 = 10 A (Bài 6).' }
  ],

  /* 3 bài dự trù chi phí (nguyên văn PDF trang 6–9) */
  costProblems: [
    {
      id: 'cn-c1',
      title: 'Câu 1: Mạng điện trong nhà đơn giản (Hình 1, Hình 5.2 SGK)',
      desc: 'Một phòng có mạng điện gồm 1 bóng đèn LED 220 V – 40 W và 1 ổ cắm cấp điện cho 1 quạt đứng 220 V – 60 W. Khoảng cách từ nguồn điện đến bảng điện là 3 m (2 dây, loại 2,5 mm²). Khoảng cách từ bảng điện đến bóng đèn trên trần là 10 m (2 dây, loại 1,5 mm²). Toàn bộ dây được luồn trong ống nhựa PVC, chiều dài đường ống là 13 m.',
      powerDesc: '1 bóng đèn LED (40 W) + 1 quạt đứng cắm ổ (60 W)',
      powerW: 100, wire25Len: 6, wire15Len: 20, pipeLen: 13,
      seg25: '3 m × 2 dây = 6 m', seg15: '10 m × 2 dây = 20 m',
      rows: [
        { id:'cb20', qty:1 },
        { id:'oc20', qty:1 },
        { id:'ct2', qty:1 },
        { id:'led', qty:1 },
        { id:'dui', qty:1 },
        { id:'bd', qty:1 },
        { id:'d25', kind:'w25', note:'3 × 2 = 6 m → 6 × 1,1 = 6,6 → làm tròn lên 7 m' },
        { id:'d15', kind:'w15', note:'10 × 2 = 20 m → 20 × 1,1 = 22 m' },
        { id:'ong', kind:'pipe', note:'13 : 3 = 4,33 → làm tròn lên 5 cây' },
        { id:'bdinh', qty:1 }
      ]
    },
    {
      id: 'cn-c2',
      title: 'Câu 2: Mạng điện lớp học (Hình 2, Hình 5.3 SGK)',
      desc: 'Đồ dùng điện gồm: 2 đèn, mỗi đèn 100 W; 2 quạt trần, mỗi quạt 250 W; 1 ổ cắm cấp điện cho 1 laptop 100 W. Bảng điện gồm 1 aptomat 10 A, 1 công tắc chung cho 2 đèn, 1 công tắc chung cho 2 quạt và 1 ổ cắm. Đèn, quạt và laptop đã có sẵn, không tính vào chi phí. Nguồn → bảng điện: 7 m (2 dây 2,5 mm²). Đường dây đèn: 15 m (2 dây 1,5 mm²). Đường dây quạt: 20 m (2 dây 1,5 mm²). Đường ống: 42 m.',
      powerDesc: '2 × 100 W (đèn) + 2 × 250 W (quạt) + 100 W (laptop)',
      powerW: 800, wire25Len: 14, wire15Len: 70, pipeLen: 42,
      seg25: '7 m × 2 dây = 14 m', seg15: '(15 m + 20 m) × 2 dây = 70 m',
      extraNote: 'Lưu ý: I = 800 : 220 ≈ 3,64 A < 10 A nên Aptomat 10 A phù hợp, và đề đã chỉ định sẵn Aptomat 10 A. Đèn, quạt, laptop đã có sẵn nên không đưa vào bảng dự trù.',
      rows: [
        { id:'cb10', qty:1 },
        { id:'ct2', qty:2, note:'1 công tắc chung cho 2 đèn + 1 công tắc chung cho 2 quạt = 2 cái' },
        { id:'oc20', qty:1 },
        { id:'bd', qty:1 },
        { id:'d25', kind:'w25', note:'7 × 2 = 14 m → 14 × 1,1 = 15,4 → làm tròn lên 16 m' },
        { id:'d15', kind:'w15', note:'(15 + 20) × 2 = 70 m → 70 × 1,1 = 77 m' },
        { id:'ong', kind:'pipe', note:'42 : 3 = 14 cây' },
        { id:'bdinh', qty:1 }
      ]
    },
    {
      id: 'cn-c3',
      title: 'Câu 3: Mạch đèn cầu thang (Hình 3, Hình 6.6 SGK)',
      desc: 'Một bóng đèn LED 220 V – 40 W ở cầu thang được bật, tắt từ hai vị trí: chân cầu thang (bảng điện 1 gồm cầu chì và công tắc ba cực) và đầu cầu thang (bảng điện 2 gồm công tắc ba cực). Nguồn → bảng 1: 2 m (1 dây pha). Bảng 1 → bảng 2: 5 m (2 dây). Bảng 2 → đèn: 2 m (1 dây). Nguồn → đèn (trung tính): 4 m (1 dây). Toàn bộ dùng dây 1,5 mm². Chiều dài ống: 12 m.',
      powerDesc: '1 bóng đèn LED 220 V – 40 W',
      powerW: 40, wire25Len: 0, wire15Len: 18, pipeLen: 12,
      seg25: 'Không dùng dây 2,5 mm²', seg15: '2×1 + 5×2 + 2×1 + 4×1 = 18 m',
      rows: [
        { id:'cc', qty:1 },
        { id:'ct3', qty:2, note:'2 công tắc ba cực (chân cầu thang & đầu cầu thang)' },
        { id:'led', qty:1 },
        { id:'dui', qty:1 },
        { id:'bd', qty:2, note:'Mạch cầu thang có 2 bảng điện (bảng điện 1 và bảng điện 2)' },
        { id:'d15', kind:'w15', note:'2 + 10 + 2 + 4 = 18 m → 18 × 1,1 = 19,8 → làm tròn lên 20 m' },
        { id:'ong', kind:'pipe', note:'12 : 3 = 4 cây' },
        { id:'bdinh', qty:1 }
      ]
    }
  ],

  games: {
    sort: [
      {
        id:'cn-s1', title:'Thiết bị đóng cắt ↔ Lấy điện ↔ Bảo vệ ↔ Đo điện', hint:'Bài 1 & Bài 2',
        buckets:['Đóng cắt / Bảo vệ','Lấy điện','Đo điện'],
        items:[
          ['Công tắc hai cực',0],['Công tắc ba cực',0],['Cầu dao',0],['Aptomat (CB)',0],['Cầu chì',0],
          ['Ổ cắm điện 20 A',1],['Phích cắm điện',1],
          ['Công tơ điện một pha',2],['Ampe kìm',2],['Đồng hồ vạn năng (VOM)',2]
        ]
      },
      {
        id:'cn-s2', title:'Sơ đồ nguyên lí ↔ Sơ đồ lắp đặt', hint:'Bài 3 — Thiết kế mạng điện',
        buckets:['Sơ đồ nguyên lí','Sơ đồ lắp đặt'],
        items:[
          ['Chỉ thể hiện mối liên hệ điện giữa các thiết bị',0],
          ['Công tắc vẽ ở trạng thái ngắt, thiết bị đóng cắt ở bên trái',0],
          ['Không thể hiện vị trí thực tế trong phòng',0],
          ['Thể hiện rõ vị trí thực tế của bảng điện, thiết bị',1],
          ['Có khung nét đứt thể hiện bảng điện và tuyến đi dây',1],
          ['Dùng để dự trù số lượng vật liệu, chiều dài dây và thi công',1]
        ]
      },
      {
        id:'cn-s3', title:'Kiểm tra khi CHƯA cấp điện ↔ ĐÃ cấp điện', hint:'Bài 6 — Câu 36, 38',
        buckets:['Khi CHƯA cấp điện','Khi ĐÃ cấp điện'],
        items:[
          ['Kiểm tra các mối nối dây trên bảng điện',0],
          ['Dùng đồng hồ vạn năng thang Ω kiểm tra thông mạch / hở mạch',0],
          ['Kiểm tra độ chắc chắn và cách điện mối nối',0],
          ['Đo điện áp trước và sau CB bằng VOM hoặc bút thử điện',1],
          ['Kiểm tra điện áp tại ổ cắm điện',1],
          ['Bật công tắc quan sát hoạt động của đèn theo nguyên lí',1]
        ]
      }
    ],
    order: [
      {
        id:'cn-o1', title:'Quy trình lắp đặt mạng điện trong nhà (Câu 35, 37)',
        items:[
          'Tìm hiểu sơ đồ nguyên lí',
          'Vẽ sơ đồ lắp đặt',
          'Dự trù vật liệu, dụng cụ, thiết bị cho lắp đặt',
          'Lắp đặt mạng điện',
          'Kiểm tra, thử nghiệm hoạt động của mạng điện'
        ]
      },
      {
        id:'cn-o2', title:'Quy trình tính toán chi phí mạng điện trong nhà (Bài 5)',
        items:[
          'Nghiên cứu sơ đồ lắp đặt mạng điện',
          'Lập bảng kê số lượng thiết bị, vật liệu',
          'Lập bảng tính toán chi phí (khảo giá, thành tiền, tổng và dự phòng)'
        ]
      },
      {
        id:'cn-o3', title:'Thiết kế sơ đồ lắp đặt (Bài 3)',
        items:[
          'Nghiên cứu sơ đồ nguyên lí',
          'Xác định vị trí lắp đặt thiết bị, đồ dùng điện',
          'Vẽ sơ đồ lắp đặt mạch điện'
        ]
      }
    ],
    match: [
      {
        id:'cn-m1', title:'Dụng cụ đo & Thiết bị ↔ Chức năng',
        pairs:[
          ['Công tơ điện một pha','Đo lượng điện năng tiêu thụ (kWh)'],
          ['Ampe kìm','Đo cường độ dòng xoay chiều không cần cắt dây'],
          ['Giắc COM (VOM)','Luôn cắm que đo màu đen'],
          ['Aptomat (CB)','Tự động cắt mạch khi ngắn mạch, quá tải'],
          ['Kìm tuốt dây','Bóc vỏ cách điện không xước lõi đồng'],
          ['Băng dính cách điện','Bọc cách điện các mối nối dây dẫn']
        ]
      },
      {
        id:'cn-m2', title:'Kí hiệu & Quy ước mạng điện',
        pairs:[
          ['Chữ A (màu đỏ)','Dây pha'],
          ['Chữ O (màu xanh)','Dây trung tính'],
          ['Vòng tròn có dấu ×','Bóng đèn'],
          ['Vòng tròn có 2 lỗ','Ổ lấy điện'],
          ['Hai tiếp điểm có × nối nét đứt','Aptomat 2 cực'],
          ['2 công tắc 3 cực + 1 đèn','Mạch điện cầu thang']
        ]
      }
    ],
    quiz: [
      { q:'Que đo màu đen của đồng hồ vạn năng luôn cắm vào giắc nào?', opts:['Giắc COM','Giắc V/Ω','Giắc mA','Giắc 20A'], a:0 },
      { q:'Khi đo điện trở (Ω) bằng VOM, bắt buộc phải làm gì?', opts:['Ngắt hoàn toàn nguồn điện khỏi mạch','Cắm trực tiếp vào ổ cắm 220 V','Chạm hai đầu vào dây pha','Bật aptomat cấp điện'], a:0 },
      { q:'Thao tác đúng khi dùng ampe kìm là gì?', opts:['Đưa thẳng 1 dây dẫn vào trong hàm kẹp','Kẹp cùng lúc cả dây pha và trung tính','Tuốt bỏ vỏ cách điện trước khi kẹp','Cắm hai que đo vào ổ cắm'], a:0 },
      { q:'Thiết bị đóng cắt và bảo vệ phải mắc trên dây nào?', opts:['Dây pha (A)','Dây trung tính (O)','Dây tiếp địa','Bất kì dây nào'], a:0 },
      { q:'Dụng cụ đúng kĩ thuật để bóc vỏ dây dẫn không làm xước lõi đồng là:', opts:['Kìm tuốt dây','Cưa tay','Tua vít dẹt','Cờ lê'], a:0 },
      { q:'Bước đầu tiên trong quy trình tính toán chi phí mạng điện trong nhà là:', opts:['Nghiên cứu sơ đồ lắp đặt mạng điện','Tính tổng chi phí','Lập bảng kê vật liệu','Xác định đơn giá'], a:0 },
      { q:'Với chiều dài dây 20 m, cộng 10% dự phòng và làm tròn lên cho kết quả:', opts:['22 m','23 m','20 m','21 m'], a:0 },
      { q:'Nồi cơm điện 220 V – 880 W tiêu thụ cường độ dòng điện là:', opts:['4 A','2 A','6 A','8 A'], a:0 }
    ]
  }
};
})();
