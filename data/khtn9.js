/* =====================================================================
   KHTN9 — Khoa học tự nhiên 9 · THCS FPT · Ôn tập Cuối kì I (2026–2027)
   Nguồn: Hướng dẫn ôn tập KHTN 9 (Lí Bài 1–5, Hóa Bài 22–29, Sinh Bài 36–41, Đề mẫu)
          + Đáp án Sinh học tự luận (tài liệu lớp 9 THCS FPT)
   Mọi câu hỏi trắc nghiệm giữ nguyên văn từ đề cương; đáp số & lời giải đã kiểm chứng khoa học.
   ===================================================================== */
(function(){

const FIG_KHUCXA = `<svg viewBox="0 0 320 200" width="320" height="200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ hiện tượng khúc xạ ánh sáng">
  <rect width="320" height="200" rx="10" fill="#fff"/>
  <rect x="0" y="100" width="320" height="100" fill="#E3F2FD"/>
  <line x1="20" y1="100" x2="300" y2="100" stroke="#10243A" stroke-width="2"/>
  <line x1="160" y1="18" x2="160" y2="185" stroke="#5A7690" stroke-width="1.5" stroke-dasharray="5 4"/>
  <line x1="58" y1="28" x2="160" y2="100" stroke="#D35400" stroke-width="2.4"/>
  <line x1="160" y1="100" x2="262" y2="28" stroke="#D35400" stroke-width="1.4" stroke-dasharray="4 3" opacity=".6"/>
  <line x1="160" y1="100" x2="220" y2="180" stroke="#0651A0" stroke-width="2.6"/>
  <circle cx="160" cy="100" r="3.5" fill="#10243A"/>
  <text x="165" y="24" font-size="11.5" font-weight="800" fill="#5A7690">N</text>
  <text x="165" y="186" font-size="11.5" font-weight="800" fill="#5A7690">N'</text>
  <text x="167" y="95" font-size="11.5" font-weight="800" fill="#10243A">I</text>
  <text x="46" y="28" font-size="12" font-weight="800" fill="#D35400">S</text>
  <text x="268" y="28" font-size="11" font-weight="700" fill="#D35400">S'</text>
  <text x="226" y="180" font-size="12" font-weight="800" fill="#0651A0">R</text>
  <text x="142" y="68" font-size="12" font-weight="800" fill="#D35400">i</text>
  <text x="168" y="138" font-size="12" font-weight="800" fill="#0651A0">r</text>
  <text x="24" y="88" font-size="11" font-weight="700" fill="#10243A">Môi trường (1) n₁</text>
  <text x="24" y="120" font-size="11" font-weight="700" fill="#0651A0">Môi trường (2) n₂</text>
</svg>`;

const FIG_CH3COOH = `<svg viewBox="0 0 320 120" width="320" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Công thức cấu tạo Acetic acid CH3COOH">
  <rect width="320" height="120" rx="10" fill="#fff"/>
  <g font-family="ui-monospace,monospace" font-size="14" font-weight="800" fill="#10243A" text-anchor="middle">
    <text x="88" y="26">H</text><line x1="88" y1="32" x2="88" y2="50" stroke="#10243A" stroke-width="2"/>
    <text x="48" y="66">H</text><line x1="58" y1="61" x2="77" y2="61" stroke="#10243A" stroke-width="2"/>
    <text x="88" y="66">C</text>
    <line x1="88" y1="73" x2="88" y2="91" stroke="#10243A" stroke-width="2"/><text x="88" y="107">H</text>
    <line x1="99" y1="61" x2="124" y2="61" stroke="#10243A" stroke-width="2"/>
    <text x="135" y="66">C</text>
    <line x1="132" y1="50" x2="132" y2="32" stroke="#C0392B" stroke-width="2"/><line x1="138" y1="50" x2="138" y2="32" stroke="#C0392B" stroke-width="2"/><text x="135" y="26" fill="#C0392B">O</text>
    <line x1="145" y1="67" x2="167" y2="85" stroke="#C0392B" stroke-width="2"/><text x="188" y="96" fill="#C0392B">O–H</text>
  </g>
  <rect x="218" y="34" width="88" height="52" rx="8" fill="#FFF3E0" stroke="#D35400" stroke-width="1.5"/>
  <text x="262" y="55" text-anchor="middle" font-size="11.5" font-weight="800" fill="#D35400">Nhóm –COOH</text>
  <text x="262" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10243A">gây tính acid</text>
</svg>`;

const FIG_MRNA_20 = `<svg viewBox="0 0 360 110" width="360" height="110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ mRNA và trình tự amino acid Câu 20.2">
  <rect width="360" height="110" rx="10" fill="#fff"/>
  <text x="12" y="24" font-size="12" font-weight="800" fill="#10243A">mRNA  5'</text>
  <line x1="68" y1="20" x2="316" y2="20" stroke="#10243A" stroke-width="2"/>
  <text x="322" y="24" font-size="12" font-weight="800" fill="#10243A">3'</text>
  <g font-family="ui-monospace,monospace" font-size="12" font-weight="800" text-anchor="middle">
    <rect x="74" y="10" width="48" height="22" rx="5" fill="#E3F2FD" stroke="#0651A0"/><text x="98" y="25" fill="#0651A0">AAA</text>
    <rect x="132" y="10" width="48" height="22" rx="5" fill="#E8F5E9" stroke="#1E9E5A"/><text x="156" y="25" fill="#1E9E5A">UAU</text>
    <rect x="190" y="10" width="48" height="22" rx="5" fill="#FFF3E0" stroke="#D35400"/><text x="214" y="25" fill="#D35400">GGG</text>
    <rect x="248" y="10" width="48" height="22" rx="5" fill="#F3E5F5" stroke="#7A4FD8"/><text x="272" y="25" fill="#7A4FD8">CGA</text>
  </g>
  <g stroke="#5A7690" stroke-width="1.5" stroke-dasharray="3 2">
    <line x1="98" y1="34" x2="98" y2="62"/><line x1="156" y1="34" x2="156" y2="62"/><line x1="214" y1="34" x2="214" y2="62"/><line x1="272" y1="34" x2="272" y2="62"/>
  </g>
  <line x1="112" y1="74" x2="258" y2="74" stroke="#C0392B" stroke-width="2" stroke-dasharray="4 3"/>
  <g font-size="11" font-weight="800" text-anchor="middle" fill="#10243A">
    <circle cx="98" cy="74" r="14" fill="#E3F2FD" stroke="#0651A0" stroke-width="2"/><text x="98" y="100">Lysine</text>
    <circle cx="156" cy="74" r="14" fill="#E8F5E9" stroke="#1E9E5A" stroke-width="2"/><text x="156" y="100">Tyrosine</text>
    <circle cx="214" cy="74" r="14" fill="#FFF3E0" stroke="#D35400" stroke-width="2"/><text x="214" y="100">Glycine</text>
    <circle cx="272" cy="74" r="14" fill="#F3E5F5" stroke="#7A4FD8" stroke-width="2"/><text x="272" y="100">Arginine</text>
  </g>
</svg>`;

window.KHTN9_FPT = {
  meta:{ code:'KHTN9-FPT', title:'Khoa học tự nhiên 9', school:'THCS FPT', grade:9, term:'CKI', year:'2026–2027' },
  topics:[
    { id:'ly-ct', branch:'ly', lesson:'Vật lí · Bài 1–5', name:'Cơ năng · Công & Công suất · Khúc xạ ánh sáng', color:'#0651A0' },
    { id:'hoa-ct', branch:'hoa', lesson:'Hóa học · Bài 22–29', name:'Hydrocarbon · Acetic acid · Lipid · Carbohydrate', color:'#D35400' },
    { id:'sinh-ct', branch:'sinh', lesson:'Sinh học · Bài 36–41', name:'Mendel · Tái bản DNA · Phiên mã · Dịch mã · Đột biến gene', color:'#2B8A3E' },
    { id:'de-mau', branch:'all', lesson:'Phần D · Đề mẫu', name:'Đề mẫu Cuối kì I (16 TN + 4 Tự luận)', color:'#0B7285' }
  ],

  notes:[
    {
      id:'n-ly-co', branch:'ly', topic:'ly-ct', src:'tl',
      title:'A.I. Vật lí — Bài 3 (Cơ năng) & Bài 4 (Công và Công suất)',
      blocks:[
        { h:'1. Bài 3: Cơ năng và bảo toàn năng lượng' },
        { ul:[
          'Cơ năng của vật chuyển động dưới tác dụng của trọng lực bằng tổng động năng và thế năng: [[W = W_t + W_đ = P·h + ½·m·v² = 10·m·h + ½·m·v² (J)]].',
          'Trong quá trình vật chuyển động, [[động năng và thế năng chuyển hóa qua lại]] lẫn nhau.',
          'Nếu vật chuyển động không chịu tác dụng của lực cản thì [[cơ năng của vật được bảo toàn]] (không đổi tại mọi thời điểm).'
        ] },
        { h:'2. Bài 4: Công cơ học & Đơn vị đo công' },
        { ul:[
          'Công là số đo phần năng lượng mà vật trao đổi do tương tác với vật khác: [[A = F · s]] (trong đó F là lực [N], s là quãng đường theo hướng lực [m], A là công [J]).',
          'Lưu ý điều kiện: Công thức đúng khi vật chuyển dời [[theo phương của lực]]; nếu vuông góc phương của lực hoặc đứng yên thì [[A = 0]].'
        ] },
        { table:{
          head:['Đại lượng','Đơn vị SI & Bội số','Đơn vị ngoài SI / Thông dụng'],
          rows:[
            ['Công (A)','[[J]] (Jun) · [[1 kJ = 10³ J]] · [[1 MJ = 10⁶ J]]',['[[1 cal = 4,186 J]] · [[1 kcal = 4186 J]] · [[1 BTU = 1055 J]]','[[1 kW.h = 3.600.000 J = 3,6 MJ]] · 1 N.m = 1 J']],
            ['Công suất (P)','[[W]] (Oát) · [[1 kW = 10³ W]] · [[1 MW = 10⁶ W]]',['[[1 HP = 746 W]] (mã lực Anh) · [[1 CV = 736 W]] (mã lực Pháp)','[[1 BTU/h = 0,293 W]]']]
          ]
        } },
        { h:'3. Công suất & Tốc độ sinh công' },
        { p:'Đại lượng đặc trưng cho tốc độ thực hiện công là công suất: [[P = A / t = F·s / t = F · v]] (đơn vị W).' }
      ]
    },
    {
      id:'n-ly-qx', branch:'ly', topic:'ly-ct', src:'tl',
      title:'A.II. Vật lí — Bài 5: Khúc xạ ánh sáng & Chiết suất',
      blocks:[
        { svg: FIG_KHUCXA },
        { h:'1. Định luật khúc xạ ánh sáng' },
        { ul:[
          '[[Tia khúc xạ]] nằm trong mặt phẳng tới và ở phía bên kia pháp tuyến NN’ so với tia tới SI.',
          'Tỉ số giữa [[sin góc tới (sin i)]] và [[sin góc khúc xạ (sin r)]] luôn không đổi với hai môi trường nhất định: [[sin i / sin r = n₂₁ = n₂ / n₁]].',
          'Nếu n₂₁ > 1 (chiết suất tỉ đối lớn hơn 1, VD không khí → nước/thủy tinh) thì [[r < i]]: tia khúc xạ [[lệch lại gần pháp tuyến]].',
          'Nếu n₂₁ < 1 (nước/thủy tinh → không khí) thì [[r > i]]: tia khúc xạ [[lệch xa pháp tuyến]]. Khi [[i = 0°]] thì [[r = 0°]] (truyền thẳng).'
        ] },
        { h:'2. Chiết suất tuyệt đối của môi trường' },
        { kv:[
          ['Công thức định nghĩa','[[n = c / v]] (với c = 3·10⁸ m/s là tốc độ ánh sáng trong chân không; v là tốc độ trong môi trường).'],
          ['Chiết suất chuẩn','Chân không: [[n = 1]]; Không khí: [[1,00029 ≈ 1]]; Nước: [[n ≈ 4/3]]; Thủy tinh: [[n ≈ 1,5]].']
        ] },
        { note:'Dụng cụ thực hành KHTN 9 (Bài 1–2 đầu kì I): [[Lăng kính]] là dụng cụ quang học; [[lưới tản nhiệt]] dùng để phân tán nhiệt; dung dịch acid như [[HCl]] làm quỳ tím chuyển màu đỏ.' }
      ]
    },
    {
      id:'n-hoa-hc-aa', branch:'hoa', topic:'hoa-ct', src:'tl',
      title:'B.I. Hóa học — Hydrocarbon (Bài 22–26) & Bài 27: Acetic acid',
      blocks:[
        { h:'1. Điểm nhanh Bài 22–26 (ôn tập GKI có trong trắc nghiệm CKI)' },
        { ul:[
          '[[Hydrocarbon]]: chỉ gồm C và H (VD: [[CH₄, C₂H₄, C₃H₈, C₆H₆]]). [[Dẫn xuất của hydrocarbon]]: ngoài C, H còn có O, Cl, N... (VD: [[CCl₄, C₂H₅OH, CH₃COOH, C₆H₆Cl₆]]).',
          '[[Alkane]]: Thành phần chính khí thiên nhiên & biogas là [[methane (CH₄)]]; propane & butane làm khí gas; alkane lỏng làm xăng/diesel và nguyên liệu điều chế hydrocarbon thơm; [[chỉ alkane rắn]] dùng làm nến, sáp.',
          '[[Ethylene (C₂H₄)]]: chất khí, không màu, không mùi, [[ít tan trong nước]] và [[nhẹ hơn không khí]] (M = 28 < 29).',
          '[[Nhiên liệu]]: Nhiên liệu khí (khí gas) cháy hoàn toàn, ít gây ô nhiễm nhất; [[than đá]] là nhiên liệu rắn.'
        ] },
        { h:'2. Bài 27: Acetic acid (C₂H₄O₂ / CH₃COOH)' },
        { svg: FIG_CH3COOH },
        { kv:[
          ['Tính chất vật lí','Chất lỏng không màu, vị chua, mùi đặc trưng, sôi ở [[118 °C]], tan vô hạn trong nước, D = [[1,045 g/mL]] (25 °C). Giấm ăn có nồng độ [[2% – 5%]].'],
          ['1. Tính acid','Đổi màu quỳ tím sang [[đỏ]]; tác dụng với Mg → [[(CH₃COO)₂Mg + H₂↑]]; CuO → [[(CH₃COO)₂Cu + H₂O]]; NaOH → [[CH₃COONa + H₂O]]; CaCO₃ → [[(CH₃COO)₂Ca + CO₂↑ + H₂O]]. (Không tác dụng Cu, Ag, NaCl).'],
          ['2. Ester hóa','[[CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O]] (H₂SO₄ đặc, t°): phản ứng thuận nghịch, tốc độ chậm, tạo ester [[ethyl acetate]].'],
          ['3. Phản ứng cháy','[[CH₃COOH + 2O₂ → 2CO₂ + 2H₂O]] (t°).'],
          ['4. Điều chế (Lên men giấm)','[[C₂H₅OH + O₂ → CH₃COOH + H₂O]] (xúc tác Men giấm, môi trường [[hiếu khí có oxygen]]).']
        ] }
      ]
    },
    {
      id:'n-hoa-lc', branch:'hoa', topic:'hoa-ct', src:'tl',
      title:'B.II. Hóa học — Bài 28 (Lipid · Chất béo) & Bài 29 (Glucose · Saccharose)',
      blocks:[
        { h:'1. Bài 28: Lipid và Chất béo' },
        { ul:[
          '[[Lipid]]: hợp chất hữu cơ trong tế bào sống, không tan trong nước, tan trong dung môi hữu cơ (xăng, dầu hỏa...); điển hình gồm chất béo và sáp.',
          '[[Chất béo]]: là [[triester]] của [[glycerol C₃H₅(OH)₃]] và [[acid béo R–COOH]], công thức chung [[(RCOO)₃C₃H₅]] (R thường là C₁₇H₃₅–, C₁₅H₃₁–, C₁₇H₃₃–, C₁₇H₃₁–).',
          'Vật lí: Chất béo [[nhẹ hơn nước]], không tan trong nước; thể rắn (mỡ động vật, bơ) hoặc lỏng (dầu thực vật).',
          'Phản ứng xà phòng hóa: [[(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃]] (t°) thu được [[glycerol và muối sodium của acid béo]].',
          'Sức khỏe: Ưu tiên chất béo thực vật và [[omega-3]] (cá biển); hạn chế mỡ động vật, đồ chiên rán nhiều lần, hạn chế ăn chất béo vào [[buổi tối]].'
        ] },
        { h:'2. Bài 29: Carbohydrate · Glucose (M=180) & Saccharose (M=342)' },
        { table:{
          head:['Đặc điểm','Glucose (C₆H₁₂O₆ · M = 180)','Saccharose (C₁₂H₂₂O₁₁ · M = 342)'],
          rows:[
            ['Vật lí & Tự nhiên','Chất rắn, [[tinh thể không màu]], vị ngọt, dễ tan trong nước; nhiều ở [[quả nho chín]] (đường nho).','Chất rắn, [[kết tinh không màu]], vị ngọt hơn glucose, nóng chảy 185 °C, dễ tan; có ở mía (tới 13%), củ cải đường, thốt nốt.'],
            ['Phản ứng đặc trưng',['[[Tráng bạc (tráng gương)]]: C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag↓ (dd AgNO₃/NH₃, t°)','[[Lên men rượu]]: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑ (enzyme)'],['[[Thủy phân]] (acid/enzyme): C₁₂H₂₂O₁₁ + H₂O → [[C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)]]','(Fructose có nhiều trong mật ong và ngọt hơn glucose).']]
          ]
        } }
      ]
    },
    {
      id:'n-sinh-full', branch:'sinh', topic:'sinh-ct', src:'tl',
      title:'C. Sinh học — Bài 36–41: Mendel · DNA · Phiên mã · Dịch mã · Đột biến gene',
      blocks:[
        { h:'1. Mendel & Khái niệm Gene – DNA' },
        { ul:[
          'Ý tưởng cơ bản của [[Mendel]]: mỗi tính trạng do [[một cặp nhân tố di truyền tồn tại độc lập]] quy định; sự [[phân li và tổ hợp lại]] giúp truyền tính trạng từ bố mẹ sang con.',
          '[[Gene]] là một đoạn của phân tử DNA mang thông tin di truyền; là cơ sở vật chất của hiện tượng [[di truyền và biến dị]].',
          '[[Nucleic acid]] cấu tạo theo nguyên tắc đa phân từ đơn phân là [[nucleotide]]. DNA gồm 4 loại đơn phân [[A, T, G, C]]; giữa hai mạch các [[nucleotide]] liên kết bằng liên kết hydrogen (A=T, G≡C), xoắn phải đều với chu kì [[10 cặp nucleotide]].',
          'Mỗi cá thể có trình tự nucleotide trong hệ gene có những điểm khác nhau tạo [[tính đặc trưng cá thể]].'
        ] },
        { h:'2. Tái bản DNA, Phiên mã tạo mRNA và Dịch mã' },
        { flow:[
          { k:'Tái bản DNA', t:'[[1 DNA → 2 DNA con]] giống hệt nhau', items:['Enzyme [[DNA polymerase]] tổng hợp mạch mới','Dùng [[A, T, G, C]] (KHÔNG có U)','3 giai đoạn: mở đầu, kéo dài, kết thúc'] },
          { k:'Phiên mã RNA', t:'[[Mạch khuôn 3’→5’ → mRNA 5’→3’]]', items:['Enzyme [[RNA polymerase]]','Dùng [[U]] thay cho T khi ghép với A mạch khuôn','[[mRNA]] truyền đạt thông tin cấu trúc protein'] },
          { k:'Dịch mã & Mã DT', t:'[[mRNA → Chuỗi polypeptide (Protein)]]', items:['[[64 codon]] từ A, U, G, C: 61 mã hóa 20 amino acid','Mở đầu: [[AUG (Met)]]; 3 kết thúc: [[UAA, UAG, UGA]]','Thành phần trực tiếp: [[mRNA, Ribosome, tRNA, amino acid]] (Gene không trực tiếp tham gia)'] }
        ] },
        { h:'3. Mối quan hệ Gene → mRNA → Protein → Tính trạng & Đột biến gene' },
        { ul:[
          'Trình tự nucleotide của gene quy định trình tự ribonucleotide trên mRNA → quy định trình tự amino acid trên protein → quy định [[tính trạng]] (có thể chịu tác động môi trường).',
          '[[Đột biến gene]] là những biến đổi trong [[cấu trúc của gene]], gồm 3 dạng: [[mất 1 cặp nu]], [[thêm 1 cặp nu]], [[thay thế 1 cặp nu]].',
          'VD kinh điển: Bệnh [[hồng cầu hình liềm]] ở người do đột biến [[thay thế một cặp nucleotide]]. Đa số đột biến gene là lặn và có hại vì phá vỡ sự hài hòa kiểu gene, nhưng tạo [[allele mới]] góp phần làm đa dạng sinh học.'
        ] }
      ]
    }
  ],

  mcq:[
    /* ================= A. VẬT LÍ (15 câu nguyên văn) ================= */
    { id:'kly1', branch:'ly', topic:'ly-ct', q:'Câu 1. Trong các dụng cụ dưới đây, dụng cụ nào là dụng cụ thí nghiệm quang học?', opts:['A. Ampe kế.','B. Vôn kế.','C. Lăng kính.','D. Bình cầu.'], ans:2, why:'Lăng kính dùng cho thí nghiệm tán sắc/khúc xạ ánh sáng (quang học); ampe kế và vôn kế đo điện; bình cầu dùng cho hóa học.' },
    { id:'kly2', branch:'ly', topic:'ly-ct', q:'Câu 2. Hóa chất nào dưới đây có thể làm quỳ tím chuyển sang màu đỏ?', opts:['A. Dung dịch NaOH.','B. Dung dịch HCl.','C. Dung dịch Ca(OH)₂.','D. Dung dịch phenolphthalein.'], ans:1, why:'Dung dịch acid như HCl làm quỳ tím chuyển sang màu đỏ (NaOH, Ca(OH)₂ là base làm quỳ tím hóa xanh).' },
    { id:'kly3', branch:'ly', topic:'ly-ct', q:'Câu 3. Cơ năng của một vật bằng', opts:['A. tích động năng và thế năng của vật.','B. tỉ số giữa động năng và thế năng của vật.','C. tổng động năng và thế năng của vật.','D. hiệu động năng và thế năng của vật.'], ans:2, why:'Theo trang 1 đề cương: W = W_t + W_đ (tổng động năng và thế năng của vật).' },
    { id:'kly4', branch:'ly', topic:'ly-ct', q:'Câu 4. Trong các đơn vị dưới đây, đơn vị nào <b>không phải</b> là đơn vị đo công?', opts:['A. HP.','B. Nm.','C. cal.','D. J.'], ans:0, why:'HP (Horse Power = 746 W) là đơn vị đo công suất; còn J, N.m (= J) và cal (= 4,186 J) đều là đơn vị đo công/năng lượng.' },
    { id:'kly5', branch:'ly', topic:'ly-ct', q:'Câu 5. Trên nhãn của một bóng đèn LED có ghi: “220 V – 18 W”. Trong đó, <b>W</b> là đơn vị của đại lượng nào?', opts:['A. Điện năng.','B. Công suất.','C. Điện trở.','D. Hiệu điện thế.'], ans:1, why:'W (Oát) là đơn vị đo công suất tiêu thụ điện (18 W); V (Vôn) là đơn vị hiệu điện thế.' },
    { id:'kly6', branch:'ly', topic:'ly-ct', q:'Câu 6. Một vật được thả rơi từ độ cao h xuống mặt đất. Trong quá trình rơi của vật, nếu bỏ qua mọi lực cản, cơ năng của vật', opts:['A. tăng dần.','B. giảm dần.','C. không thay đổi.','D. bằng không.'], ans:2, why:'Khi không có lực cản, thế năng chuyển dần thành động năng nhưng tổng cơ năng được bảo toàn (không thay đổi).' },
    { id:'kly7', branch:'ly', topic:'ly-ct', q:'Câu 7. Chiết suất của một môi trường có giá trị bằng', opts:['A. tỉ số giữa tốc độ ánh sáng trong môi trường đó với tốc độ ánh sáng trong không khí (hoặc chân không).','B. tỉ số giữa tốc độ ánh sáng trong không khí (hoặc chân không) với tốc độ ánh sáng trong môi trường đó.','C. tỉ số giữa năng lượng ánh sáng trong không khí (hoặc chân không) và năng lượng ánh sáng trong môi trường đó.','D. tỉ số giữa năng lượng ánh sáng trong môi trường đó và năng lượng ánh sáng trong không khí (hoặc chân không).'], ans:1, why:'Chiết suất tuyệt đối n = c/v (tỉ số tốc độ ánh sáng trong chân không/không khí c với tốc độ trong môi trường v).' },
    { id:'kly8', branch:'ly', topic:'ly-ct', q:'Câu 8. Gọi v<sub>1</sub> và v<sub>2</sub> lần lượt là tốc độ của ánh sáng truyền trong môi trường (1) và môi trường (2), c là tốc độ ánh sáng trong chân không. Chiết suất của môi trường (1) là n<sub>1</sub>, chiết suất của môi trường (2) là n<sub>2</sub>, biểu thức nào sau đây <b>sai</b>?', opts:['A. n<sub>1</sub> = c / v<sub>1</sub>.','B. n<sub>2</sub> = c / v<sub>2</sub>.','C. n<sub>1</sub> = v<sub>1</sub> / v<sub>2</sub>.','D. c = n<sub>2</sub>.v<sub>2</sub>.'], ans:2, why:'Từ n = c/v ta có n₁ = c/v₁, n₂ = c/v₂ ⇒ c = n₂·v₂. Còn v₁/v₂ = n₂/n₁ = n₂₁, không phải n₁.' },
    { id:'kly9', branch:'ly', topic:'ly-ct', q:'Câu 9. Nhận định <b>không đúng</b> về hiện tượng khúc xạ ánh sáng là', opts:['A. tia khúc xạ nằm ở môi trường thứ 2 tiếp giáp với môi trường chứa tia tới.','B. tia khúc xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến.','C. khi góc tới bằng 0, góc khúc xạ cũng bằng 0.','D. góc khúc xạ luôn bằng góc tới.'], ans:3, why:'Khi truyền xiên góc giữa 2 môi trường có chiết suất khác nhau (n₁ ≠ n₂), sin i / sin r = n₂/n₁ ≠ 1 nên góc khúc xạ khác góc tới.' },
    { id:'kly10', branch:'ly', topic:'ly-ct', q:'Câu 10. Trong trường hợp nào sau đây lực tác dụng thực hiện công khác không lên vật?', opts:['A. Khi có lực tác dụng vào vật.','B. Khi có lực tác dụng vào vật và vật chuyển động theo phương vuông góc với phương của lực.','C. Khi có lực tác dụng vào vật và vật chuyển động theo phương không vuông góc với phương của lực.','D. Khi có lực tác dụng vào vật nhưng vật vẫn đứng yên.'], ans:2, why:'Lực thực hiện công khác 0 khi lực làm vật dịch chuyển theo phương KHÔNG vuông góc với phương của lực (đứng yên hay vuông góc đều có A = 0).' },
    { id:'kly11', branch:'ly', topic:'ly-ct', fig:FIG_KHUCXA, q:'Câu 11. Trong hiện tượng khúc xạ ánh sáng, góc tới i được xác định bằng:', opts:['A. Tia tới và pháp tuyến tại điểm tới.','B. Tia tới và tia khúc xạ.','C. Tia tới và mặt phân cách.','D. Pháp tuyến tại điểm tới và tia khúc xạ.'], ans:0, why:'Theo quy ước (trang 2): góc tới i = SÎN là góc hợp bởi tia tới SI và pháp tuyến NN’ tại điểm tới I.' },
    { id:'kly12', branch:'ly', topic:'ly-ct', q:'Câu 12. Với một tia sáng đơn sắc, chiết suất tuyệt đối của nước là n<sub>1</sub>, của thủy tinh là n<sub>2</sub>. Chiết suất tỉ đối khi tia sáng đó truyền từ nước sang thủy tinh là:', opts:['A. n<sub>21</sub> = n<sub>1</sub> / n<sub>2</sub>.','B. n<sub>21</sub> = n<sub>2</sub>/n<sub>1</sub>.','C. n<sub>21</sub> = n<sub>2</sub> - n<sub>1</sub>.','D. n<sub>12</sub> = n<sub>1</sub> - n<sub>2</sub>.'], ans:1, why:'Ánh sáng đi từ môi trường 1 (nước) sang môi trường 2 (thủy tinh): chiết suất tỉ đối n₂₁ = n₂ / n₁.' },
    { id:'kly13', branch:'ly', topic:'ly-ct', fig:FIG_KHUCXA, q:'Câu 13. Trong hiện tượng khúc xạ ánh sáng, góc khúc xạ r được xác định bằng:', opts:['A. Tia tới và pháp tuyến tại điểm tới.','B. Tia tới và tia khúc xạ.','C. Tia tới và mặt phân cách.','D. Pháp tuyến tại điểm tới và tia khúc xạ.'], ans:3, why:'Góc khúc xạ r = RÎN’ hợp bởi tia khúc xạ IR và pháp tuyến NN’ tại điểm tới I.' },
    { id:'kly14', branch:'ly', topic:'ly-ct', q:'Câu 14. Hiện tượng khúc xạ là hiện tượng ánh sáng bị', opts:['A. gãy khúc khi truyền xiên góc qua mặt phân cách giữa hai môi trường trong suốt.','B. giảm cường độ khi truyền qua mặt phân cách giữa hai môi trường trong suốt.','C. hắt lại môi trường cũ khi truyền tới mặt phân cách giữa hai môi trường trong suốt.','D. thay đổi màu sắc khi truyền qua mặt phân cách giữa hai môi trường trong suốt.'], ans:0, why:'Định nghĩa hiện tượng khúc xạ ánh sáng (hắt lại môi trường cũ là phản xạ).' },
    { id:'kly15', branch:'ly', topic:'ly-ct', q:'Câu 15. Độ lớn của công cơ học phụ thuộc vào', opts:['A. lực tác dụng vào vật và khối lượng của vật.','B. lực tác dụng vào vật và tốc độ khi vật dịch chuyển.','C. lực tác dụng lên vật và quãng đường vật dịch chuyển theo hướng của lực.','D. lực tác dụng lên vật và thời gian chuyển động của vật.'], ans:2, why:'Công thức A = F · s nên công cơ học phụ thuộc vào độ lớn lực tác dụng F và quãng đường dịch chuyển s theo hướng của lực.' },

    /* ================= B. HÓA HỌC (14 câu nguyên văn) ================= */
    { id:'khoa1', branch:'hoa', topic:'hoa-ct', q:'Câu 1. Nhóm các chất nào sau đây gồm các chất đều là hydrocarbon?', opts:['A. CH₃COOH, C₂H₆, C₂H₆O.','B. C₆H₆, C₂H₅Cl, CH₃OH.','C. C₂H₆O, C₃H₈, CH₃COONa.','D. C₂H₄, CH₄, C₃H₈.'], ans:3, why:'Hydrocarbon chỉ cấu tạo từ C và H: C₂H₄, CH₄, C₃H₈ đều chỉ có C và H. Các đáp án còn lại đều chứa O, Cl hoặc Na.' },
    { id:'khoa2', branch:'hoa', topic:'hoa-ct', q:'Câu 2. Chất nào sau đây là dẫn xuất của hydrocarbon?', opts:['A. CCl₄.','B. C₆H₆','C. CO₂.','D. CaC₂'], ans:0, why:'CCl₄ là dẫn xuất halogen của hydrocarbon (methane thế hết 4 H bởi 4 Cl). C₆H₆ là hydrocarbon; CO₂ và CaC₂ là hợp chất vô cơ.' },
    { id:'khoa3', branch:'hoa', topic:'hoa-ct', q:'Câu 3. Hiện nay, nhiều nơi ở nông thôn đang sử dụng hầm biogas để xử lí chất thải trong chăn nuôi gia súc, cung cấp nhiên liệu cho việc đun nấu. Chất dễ cháy trong khí biogas là', opts:['A. Cl₂.','B. CH₄.','C. CO₂.','D. N₂.'], ans:1, why:'Khí biogas có thành phần dễ cháy chính là khí methane (CH₄), tỏa nhiều nhiệt khi cháy.' },
    { id:'khoa4', branch:'hoa', topic:'hoa-ct', q:'Câu 4. Phát biểu nào sau đây về ứng dụng của alkane <b>không đúng</b>?', opts:['A. Propane và butane được sử dụng làm nhiên liệu.','B. Các alkane ở trạng thái lỏng là nguyên liệu để sản xuất một số hydrocarbon thơm.','C. Các alkane lỏng được sử dụng làm nhiên liệu như xăng hay dầu diesel.','D. Các alkane ở trạng thái lỏng và rắn được dùng làm nến và sáp.'], ans:3, why:'Chỉ các alkane ở trạng thái rắn (như paraffin rắn) mới được dùng làm nến và sáp; alkane lỏng dùng làm xăng, dầu, dung môi.' },
    { id:'khoa5', branch:'hoa', topic:'hoa-ct', q:'Câu 5. Ethylene có tính chất vật lí nào sau đây?', opts:['A. Là chất lỏng, không màu, không mùi, ít tan trong nước và nhẹ hơn không khí.','B. Là chất khí, không màu, không mùi, ít tan trong nước và nhẹ hơn không khí.','C. Là chất khí, không màu, không mùi, ít tan trong nước và nặng hơn không khí.','D. Là chất khí, không màu, có mùi nhẹ, tan tốt trong nước và nhẹ hơn không khí.'], ans:1, why:'Theo SGK KHTN 9 KNTT: Ethylene (C₂H₄, M = 28 < 29) là chất khí, không màu, không mùi, ít tan trong nước và nhẹ hơn không khí.' },
    { id:'khoa6', branch:'hoa', topic:'hoa-ct', q:'Câu 6. Loại nhiên liệu nào cháy hoàn toàn, ít gây ô nhiễm?', opts:['A. Nhiên liệu khí.','B. Nhiên liệu lỏng.','C. Nhiên liệu rắn.','D. Nhiên liệu hóa thạch.'], ans:0, why:'Nhiên liệu khí dễ trộn đều với oxygen nên cháy hoàn toàn hơn, ít tạo muội than/khí độc như nhiên liệu lỏng và rắn.' },
    { id:'khoa7', branch:'hoa', topic:'hoa-ct', q:'Câu 7. Dãy nào sau đây chỉ gồm các nhiên liệu?', opts:['A. xăng, khí gas, dầu hỏa.','B. xăng, đá vôi, dầu hỏa.','C. dầu hỏa, quặng, khí gas.','D. dầu hỏa, gỗ, quặng.'], ans:0, why:'Xăng, khí gas, dầu hỏa đều cháy tỏa nhiều nhiệt dùng làm nhiên liệu (đá vôi CaCO₃ và quặng không phải nhiên liệu).' },
    { id:'khoa8', branch:'hoa', topic:'hoa-ct', q:'Câu 8. Acetic acid được điều chế bằng phương pháp lên men giấm từ dung dịch chất nào sau đây?', opts:['A. CH₃OH','B. C₂H₅OH','C. CH₃CHO','D. HCOOH'], ans:1, why:'C₂H₅OH + O₂ → CH₃COOH + H₂O (Men giấm): lên men giấm từ ethylic alcohol loãng.' },
    { id:'khoa9', branch:'hoa', topic:'hoa-ct', q:'Câu 9. Saccharose có tính chất vật lí là:', opts:['A. chất rắn kết tinh, không màu, vị ngọt, khó tan trong nước.','B. chất rắn kết tinh, không màu, vị ngọt, dễ tan trong nước.','C. chất rắn kết tinh, màu vàng nhạt, vị ngọt, dễ tan trong nước.','D. chất rắn kết tinh, không màu, vị ngọt, không tan trong nước lạnh.'], ans:1, why:'Theo trang 6 đề cương: Saccharose là chất rắn kết tinh, không màu, vị ngọt, tan tốt trong nước (độ tan tăng theo nhiệt độ).' },
    { id:'khoa10', branch:'hoa', topic:'hoa-ct', q:'Câu 10. Glucose có tính chất vật lí là:', opts:['A. chất kết tinh, không màu, vị ngọt, dễ tan trong nước.','B. chất rắn màu trắng, vị ngọt, dễ tan trong nước.','C. chất rắn không màu, vị ngọt, không tan trong nước.','D. chất kết tinh, màu trắng, vị ngọt, dễ tan trong nước.'], ans:0, why:'Theo trang 6 đề cương KHTN 9 KNTT: Glucose là chất rắn, tinh thể (kết tinh) không màu, không mùi, vị ngọt, dễ tan trong nước.' },
    { id:'khoa11', branch:'hoa', topic:'hoa-ct', q:'Câu 11. Dãy gồm các chất đều phản ứng được với dung dịch acetic acid là', opts:['A. Mg, CuO, NaOH, CaCO₃.','B. Mg, Cu, NaOH, NaCl.','C. Ag, CuO, NaOH, CaCO₃.','D. Cu, CuO, NaCl, CaCO₃.'], ans:0, why:'CH₃COOH tác dụng với Mg (→ H₂), CuO (→ muối + H₂O), NaOH (→ muối + H₂O), CaCO₃ (→ CO₂). Không phản ứng với Cu, Ag, NaCl.' },
    { id:'khoa12', branch:'hoa', topic:'hoa-ct', q:'Câu 12. Khi đun nóng chất béo với dung dịch NaOH (phản ứng xà phòng hóa), sản phẩm thu được là', opts:['A. glycerol và muối sodium của acid béo.','B. glycerol và acid béo.','C. ethylic alcohol và muối sodium của acid béo.','D. glycerol và ester.'], ans:0, why:'(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa (muối sodium của acid béo) + C₃H₅(OH)₃ (glycerol).' },
    { id:'khoa13', branch:'hoa', topic:'hoa-ct', q:'Câu 13. Lên men hoàn toàn 18 gam glucose (C₆H₁₂O₆) với xúc tác enzyme, thu được khối lượng ethylic alcohol là', opts:['A. 4,6 gam.','B. 9,2 gam.','C. 18,4 gam.','D. 2,3 gam.'], ans:1, why:'n(glucose) = 18 / 180 = 0,1 mol. PTHH: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ ⇒ n(C₂H₅OH) = 0,2 mol ⇒ m = 0,2 × 46 = 9,2 gam.' },
    { id:'khoa14', branch:'hoa', topic:'hoa-ct', q:'Câu 14. Khi thủy phân saccharose trong môi trường acid (hoặc có enzyme), sản phẩm thu được là', opts:['A. glucose và fructose.','B. glucose và glucose.','C. ethylic alcohol và carbon dioxide.','D. glucose và ethylic alcohol.'], ans:0, why:'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose).' },

    /* ================= C. SINH HỌC (10 câu nguyên văn) ================= */
    { id:'ksinh1', branch:'sinh', topic:'sinh-ct', q:'Câu 1. Ý tưởng cơ bản của Mendel khi nghiên cứu di truyền ở đậu Hà Lan là gì?', opts:['A. Tính trạng của cơ thể được quyết định bởi môi trường sống.','B. Mỗi tính trạng được quy định bởi một cặp nhân tố di truyền tồn tại độc lập nhau.','C. Tính trạng của cơ thể chỉ do thức ăn và điều kiện sống quyết định.','D. Nhân tố di truyền có thể thay đổi tuỳ theo ý muốn của sinh vật.'], ans:1, why:'Mendel phát hiện mỗi tính trạng được quy định bởi một cặp nhân tố di truyền (sau này gọi là cặp allele) tồn tại độc lập không hòa trộn.' },
    { id:'ksinh2', branch:'sinh', topic:'sinh-ct', q:'Câu 2. Gene có vai trò như thế nào đối với hiện tượng di truyền và biến dị?', opts:['A. Gene là cơ sở vật chất quy định hiện tượng di truyền.','B. Gene là cơ sở vật chất quy định hiện tượng biến dị.','C. Gene là cơ sở vật chất của hiện tượng di truyền và biến dị.','D. Gene không phải là cơ sở vật chất của hiện tượng di truyền và biến dị.'], ans:2, why:'Gene là đơn vị chức năng mang thông tin di truyền, đồng thời khi gene biến đổi (đột biến) tạo ra biến dị; nên gene là cơ sở vật chất của cả di truyền và biến dị.' },
    { id:'ksinh3', branch:'sinh', topic:'sinh-ct', q:'Câu 3. Đặc điểm nào sau đây là sự khác biệt giữa quá trình tái bản và quá trình phiên mã của DNA?', opts:['A. diễn ra trên DNA.','B. mạch polynucleotide.','C. sử dụng Uracine trong quá trình tổng hợp.','D. có sự tham gia của enzyme DNA polymerase.'], ans:2, why:'Đáp án chuẩn theo ngân hàng đề là C (chỉ phiên mã tạo RNA dùng Uracil/Uracine, tái bản dùng Thymine). Lưu ý thêm để học sinh nắm chắc: về mặt khoa học cả C (đặc trưng của phiên mã) và D (DNA polymerase chỉ tham gia tái bản DNA, còn phiên mã dùng RNA polymerase) đều giúp phân biệt hai quá trình này.' },
    { id:'ksinh4', branch:'sinh', topic:'sinh-ct', q:'Câu 4. Gene là gì?', opts:['A. Gene là một đoạn của phân tử protein có chức năng di truyền.','B. Gene là một đoạn của phân tử DNA mang thông tin di truyền.','C. Gene là một phân tử lipid có khả năng tự nhân đôi.','D. Gene là một đoạn của phân tử RNA luôn tham gia tổng hợp protein.'], ans:1, why:'Gene là một đoạn của phân tử DNA mang thông tin di truyền quy định sản phẩm polypeptide hoặc RNA.' },
    { id:'ksinh5', branch:'sinh', topic:'sinh-ct', q:'Câu 5. Trong quá trình tái bản DNA, quá trình nào sau đây <b>không</b> xảy ra?', opts:['A. A của môi trường liên kết với T mạch gốc.','B. T của môi trường liên kết với A mạch gốc.','C. U của môi trường liên kết với A mạch gốc.','D. G của môi trường liên kết với C mạch gốc.'], ans:2, why:'Phân tử DNA chỉ có 4 loại A, T, G, C (không có U). U chỉ dùng khi tổng hợp RNA trong quá trình phiên mã.' },
    { id:'ksinh6', branch:'sinh', topic:'sinh-ct', q:'Câu 6. Loại RNA nào dưới đây có vai trò truyền đạt thông tin quy định cấu trúc của protein cần tổng hợp?', opts:['A. rRNA.','B. mRNA.','C. tRNA.','D. snRNA.'], ans:1, why:'mRNA (RNA thông tin) sao chép thông tin từ DNA và trực tiếp làm khuôn cho quá trình dịch mã tổng hợp protein.' },
    { id:'ksinh7', branch:'sinh', topic:'sinh-ct', q:'Câu 7. Tính đặc trưng cá thể của hệ gene được thể hiện rõ nhất ở điểm nào sau đây?', opts:['A. Mọi loài sinh vật đều có cùng hệ gene.','B. Các cá thể cùng loài có số lượng gene giống nhau tuyệt đối.','C. Mỗi cá thể có trình tự nucleotide trong hệ gene có những điểm khác so với cá thể khác.','D. Tất cả cá thể đều có bộ mã di truyền hoàn toàn khác nhau về số lượng nucleotide.'], ans:2, why:'Trừ sinh đôi cùng trứng/vô tính, mỗi cá thể sở hữu trình tự nucleotide riêng biệt trong hệ gene — cơ sở của nhận dạng DNA.' },
    { id:'ksinh8', branch:'sinh', topic:'sinh-ct', q:'Câu 8. Cho biết các codon mã hóa các amino acid tương ứng GGG- gly; CCC- Pro; GCU-Ala; CGA- Arg; UCG- Ser; AGC- Ser. Một mạch gốc của một gene ở vi khuẩn có trình tự các nucleotide là 5’AGCCGACCCGGG3’. Nếu đoạn mạch gốc này mang thông tin mã hóa cho đoạn polypeptide có 4 amino acid thì trình tự của 4 amino acid đó là', opts:['A. Ser-Arg-Pro-Gly.','B. Ser-Ala- Gly-Pro.','C. Pro-Gly-Ser-Ala.','D. Gly- Pro-Ser-Arg.'], ans:2, why:'Kiểm chứng đúng quy tắc chiều enzyme: RNA polymerase tổng hợp mRNA theo chiều 5’→3’ trên mạch khuôn chiều 3’→5’. Viết ngược mạch gốc 5’AGCCGACCCGGG3’ thành chiều 3’→5’: 3’ GGG-CCC-AGC-CGA 5’. Phiên mã bổ sung (A-U, T-A, G-C, C-G) được mRNA 5’ CCC-GGG-UCG-GCU 3’. Dịch mã theo chiều 5’→3’: CCC (Pro) – GGG (Gly) – UCG (Ser) – GCU (Ala) ⇒ Đáp án C.' },
    { id:'ksinh9', branch:'sinh', topic:'sinh-ct', q:'Câu 9. Thành phần nào sau đây <b>không</b> tham gia trực tiếp quá trình dịch mã?', opts:['A. mRNA.','B. Ribosome.','C. Amino acid.','D. Gene.'], ans:3, why:'Quá trình dịch mã ở tế bào chất dùng khuôn mRNA, ribosome, tRNA và amino acid; Gene (trên DNA) chỉ tham gia phiên mã tạo mRNA.' },
    { id:'ksinh10', branch:'sinh', topic:'sinh-ct', q:'Câu 10. Đột biến gene là', opts:['A. những biến đổi về số lượng gene trong cơ thể.','B. những biến đổi trong cấu trúc của gene.','C. những biến đổi trong cấu trúc protein.','D. những biến đổi trong cấu trúc của RNA.'], ans:1, why:'Theo trang 9 đề cương: Đột biến gene là những biến đổi trong cấu trúc của gene (mất, thêm, thay thế 1 cặp nucleotide).' },

    /* ================= D. ĐỀ MẪU CUỐI KÌ I (16 câu TN nguyên văn) ================= */
    { id:'kdm1', branch:'hoa', topic:'de-mau', q:'[Đề mẫu] Câu 1. Hóa chất nào dưới đây có thể làm quỳ tím chuyển sang màu đỏ?', opts:['A. Dung dịch NaOH.','B. Dung dịch HCl.','C. Dung dịch Ca(OH)₂.','D. Dung dịch phenolphthalein.'], ans:1, why:'HCl là dung dịch acid nên làm quỳ tím hóa đỏ.' },
    { id:'kdm2', branch:'ly', topic:'de-mau', q:'[Đề mẫu] Câu 2. Lưới tản nhiệt trong thí nghiệm khoa học tự nhiên dùng để làm gì?', opts:['A. Tăng nhiệt độ.','B. Phân tán nhiệt.','C. Giữ nhiệt.','D. Đo nhiệt độ.'], ans:1, why:'Lưới tản nhiệt đặt dưới bình cầu/cốc thủy tinh trên kiềng đun đèn cồn giúp phân tán nhiệt đều, tránh nứt vỡ dụng cụ thủy tinh.' },
    { id:'kdm3', branch:'ly', topic:'de-mau', q:'[Đề mẫu] Câu 3. Một vật đang chuyển động trên đường nằm ngang với tốc độ không đổi là v (m/s), vật có khối lượng m (kg), biểu thức tính động năng của vật là', opts:['A. W<sub>đ</sub> = ½m<sup>2</sup>v.','B. W<sub>đ</sub> = ½mv.','C. W<sub>đ</sub> = mv<sup>2</sup>.','D. W<sub>đ</sub> = ½mv<sup>2</sup>.'], ans:3, why:'Biểu thức tính động năng là W_đ = ½ · m · v².' },
    { id:'kdm4', branch:'ly', topic:'de-mau', q:'[Đề mẫu] Câu 4. Chọn gốc thế năng tại mặt đất, biểu thức tính thế năng trọng trường của một vật có trọng lượng P (N) đặt tại độ cao h (m) là', opts:['A. W<sub>t</sub> = P<sup>2</sup>h.','B. W<sub>t</sub> = 0,5Ph.','C. W<sub>t</sub> = Ph.','D. W<sub>t</sub> = ½Ph<sup>2</sup>.'], ans:2, why:'Thế năng trọng trường W_t = P·h = 10·m·h.' },
    { id:'kdm5', branch:'ly', topic:'de-mau', fig:FIG_KHUCXA, q:'[Đề mẫu] Câu 5. Trong hiện tượng khúc xạ ánh sáng, góc tới i được xác định bằng:', opts:['A. Tia tới và pháp tuyến tại điểm tới.','B. Tia tới và tia khúc xạ.','C. Tia tới và mặt phân cách.','D. Pháp tuyến tại điểm tới và tia khúc xạ.'], ans:0, why:'Góc tới i hợp bởi tia tới SI và pháp tuyến NN’ tại điểm tới I.' },
    { id:'kdm6', branch:'ly', topic:'de-mau', q:'[Đề mẫu] Câu 6. Hiện tượng khúc xạ là hiện tượng ánh sáng bị', opts:['A. gãy khúc khi truyền xiên góc qua mặt phân cách giữa hai môi trường trong suốt.','B. giảm cường độ khi truyền qua mặt phân cách giữa hai môi trường trong suốt.','C. hắt lại môi trường cũ khi truyền tới mặt phân cách giữa hai môi trường trong suốt.','D. thay đổi màu sắc khi truyền qua mặt phân cách giữa hai môi trường trong suốt.'], ans:0, why:'Hiện tượng tia sáng bị gãy khúc (đổi phương) khi truyền xiên góc qua mặt phân cách giữa hai môi trường trong suốt khác nhau.' },
    { id:'kdm7', branch:'hoa', topic:'de-mau', q:'[Đề mẫu] Câu 7. Hợp chất nào sau đây là <b>dẫn xuất của hydrocarbon</b>?', opts:['A. CH₄.','B. C₆H₆Cl₆','C. CO₂.','D. Ca(HCO₃)₂.'], ans:1, why:'C₆H₆Cl₆ là dẫn xuất halogen của hydrocarbon (ngoài C, H còn có Cl); CH₄ là hydrocarbon; CO₂ và Ca(HCO₃)₂ là hợp chất vô cơ.' },
    { id:'kdm8', branch:'hoa', topic:'de-mau', q:'[Đề mẫu] Câu 8. Khí thiên nhiên được dùng làm nhiên liệu và nguyên liệu cho các nhà máy sản xuất điện, sứ, đạm, methylic alcohol, … Thành phần chính của khí thiên nhiên là methane. Công thức phân tử của methane là', opts:['A. CH₄.','B. C₂H₄.','C. C₂H₂.','D. C₆H₆.'], ans:0, why:'Methane có công thức phân tử là CH₄ (M = 16).' },
    { id:'kdm9', branch:'hoa', topic:'de-mau', q:'[Đề mẫu] Câu 9. Ethylene có tính chất vật lí nào sau đây?', opts:['A. Là chất lỏng, không màu, ít tan trong nước.','B. Là chất khí, không màu, ít tan trong nước.','C. Là chất khí, không màu, tan tốt trong nước.','D. Là chất lỏng, không màu, tan tốt trong nước.'], ans:1, why:'Ethylene (C₂H₄) ở điều kiện thường là chất khí, không màu, ít tan trong nước.' },
    { id:'kdm10', branch:'hoa', topic:'de-mau', q:'[Đề mẫu] Câu 10. Trong các chất dưới đây, chất nào là nhiên liệu ở trạng thái rắn?', opts:['A. Xăng.','B. Đá vôi.','C. Than đá.','D. Dầu hỏa.'], ans:2, why:'Than đá là nhiên liệu ở trạng thái rắn; xăng và dầu hỏa là nhiên liệu lỏng; đá vôi (CaCO₃) không cháy được.' },
    { id:'kdm11', branch:'hoa', topic:'de-mau', q:'[Đề mẫu] Câu 11. Tính chất vật lí nào sau đây là của glucose?', opts:['A. Chất rắn, màu trắng, tan trong nước.','B. Chất rắn, màu trắng, tan trong nước nóng.','C. Chất rắn, không màu, tan trong nước.','D. Chất rắn, không màu, không tan trong nước.'], ans:2, why:'Theo phần lí thuyết trang 6: Glucose là chất rắn, tinh thể không màu, không mùi, dễ tan trong nước.' },
    { id:'kdm12', branch:'hoa', topic:'de-mau', q:'[Đề mẫu] Câu 12. Quá trình lên men ethylic alcohol thành acetic acid (sản xuất giấm) xảy ra thuận lợi nhất trong môi trường nào?', opts:['A. Môi trường yếm khí (không có oxygen).','B. Môi trường hiếu khí (có oxygen).','C. Chỉ cần môi trường có nhiệt độ trên 50 °C.','D. Chỉ cần môi trường có vi khuẩn lên men.'], ans:1, why:'PTHH: C₂H₅OH + O₂ → CH₃COOH + H₂O (Men giấm) cần có mặt oxygen nên là quá trình hiếu khí (nhiệt độ trên 50 °C làm chết men giấm).' },
    { id:'kdm13', branch:'sinh', topic:'de-mau', q:'[Đề mẫu] Câu 13. Theo Mendel, cơ sở nào giúp các tính trạng di truyền được truyền từ bố mẹ sang con?', opts:['A. Sự phân li của cặp nhân tố di truyền trong quá trình phát sinh giao tử.','B. Sự phân li của cặp nhân tố di truyền trong quá trình thụ tinh và phát sinh giao tử.','C. Sự phân li và tổ hợp lại của các nhân tố di truyền quy định tính trạng.','D. Sự tổ hợp lại của cặp nhân tố di truyền trong quá trình thụ tinh.'], ans:2, why:'Các cặp nhân tố di truyền phân li trong phát sinh giao tử và tổ hợp lại trong thụ tinh giúp truyền tính trạng qua các thế hệ.' },
    { id:'kdm14', branch:'sinh', topic:'de-mau', q:'[Đề mẫu] Câu 14. Nucleic acid được cấu tạo theo nguyên tắc đa phân, đơn phân là các', opts:['A. nucleotide.','B. polynucleotide.','C. deoxyribonucleic acid.','D. ribonucleic acid.'], ans:0, why:'Cả DNA và RNA đều là nucleic acid, cấu tạo theo nguyên tắc đa phân với đơn phân là các nucleotide.' },
    { id:'kdm15', branch:'sinh', topic:'de-mau', q:'[Đề mẫu] Câu 15. Phát biểu nào sau đây là <b>sai</b> về cấu trúc của phân tử DNA?', opts:['A. Các đơn phân cấu tạo nên phân tử DNA là A, T, G và C.','B. Giữa hai mạch đơn, các amino acid liên kết với nhau bằng liên kết hydrogen.','C. Gồm hai mạch song song, xoắn đều quanh một trục từ trái sang phải.','D. DNA xoắn có tính chu kì, mỗi chu kì xoắn tương ứng với 10 cặp nucleotide.'], ans:1, why:'Sai vì giữa hai mạch đơn DNA, các NUCLEOTIDE (không phải amino acid) liên kết với nhau theo nguyên tắc bổ sung bằng liên kết hydrogen (A=T, G≡C).' },
    { id:'kdm16', branch:'sinh', topic:'de-mau', q:'[Đề mẫu] Câu 16. Ở người, đột biến gây biến đổi tế bào hồng cầu bình thường thành tế bào hồng cầu hình liềm là dạng đột biến', opts:['A. thay thế một cặp nucleotide.','B. mất một cặp nucleotide.','C. mất hoặc thêm một cặp nucleotide.','D. thêm một cặp nucleotide.'], ans:0, why:'Bệnh thiếu máu hồng cầu hình liềm ở người do đột biến thay thế 1 cặp nucleotide trên gene mã hóa chuỗi β-hemoglobin.' }
  ],

  tf:[
    {
      id:'ktf-ly1', branch:'ly', topic:'ly-ct',
      stem:'Nhận định về Cơ năng, Công cơ học và Công suất (Bài 3–4):',
      items:[
        { t:'Vật có trọng lượng P = 20 N ở độ cao h = 3 m đang chuyển động với W_đ = 15 J thì có cơ năng bằng 75 J.', ans:true, why:'ĐÚNG: W = P·h + W_đ = 20×3 + 15 = 75 J.' },
        { t:'Một vật chuyển động trên đường ngang không đổi có trọng lực P tác dụng nhưng P không thực hiện công.', ans:true, why:'ĐÚNG: Trọng lực phương thẳng đứng vuông góc với phương dịch chuyển nằm ngang nên công của trọng lực bằng 0.' },
        { t:'1 kWh có giá trị bằng 3600 J.', ans:false, why:'SAI: 1 kWh = 1000 W × 3600 s = 3 600 000 J = 3,6 MJ.' },
        { t:'Mã lực Pháp (1 CV = 736 W) lớn hơn mã lực Anh (1 HP = 746 W).', ans:false, why:'SAI: 1 CV = 736 W < 1 HP = 746 W.' }
      ]
    },
    {
      id:'ktf-ly2', branch:'ly', topic:'ly-ct',
      stem:'Nhận định về Hiện tượng Khúc xạ ánh sáng và Chiết suất (Bài 5):',
      items:[
        { t:'Khi ánh sáng truyền từ không khí vào nước, tia khúc xạ bị lệch lại gần pháp tuyến hơn (r < i).', ans:true, why:'ĐÚNG: Chiết suất nước (4/3) > không khí (1) ⇒ n₂₁ > 1 ⇒ sin r < sin i ⇒ r < i.' },
        { t:'Chiết suất tuyệt đối của một môi trường trong suốt bất kì không thể nhỏ hơn 1.', ans:true, why:'ĐÚNG: Trong mọi môi trường truyền sáng tốc độ v ≤ c nên n = c/v ≥ 1.' },
        { t:'Nếu góc tới tăng lên gấp đôi thì góc khúc xạ cũng tăng lên đúng gấp đôi.', ans:false, why:'SAI: Tỉ số sin i / sin r không đổi chứ không phải i / r không đổi.' },
        { t:'Chiếu tia sáng từ thủy tinh (n = 1,5) ra không khí (n = 1), góc tới ứng với tia khúc xạ nằm sát mặt phân cách là khoảng 41,8°.', ans:true, why:'ĐÚNG: sin i = 1 / 1,5 = 2/3 ⇒ i ≈ 41,81° ≈ 41,8°.' }
      ]
    },
    {
      id:'ktf-hoa1', branch:'hoa', topic:'hoa-ct',
      stem:'Nhận định về Acetic acid (CH₃COOH) và phương pháp lên men giấm:',
      items:[
        { t:'Phân tử acetic acid có công thức phân tử C₂H₄O₂, nhóm –COOH quyết định tính acid đặc trưng.', ans:true, why:'ĐÚNG: CH₃COOH có CTPT là C₂H₄O₂, nhóm –COOH gây tính acid.' },
        { t:'Dung dịch acetic acid tác dụng được với Mg, CuO, Cu và CaCO₃.', ans:false, why:'SAI: Đồng (Cu) đứng sau H trong dãy hoạt động hóa học nên không phản ứng với dung dịch acetic acid.' },
        { t:'Phản ứng ester hóa giữa CH₃COOH và C₂H₅OH là phản ứng thuận nghịch, cần H₂SO₄ đặc làm xúc tác và đun nóng.', ans:true, why:'ĐÚNG: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (H₂SO₄ đặc, t°).' },
        { t:'Lên men giấm từ rượu loãng xảy ra tốt nhất trong bình kín hoàn toàn không có oxygen ở 60 °C.', ans:false, why:'SAI: Phản ứng C₂H₅OH + O₂ → CH₃COOH + H₂O cần oxygen (hiếu khí) và men giấm hoạt động ở nhiệt độ phòng (~25–30 °C), >50 °C làm chết men.' }
      ]
    },
    {
      id:'ktf-hoa2', branch:'hoa', topic:'hoa-ct',
      stem:'Nhận định về Chất béo (Lipid), Glucose và Saccharose:',
      items:[
        { t:'Chất béo nhẹ hơn nước, không tan trong nước nhưng tan trong dung môi hữu cơ như xăng, chloroform.', ans:true, why:'ĐÚNG: Theo mục II.2 trang 5 đề cương.' },
        { t:'Đun nóng triolein (C₁₇H₃₃COO)₃C₃H₅ với dung dịch NaOH thu được muối C₁₇H₃₃COONa và ethanol.', ans:false, why:'SAI: Sản phẩm ancol của phản ứng xà phòng hóa chất béo là glycerol C₃H₅(OH)₃, không phải ethanol.' },
        { t:'Glucose có phản ứng tráng bạc với dung dịch AgNO₃ trong NH₃ tạo lớp bạc kim loại.', ans:true, why:'ĐÚNG: C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag↓.' },
        { t:'Thủy phân saccharose thu được hai phân tử đường glucose giống hệt nhau.', ans:false, why:'SAI: Thủy phân saccharose thu được 1 phân tử glucose và 1 phân tử fructose (khác cấu tạo, fructose ngọt hơn).' }
      ]
    },
    {
      id:'ktf-sinh1', branch:'sinh', topic:'sinh-ct',
      stem:'Nhận định về Tái bản DNA và Phiên mã tạo mRNA:',
      items:[
        { t:'Kết thúc 1 lần tái bản, từ 1 phân tử DNA mẹ tạo ra 2 phân tử DNA con giống hệt nhau và giống mẹ.', ans:true, why:'ĐÚNG: Đảm bảo truyền đạt ổn định thông tin di truyền qua các thế hệ tế bào.' },
        { t:'Enzyme RNA polymerase tổng hợp phân tử mRNA theo chiều 5’ → 3’ dựa trên mạch khuôn 3’ → 5’ của gene.', ans:true, why:'ĐÚNG: Đúng nguyên tắc chiều tổng hợp của RNA polymerase.' },
        { t:'Trong quá trình tái bản DNA, nucleotide loại A của môi trường bắt cặp bổ sung với U trên mạch khuôn.', ans:false, why:'SAI: Tái bản DNA không có U; A bắt cặp với T (U chỉ có trong phiên mã tổng hợp RNA).' },
        { t:'Giữa hai mạch đơn DNA, các cặp nucleotide liên kết với nhau bằng liên kết cộng hóa trị A=T và G≡C.', ans:false, why:'SAI: Giữa 2 mạch đơn liên kết bằng LIÊN KẾT HYDROGEN (liên kết cộng hóa trị là giữa các nucleotide trên cùng 1 mạch).' }
      ]
    },
    {
      id:'ktf-sinh2', branch:'sinh', topic:'sinh-ct',
      stem:'Nhận định về Mã di truyền, Dịch mã và Đột biến gene:',
      items:[
        { t:'Từ 4 loại ribonucleotide (A, U, G, C) tạo ra 64 mã bộ ba (codon), trong đó có 61 codon mã hóa amino acid.', ans:true, why:'ĐÚNG: 4³ = 64 codon; 61 mã hóa 20 amino acid + 3 codon kết thúc (UAA, UAG, UGA).' },
        { t:'Codon AUG là bộ ba mở đầu dịch mã, mã hóa amino acid methionine (Met).', ans:true, why:'ĐÚNG: Theo mục C.I.2 trang 9 đề cương.' },
        { t:'Mọi đột biến mất hoặc thêm 1 cặp nucleotide chỉ làm thay đổi tối đa 1 amino acid duy nhất.', ans:false, why:'SAI: Mất/thêm 1 cặp nucleotide làm dịch khung đọc mã từ vị trí đột biến trở về sau, ảnh hưởng rất nhiều amino acid.' },
        { t:'Tất cả các đột biến gene đều gây hại nên không có vai trò gì cho tiến hóa.', ans:false, why:'SAI: Đa số lặn và có hại cho thể đột biến nhưng một số đột biến có lợi hoặc trung tính tạo nguồn allele phong phú cho đa dạng sinh học.' }
      ]
    }
  ],

  short:[
    { id:'ks1', branch:'ly', topic:'ly-ct', q:'[Lý TL 1a] Lực kéo 500 N làm vật chuyển động đều lên dốc trong 4 phút với tốc độ 6 m/s. Công do lực sinh ra bằng bao nhiêu Jun (J)?', ans:720000, tol:0, round:0, unit:'J', steps:['Đổi 4 phút = 240 s','s = v·t = 6 × 240 = 1440 m','A = F·s = 500 × 1440 = 720 000 J'] },
    { id:'ks2', branch:'ly', topic:'ly-ct', q:'[Lý TL 1c₂] Nếu vẫn giữ lực kéo 500 N nhưng kéo vật lên dốc với tốc độ đều 8 m/s thì công suất trong trường hợp này là bao nhiêu W?', ans:4000, tol:0, round:0, unit:'W', steps:['P = F·v = 500 × 8 = 4000 W (hoặc A/t₂ = 720000/180 = 4000 W)'] },
    { id:'ks3', branch:'ly', topic:'ly-ct', q:'[Lý TL 2a] Lực kéo động cơ 9 000 N kéo xe đi quãng đường 5 km trong 6 phút. Công động cơ thực hiện được bằng bao nhiêu Megajun (MJ)?', ans:45, tol:0, round:0, unit:'MJ', steps:['Đổi s = 5 km = 5 000 m','A = 9000 × 5000 = 45 000 000 J = 45 MJ'] },
    { id:'ks4', branch:'ly', topic:'ly-ct', q:'[Lý TL 2b] Công suất của động cơ xe trong bài trên (45 000 000 J trong 6 phút) bằng bao nhiêu W?', ans:125000, tol:0, round:0, unit:'W', steps:['Đổi t = 6 phút = 360 s','P = A / t = 45 000 000 / 360 = 125 000 W'] },
    { id:'ks5', branch:'ly', topic:'ly-ct', q:'[Lý TL 3a] Chiếu tia sáng từ thủy tinh (n = 1,5) ra không khí (n = 1) với góc tới i = 30°. Góc khúc xạ r xấp xỉ bao nhiêu độ (làm tròn 1 chữ số thập phân)?', ans:48.6, tol:0.1, round:1, unit:'độ (°)', steps:['1,5·sin30° = 1·sin r ⇒ sin r = 0,75','r = arcsin(0,75) ≈ 48,59° ≈ 48,6°'] },
    { id:'ks6', branch:'ly', topic:'ly-ct', q:'[Lý TL 3b] Trong trường hợp tia sáng đi từ thủy tinh (n = 1,5) ra không khí, góc tới i để tia khúc xạ nằm sát mặt phân cách (r = 90°) xấp xỉ bao nhiêu độ (làm tròn 1 chữ số thập phân)?', ans:41.8, tol:0.1, round:1, unit:'độ (°)', steps:['1,5·sin i = 1·sin90° ⇒ sin i = 1/1,5 = 2/3','i = arcsin(2/3) ≈ 41,81° ≈ 41,8°'] },
    { id:'ks7', branch:'ly', topic:'de-mau', q:'[Đề mẫu 18.1] Chiếu tia sáng từ nước (n = 4/3) vào thủy tinh (n = 1,5), thu được góc khúc xạ r = 30°. Tính góc tới i (độ, làm tròn đến hàng phần trăm).', ans:34.23, tol:0.02, round:2, unit:'độ (°)', steps:['(4/3)·sin i = 1,5·sin30° = 0,75','sin i = 0,75 × 3 / 4 = 9/16 = 0,5625','i = arcsin(0,5625) ≈ 34,2289° → 34,23°'] },
    { id:'ks8', branch:'ly', topic:'de-mau', q:'[Đề mẫu 18.2] Học sinh kéo xe bằng lực 50 N đi thẳng đều quãng đường 20 m theo đúng hướng lực kéo. Công thực hiện bằng bao nhiêu J?', ans:1000, tol:0, round:0, unit:'J', steps:['A = F·s = 50 × 20 = 1000 J'] },
    { id:'ks9', branch:'hoa', topic:'hoa-ct', q:'[Hóa Câu 13] Lên men hoàn toàn 18 gam glucose (M = 180) có xúc tác enzyme thu được bao nhiêu gam ethylic alcohol C₂H₅OH (M = 46)?', ans:9.2, tol:0.05, round:1, unit:'gam', steps:['n(glucose) = 18/180 = 0,1 mol','n(C₂H₅OH) = 2 × 0,1 = 0,2 mol','m = 0,2 × 46 = 9,2 gam'] },
    { id:'ks10', branch:'sinh', topic:'de-mau', q:'[Đề mẫu 20.1] Từ 4 loại ribonucleotide (A, U, G, C) hình thành được tất cả bao nhiêu loại codon (mã bộ ba)?', ans:64, tol:0, round:0, unit:'codon', steps:['Mỗi codon gồm 3 ribonucleotide ⇒ 4³ = 64 codon'] }
  ],

  essays:[
    {
      id:'ke-ly1', branch:'ly', topic:'ly-ct',
      q:'[Vật lí · Câu 1] Lực kéo F = 500 N kéo vật chuyển động đều lên dốc trong 4 phút với tốc độ 6 m/s. a) Tính công lực sinh ra. b) Giữ nguyên lực kéo, đi hết đoạn đường cũ với tốc độ 8 m/s thì công bằng bao nhiêu? c) Tính công suất hai trường hợp.',
      ideas:[
        { t:'Đổi t₁ = 4 phút = 240 s; tính quãng đường s = 6 × 240 = 1440 m', kw:['240','1440'] },
        { t:'Câu a: Tính đúng A₁ = 500 × 1440 = 720 000 J', kw:['720000','720 000','720.000'] },
        { t:'Câu b: Công không đổi vẫn bằng 720 000 J (vì F và s không đổi)', kw:['720000','720 000','khong doi'] },
        { t:'Câu c: P₁ = 3000 W và P₂ = 4000 W', kw:['3000','4000'] }
      ],
      model:[
        { p:'[[a)]] t₁ = 4 phút = 240 s ⇒ s = v₁·t₁ = 6 × 240 = [[1 440 m]]. Công lực kéo: A₁ = F·s = 500 × 1 440 = [[720 000 J]].' },
        { p:'[[b)]] Vì vẫn giữ nguyên lực kéo F = 500 N trên cùng quãng đường s = 1 440 m nên công của lực thực hiện [[không thay đổi, vẫn bằng 720 000 J]] (công không phụ thuộc tốc độ hay thời gian).' },
        { p:'[[c)]] Công suất TH1: P₁ = A₁/t₁ = 720 000/240 = [[3 000 W]]. TH2: P₂ = F·v₂ = 500 × 8 = [[4 000 W]] (thời gian đi hết dốc t₂ = 1440/8 = 180 s).' }
      ]
    },
    {
      id:'ke-ly2', branch:'ly', topic:'ly-ct',
      q:'[Vật lí · Câu 2] Dưới tác dụng của lực kéo động cơ F = 9 000 N, xe chuyển động đều lên dốc trong 6 phút, quãng đường s = 5 km. a) Tính công động cơ. b) Xác định công suất động cơ.',
      ideas:[
        { t:'Đổi đơn vị: s = 5 km = 5000 m; t = 6 phút = 360 s', kw:['5000','360'] },
        { t:'Câu a: A = F·s = 9000 × 5000 = 45 000 000 J (= 45 MJ)', kw:['45000000','45 000 000','45 mj'] },
        { t:'Câu b: P = A/t = 45 000 000 / 360 = 125 000 W (= 125 kW)', kw:['125000','125 000','125 kw'] }
      ],
      model:[
        { p:'Đổi s = 5 km = 5 000 m; t = 6 phút = 360 s.' },
        { p:'[[a)]] Công của động cơ: A = F·s = 9 000 × 5 000 = [[45 000 000 J]] (= 45 MJ).' },
        { p:'[[b)]] Công suất của động cơ: P = A/t = 45 000 000 / 360 = [[125 000 W]] (= 125 kW).' }
      ]
    },
    {
      id:'ke-ly3', branch:'ly', topic:'ly-ct',
      q:'[Vật lí · Câu 3 & 4] Câu 3: Tia sáng đi từ thủy tinh (n = 1,5) ra không khí: a) Tính góc khúc xạ khi i = 30°; b) Tính góc tới để tia khúc xạ nằm sát mặt phân cách. Câu 4: Tia sáng từ không khí vào nước (n = 4/3, i = 30°, c = 3·10⁸ m/s): Tính v và r.',
      ideas:[
        { t:'Câu 3a: sin r = 1,5 × sin30° = 0,75 ⇒ r ≈ 48,6° (48,59°)', kw:['0,75','48,6','48.6','48,59'] },
        { t:'Câu 3b: r = 90° ⇒ sin i = 1/1,5 ⇒ i ≈ 41,8° (41,81°)', kw:['90','41,8','41.8'] },
        { t:'Câu 4a: v = c/n = 3.10⁸ / (4/3) = 2,25·10⁸ m/s', kw:['2,25','2.25'] },
        { t:'Câu 4b: sin r = 3/8 = 0,375 ⇒ r ≈ 22° (22,02°)', kw:['3/8','0,375','22'] }
      ],
      model:[
        { p:'[[Câu 3:]] a) Áp dụng n₁·sin i = n₂·sin r ⇔ 1,5·sin 30° = 1·sin r ⇒ sin r = 0,75 ⇒ [[r ≈ 48,6°]].' },
        { p:'b) Tia khúc xạ nằm sát mặt phân cách (r = 90°): 1,5·sin i = 1·sin 90° = 1 ⇒ sin i = 2/3 ⇒ [[i ≈ 41,8°]].' },
        { p:'[[Câu 4:]] a) v = c/n = 3·10⁸ / (4/3) = [[2,25·10⁸ m/s]].' },
        { p:'b) 1·sin 30° = (4/3)·sin r ⇒ sin r = 3/8 ⇒ [[r ≈ 22°]] (chính xác 22,02°).' }
      ]
    },
    {
      id:'ke-hoa1', branch:'hoa', topic:'hoa-ct',
      q:'[Hóa học · Câu 1] Viết PTHH xảy ra và ghi rõ điều kiện phản ứng (nếu có): a) Lên men giấm từ C₂H₅OH; b) CH₃COOH + O₂, + C₂H₅OH; c) CH₃COOH + Mg, CuO, NaOH, CaCO₃; d) Xà phòng hóa chất béo; e) Tráng bạc glucose; f) Lên men rượu glucose; g) Thủy phân saccharose.',
      ideas:[
        { t:'a) C₂H₅OH + O₂ → CH₃COOH + H₂O (Men giấm)', kw:['c2h5oh','ch3cooh','men giam'] },
        { t:'b) Đốt cháy (+ 2O₂ → 2CO₂ + 2H₂O) và Ester hóa (+ C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O, H₂SO₄ đặc, t°)', kw:['ch3cooc2h5','h2so4'] },
        { t:'c) Phản ứng tính acid với Mg (tạo H₂), CuO, NaOH, CaCO₃ (tạo CO₂)', kw:['ch3coo','co2','h2'] },
        { t:'d–g) Xà phòng hóa (+3NaOH), Tráng bạc (+Ag₂O, NH₃, t° → 2Ag), Lên men (→ 2C₂H₅OH + 2CO₂), Thủy phân (→ glucose + fructose)', kw:['rconna','rcoona','2ag','fructose'] }
      ],
      model:[
        { ul:[
          'a) [[CH₃CH₂OH + O₂ → CH₃COOH + H₂O]] (Men giấm)',
          'b) [[CH₃COOH + 2O₂ → 2CO₂ + 2H₂O]] (t°) · [[CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O]] (H₂SO₄ đặc, t°)',
          'c) [[2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂↑]]; [[2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O]]; [[CH₃COOH + NaOH → CH₃COONa + H₂O]]; [[2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O]]',
          'd) [[(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃]] (t°)',
          'e) [[C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag↓]] (dd AgNO₃/NH₃, t°)',
          'f) [[C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑]] (enzyme)',
          'g) [[C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)]] (acid hoặc enzyme)'
        ] }
      ]
    },
    {
      id:'ke-hoa2', branch:'hoa', topic:'hoa-ct',
      q:'[Hóa học · Câu 2 & 3] Câu 2: Mô tả hiện tượng, giải thích và kết luận thí nghiệm với CH₃COOH: a) quỳ tím; b) CaCO₃; c) Mg; d) NaOH có phenolphthalein. Câu 3: Nêu CTPT, CTCT thu gọn, tính chất vật lí, giấm ăn (2%–5%) và ứng dụng của acetic acid.',
      ideas:[
        { t:'Câu 2a: Quỳ tím chuyển sang màu đỏ (tính acid)', kw:['quy tim','do'] },
        { t:'Câu 2b–c: Bột đá vôi tan dần sủi bọt khí CO₂; Mg tan dần sủi bọt khí H₂', kw:['bot khi','co2','h2'] },
        { t:'Câu 2d: Dung dịch NaOH có phenolphthalein nhạt màu hồng rồi mất màu (trung hòa)', kw:['mat mau','hong','trung hoa'] },
        { t:'Câu 3: C₂H₄O₂ / CH₃COOH, nhóm –COOH, giấm 2–5%, sôi 118 °C, lỏng không màu chua', kw:['cooh','118','2%'] }
      ],
      model:[
        { ul:[
          '[[2a)]] Quỳ tím chuyển sang [[đỏ]] (dung dịch có tính acid).',
          '[[2b)]] Đá vôi (CaCO₃) tan dần, có [[bọt khí không màu CO₂]] thoát ra.',
          '[[2c)]] Mẩu Mg tan dần, có [[bọt khí không màu H₂]] thoát ra.',
          '[[2d)]] Màu [[hồng nhạt dần rồi mất màu]] do acetic acid trung hòa NaOH.',
          '[[Câu 3:]] CTPT C₂H₄O₂, CTCT thu gọn CH₃–COOH (nhóm –COOH gây tính acid); lỏng không màu, chua, sôi 118 °C, tan vô hạn, D = 1,045 g/mL; giấm ăn nồng độ 2%–5%; dùng làm giấm ăn, gia vị, bảo quản, nguyên liệu dược phẩm, phẩm nhuộm, tơ nhân tạo, chất dẻo.'
        ] }
      ]
    },
    {
      id:'ke-hoa45', branch:'hoa', topic:'hoa-ct',
      q:'[Hóa học · Câu 4 & 5] Câu 4: Đề xuất 3 biện pháp sử dụng chất béo hợp lí phòng béo phì, tim mạch. Câu 5: Nguồn giàu saccharose & glucose; vì sao ăn ngọt dễ sâu răng, tác hại lâu dài và 2 ứng dụng của saccharose.',
      ideas:[
        { t:'Câu 4: Hạn chế mỡ động vật no/đồ chiên rán tái sử dụng; ưu tiên dầu thực vật & omega-3; cân đối khẩu phần + vận động', kw:['omega','thuc vat','van dong'] },
        { t:'Câu 5a: Saccharose ở mía, củ cải đường, thốt nốt; Glucose ở trái cây chín (nho), mật ong, máu người (~0,1%)', kw:['mia','nho','mat ong'] },
        { t:'Câu 5b: Vi khuẩn phân hủy đường thừa tạo acid ăn mòn men & ngà răng', kw:['vi khuan','acid','men rang'] },
        { t:'Câu 5c–d: Tích mỡ gây béo phì, tiểu đường, tim mạch; làm chất tạo ngọt và nguyên liệu thực phẩm/dược phẩm', kw:['beo phi','tieu duong','tao ngot'] }
      ],
      model:[
        { ul:[
          '[[Câu 4:]] (1) Hạn chế mỡ động vật trên cạn, ưu tiên dầu thực vật & omega-3; (2) Hạn chế chiên rán nhiệt độ cao, không tái sử dụng dầu chiên nhiều lần; (3) Khẩu phần cân đối năng lượng, giàu chất xơ & tập thể thao đều đặn.',
          '[[Câu 5a–b:]] Saccharose có ở mía, củ cải đường, thốt nốt; Glucose ở trái cây chín (nho), mật ong, máu. Ăn đồ ngọt không chải răng khiến [[vi khuẩn lên men đường sót thành acid]] làm giảm pH miệng, ăn mòn men & ngà răng gây sâu răng.',
          '[[Câu 5c–d:]] Ăn nhiều saccharose dễ gây béo phì, tiểu đường, tim mạch, cao huyết áp, gan nhiễm mỡ. Ứng dụng: chất tạo ngọt đồ uống/bánh kẹo và nguyên liệu công nghiệp thực phẩm, dược phẩm.'
        ] }
      ]
    },
    {
      id:'ke-sinh2', branch:'sinh', topic:'sinh-ct',
      q:'[Sinh học · Câu 2 (theo đáp án chính thức lớp 9)] Cho đoạn mạch 1 của gene A: 5’ …GGCTACATGTACAGTACGACACGGTGA… 3’. a) Viết mạch bổ sung; b) Mạch nào làm khuôn phiên mã? Vì sao? c) Viết trình tự mRNA; d) Xác định chuỗi amino acid (tính từ codon mở đầu AUG; biết UAC: Tyr, AGU: Ser, ACG: Thr, ACA: Thr, CGG: Arg, AUG: Met).',
      ideas:[
        { t:'a) Mạch 2 (3’→5’): 3’ …CCGATGTACATGTCATGCTGTGCCACT… 5’', kw:['ccgatgtacatgtcatgctgtgccact','xxgatgtaxatgtxatgxtgtgxxaxt'] },
        { t:'b) Mạch 2 (chiều 3’→5’) làm khuôn vì enzyme RNA polymerase tổng hợp mRNA chiều 5’→3’', kw:['3’','3\'','rna polymerase','5’'] },
        { t:'c) Trình tự mRNA (5’→3’): 5’ …GGCUACAUGUACAGUACGACACGGUGA… 3’', kw:['ggcuacauguacaguacgacacgguga','ggxuaxauguaxaguaxgaxaxgguga'] },
        { t:'d) Đọc từ codon mở đầu AUG đến kết thúc UGA thu được chuỗi: Met – Tyr – Ser – Thr – Thr – Arg', kw:['met','tyr','ser','thr','arg'] }
      ],
      model:[
        { p:'[[a) Mạch bổ sung (mạch 2):]] 3’ … C C G A T G T A C A T G T C A T G C T G T G C C A C T … 5’ (theo quy ước mới C = Cytosine, trước đây từng ký hiệu X).' },
        { p:'[[b) Mạch khuôn:]] Mạch có chiều [[3’ → 5’]] (mạch 2) vì enzyme RNA polymerase chỉ tổng hợp mRNA theo chiều 5’ → 3’.' },
        { p:'[[c) Trình tự mRNA:]] 5’ … G G C U A C A U G U A C A G U A C G A C A C G G U G A … 3’.' },
        { p:'[[d) Chuỗi amino acid:]] Bắt đầu từ codon mở đầu AUG: AUG (Met) – UAC (Tyr) – AGU (Ser) – ACG (Thr) – ACA (Thr) – CGG (Arg) – UGA (kết thúc). Vậy chuỗi tạo thành là: [[Met – Tyr – Ser – Thr – Thr – Arg]] (UGA là mã kết thúc không mã hóa amino acid).' }
      ]
    },
    {
      id:'ke-sinh13', branch:'sinh', topic:'sinh-ct',
      q:'[Sinh học · Câu 1 & Câu 3] Trình bày ngắn gọn diễn biến tái bản DNA, phiên mã, dịch mã, mã di truyền (64 codon, AUG, UAA/UAG/UGA), 3 dạng đột biến gene và giải thích mối quan hệ Gene → mRNA → Protein → Tính trạng & cơ sở đa dạng tính trạng.',
      ideas:[
        { t:'Tái bản (1 DNA → 2 DNA con, DNA polymerase); Phiên mã (3’→5’ → 5’→3’ mRNA, RNA polymerase); Dịch mã (mRNA → protein)', kw:['dna polymerase','rna polymerase'] },
        { t:'Mã di truyền có 64 codon (61 mã hóa 20 amino acid; mở đầu AUG, kết thúc UAA, UAG, UGA); 3 dạng đột biến: mất, thêm, thay thế 1 cặp nu', kw:['64','aug','mat','them','thay the'] },
        { t:'Gene quy định trình tự nu mRNA → quy định trình tự amino acid của protein → quy định tính trạng (có thể chịu tác động môi trường)', kw:['mrna','protein','tinh trang'] }
      ],
      model:[
        { ul:[
          '[[Tái bản DNA:]] Tạo 2 DNA con giống hệt DNA mẹ (DNA polymerase tổng hợp; gồm mở đầu, kéo dài, kết thúc). [[Phiên mã:]] Tổng hợp mRNA chiều 5’→3’ từ mạch khuôn 3’→5’ (RNA polymerase). [[Dịch mã:]] Tổng hợp chuỗi polypeptide (protein) từ mRNA.',
          '[[Mã di truyền:]] 64 codon từ A, U, G, C; 61 mã hóa 20 amino acid; [[AUG]] mở đầu (Met); [[UAA, UAG, UGA]] kết thúc. Đột biến gene gồm 3 dạng: [[mất, thêm, thay thế]] một cặp nucleotide.',
          '[[Quan hệ & Đa dạng:]] Trình tự nu trên gene → trình tự nu trên mRNA → trình tự amino acid của protein → quy định tính trạng. Các trình tự bộ ba khác nhau hoặc gene đột biến tạo ra nhiều protein khác nhau → hình thành đa dạng tính trạng ở sinh vật.'
        ] }
      ]
    },
    {
      id:'ke-dm1718', branch:'ly', topic:'de-mau',
      q:'[Đề mẫu · Câu 17 & 18] Câu 17: Viết công thức động năng; hai học sinh kéo hai thùng giống quãng đường lực 40 N và 80 N: so sánh công và rút ra nhận xét. Câu 18: 18.1 Chiếu tia sáng từ nước (4/3) vào thủy tinh (1,5) góc khúc xạ r = 30°, tính góc tới i (làm tròn hàng phần trăm). 18.2 Kéo xe lực 50 N đi 20 m tính công.',
      ideas:[
        { t:'17.1: W_đ = ½mv² (W_đ là động năng [J], m khối lượng [kg], v tốc độ [m/s])', kw:['1/2','mv'] },
        { t:'17.2: Công học sinh B gấp đôi học sinh A (A_B = 2A_A); khi quãng đường không đổi, công tỉ lệ thuận với độ lớn lực', kw:['gap doi','ti le thuan'] },
        { t:'18.1: (4/3)sin i = 1,5·sin30° ⇒ sin i = 9/16 = 0,5625 ⇒ i ≈ 34,23°', kw:['34,23','34.23','0,5625'] },
        { t:'18.2: A = F·s = 50 × 20 = 1000 J', kw:['1000'] }
      ],
      model:[
        { ul:[
          '[[17.1:]] W_đ = [[½·m·v²]] (W_đ: động năng [J]; m: khối lượng [kg]; v: tốc độ [m/s]).',
          '[[17.2:]] a) Vì s bằng nhau và F_B = 80 N = 2·F_A (40 N) nên [[công lực kéo của bạn B gấp đôi bạn A]] (A_B = 2·A_A). b) Khi quãng đường dịch chuyển theo hướng lực không đổi, [[công cơ học tỉ lệ thuận với độ lớn của lực]].',
          '[[18.1:]] Áp dụng n₁·sin i = n₂·sin r ⇔ (4/3)·sin i = 1,5·sin 30° = 0,75 ⇒ sin i = 9/16 = 0,5625 ⇒ [[i ≈ 34,23°]].',
          '[[18.2:]] A = F·s = 50 × 20 = [[1 000 J]].'
        ] }
      ]
    },
    {
      id:'ke-dm1920', branch:'hoa', topic:'de-mau',
      fig:FIG_MRNA_20,
      q:'[Đề mẫu · Câu 19 & 20] Câu 19: Viết PT lên men CH₃CH₂OH → CH₃COOH; PT triolein (C₁₇H₃₃COO)₃C₃H₅ + NaOH và thủy phân saccharose; nên ưu tiên chất béo nào & hạn chế vào buổi nào; giải thích tác hại uống trà sữa/nước ngọt có ga hằng ngày & nguồn thay thế. Câu 20: Mã DT & 64 codon; nhận xét sơ đồ mRNA; xác định chuỗi amino acid cây A (AUG-GAA-UUC-GGC-UAA) & giải thích đa dạng tính trạng.',
      ideas:[
        { t:'19.1–19.2: + O₂ (men giấm); triolein + 3NaOH → 3C₁₇H₃₃COONa + C₃H₅(OH)₃ (t°); C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose) (enzyme)', kw:['c17h33coona','fructose','men giam'] },
        { t:'19.3–19.4: Ưu tiên chất béo không no (thực vật/omega-3), hạn chế buổi tối; nước ngọt/trà sữa thừa saccharose gây béo phì/tiểu đường/sâu răng; thay bằng trái cây tươi', kw:['khong no','buoi toi','trai cay'] },
        { t:'20.1–20.2: 64 codon; mã di truyền quy định thành phần, số lượng và trình tự amino acid của protein', kw:['64','trinh tu','amino acid'] },
        { t:'20.3: Cây A cho chuỗi Met – Glu – Phe – Gly (UAA kết thúc); sự đa dạng về trình tự bộ ba mã hóa giữa các gene/allele tạo protein & tính trạng đa dạng', kw:['met','glu','phe','gly'] }
      ],
      model:[
        { ul:[
          '[[19.1:]] CH₃CH₂OH + [[O₂]] → CH₃COOH + H₂O (xúc tác: [[Men giấm]]).',
          '[[19.2:]] a) [[(C₁₇H₃₃COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₃COONa + C₃H₅(OH)₃]] (t°). b) [[C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)]] (enzyme).',
          '[[19.3:]] Ưu tiên [[chất béo không no]] (dầu thực vật, omega-3 từ cá biển) và hạn chế dùng nhiều chất béo vào [[buổi tối]].',
          '[[19.4:]] Nước ngọt có ga & trà sữa chứa lượng đường saccharose lớn dễ tích mỡ gây béo phì, tiểu đường, tim mạch, sâu răng; nên thay bằng [[trái cây tươi ít ngọt]] (như táo, ổi, cam, dâu...) hoặc nước lọc/nước ép nguyên chất không thêm đường.',
          '[[20.1–20.2:]] Có [[64 codon]] từ 4 ribonucleotide. Theo sơ đồ, mã di truyền trên mRNA quy định trực tiếp [[thành phần, số lượng và trình tự sắp xếp các amino acid]] trên chuỗi polypeptide (protein).',
          '[[20.3:]] Trình tự amino acid của cây A (quả đỏ): [[Met – Glu – Phe – Gly]] (AUG mở đầu là Met; UAA kết thúc). Khi không có đột biến mới, sự khác nhau sẵn có về trình tự bộ ba mã hóa giữa các allele/gene khác nhau trong quần thể qua tổ hợp giao tử tạo nên nhiều loại protein khác nhau → quy định nhiều kiểu tính trạng đa dạng (quả đỏ, quả vàng...).'
        ] }
      ]
    }
  ],

  games:{
    sort:[
      {
        id:'ksort-1', branch:'ly', title:'Phân loại Đơn vị: Công / Năng lượng (J) ↔ Công suất (W)',
        bins:[{ id:'A', name:'Đơn vị Đo Công (A)' },{ id:'P', name:'Đơn vị Đo Công suất (P)' }],
        items:[
          { t:'Jun (J) & Kilojun (kJ)', bin:'A' },
          { t:'Oát (W) & Kilôoát (kW)', bin:'P' },
          { t:'Calorie (cal) & Kilocalorie (kcal)', bin:'A' },
          { t:'Mã lực Anh HP (746 W)', bin:'P' },
          { t:'Kilôoát giờ (1 kWh = 3,6 MJ)', bin:'A' },
          { t:'Mã lực Pháp CV (736 W)', bin:'P' },
          { t:'Đơn vị nhiệt Anh BTU (1055 J)', bin:'A' },
          { t:'BTU/h (0,293 W)', bin:'P' }
        ]
      },
      {
        id:'ksort-2', branch:'hoa', title:'Thí nghiệm Acetic acid (CH₃COOH): Chất phản ứng ↔ Không phản ứng',
        bins:[{ id:'Y', name:'Tác dụng được với CH₃COOH' },{ id:'N', name:'Không tác dụng với CH₃COOH' }],
        items:[
          { t:'Kim loại Magnesium (Mg)', bin:'Y' },
          { t:'Kim loại Đồng (Cu)', bin:'N' },
          { t:'Copper(II) oxide (CuO)', bin:'Y' },
          { t:'Kim loại Bạc (Ag)', bin:'N' },
          { t:'Muối Calcium carbonate (CaCO₃)', bin:'Y' },
          { t:'Muối ăn Sodium chloride (NaCl)', bin:'N' },
          { t:'Dung dịch kiềm NaOH', bin:'Y' },
          { t:'Ethylic alcohol C₂H₅OH (H₂SO₄ đ, t°)', bin:'Y' }
        ]
      },
      {
        id:'ksort-3', branch:'hoa', title:'Phân loại Hợp chất hữu cơ: Hydrocarbon ↔ Dẫn xuất ↔ Carbohydrate',
        bins:[{ id:'HC', name:'Hydrocarbon (chỉ C, H)' },{ id:'DX', name:'Dẫn xuất & Acid béo' },{ id:'CB', name:'Carbohydrate Cn(H₂O)m' }],
        items:[
          { t:'Methane (CH₄)', bin:'HC' },
          { t:'Ethylene (C₂H₄)', bin:'HC' },
          { t:'CCl₄ & C₆H₆Cl₆', bin:'DX' },
          { t:'Acetic acid (CH₃COOH)', bin:'DX' },
          { t:'Glucose (C₆H₁₂O₆)', bin:'CB' },
          { t:'Saccharose (C₁₂H₂₂O₁₁)', bin:'CB' },
          { t:'Triolein (C₁₇H₃₃COO)₃C₃H₅', bin:'DX' },
          { t:'Tinh bột & Cellulose (C₆H₁₀O₅)n', bin:'CB' }
        ]
      },
      {
        id:'ksort-4', branch:'sinh', title:'Phân biệt Tái bản DNA ↔ Phiên mã mRNA ↔ Dịch mã Protein',
        bins:[{ id:'TB', name:'Tái bản DNA' },{ id:'PM', name:'Phiên mã (→ mRNA)' },{ id:'DM', name:'Dịch mã (→ Protein)' }],
        items:[
          { t:'Dùng enzyme DNA polymerase', bin:'TB' },
          { t:'Dùng enzyme RNA polymerase', bin:'PM' },
          { t:'Sử dụng A mạch khuôn liên kết với U', bin:'PM' },
          { t:'Sử dụng A mạch khuôn liên kết với T', bin:'TB' },
          { t:'Diễn ra trên Ribosome với các amino acid', bin:'DM' },
          { t:'Đọc các codon từ AUG đến UAA/UAG/UGA', bin:'DM' },
          { t:'Tạo 2 DNA con giống hệt DNA ban đầu', bin:'TB' },
          { t:'Gene (DNA) không tham gia trực tiếp', bin:'DM' }
        ]
      }
    ],
    order:[
      {
        id:'kord-ly', branch:'ly', title:'Sắp xếp trình tự giải bài toán Khúc xạ ánh sáng (Đề mẫu 18.1)',
        steps:[
          'Xác định chiết suất môi trường chứa tia tới n₁ (nước 4/3) và tia khúc xạ n₂ (thủy tinh 1,5)',
          'Viết biểu thức định luật khúc xạ ánh sáng: n₁ · sin i = n₂ · sin r',
          'Thay r = 30°: (4/3) · sin i = 1,5 · sin 30° = 0,75 ⇒ sin i = 9/16 = 0,5625',
          'Bấm hàm arcsin tìm góc tới i ≈ 34,2289° và làm tròn đến hàng phần trăm thành 34,23°'
        ]
      },
      {
        id:'kord-hoa', branch:'hoa', title:'Chuỗi phản ứng lên men & sử dụng Carbohydrate – Acetic acid',
        steps:[
          'Thủy phân Saccharose (C₁₂H₂₂O₁₁ + H₂O) có enzyme tạo Glucose + Fructose',
          'Lên men rượu Glucose (C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂) với xúc tác enzyme',
          'Lên men giấm hiếu khí (C₂H₅OH + O₂ → CH₃COOH + H₂O) tạo Acetic acid',
          'Đun CH₃COOH với C₂H₅OH (H₂SO₄ đặc) thu ester Ethyl acetate có mùi thơm'
        ]
      },
      {
        id:'kord-sinh', branch:'sinh', title:'Quy trình xác định chuỗi Amino acid từ Gene 5’→3’ (Sinh học Câu 2)',
        steps:[
          'Từ mạch 1 (5’→3’) áp dụng nguyên tắc bổ sung A–T, G–C viết mạch khuôn 2 (3’→5’)',
          'Chọn mạch khuôn chiều 3’→5’ để RNA polymerase phiên mã tổng hợp mRNA chiều 5’→3’',
          'Phiên mã bổ sung (A mạch khuôn → U, T → A, G → C, C → G) thu được phân tử mRNA',
          'Tìm codon mở đầu AUG và đọc từng bộ ba đến mã kết thúc UGA để ghép chuỗi Met–Tyr–Ser–Thr–Thr–Arg'
        ]
      }
    ],
    match:[
      {
        id:'kmat-ly', branch:'ly', title:'Ghép Công thức Vật lí & Đại lượng tương ứng',
        pairs:[
          ['Cơ năng trọng trường', 'W = P·h + ½·m·v²'],
          ['Công cơ học', 'A = F · s'],
          ['Công suất theo tốc độ', 'P = A / t = F · v'],
          ['Định luật khúc xạ', 'n₁·sin i = n₂·sin r'],
          ['Chiết suất tuyệt đối', 'n = c / v'],
          ['1 kWh (điện năng)', '3,6 MJ = 3 600 000 J']
        ]
      },
      {
        id:'kmat-hoa', branch:'hoa', title:'Ghép Tên phản ứng Hóa học & Sản phẩm chính',
        pairs:[
          ['CH₃COOH + C₂H₅OH (H₂SO₄ đ, t°)', 'CH₃COOC₂H₅ + H₂O'],
          ['C₂H₅OH + O₂ (Men giấm)', 'CH₃COOH + H₂O'],
          ['(RCOO)₃C₃H₅ + 3NaOH (t°)', '3RCOONa + C₃H₅(OH)₃'],
          ['C₆H₁₂O₆ + Ag₂O (NH₃, t°)', 'C₆H₁₂O₇ + 2Ag↓'],
          ['C₆H₁₂O₆ (enzyme rượu)', '2C₂H₅OH + 2CO₂↑'],
          ['C₁₂H₂₂O₁₁ + H₂O (enzyme)', 'Glucose + Fructose']
        ]
      },
      {
        id:'kmat-sinh', branch:'sinh', title:'Ghép Codon / Khái niệm Sinh học & Ý nghĩa',
        pairs:[
          ['AUG', 'Codon mở đầu (Methionine)'],
          ['UAA, UAG, UGA', '3 codon kết thúc dịch mã'],
          ['mRNA', 'Truyền thông tin từ gene → ribosome'],
          ['64 codon', 'Tổng bộ ba từ A, U, G, C (4³)'],
          ['Hồng cầu hình liềm', 'Thay thế 1 cặp nucleotide'],
          ['Mạch khuôn phiên mã', 'Chiều 3’ → 5’ của gene']
        ]
      }
    ],
    fill:[
      {
        id:'kfill-all', branch:'all', title:'Hoàn chỉnh công thức & phương trình trọng tâm KHTN 9',
        sents:[
          { ref:'Vật lí', text:'Công cơ học A = {0} (chỉ đúng khi vật dịch chuyển theo hướng lực). Theo định luật khúc xạ ánh sáng, chiết suất tuyệt đối n = {1}, trong đó c = 3·10⁸ m/s.', ans:['F·s','c/v'] },
          { ref:'Hóa học', text:'Acetic acid có nhóm chức {0} gây tính acid; lên men giấm từ ethylic alcohol cần môi trường {1}. Thủy phân saccharose thu được glucose và {2}.', ans:['–COOH','hiếu khí','fructose'] },
          { ref:'Sinh học', text:'Enzyme RNA polymerase tổng hợp mRNA chiều 5’→3’ trên mạch khuôn {0}. Mã mở đầu dịch mã là {1}; đột biến {2} một cặp nucleotide gây dịch khung đọc.', ans:['3’→5’','AUG','mất/thêm'] }
        ],
        bank:['F·s','c/v','–COOH','hiếu khí','fructose','3’→5’','AUG','mất/thêm','nhóm –OH','yếm khí']
      }
    ],
    quiz:[]
  }
};
window.KHTN9_FPT.games.quiz = window.KHTN9_FPT.mcq.slice();
})();
