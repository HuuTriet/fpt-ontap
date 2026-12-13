/* =====================================================================
   LTK_KHTN9 — Khoa học tự nhiên 9 · THCS Lý Thường Kiệt · Cuối kì I
   Phủ 100% 3 phân môn theo Đề cương KHTN 9 (2026–2027):
   - I. Vật lí (Bài 1–10 · 3,0 đ: TN 4 câu 1,0đ; TL 2 câu 2,0đ) + Câu 1–6
   - II. Hóa học (Bài 22–Phần I Bài 29 · 4,5 đ: TN 6 câu 1,5đ; TL 3 câu 3,0đ) + Câu 1–14
   - III. Sinh học (Bài 36–41 · 2,5 đ: TN 6 câu 1,5đ; TL 1 câu 1,0đ)
   ===================================================================== */
(function(){

const SVG_LY_H12 = `<svg viewBox="0 0 640 200" width="640" height="200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hình 1 thấu kính phân kì và Hình 2 ảnh ảo cùng chiều lớn hơn vật">
  <rect width="640" height="200" rx="10" fill="#fff"/>
  <!-- Hình 1 -->
  <text x="155" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="#10243A">Hình 1 (Thấu kính phân kì)</text>
  <line x1="25" y1="125" x2="295" y2="125" stroke="#10243A" stroke-width="1.8"/>
  <line x1="205" y1="55" x2="205" y2="178" stroke="#10243A" stroke-width="2.2"/>
  <polyline points="196,47 205,56 214,47" fill="none" stroke="#10243A" stroke-width="2"/>
  <polyline points="196,186 205,177 214,186" fill="none" stroke="#10243A" stroke-width="2"/>
  <circle cx="120" cy="125" r="3" fill="#10243A"/>
  <text x="120" y="143" text-anchor="middle" font-size="12" font-weight="800" fill="#10243A">F</text>
  <text x="196" y="143" text-anchor="end" font-size="12" font-weight="800" fill="#10243A">O</text>
  <line x1="72" y1="125" x2="72" y2="82" stroke="#C0392B" stroke-width="2.4"/>
  <polygon points="72,76 67,86 77,86" fill="#C0392B"/>
  <text x="72" y="143" text-anchor="middle" font-size="12" font-weight="800" fill="#C0392B">A</text>
  <text x="72" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#C0392B">B</text>
  <line x1="320" y1="20" x2="320" y2="185" stroke="#D6E2EF" stroke-width="1.5" stroke-dasharray="4 3"/>
  <!-- Hình 2 -->
  <text x="480" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="#10243A">Hình 2 (Ảnh A'B' và Vật AB)</text>
  <line x1="345" y1="140" x2="615" y2="140" stroke="#10243A" stroke-width="1.8"/>
  <line x1="408" y1="140" x2="408" y2="62" stroke="#008DDE" stroke-width="2.4"/>
  <polygon points="408,56 403,66 413,66" fill="#008DDE"/>
  <text x="408" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#008DDE">A'</text>
  <text x="408" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#008DDE">B'</text>
  <line x1="472" y1="140" x2="472" y2="95" stroke="#C0392B" stroke-width="2.4"/>
  <polygon points="472,89 467,99 477,99" fill="#C0392B"/>
  <text x="472" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#C0392B">A</text>
  <text x="472" y="83" text-anchor="middle" font-size="12" font-weight="800" fill="#C0392B">B</text>
  <text x="548" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#526B84">(Kính đặt bên phải AB)</text>
</svg>`;

const SVG_LY_H2_SOL = `<svg viewBox="0 0 560 220" width="560" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cách dựng quang tâm O và tiêu điểm F ở Hình 2">
  <rect width="560" height="220" rx="10" fill="#fff"/>
  <line x1="25" y1="155" x2="535" y2="155" stroke="#10243A" stroke-width="1.8"/>
  <!-- A'B' tại x=95 (cao 90 -> y=65), AB tại x=180 (cao 45 -> y=110) => BB' cắt trục chính tại O=(265, 155) -->
  <line x1="95" y1="155" x2="95" y2="65" stroke="#008DDE" stroke-width="2.5" stroke-dasharray="4 3"/>
  <polygon points="95,58 90,68 100,68" fill="#008DDE"/>
  <text x="95" y="172" text-anchor="middle" font-size="12" font-weight="800" fill="#008DDE">A'</text>
  <text x="95" y="52" text-anchor="middle" font-size="12" font-weight="800" fill="#008DDE">B'</text>
  <line x1="180" y1="155" x2="180" y2="110" stroke="#C0392B" stroke-width="2.5"/>
  <polygon points="180,104 175,114 185,114" fill="#C0392B"/>
  <text x="180" y="172" text-anchor="middle" font-size="12" font-weight="800" fill="#C0392B">A</text>
  <text x="180" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="#C0392B">B</text>
  <!-- Thấu kính hội tụ tại O=265 -->
  <line x1="265" y1="45" x2="265" y2="195" stroke="#10243A" stroke-width="2.4"/>
  <polyline points="258,53 265,44 272,53" fill="none" stroke="#10243A" stroke-width="2"/>
  <polyline points="258,187 265,196 272,187" fill="none" stroke="#10243A" stroke-width="2"/>
  <text x="275" y="172" font-size="12" font-weight="800" fill="#10243A">O</text>
  <!-- Tia 1: B'B kéo dài qua O -->
  <line x1="95" y1="65" x2="180" y2="110" stroke="#E67E22" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="180" y1="110" x2="345" y2="197" stroke="#E67E22" stroke-width="2"/>
  <!-- Tia 2: B->I (x=265, y=110); nối B'(95,65)->I(265,110) cắt trục chính y=155 tại F'=435! -->
  <line x1="180" y1="110" x2="265" y2="110" stroke="#1E9E5A" stroke-width="2"/>
  <text x="274" y="106" font-size="11.5" font-weight="800" fill="#1E9E5A">I</text>
  <line x1="95" y1="65" x2="265" y2="110" stroke="#1E9E5A" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="265" y1="110" x2="480" y2="167" stroke="#1E9E5A" stroke-width="2"/>
  <circle cx="435" cy="155" r="3.5" fill="#1E9E5A"/><text x="435" y="172" text-anchor="middle" font-size="12" font-weight="800" fill="#1E9E5A">F'</text>
  <circle cx="95" cy="155" r="3" fill="#1E9E5A"/><text x="80" y="172" text-anchor="end" font-size="11.5" font-weight="800" fill="#1E9E5A">F</text>
  <text x="280" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#10243A">Cách dựng: B'B ∩ Δ = O · BI // Δ → B'I ∩ Δ = F' · Lấy F đối xứng F' qua O</text>
</svg>`;

const SVG_SH_REL = `<svg viewBox="0 0 600 115" width="600" height="115" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ mối quan hệ DNA -> mRNA -> Protein -> Tính trạng">
  <rect width="600" height="115" rx="10" fill="#fff"/>
  <rect x="16" y="28" width="110" height="54" rx="8" fill="#E8F4FD" stroke="#0651A0" stroke-width="2"/>
  <text x="71" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="#0651A0">Gene (DNA)</text>
  <text x="71" y="70" text-anchor="middle" font-size="10.5" font-weight="600" fill="#3D5872">Trình tự nu</text>
  <line x1="128" y1="55" x2="164" y2="55" stroke="#10243A" stroke-width="2.2"/><polygon points="162,50 172,55 162,60" fill="#10243A"/>
  <text x="148" y="43" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B83227">Phiên mã</text>
  <rect x="174" y="28" width="106" height="54" rx="8" fill="#FFF3E0" stroke="#D35400" stroke-width="2"/>
  <text x="227" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="#D35400">mRNA</text>
  <text x="227" y="70" text-anchor="middle" font-size="10.5" font-weight="600" fill="#3D5872">Mã bộ ba codon</text>
  <line x1="282" y1="55" x2="318" y2="55" stroke="#10243A" stroke-width="2.2"/><polygon points="316,50 326,55 316,60" fill="#10243A"/>
  <text x="302" y="43" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1E9E5A">Dịch mã</text>
  <rect x="328" y="28" width="112" height="54" rx="8" fill="#E9F7EF" stroke="#1E9E5A" stroke-width="2"/>
  <text x="384" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="#1E9E5A">Protein</text>
  <text x="384" y="70" text-anchor="middle" font-size="10.5" font-weight="600" fill="#3D5872">Chuỗi amino acid</text>
  <line x1="442" y1="55" x2="476" y2="55" stroke="#10243A" stroke-width="2.2"/><polygon points="474,50 484,55 474,60" fill="#10243A"/>
  <rect x="486" y="28" width="98" height="54" rx="8" fill="#F4ECF7" stroke="#7A4FD8" stroke-width="2"/>
  <text x="535" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="#7A4FD8">Tính trạng</text>
  <text x="535" y="70" text-anchor="middle" font-size="10.5" font-weight="600" fill="#3D5872">Biểu hiện kiểu hình</text>
</svg>`;

window.LTK_KHTN9 = {
  meta:{ code:'KHTN9', title:'Khoa học tự nhiên 9', school:'THCS Lý Thường Kiệt', grade:9, term:'CKI', year:'2026–2027' },
  topics:[
    { id:'ly-co', branch:'ly', lesson:'Vật lí · Bài 1–4', name:'Dụng cụ, Cơ năng, Công & Công suất', color:'#0B7285' },
    { id:'ly-quang', branch:'ly', lesson:'Vật lí · Bài 5–10', name:'Khúc xạ, Tán sắc, Màu sắc & Thấu kính', color:'#0651A0' },
    { id:'hoa-hc', branch:'hoa', lesson:'Hóa học · Bài 22–25', name:'Hợp chất hữu cơ, Nhiên liệu & Dầu mỏ', color:'#D35400' },
    { id:'hoa-nhom', branch:'hoa', lesson:'Hóa học · Bài 26–29', name:'Ethylic alcohol, Acetic acid, Lipid & Carbohydrate', color:'#C0392B' },
    { id:'sinh-dt', branch:'sinh', lesson:'Sinh học · Bài 36–41', name:'Gene, DNA, RNA, Dịch mã & Đột biến gene', color:'#2B8A3E' }
  ],

  notes:[
    /* ---------- I. PHÂN MÔN VẬT LÍ (Bài 1–10 · 3,0 điểm) ---------- */
    {
      id:'n-ly1', branch:'ly', topic:'ly-co', src:'tl',
      title:'Vật lí (Mục 1–4). Dụng cụ · Động năng · Thế năng · Đơn vị Công & Công suất',
      blocks:[
        { h:'1. Một số dụng cụ & hóa chất thường dùng trong KHTN 9 (Bài 1)' },
        { ul:[
          'Dụng cụ quang học: [[lăng kính]] (tán sắc ánh sáng), [[thấu kính hội tụ]], [[thấu kính phân kì]], bản bán trụ, nguồn sáng, màn chắn, kính lúp.',
          'Dụng cụ đo điện & thực hành: đồng hồ đo điện đa năng, biến thế nguồn, công tắc, dây nối.',
          'Dụng cụ & hóa chất thông thường: ống nghiệm, bình tam giác, cốc chia độ, ống hút nhỏ giọt, lưới tản nhiệt, đèn cồn; giấy quỳ tím, ethylic alcohol, acetic acid, glucose… (luôn tuân thủ nội quy an toàn phòng thí nghiệm).'
        ] },
        { h:'2. Biểu thức Động năng và Thế năng (Bài 2–3)' },
        { kv:[
          ['Động năng (Wđ)','[[Wđ = ½ · m · v²]] (Đơn vị: Jun — J; m là khối lượng tính bằng [[kg]]; v là tốc độ tính bằng [[m/s]]).'],
          ['Thế năng gần mặt đất (Wt)','[[Wt = P · h = 10 · m · h]] (với P = 10·m là trọng lượng ([[N]]), h là độ cao so với mốc thế năng ([[m]]); Wt tính bằng [[J]]).']
        ] },
        { note:'Khi bỏ qua lực cản, cơ năng của vật bảo toàn: [[W = Wđ + Wt = ½mv² + Ph = hằng số]].' },
        { h:'3. Đơn vị đo Công và Công suất (Bài 4)' },
        { table:{
          head:['Đại lượng & Công thức','Đơn vị chuẩn SI','Các đơn vị thông dụng khác & quy đổi'],
          rows:[
            ['Công cơ học\n[[A = F · s]]','[[Jun (J)]]\n(1 J = 1 N·m)','[[kJ]] (1 kJ = 1000 J) · [[MJ]] (1 MJ = 10⁶ J) · [[calo (cal)]] (1 cal = 4,186 J) · [[kWh]] (1 kWh = 3 600 000 J) · BTU'],
            ['Công suất\n[[P = A / t = F · v]]','[[Oát (W)]]\n(1 W = 1 J/s)','[[kW]] (1 kW = 1000 W) · [[MW]] (1 MW = 1000 kW) · Mã lực Anh [[HP]] (1 HP ≈ 746 W) · Mã lực Pháp [[CV]] (1 CV ≈ 736 W)']
          ]
        } }
      ]
    },
    {
      id:'n-ly2', branch:'ly', topic:'ly-quang', src:'tl',
      title:'Vật lí (Mục 5–7). Chiết suất · Tán sắc ánh sáng · Màu sắc vật',
      blocks:[
        { h:'1. Chiết suất & Khúc xạ ánh sáng (Bài 5–6)' },
        { ul:[
          '[[Chiết suất]] (n) của một môi trường trong suốt bằng tỉ số giữa tốc độ ánh sáng trong chân không / không khí (c ≈ [[3 × 10⁸ m/s]]) và tốc độ ánh sáng trong môi trường đó (v): [[n = c / v]] (với n ≥ 1; chân không n = 1, không khí ≈ 1, nước ≈ 4/3, thủy tinh ≈ 1,5).',
          'Định luật khúc xạ: Tia khúc xạ nằm trong mặt phẳng tới ở bên kia pháp tuyến; [[n₁ · sin i = n₂ · sin r]].'
        ] },
        { h:'2. Giải thích định tính sự tán sắc ánh sáng Mặt Trời qua lăng kính (Bài 7)' },
        { p:'Ánh sáng Mặt Trời là [[ánh sáng trắng]] gồm vô số ánh sáng màu đơn sắc từ đỏ đến tím (7 màu cơ bản: [[đỏ, cam, vàng, lục, lam, chàm, tím]]). Khi truyền qua lăng kính, do [[chiết suất]] của thủy tinh làm lăng kính đối với mỗi ánh sáng màu khác nhau là khác nhau (nhỏ nhất với ánh sáng [[đỏ]] nên lệch ít nhất; lớn nhất với ánh sáng [[tím]] nên lệch nhiều nhất) → chùm tia ló bị tách ra thành dải màu cầu vồng liên tục.' },
        { h:'3. Vận dụng giải thích màu sắc của vật (Bài 7)' },
        { ul:[
          'Dưới ánh sáng trắng: Vật có màu nào thì [[tán xạ tốt ánh sáng màu đó]] và [[hấp thụ hầu hết]] các ánh sáng màu khác.',
          'Vật màu [[trắng]] có khả năng tán xạ tốt hầu hết mọi ánh sáng màu chiếu tới nó → chiếu đơn sắc xanh lam sẽ thấy màu xanh lam.',
          'Vật màu [[đen]] hấp thụ hầu hết các ánh sáng màu và hầu như không tán xạ ánh sáng màu nào.',
          'Áo [[đỏ]] khi bị chiếu duy nhất ánh sáng đơn sắc màu xanh lam sẽ hấp thụ toàn bộ tia xanh lam → khán giả thấy áo có màu [[đen]].'
        ] }
      ]
    },
    {
      id:'n-ly3', branch:'ly', topic:'ly-quang', src:'tl',
      title:'Vật lí (Mục 6–9). Kính lúp & Sơ đồ tỉ lệ giải bài tập Thấu kính (Bài 8–10)',
      blocks:[
        { h:'1. Cấu tạo và cách sử dụng Kính lúp (Bài 10)' },
        { ul:[
          'Cấu tạo: Là một [[thấu kính hội tụ]] có tiêu cự ngắn ([[f < 25 cm]]), được bảo vệ bằng khung nhựa/kim loại và có tay cầm. Trên vành kính thường ghi số bội giác [[G = 25 / f]] (vd: 3×, 5×).',
          'Cách sử dụng: Đặt vật cần quan sát [[trong khoảng tiêu cự]] ([[d < f]]), đặt mắt nhìn qua kính sẽ quan sát thấy [[ảnh ảo cùng chiều, lớn hơn vật]]. Điều chỉnh khoảng cách vật–kính (vẫn giữ d < f) để ảnh rõ nét nhất.'
        ] },
        { h:'2. Quy tắc dựng ảnh qua Thấu kính & Cách giải bài toán hình học (Bài 8–9)' },
        { table:{
          head:['Loại kính','Tính chất tia sáng đặc biệt','Đặc điểm ảnh A’B’','Tam giác đồng dạng'],
          rows:[
            ['Thấu kính hội tụ\n(d > f → ảnh thật)','1. Qua O truyền thẳng.\n2. Song song Δ → tia ló qua [[F’]].\n3. Qua F → tia ló song song Δ.',['d > 2f: thật, ngược chiều, [[nhỏ hơn vật]].','f < d < 2f: thật, ngược chiều, [[lớn hơn vật]].','d < f: [[ảnh ảo, cùng chiều, lớn hơn vật]].'],'ΔOAB ~ ΔOA’B’ ⇒ [[h/h’ = d/d’]]\nΔF’OI ~ ΔF’A’B’ ⇒ [[h/h’ = f/(d’−f)]]'],
            ['Thấu kính phân kì\n(mọi vị trí vật)','1. Qua O truyền thẳng.\n2. Song song Δ → tia ló có [[đường kéo dài qua F]].','Mọi vị trí vật thật luôn cho [[ảnh ảo, cùng chiều, nhỏ hơn vật]], nằm trong khoảng OF.','ΔOAB ~ ΔOA’B’ ⇒ [[h/h’ = d/d’]]\nΔFOI ~ ΔFA’B’ ⇒ [[h/h’ = f/(f−d’)]]']
          ]
        } },
        { svg: SVG_LY_H12 }
      ]
    },

    /* ---------- II. PHÂN MÔN HÓA HỌC (Bài 22 – Phần I Bài 29 · 4,5 điểm) ---------- */
    {
      id:'n-hoa1', branch:'hoa', topic:'hoa-hc', src:'tl',
      title:'Hóa học (Mục 1, 2, 6). Công thức cấu tạo HCHC · Nhiên liệu · Dầu mỏ',
      blocks:[
        { h:'1. Công thức phân tử, công thức cấu tạo & đặc điểm hợp chất hữu cơ (Bài 22)' },
        { ul:[
          '[[Công thức phân tử (CTPT)]] cho biết thành phần nguyên tố và số lượng nguyên tử mỗi nguyên tố trong phân tử.',
          '[[Công thức cấu tạo (CTCT)]] biểu diễn đầy đủ thứ tự và cách thức liên kết giữa các nguyên tử trong phân tử.',
          'Đặc điểm cấu tạo HCHC: Trong hợp chất hữu cơ, [[carbon luôn có hóa trị IV]], hydrogen hóa trị I, oxygen hóa trị II, nitrogen hóa trị III, chlorine hóa trị I; các nguyên tử C liên kết trực tiếp với nhau tạo thành [[mạch hở (thẳng, nhánh) hoặc mạch vòng]]. Thứ tự liên kết khác nhau tạo các chất khác nhau (vd C₂H₆O có ethanol CH₃–CH₂–OH và dimethyl ether CH₃–O–CH₃).'
        ] },
        { h:'2. Nhiên liệu & Khai thác – Chế biến Dầu mỏ, Khí thiên nhiên' },
        { ul:[
          '[[Nhiên liệu]] là những chất cháy được, khi cháy tỏa nhiều nhiệt (dùng trong đời sống và công nghiệp). Ba dạng phổ biến: [[rắn]] (than đá, củi, gỗ), [[lỏng]] (xăng, dầu hỏa, dầu diesel, cồn), [[khí]] (khí thiên nhiên, khí mỏ dầu, biogas, khí hóa lỏng LPG).',
          'Mỏ dầu dưới lòng đất / đáy biển gồm 3 lớp từ trên xuống: [[lớp khí mỏ dầu]] → [[lớp dầu lỏng]] → [[lớp nước mặn]] (KHÔNG có lớp than bùn).',
          'Khí thiên nhiên và khí mỏ dầu đều có thành phần chính là khí [[methane (CH₄)]].',
          'Chưng cất phân đoạn dầu mỏ thu được: khí hóa lỏng (LPG), xăng (nhiên liệu ô tô, xe máy), dầu hỏa, dầu diesel, dầu nhờn, nhựa đường (KHÔNG có sáp ong). Ứng dụng: vừa làm nhiên liệu, vừa làm nguyên liệu quý cho công nghiệp hóa dầu (nhựa, tơ tổng hợp, dược phẩm).'
        ] }
      ]
    },
    {
      id:'n-hoa2', branch:'hoa', topic:'hoa-nhom', src:'tl',
      title:'Hóa học (Mục 3–5, 7). Lipid & Chất béo · Glucose & Saccharose',
      blocks:[
        { h:'1. Lipid và Chất béo' },
        { ul:[
          '[[Lipid]] là những hợp chất hữu cơ có trong tế bào sống, không tan trong nước nhưng tan trong dung môi hữu cơ (xăng, dầu hỏa, benzene…).',
          '[[Chất béo]] là các [[triester của glycerol và acid béo]] (chứa 3 nhóm –COO–), công thức tổng quát của chất béo đơn giản là [[(R–COO)₃C₃H₅]].',
          'Trạng thái thiên nhiên: ở nhiệt độ thường, [[dầu thực vật]] thường ở thể [[lỏng]], [[mỡ động vật]] thường ở thể [[rắn]], không tan và nhẹ hơn nước.',
          'Tính chất hóa học (Phản ứng xà phòng hóa): [[(R–COO)₃C₃H₅ + 3NaOH → 3R–COONa + C₃H₅(OH)₃]] (t°).',
          'Ứng dụng: cung cấp và dự trữ năng lượng cho cơ thể, dung môi hòa tan vitamin tan trong dầu (A, D, E, K), nguyên liệu sản xuất xà phòng, glycerol, thực phẩm và nhiên liệu sinh học.'
        ] },
        { h:'2. Carbohydrate: Glucose và Saccharose' },
        { table:{
          head:['Tiêu chí','Glucose (C₆H₁₂O₆, M = 180)','Saccharose (C₁₂H₂₂O₁₁, M = 342)'],
          rows:[
            ['Nhóm chất','Thuộc nhóm [[carbohydrate]] (cùng tinh bột, cellulose).','Thuộc nhóm [[carbohydrate]].'],
            ['Tính chất vật lí','Chất rắn kết tinh [[không màu]], vị [[ngọt]], [[tan tốt trong nước]].','Chất rắn kết tinh [[không màu]], vị [[ngọt]], [[tan tốt trong nước]] (rất tan trong nước nóng).'],
            ['Trạng thái tự nhiên','Có trong mọi bộ phận cây, nhiều nhất ở quả chín đặc biệt là [[quả nho chín]] (đường nho).','Có nhiều trong thân [[cây mía]], [[củ cải đường]], hoa thốt nốt (KHÔNG tập trung chủ yếu ở rễ cây).']
          ]
        } }
      ]
    },
    {
      id:'n-hoa3', branch:'hoa', topic:'hoa-nhom', src:'tl',
      title:'Hóa học (Mục 8–9). Ethylic alcohol (Độ cồn) & Acetic acid (PTHH)',
      blocks:[
        { h:'1. Ethylic alcohol (C₂H₅OH) & Công thức tính Độ cồn' },
        { ul:[
          'Độ cồn (Đ) là số mL ethylic alcohol nguyên chất có trong 100 mL hỗn hợp với nước ở 20 °C.',
          'Công thức tính nhanh: [[V_rượu = (V_dd × Độ cồn) / 100]] (mL) và [[m_rượu = V_rượu × D]] (với [[D = 0,789 g/mL]]).',
          'Tác hại & Cách ứng xử: Cồn làm ức chế thần kinh, giảm tập trung, phản xạ chậm, mất kiểm soát → nguy cơ cao gây tai nạn giao thông nghiêm trọng và vi phạm pháp luật (tuyệt đối “Đã uống rượu bia — không lái xe”).'
        ] },
        { h:'2. Tính chất hóa học của Acetic acid (CH₃COOH)' },
        { ul:[
          'Làm đổi màu chất chỉ thị: làm giấy [[quỳ tím hóa đỏ]].',
          'Tác dụng với kim loại đứng trước H (Na, K, Mg, Zn…; KHÔNG tác dụng Ag, Cu): [[2CH₃COOH + 2Na → 2CH₃COONa + H₂↑]], [[2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂↑]].',
          'Tác dụng với oxide kim loại: [[2CH₃COOH + ZnO → (CH₃COO)₂Zn + H₂O]].',
          'Tác dụng với base (kiềm): [[CH₃COOH + NaOH → CH₃COONa + H₂O]], [[CH₃COOH + KOH → CH₃COOK + H₂O]].',
          'Tác dụng với muối carbonate (đá vôi CaCO₃, Na₂CO₃, MgCO₃; KHÔNG tác dụng NaCl): [[2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + H₂O + CO₂↑]].',
          'Phản ứng cháy: [[CH₃COOH + 2O₂ → 2CO₂ + 2H₂O]] (t°).',
          'Phản ứng ester hóa: [[CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O]] (xúc tác [[H₂SO₄ đặc, t°]]).'
        ] }
      ]
    },

    /* ---------- III. PHÂN MÔN SINH HỌC (Bài 36 – Bài 41 · 2,5 điểm) ---------- */
    {
      id:'n-sinh1', branch:'sinh', topic:'sinh-dt', src:'tl',
      title:'Sinh học (Mục 1–4). Kí hiệu di truyền · Gene · Tính đa dạng DNA · 3 loại RNA',
      blocks:[
        { h:'1. Một số kí hiệu trong nghiên cứu di truyền học (Bài 36)' },
        { kv:[
          ['P','[[Cặp bố mẹ xuất phát]] (Parentes).'],
          ['× / G','Phép [[lai]] (×) · [[Giao tử]] (G: Gametes).'],
          ['F₁, F₂','[[Thế hệ con thứ nhất]] (F₁), [[thế hệ con thứ hai]] (F₂).'],
          ['♂ / ♀','Kí hiệu giới tính [[đực]] (♂) và [[cái]] (♀).']
        ] },
        { h:'2. Khái niệm Gene & Giải thích sự đa dạng của DNA từ 4 loại nucleotide' },
        { ul:[
          'Khái niệm [[Gene]]: Là một đoạn của phân tử [[DNA]] lưu giữ thông tin quy định một loại sản phẩm xác định là [[chuỗi polypeptide]] hoặc phân tử [[RNA]].',
          'Vì sao chỉ từ 4 loại nucleotide (A, T, G, C) lại tạo được sự đa dạng của phân tử DNA? Do DNA cấu tạo theo nguyên tắc [[đa phân]] gồm rất nhiều đơn phân nucleotide; tính đa dạng và đặc thù của DNA được quy định bởi [[số lượng, thành phần và trình tự sắp xếp]] của 4 loại nucleotide → vô số cách sắp xếp khác nhau tạo nên vô số phân tử DNA khác nhau.'
        ] },
        { h:'3. Phân biệt 3 loại RNA dựa vào chức năng' },
        { table:{
          head:['Loại RNA','Tên đầy đủ','Chức năng chính'],
          rows:[
            ['[[mRNA]]','RNA thông tin (messenger RNA)','Làm khuôn trực tiếp cho quá trình dịch mã — [[truyền đạt thông tin di truyền]] từ gene (DNA) quy định chuỗi polypeptide.'],
            ['[[tRNA]]','RNA vận chuyển (transfer RNA)','[[Vận chuyển amino acid]] tương ứng tới ribosome để lắp ghép theo đúng trình tự mã bộ ba trên mRNA.'],
            ['[[rRNA]]','RNA ribosome (ribosomal RNA)','Là thành phần chủ yếu kết hợp với protein cấu tạo nên [[ribosome]] (nơi diễn ra dịch mã).']
          ]
        } }
      ]
    },
    {
      id:'n-sinh2', branch:'sinh', topic:'sinh-dt', src:'tl',
      title:'Sinh học (Mục 5–8). Mã di truyền · DNA→RNA→Protein→Tính trạng · Đột biến gene',
      blocks:[
        { h:'1. Mã di truyền & Mối quan hệ DNA → mRNA → Protein → Tính trạng' },
        { svg: SVG_SH_REL },
        { ul:[
          '[[Mã di truyền]]: Là mật mã sinh học quy định trình tự các nucleotide trên mRNA (hay mạch khuôn DNA) thành trình tự các amino acid trong chuỗi polypeptide. Cứ [[3 nucleotide kế tiếp]] tạo thành 1 bộ ba (codon), có [[64 bộ ba]] (4³) trong đó 1 codon mở đầu ([[AUG]]), 3 codon kết thúc ([[UAA, UAG, UGA]]) và 61 codon mã hóa 20 loại amino acid.',
          'Mối quan hệ di truyền: Trình tự nucleotide trên mạch khuôn của [[gene (DNA)]] qua quá trình [[phiên mã]] quy định trình tự ribonucleotide trên [[mRNA]]; trình tự ribonucleotide trên mRNA qua quá trình [[dịch mã]] quy định trình tự amino acid trong [[chuỗi polypeptide (protein)]]; protein thực hiện chức năng cấu trúc/sinh lí tế bào biểu hiện thành [[tính trạng]].',
          '[[Ý nghĩa di truyền]]: Giải thích cơ chế truyền đạt thông tin di truyền từ nhân ra tế bào chất và từ thế hệ này sang thế hệ khác; đồng thời là cơ sở phân tử giải thích tính đa dạng và nguyên nhân phát sinh biến dị.'
        ] },
        { h:'2. Đột biến gene: Khái niệm, Ví dụ, Ý nghĩa & Tác hại (Bài 41)' },
        { ul:[
          'Khái niệm: [[Đột biến gene]] là những biến đổi trong cấu trúc của gene, thường liên quan tới một cặp nucleotide (gồm 3 dạng: [[mất, thêm hoặc thay thế]] một cặp nucleotide).',
          'Ví dụ: Đột biến thay thế 1 cặp nucleotide gây [[bệnh hồng cầu hình liềm]] ở người; đột biến gây [[bệnh bạch tạng]]; hay đột biến có lợi tạo [[giống lúa chịu mặn]], tăng năng suất.',
          '[[Ý nghĩa]]: Tạo ra các [[allele mới]], là nguồn nguyên liệu chủ yếu cho quá trình [[tiến hóa]] và [[chọn giống]] (tạo giống mới năng suất cao, chống chịu sâu bệnh/mặn hạn), làm tăng đa dạng sinh học.',
          '[[Tác hại]]: Đa số đột biến gene ngẫu nhiên thường có hại (hoặc trung tính) vì [[phá vỡ sự hài hòa]] sẵn có trong kiểu gene, có thể gây giảm sức sống, dị tật hoặc [[bệnh di truyền]] (hồng cầu hình liềm, bạch tạng…).'
        ] }
      ]
    }
  ],

  mcq:[
    /* ---------- VẬT LÍ (8 câu · Bài 1–10) ---------- */
    { id:'ly-m1', branch:'ly', topic:'ly-co', q:'Câu 1 (Vật lí). Biểu thức nào sau đây xác định đúng động năng của một vật khối lượng m (kg) đang chuyển động với tốc độ v (m/s)?', opts:['A. Wđ = m·v','B. Wđ = ½·m·v²','C. Wđ = m·v²','D. Wđ = 10·m·h'], ans:1, why:'Động năng của vật được tính bằng Wđ = ½·m·v² (đơn vị Jun — J).' },
    { id:'ly-m2', branch:'ly', topic:'ly-co', q:'Câu 2 (Vật lí). Trong các đơn vị sau, đơn vị nào dùng để đo CÔNG SUẤT (không phải đơn vị đo công)?', opts:['A. Jun (J)','B. Kilôoát giờ (kWh)','C. Mã lực (HP) và Oát (W)','D. Calo (cal)'], ans:2, why:'J, kWh, cal là đơn vị đo công/năng lượng; W, kW, MW, HP, CV là đơn vị đo công suất.' },
    { id:'ly-m3', branch:'ly', topic:'ly-quang', q:'Câu 3 (Vật lí). Chiết suất tuyệt đối n của một môi trường trong suốt được tính theo công thức nào?', opts:['A. n = v / c','B. n = c / v','C. n = c · v','D. n = sin r / sin i'], ans:1, why:'Chiết suất n bằng tỉ số tốc độ ánh sáng trong không khí/chân không (c) với tốc độ ánh sáng trong môi trường đó (v): n = c/v.' },
    { id:'ly-m4', branch:'ly', topic:'ly-quang', q:'Câu 4 (Vật lí). Khi chiếu chùm ánh sáng trắng hẹp qua lăng kính thủy tinh, ánh sáng màu nào bị lệch (bị khúc xạ) ÍT NHẤT và NHIỀU NHẤT?', opts:['A. Tím lệch ít nhất, Đỏ lệch nhiều nhất','B. Đỏ lệch ít nhất, Tím lệch nhiều nhất','C. Vàng lệch ít nhất, Lục lệch nhiều nhất','D. Mọi ánh sáng màu đều có góc lệch bằng nhau'], ans:1, why:'Chiết suất thủy tinh nhỏ nhất đối với tia đỏ (lệch ít nhất) và lớn nhất đối với tia tím (lệch nhiều nhất).' },
    { id:'ly-m5', branch:'ly', topic:'ly-quang', q:'Câu 5 (Vật lí). Kính lúp thực chất là loại thấu kính nào và cho ảnh có đặc điểm gì khi quan sát vật đặt trong khoảng tiêu cự?', opts:['A. Thấu kính hội tụ tiêu cự ngắn; cho ảnh ảo cùng chiều, lớn hơn vật.','B. Thấu kính phân kì; cho ảnh ảo cùng chiều, nhỏ hơn vật.','C. Thấu kính hội tụ tiêu cự dài; cho ảnh thật ngược chiều.','D. Gương phẳng phóng đại ảnh vật.'], ans:0, why:'Kính lúp là thấu kính hội tụ có tiêu cự ngắn (f < 25 cm); đặt vật d < f cho ảnh ảo cùng chiều, lớn hơn vật.' },
    { id:'ly-m6', branch:'ly', topic:'ly-quang', q:'Câu 6 (Vật lí). Đặt vật sáng trước thấu kính phân kì luôn thu được ảnh có tính chất nào sau đây?', opts:['A. Ảnh thật, ngược chiều, lớn hơn vật.','B. Ảnh ảo, ngược chiều, lớn hơn vật.','C. Ảnh ảo, cùng chiều, luôn nhỏ hơn vật.','D. Tùy vị trí vật mà thu được ảnh thật hay ảnh ảo.'], ans:2, why:'Với mọi vị trí vật thật trước thấu kính phân kì, ảnh thu được luôn là ảnh ảo, cùng chiều, nhỏ hơn vật và nằm trong khoảng tiêu cự OF.' },
    { id:'ly-m7', branch:'ly', topic:'ly-quang', q:'Câu 7 (Vật lí · Câu 5 đề cương). Trên sân khấu tắt đèn trắng, chỉ chiếu ánh sáng đơn sắc màu xanh lam vào một bạn mặc áo trắng và một bạn mặc áo đỏ. Khán giả sẽ thấy áo hai bạn có màu gì?', opts:['A. Cả hai áo đều màu xanh lam.','B. Áo trắng thành màu xanh lam; áo đỏ thành màu đen.','C. Áo trắng giữ màu trắng; áo đỏ giữ màu đỏ.','D. Áo trắng thành màu đen; áo đỏ thành màu xanh lam.'], ans:1, why:'Áo trắng tán xạ tốt mọi ánh sáng màu (kể cả xanh lam → thấy xanh lam); áo đỏ hấp thụ tia xanh lam → thấy màu đen.' },
    { id:'ly-m8', branch:'ly', topic:'ly-co', q:'Câu 8 (Vật lí). Chọn mốc thế năng tại mặt đất. Một vật trọng lượng 25 N đặt ở độ cao 4 m có thế năng trọng trường bằng bao nhiêu?', opts:['A. 100 J','B. 50 J','C. 25 J','D. 1000 J'], ans:0, why:'Áp dụng Wt = P · h = 25 × 4 = 100 J.' },

    /* ---------- HÓA HỌC (NGUYÊN VĂN CÂU 1–9 ĐỀ CƯƠNG + 2 CÂU BỔ SUNG) ---------- */
    { id:'hoa-m1', branch:'hoa', topic:'hoa-nhom', q:'Câu 1 (Hóa · Đề cương). Trong các hợp chất gồm: ethylic alcohol, acetic acid, glucose, saccharose, tinh bột và cellulose, có bao nhiêu chất thuộc loại carbohydrate?', opts:['A. 3.','B. 4.','C. 5.','D. 6.'], ans:1, why:'4 chất thuộc loại carbohydrate là: glucose (C₆H₁₂O₆), saccharose (C₁₂H₂₂O₁₁), tinh bột và cellulose ((C₆H₁₀O₅)ₙ). Ethylic alcohol và acetic acid không phải carbohydrate.' },
    { id:'hoa-m2', branch:'hoa', topic:'hoa-nhom', q:'Câu 2 (Hóa · Đề cương). Đặc điểm nào dưới đây KHÔNG phải là đặc điểm trạng thái và ứng dụng chung của glucose và saccharose?', opts:['A. Dạng tinh thể.','B. Tan tốt trong nước.','C. Không màu, có vị ngọt.','D. Tập trung chủ yếu ở rễ cây.'], ans:3, why:'Glucose nhiều nhất ở quả chín (quả nho chín); saccharose nhiều ở thân mía, củ cải đường — không phải “tập trung chủ yếu ở rễ cây”.' },
    { id:'hoa-m3', branch:'hoa', topic:'hoa-nhom', q:'Câu 3 (Hóa · Đề cương). Loại quả nào sau đây có chứa hàm lượng glucose lớn nhất?', opts:['A. Quả dưa hấu.','B. Quả nho chín.','C. Quả chuối chín.','D. Quả xoài chín.'], ans:1, why:'Quả nho chín chứa hàm lượng đường glucose cao nhất (nên glucose còn được gọi là đường nho).' },
    { id:'hoa-m4', branch:'hoa', topic:'hoa-nhom', q:'Câu 4 (Hóa · Đề cương). Chất béo là các triester (loại ester chứa 3 nhóm –COO– trong phân tử) của', opts:['A. glycerol và acid béo.','B. ethanol và acid béo.','C. glycerol và hydrocarbon.','D. ethanol và hydrocarbon.'], ans:0, why:'Chất béo có công thức tổng quát (R–COO)₃C₃H₅, là triester của glycerol C₃H₅(OH)₃ và acid béo R–COOH.' },
    { id:'hoa-m5', branch:'hoa', topic:'hoa-nhom', q:'Câu 5 (Hóa · Đề cương). Chất béo dạng lỏng thường là', opts:['A. dầu thực vật.','B. mỡ động vật.','C. bơ nhân tạo.','D. bơ tự nhiên.'], ans:0, why:'Ở điều kiện thường, dầu thực vật (dầu lạc, dầu vừng, dầu đậu nành…) ở thể lỏng; mỡ động vật ở thể rắn.' },
    { id:'hoa-m6', branch:'hoa', topic:'hoa-hc', q:'Câu 6 (Hóa · Đề cương). Khí mỏ dầu và khí thiên nhiên đều có thành phần chính là khí nào sau đây?', opts:['A. Carbon dioxide.','B. Methane.','C. Ethylene.','D. Butane.'], ans:1, why:'Thành phần chủ yếu của khí thiên nhiên (≈95%) và khí mỏ dầu đều là khí methane (CH₄).' },
    { id:'hoa-m7', branch:'hoa', topic:'hoa-hc', q:'Câu 7 (Hóa · Đề cương). Thành phần nào sau đây KHÔNG có trong cấu tạo của mỏ dầu dưới đáy biển?', opts:['A. Lớp khí mỏ dầu.','B. Lớp dầu lỏng.','C. Lớp than bùn.','D. Lớp nước mặn.'], ans:2, why:'Cấu tạo mỏ dầu gồm 3 lớp từ trên xuống: lớp khí mỏ dầu (khí đồng hành), lớp dầu lỏng và lớp nước mặn ở dưới cùng.' },
    { id:'hoa-m8', branch:'hoa', topic:'hoa-hc', q:'Câu 8 (Hóa · Đề cương). Chất nào sau đây KHÔNG phải là sản phẩm chưng cất dầu mỏ?', opts:['A. Khí hoá lỏng.','B. Nhựa đường.','C. Dầu diesel.','D. Sáp ong.'], ans:3, why:'Chưng cất dầu mỏ thu được khí hóa lỏng (LPG), xăng, dầu hỏa, dầu diesel, dầu nhờn, nhựa đường; còn sáp ong có nguồn gốc động vật (lipid tự nhiên).' },
    { id:'hoa-m9', branch:'hoa', topic:'hoa-hc', q:'Câu 9 (Hóa · Đề cương). Ô tô, xe máy thường sử dụng loại nhiên liệu nào sau đây?', opts:['A. Than đá.','B. Xăng.','C. Dầu diesel.','D. Khí hoá lỏng.'], ans:1, why:'Xăng là nhiên liệu phổ biến nhất cho động cơ xe máy và ô tô con (một số xe tải/đầu kéo dùng dầu diesel).' },
    { id:'hoa-m10', branch:'hoa', topic:'hoa-nhom', q:'Câu 10 (Hóa học). Dung dịch acetic acid (CH₃COOH) có thể tác dụng với tất cả các chất trong dãy nào sau đây?', opts:['A. Na, KOH, ZnO, CaCO₃','B. Mg, NaCl, Ag, C₂H₅OH','C. K, KOH, NaCl, MgCO₃','D. Ag, ZnO, KOH, CaCO₃'], ans:0, why:'CH₃COOH tác dụng kim loại trước H (Na, K, Mg), base (KOH, NaOH), oxide base (ZnO), muối carbonate (CaCO₃) và rượu C₂H₅OH; KHÔNG phản ứng với NaCl và Ag.' },

    /* ---------- SINH HỌC (8 câu · Bài 36–41) ---------- */
    { id:'sinh-m1', branch:'sinh', topic:'sinh-dt', q:'Câu 1 (Sinh học). Trong các kí hiệu di truyền học, kí hiệu “F₁” và “P” lần lượt chỉ:', opts:['A. Thế hệ con thứ hai và giao tử.','B. Thế hệ con thứ nhất và cặp bố mẹ xuất phát.','C. Giao tử đực và giao tử cái.','D. Phép lai và thể đột biến.'], ans:1, why:'Quy ước kí hiệu: P (cặp bố mẹ xuất phát), F₁ (thế hệ con thứ nhất), F₂ (thế hệ con thứ hai), G (giao tử).' },
    { id:'sinh-m2', branch:'sinh', topic:'sinh-dt', q:'Câu 2 (Sinh học). Khái niệm đúng nhất về Gene là:', opts:['A. Một đoạn của phân tử protein cấu tạo nên nhân tế bào.','B. Một đoạn của phân tử DNA lưu giữ thông tin quy định chuỗi polypeptide hoặc phân tử RNA.','C. Toàn bộ các phân tử lipid có trong tế bào.','D. Một đơn phân ribonucleotide tự do trong tế bào chất.'], ans:1, why:'Theo định nghĩa SGK KHTN 9 KNTT: Gene là một đoạn của phân tử DNA lưu giữ thông tin quy định sản phẩm là chuỗi polypeptide hoặc phân tử RNA.' },
    { id:'sinh-m3', branch:'sinh', topic:'sinh-dt', q:'Câu 3 (Sinh học). Chỉ cấu tạo từ 4 loại đơn phân nucleotide (A, T, G, C), nhưng phân tử DNA ở các loài rất đa dạng là nhờ sự khác nhau về:', opts:['A. Số lượng, thành phần và trình tự sắp xếp các nucleotide.','B. Loại liên kết hóa học giữa đường và gốc phosphate.','C. Chiều xoắn của hai mạch đơn DNA luôn đổi ngẫu nhiên.','D. Sự có mặt thêm của đơn phân Uracil (U) trong mạch DNA.'], ans:0, why:'Tính đa dạng và đặc thù của DNA được quy định bởi số lượng, thành phần và trình tự sắp xếp của 4 loại nucleotide.' },
    { id:'sinh-m4', branch:'sinh', topic:'sinh-dt', q:'Câu 4 (Sinh học). Loại RNA nào giữ vai trò vận chuyển amino acid tương ứng tới ribosome trong quá trình dịch mã?', opts:['A. mRNA','B. tRNA','C. rRNA','D. DNA'], ans:1, why:'mRNA truyền đạt thông tin di truyền; tRNA vận chuyển amino acid tới ribosome; rRNA cấu tạo nên ribosome.' },
    { id:'sinh-m5', branch:'sinh', topic:'sinh-dt', q:'Câu 5 (Sinh học). Từ 4 loại ribonucleotide (A, U, G, C), có tổng cộng bao nhiêu mã bộ ba (codon) và đâu là bộ ba mở đầu?', opts:['A. 16 bộ ba; mở đầu là UAA.','B. 64 bộ ba; mở đầu là AUG.','C. 20 bộ ba; mở đầu là UAG.','D. 61 bộ ba; mở đầu là UGA.'], ans:1, why:'4³ = 64 codon; trong đó AUG là codon mở đầu (mã hóa methionine), còn UAA, UAG, UGA là 3 codon kết thúc.' },
    { id:'sinh-m6', branch:'sinh', topic:'sinh-dt', q:'Câu 6 (Sinh học). Sơ đồ biểu diễn đúng mối quan hệ giữa gene đến tính trạng thông qua hai quá trình phiên mã và dịch mã là:', opts:['A. DNA → tRNA → rRNA → Tính trạng','B. DNA (phiên mã) → mRNA (dịch mã) → Protein → Tính trạng','C. Protein (phiên mã) → mRNA (dịch mã) → DNA → Tính trạng','D. mRNA → DNA → Lipid → Tính trạng'], ans:1, why:'Thông tin trên gene (DNA) được phiên mã sang mRNA, sau đó dịch mã tổng hợp chuỗi polypeptide (protein) trực tiếp quy định tính trạng.' },
    { id:'sinh-m7', branch:'sinh', topic:'sinh-dt', q:'Câu 7 (Sinh học). Đột biến gene là những biến đổi trong cấu trúc của gene thường liên quan đến một hoặc một số cặp nucleotide gồm các dạng:', opts:['A. Mất, thêm hoặc thay thế cặp nucleotide.','B. Lặp đoạn hoặc chuyển đoạn nhiễm sắc thể lớn.','C. Đứt gãy toàn bộ phân tử protein.','D. Nhân đôi toàn bộ tế bào sinh dưỡng.'], ans:0, why:'Ba dạng đột biến gene phổ biến là: mất một cặp nucleotide, thêm một cặp nucleotide, thay thế một cặp nucleotide (vd bệnh hồng cầu hình liềm).' },
    { id:'sinh-m8', branch:'sinh', topic:'sinh-dt', q:'Câu 8 (Sinh học). Nhận định nào ĐÚNG về ý nghĩa của đột biến gene đối với tiến hóa và chọn giống?', opts:['A. Đột biến gene luôn gây chết 100% cơ thể sinh vật.','B. Đột biến gene tạo ra các allele mới, cung cấp nguồn nguyên liệu cho tiến hóa và chọn giống.','C. Đột biến gene chỉ xảy ra ở vi khuẩn, không gặp ở thực vật và động vật.','D. Đột biến gene không truyền lại cho thế hệ sau dù xảy ra ở tế bào sinh dục.'], ans:1, why:'Dù phần lớn đột biến ngẫu nhiên có hại/trung tính, đột biến gene tạo allele mới → đa dạng di truyền, cung cấp nguyên liệu cho tiến hóa và chọn tạo giống tốt.' }
  ],

  tf:[
    {
      id:'ly-tf1', branch:'ly', topic:'ly-quang',
      stem:'Câu 1 (Vật lí · Câu 4 đề cương). Quan sát Hình 1 (thấu kính phân kì, OA > OF) và Hình 2 (ảnh A’B’ cao hơn, cùng chiều và nằm bên trái vật AB):',
      fig: SVG_LY_H12,
      items:[
        { t:'Ở Hình 1, thấu kính được vẽ là thấu kính phân kì nên ảnh A’B’ thu được là ảnh ảo, cùng chiều và nhỏ hơn vật AB.', ans:true, why:'Thấu kính phân kì luôn cho ảnh ảo cùng chiều nhỏ hơn vật, nằm trong khoảng OF.' },
        { t:'Ở Hình 1, khoảng cách từ ảnh A’ đến quang tâm O luôn lớn hơn tiêu cự OF.', ans:false, why:'Ảnh ảo qua thấu kính phân kì luôn nằm TRONG khoảng tiêu cự (OA’ < OF).' },
        { t:'Ở Hình 2, vì ảnh A’B’ cùng chiều và lớn hơn vật AB nên đây là thấu kính hội tụ đặt ở bên phải vật AB.', ans:true, why:'Ảnh ảo cùng chiều lớn hơn vật chỉ có ở thấu kính hội tụ khi d < f; do ảnh xa kính hơn vật (A’ nằm bên trái A) nên thấu kính nằm ở bên phải A.' },
        { t:'Để xác định quang tâm O ở Hình 2, ta nối B’ với B kéo dài cắt trục chính.', ans:true, why:'Tia sáng qua quang tâm O truyền thẳng nên đường thẳng B’B luôn đi qua O.' }
      ]
    },
    {
      id:'ly-tf2', branch:'ly', topic:'ly-co',
      stem:'Câu 2 (Vật lí · Cơ năng, Công & Chiết suất):',
      items:[
        { t:'Khi vật chuyển động ở gần mặt đất, thế năng trọng trường được tính theo công thức Wt = P·h = 10·m·h.', ans:true, why:'Đúng công thức thế năng trọng trường.' },
        { t:'Nếu một lực tác dụng vuông góc với phương chuyển dời của vật thì công của lực đó bằng 0.', ans:true, why:'Lực vuông góc hướng chuyển dời không sinh công.' },
        { t:'Chiết suất tuyệt đối của nước (n = 4/3) chứng tỏ ánh sáng truyền trong nước nhanh hơn trong chân không.', ans:false, why:'Từ n = c/v → v = c/n < c, ánh sáng truyền trong nước CHẬM hơn trong chân không.' },
        { t:'Đơn vị mã lực (HP) và oát (W) dùng để đo công suất, còn jun (J) và kWh dùng để đo công cơ học.', ans:true, why:'Phân biệt chính xác đơn vị công (J, kWh, cal) và công suất (W, kW, HP, CV).' }
      ]
    },
    {
      id:'hoa-tf1', branch:'hoa', topic:'hoa-nhom',
      stem:'Câu 3 (Hóa học · Chất béo, Glucose, Saccharose):',
      items:[
        { t:'Công thức tổng quát của chất béo đơn giản là (R–COO)₃C₃H₅ — là triester của glycerol và acid béo.', ans:true, why:'Đúng khái niệm và công thức chất béo.' },
        { t:'Khi đun chất béo với dung dịch NaOH thu được muối sodium của acid béo (xà phòng) và glycerol.', ans:true, why:'(R–COO)₃C₃H₅ + 3NaOH → 3R–COONa + C₃H₅(OH)₃.' },
        { t:'Mỡ động vật thường ở trạng thái lỏng còn dầu thực vật thường ở trạng thái rắn ở nhiệt độ phòng.', ans:false, why:'Ngược lại: dầu thực vật ở thể lỏng, mỡ động vật ở thể rắn.' },
        { t:'Glucose và saccharose đều là carbohydrate, chất rắn tinh thể không màu, vị ngọt và tan tốt trong nước.', ans:true, why:'Đúng tính chất vật lí chung của glucose và saccharose.' }
      ]
    },
    {
      id:'hoa-tf2', branch:'hoa', topic:'hoa-nhom',
      stem:'Câu 4 (Hóa học · Câu 14 đề cương — Acetic acid CH₃COOH):',
      items:[
        { t:'Acetic acid làm quỳ tím hóa đỏ và sủi bọt khí CO₂ khi gặp CaCO₃ hoặc MgCO₃.', ans:true, why:'Acid hữu cơ tác dụng muối carbonate giải phóng CO₂.' },
        { t:'Acetic acid tác dụng được với tất cả các kim loại kể cả bạc (Ag) để giải phóng khí H₂.', ans:false, why:'Ag đứng sau H trong dãy hoạt động hóa học nên KHÔNG tác dụng với CH₃COOH.' },
        { t:'Khi cho CH₃COOH tác dụng với dung dịch NaCl sẽ có kết tủa trắng xuất hiện.', ans:false, why:'CH₃COOH không tác dụng với NaCl (không tạo kết tủa, khí hoặc chất điện li yếu hơn).' },
        { t:'Khi đun nóng CH₃COOH với C₂H₅OH có H₂SO₄ đặc xúc tác xảy ra phản ứng ester hóa tạo mùi thơm.', ans:true, why:'Tạo ester ethyl acetate CH₃COOC₂H₅ và H₂O.' }
      ]
    },
    {
      id:'sinh-tf1', branch:'sinh', topic:'sinh-dt',
      stem:'Câu 5 (Sinh học · Cấu trúc Gene, DNA & RNA):',
      items:[
        { t:'Chỉ có 4 loại nucleotide (A, T, G, C) nhưng DNA có tính đa dạng cao nhờ sự thay đổi số lượng, thành phần và trình tự sắp xếp.', ans:true, why:'Đúng nguyên tắc đa phân giải thích tính đa dạng và đặc thù của DNA.' },
        { t:'Trong quá trình tổng hợp chuỗi polypeptide, phân tử rRNA làm nhiệm vụ vận chuyển amino acid tới ribosome.', ans:false, why:'tRNA vận chuyển amino acid; rRNA cấu tạo nên ribosome; mRNA làm khuôn truyền đạt thông tin.' },
        { t:'Mỗi mã bộ ba (codon) trên mRNA gồm 3 ribonucleotide kế tiếp nhau.', ans:true, why:'Đúng khái niệm mã bộ ba (codon).' },
        { t:'Sơ đồ DNA → mRNA → Protein → Tính trạng cho thấy protein biểu hiện thành tính trạng dựa trên thông tin từ gene.', ans:true, why:'Đúng cơ chế truyền thông tin di truyền từ gene tới tính trạng.' }
      ]
    },
    {
      id:'sinh-tf2', branch:'sinh', topic:'sinh-dt',
      stem:'Câu 6 (Sinh học · Đột biến gene):',
      items:[
        { t:'Đột biến gene là những biến đổi trong cấu trúc của gene như mất, thêm hoặc thay thế cặp nucleotide.', ans:true, why:'Đúng khái niệm 3 dạng đột biến gene.' },
        { t:'Bệnh hồng cầu hình liềm ở người là một ví dụ về đột biến gene có hại.', ans:true, why:'Do đột biến thay thế 1 cặp nucleotide làm biến đổi hemoglobin gây bệnh thiếu máu hồng cầu hình liềm.' },
        { t:'Tất cả các đột biến gene đều có hại, không bao giờ tạo được lợi ích cho chọn giống hay tiến hóa.', ans:false, why:'Đột biến gene tạo allele mới cung cấp nguyên liệu cho tiến hóa và có thể tạo giống có lợi (chịu mặn, năng suất cao).' },
        { t:'Đột biến gene đa số có hại vì làm phá vỡ sự cân bằng, hài hòa vốn có trong kiểu gene.', ans:true, why:'Đúng đặc điểm tác hại của đột biến gene.' }
      ]
    }
  ],

  short:[
    {
      id:'ly-s1', branch:'ly', topic:'ly-quang',
      q:'Câu 1 (Vật lí · Câu 1a–b đề cương). Vật sáng AB cao 2 cm đặt vuông góc trục chính thấu kính hội tụ có tiêu cự f = 10 cm, vật cách thấu kính d = 30 cm. Khoảng cách từ ảnh đến thấu kính d’ bằng bao nhiêu cm?',
      ans:15, unit:'cm', round:1, tol:0,
      steps:['Áp dụng tam giác đồng dạng: d/d’ = f/(d’ − f) → 30/d’ = 10/(d’ − 10)','30(d’ − 10) = 10d’ → 20d’ = 300 → d’ = 15 cm (và chiều cao ảnh h’ = 1 cm).']
    },
    {
      id:'ly-s2', branch:'ly', topic:'ly-quang',
      q:'Câu 2 (Vật lí · Câu 2a–b đề cương). Vật sáng AB cao 2 cm đặt trước thấu kính phân kì tiêu cự f = 20 cm, vật cách kính d = 30 cm. Chiều cao ảnh h’ bằng bao nhiêu cm?',
      ans:0.8, unit:'cm', round:1, tol:0,
      steps:['Tam giác đồng dạng: d/d’ = f/(f − d’) → 30/d’ = 20/(20 − d’) → 50d’ = 600 → d’ = 12 cm.','h/h’ = d/d’ → 2/h’ = 30/12 = 2,5 → h’ = 0,8 cm.']
    },
    {
      id:'ly-s3', branch:'ly', topic:'ly-quang',
      q:'Câu 3 (Vật lí · Câu 3c đề cương). Thấu kính hội tụ có tiêu cự f = 20 cm cho ảnh thật hứng được trên màn cao bằng 1/3 vật. Vật cách thấu kính một khoảng d bằng bao nhiêu cm?',
      ans:80, unit:'cm', round:1, tol:0,
      steps:['Do h/h’ = 3 → d = 3d’. Mặt khác f/(d’ − f) = 3 → 20/(d’ − 20) = 3 → d’ = 80/3 ≈ 26,67 cm.','Suy ra vị trí vật: d = 3 × (80/3) = 80 cm.']
    },
    {
      id:'hoa-s1', branch:'hoa', topic:'hoa-nhom',
      q:'Câu 4 (Hóa · Câu 11 đề cương). Một người uống 1 chai bia 500 mL, độ cồn 5°. Khối lượng riêng ethylic alcohol D = 0,789 g/mL. Hỏi người đó đã đưa vào cơ thể bao nhiêu gam ethylic alcohol nguyên chất?',
      ans:19.725, unit:'g', round:3, tol:0.01,
      steps:['Thể tích ethylic alcohol nguyên chất: V = (500 × 5) / 100 = 25 mL.','Khối lượng ethylic alcohol: m = V × D = 25 × 0,789 = 19,725 g.']
    },
    {
      id:'hoa-s2', branch:'hoa', topic:'hoa-nhom',
      q:'Câu 5 (Hóa · Câu 12a đề cương). Một chai nước trái cây lên men Strongbow 450 mL, độ cồn 4,5°. Tính thể tích ethylic alcohol nguyên chất (mL) có trong chai đồ uống trên.',
      ans:20.25, unit:'mL', round:2, tol:0.01,
      steps:['Áp dụng công thức: V_rượu = (V_dd × Độ cồn) / 100 = (450 × 4,5) / 100 = 20,25 mL.']
    },
    {
      id:'sinh-s1', branch:'sinh', topic:'sinh-dt',
      q:'Câu 6 (Sinh học). Trong tổng số 64 bộ ba mã di truyền (codon) tạo từ 4 loại ribonucleotide (A, U, G, C), có 3 bộ ba kết thúc không mã hóa amino acid. Vậy có bao nhiêu bộ ba tham gia mã hóa 20 loại amino acid?',
      ans:61, unit:'codon', round:0, tol:0,
      steps:['Tổng số bộ ba = 4³ = 64 codon. Trừ 3 codon kết thúc (UAA, UAG, UGA) → còn 64 − 3 = 61 codon mã hóa amino acid (trong đó AUG vừa mở đầu vừa mã hóa methionine).']
    }
  ],

  essays:[
    /* ---------- VẬT LÍ: CÂU 1–6 ĐỀ CƯƠNG ---------- */
    {
      id:'ly-e1', branch:'ly', topic:'ly-quang', short:'Vật lí · Câu 1: Bài tập TK hội tụ (f=10, d=30)',
      q:'Câu 1 (Vật lí). Một vật sáng AB cao 2 cm có dạng mũi tên đặt vuông góc với trục chính của một thấu kính hội tụ có tiêu cự 10 cm (A nằm trên trục chính), vật cách thấu kính 30 cm. a) Dựng ảnh A’B’ và nêu đặc điểm của ảnh. b) Bằng kiến thức hình học, tính khoảng cách từ ảnh đến thấu kính và độ cao của ảnh.',
      hint:'d = 30 > 2f = 20 → ảnh thật, ngược chiều, nhỏ hơn vật. Dùng ΔOAB ~ ΔOA’B’ và ΔF’OI ~ ΔF’A’B’ tính ra d’ = 15 cm, h’ = 1 cm.',
      ideas:[
        { k:'Đặc điểm ảnh: ảnh thật, ngược chiều, nhỏ hơn vật', alts:'anh that|nguoc chieu|nho hon vat' },
        { k:'Cặp tam giác đồng dạng ΔOAB ~ ΔOA’B’ và ΔF’OI ~ ΔF’A’B’', alts:'tam giac dong dang|oab|f\'oi|foi' },
        { k:'Khoảng cách ảnh đến thấu kính d’ = 15 cm', alts:'15 cm|15cm|= 15' },
        { k:'Độ cao ảnh h’ = 1 cm', alts:'1 cm|1cm|= 1' }
      ],
      model:[
        { h:'a) Dựng ảnh và đặc điểm ảnh' },
        { p:'Vì d = 30 cm > 2f = 20 cm, vẽ 2 tia đặc biệt (tia qua O truyền thẳng và tia BI // Δ cho tia ló qua F’) cắt nhau tại B’. Ảnh A’B’ là [[ảnh thật, ngược chiều và nhỏ hơn vật]].' },
        { h:'b) Tính toán hình học' },
        { ul:[
          'Xét ΔOAB ~ ΔOA’B’ (g.g): [[AB / A’B’ = OA / OA’ ⇒ h / h’ = d / d’]] (1).',
          'Xét ΔF’OI ~ ΔF’A’B’ (g.g), với OI = AB: [[OI / A’B’ = OF’ / F’A’ ⇒ h / h’ = f / (d’ − f)]] (2).',
          'Từ (1) và (2): 30 / d’ = 10 / (d’ − 10) ⇒ 30(d’ − 10) = 10d’ ⇒ 20d’ = 300 ⇒ [[d’ = 15 cm]].',
          'Thay d’ = 15 cm vào (1): 2 / h’ = 30 / 15 = 2 ⇒ [[h’ = 1 cm]].'
        ] }
      ]
    },
    {
      id:'ly-e2', branch:'ly', topic:'ly-quang', short:'Vật lí · Câu 2: Bài tập TK phân kì (f=20, d=30)',
      q:'Câu 2 (Vật lí). Một vật sáng AB cao 2 cm đặt vuông góc trục chính của một thấu kính phân kì có tiêu cự 20 cm (A nằm trên trục chính), vật cách thấu kính 30 cm. a) Dựng ảnh A’B’ và cho biết đặc điểm ảnh. b) Bằng kiến thức hình học, tính khoảng cách từ ảnh đến thấu kính và độ cao của ảnh.',
      hint:'TKPK luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật, nằm trong OF. Tam giác đồng dạng: ΔOAB ~ ΔOA’B’ và ΔFOI ~ ΔFA’B’ → d’ = 12 cm, h’ = 0,8 cm.',
      ideas:[
        { k:'Đặc điểm ảnh: ảnh ảo, cùng chiều, nhỏ hơn vật', alts:'anh ao|cung chieu|nho hon vat' },
        { k:'Cặp tam giác đồng dạng ΔOAB ~ ΔOA’B’ và ΔFOI ~ ΔFA’B’', alts:'dong dang|oab|foi' },
        { k:'Khoảng cách ảnh đến thấu kính d’ = 12 cm', alts:'12 cm|12cm|= 12' },
        { k:'Độ cao ảnh h’ = 0,8 cm', alts:'0,8 cm|0.8 cm|0,8|0.8' }
      ],
      model:[
        { h:'a) Dựng ảnh và đặc điểm ảnh' },
        { p:'Dựng tia BO truyền thẳng và tia BI // Δ cho tia ló có đường kéo dài đi qua F. Giao điểm của đường kéo dài và BO là B’. Ảnh A’B’ là [[ảnh ảo, cùng chiều, nhỏ hơn vật]] và nằm trong khoảng OF.' },
        { h:'b) Tính toán hình học' },
        { ul:[
          'ΔOAB ~ ΔOA’B’ ⇒ [[h / h’ = d / d’]] (1).',
          'ΔFOI ~ ΔFA’B’ (với OI = AB) ⇒ [[h / h’ = f / (f − d’)]] (2).',
          'Từ (1) và (2): 30 / d’ = 20 / (20 − d’) ⇒ 600 − 30d’ = 20d’ ⇒ 50d’ = 600 ⇒ [[d’ = 12 cm]].',
          'Thay d’ = 12 cm vào (1): 2 / h’ = 30 / 12 = 2,5 ⇒ [[h’ = 0,8 cm]].'
        ] }
      ]
    },
    {
      id:'ly-e3', branch:'ly', topic:'ly-quang', short:'Vật lí · Câu 3: Thấu kính ảnh thật h’ = h/3 (f=20)',
      q:'Câu 3 (Vật lí). Một thấu kính có tiêu cự 20 cm. Vật sáng AB vuông góc trục chính, A thuộc trục chính. Biết ảnh cao bằng 1/3 vật và hứng được trên màn. a) Đây là thấu kính loại gì? Vì sao? b) Nêu cách vẽ xác định quang tâm O và tiêu điểm F. c) Tính vị trí vật và ảnh.',
      hint:'Ảnh hứng được trên màn → ảnh thật → Thấu kính hội tụ. Cách vẽ: nối BB’ cắt Δ tại O; kẻ BI // Δ, nối IB’ cắt Δ tại F’. Tính d’ = 80/3 ≈ 26,67 cm; d = 80 cm.',
      ideas:[
        { k:'a) Thấu kính hội tụ vì ảnh hứng được trên màn là ảnh thật', alts:'hoi tu|anh that|hung duoc tren man' },
        { k:'b) Nối B với B’ cắt trục chính tại quang tâm O; kẻ BI // Δ, nối IB’ cắt Δ tại tiêu điểm F’', alts:'bb\'|quang tam o|song song|tieu diem' },
        { k:'c) Khoảng cách ảnh d’ = 80/3 ≈ 26,67 cm', alts:'80/3|26,67|26.67|26,7' },
        { k:'c) Khoảng cách vật d = 80 cm', alts:'80 cm|80cm|= 80' }
      ],
      model:[
        { ul:[
          'a) Vì ảnh [[hứng được trên màn]] nên đó là [[ảnh thật]] ⇒ thấu kính đã cho là [[thấu kính hội tụ]] (thấu kính phân kì chỉ cho ảnh ảo).',
          'b) Cách vẽ đúng tỉ lệ (ví dụ vật cao 3 ô, ảnh thật ngược chiều cao 1 ô): Nối [[B với B’]] cắt trục chính tại [[quang tâm O]]; dựng thấu kính vuông góc Δ tại O; kẻ [[BI // Δ]] cắt kính tại I; nối [[I với B’]] cắt Δ tại tiêu điểm [[F’]], lấy đối xứng F’ qua O được [[F]].',
          'c) Ta có h/h’ = 3 ⇒ d/d’ = 3 ⇒ d = 3d’. Áp dụng ΔF’OI ~ ΔF’A’B’: h/h’ = f/(d’ − f) ⇒ 3 = 20/(d’ − 20) ⇒ 3d’ − 60 = 20 ⇒ [[d’ = 80/3 ≈ 26,67 cm]] và [[d = 3d’ = 80 cm]].'
        ] }
      ]
    },
    {
      id:'ly-e4', branch:'ly', topic:'ly-quang', short:'Vật lí · Câu 4: Giải Hình 1 & Hình 2 thấu kính',
      q:'Câu 4 (Vật lí). Quan sát Hình 1 và Hình 2 trong đề cương: a) Mô tả cách dựng và tính chất ảnh của vật AB ở Hình 1. b) Cho biết đặc điểm ảnh, loại thấu kính ở Hình 2 và cách vẽ xác định quang tâm O và tiêu điểm F.',
      hint:'Hình 1: TKPK (d > f) → ảnh ảo cùng chiều nhỏ hơn vật trong OF. Hình 2: ảnh cùng chiều lớn hơn vật → ảnh ảo qua TKHT (kính bên phải AB). Nối B’B cắt Δ tại O; kẻ BI // Δ nối B’I cắt Δ tại F’.',
      ideas:[
        { k:'Hình 1: Thấu kính phân kì cho ảnh ảo, cùng chiều, nhỏ hơn vật, nằm trong OF', alts:'hinh 1|phan ki|anh ao|nho hon|trong of' },
        { k:'Hình 2: Ảnh ảo, cùng chiều, lớn hơn vật → Thấu kính hội tụ', alts:'hinh 2|hoi tu|cung chieu|lon hon vat|anh ao' },
        { k:'Hình 2 xác định O: nối B’ với B kéo dài cắt trục chính Δ tại quang tâm O (bên phải AB)', alts:'quang tam o|noi b|b\'b' },
        { k:'Hình 2 xác định F: kẻ BI // Δ, nối B’I kéo dài cắt Δ tại F’, lấy đối xứng qua O được F', alts:'tieu diem|b\'i|doi xung|song song' }
      ],
      model:[
        { svg: SVG_LY_H2_SOL },
        { ul:[
          'a) [[Hình 1 (Thấu kính phân kì)]]: Kẻ tia BO truyền thẳng và tia BI // Δ cho tia ló có đường kéo dài đi qua F. Hai đường này cắt nhau tại B’, hạ vuông góc xuống Δ được A’ → thu được [[ảnh ảo A’B’ cùng chiều, nhỏ hơn vật]], nằm trong khoảng tiêu cự OF.',
          'b) [[Hình 2]]: Quan sát thấy ảnh A’B’ [[cùng chiều và lớn hơn vật AB]] ⇒ đó là [[ảnh ảo]] tạo bởi [[thấu kính hội tụ]] (với vật đặt trong khoảng tiêu cự d < f; kính đặt ở [[bên phải]] vật AB).',
          'Cách xác định O và F ở Hình 2: Nối [[B’B]] kéo dài cắt trục chính Δ tại [[quang tâm O]] → dựng TKHT tại O → từ B kẻ tia [[BI // Δ]] cắt kính tại I → nối [[B’I]] kéo dài cắt Δ tại [[F’]] → lấy [[F]] đối xứng F’ qua O.'
        ] }
      ]
    },
    {
      id:'ly-e5', branch:'ly', topic:'ly-quang', short:'Vật lí · Câu 5 & 6: Áo trắng/đỏ & Kính lúp',
      q:'Câu 5–6 (Vật lí). 1) Sân khấu chiếu ánh sáng đơn sắc xanh lam lên bạn mặc áo trắng và bạn mặc áo đỏ (Câu 5a), rồi bật lại ánh sáng trắng (Câu 5b): khán giả thấy màu áo gì? Vì sao? 2) Mô tả cấu tạo và cách sử dụng kính lúp (Câu 6).',
      hint:'Áo trắng tán xạ tốt mọi màu; áo đỏ chỉ tán xạ đỏ, hấp thụ xanh lam → thấy đen dưới đèn lam. Kính lúp là TKHT f < 25 cm, đặt vật trong khoảng tiêu cự d < f.',
      ideas:[
        { k:'Dưới đèn xanh lam: áo trắng thành màu xanh lam (do tán xạ tốt mọi ánh sáng màu)', alts:'ao trang|mau xanh lam|tan xa' },
        { k:'Dưới đèn xanh lam: áo đỏ thành màu đen (do hấp thụ xanh lam, chỉ tán xạ đỏ)', alts:'ao do|mau den|hap thu' },
        { k:'Khi bật lại ánh sáng trắng: thấy áo trắng và áo đỏ như ban đầu (do ánh sáng trắng chứa đủ màu)', alts:'anh sang trang|nhu ban dau|du mau' },
        { k:'Kính lúp: thấu kính hội tụ tiêu cự ngắn (f < 25 cm), đặt vật trong khoảng tiêu cự (d < f)', alts:'kinh lup|hoi tu|tieu cu ngan|trong khoang tieu cu|d < f' }
      ],
      model:[
        { ul:[
          '[[Câu 5a (Đèn đơn sắc xanh lam)]]: Áo trắng tán xạ tốt hầu hết các ánh sáng màu chiếu tới nên tán xạ ánh sáng xanh lam → khán giả thấy áo [[màu xanh lam]]. Áo đỏ chỉ tán xạ tốt ánh sáng đỏ và hấp thụ các màu khác (kể cả xanh lam) nên hầu như không có ánh sáng truyền tới mắt → khán giả thấy áo [[màu đen]].',
          '[[Câu 5b (Bật lại ánh sáng trắng)]]: Ánh sáng trắng gồm hỗn hợp nhiều ánh sáng màu từ đỏ đến tím. Áo trắng tán xạ lại tất cả các màu trong ánh sáng trắng nên thấy [[màu trắng]]; áo đỏ tán xạ ánh sáng đỏ có trong ánh sáng trắng nên thấy [[màu đỏ]] như ban đầu.',
          '[[Câu 6 (Kính lúp)]]: Gồm một [[thấu kính hội tụ tiêu cự ngắn]] (f < 25 cm) gắn khung có tay cầm (ghi độ bội giác G = 25/f). Khi dùng, đặt vật [[trong khoảng tiêu cự (d < f)]], mắt đặt sau kính và điều chỉnh khoảng cách đến khi thấy ảnh ảo cùng chiều, lớn hơn vật và rõ nét nhất.'
        ] }
      ]
    },

    /* ---------- HÓA HỌC: CÂU 10–14 ĐỀ CƯƠNG ---------- */
    {
      id:'hoa-e1', branch:'hoa', topic:'hoa-hc', short:'Hóa · Câu 10: Viết CTCT 5 hợp chất hữu cơ',
      q:'Câu 10 (Hóa). Viết công thức cấu tạo (kèm đồng phân nếu có) của các hợp chất sau: a) C₄H₁₀ · b) C₂H₅Cl · c) C₃H₆ (mạch vòng) · d) C₂H₆O · e) CH₅N.',
      hint:'C₄H₁₀ có 2 đồng phân (thẳng và nhánh); C₃H₆ vòng là tam giác 3 nguyên tử C; C₂H₆O có 2 đồng phân (C₂H₅OH và CH₃OCH₃); CH₅N là CH₃–NH₂.',
      ideas:[
        { k:'a) C₄H₁₀: CH₃–CH₂–CH₂–CH₃ và CH₃–CH(CH₃)–CH₃ (2 đồng phân)', alts:'ch3-ch2-ch2-ch3|ch₃–ch₂–ch₂–ch₃|isobutane|butane|2 dong phan' },
        { k:'b) C₂H₅Cl: CH₃–CH₂–Cl', alts:'ch3-ch2-cl|ch3ch2cl|ch₃–ch₂–cl' },
        { k:'c) C₃H₆ (mạch vòng): vòng tam giác cyclopropane 3 nguyên tử C nối nhau (mỗi C gắn 2H)', alts:'vong|tam giac|cyclopropane' },
        { k:'d) C₂H₆O: CH₃–CH₂–OH (ethylic alcohol) và CH₃–O–CH₃ (dimethyl ether)', alts:'ch3-ch2-oh|c2h5oh|ch3-o-ch3|ch₃–ch₂–oh|ch₃–o–ch₃|ethylic alcohol' },
        { k:'e) CH₅N: CH₃–NH₂ (C hóa trị IV, N hóa trị III)', alts:'ch3-nh2|ch3nh2|ch₃–nh₂' }
      ],
      model:[
        { ul:[
          '[[a) C₄H₁₀ (2 đồng phân mạch C)]]: Mạch thẳng [[CH₃–CH₂–CH₂–CH₃]] (butane) và mạch nhánh [[CH₃–CH(CH₃)–CH₃]] (isobutane).',
          '[[b) C₂H₅Cl]]: [[CH₃–CH₂–Cl]].',
          '[[c) C₃H₆ (mạch vòng)]]: Ba nguyên tử C liên kết với nhau tạo [[vòng tam giác kín]], mỗi nguyên tử C liên kết thêm 2 nguyên tử H (mỗi đỉnh –CH₂–).',
          '[[d) C₂H₆O (2 đồng phân nhóm chức)]]: [[CH₃–CH₂–OH]] (ethylic alcohol) và [[CH₃–O–CH₃]] (dimethyl ether).',
          '[[e) CH₅N]]: [[CH₃–NH₂]] (C hóa trị IV liên kết với 3 H và 1 N; N hóa trị III liên kết với 1 C và 2 H).'
        ] },
        { note:'Mở tab “Phòng Hóa học” bên trên để xem hình vẽ CTCT đầy đủ từng liên kết!' }
      ]
    },
    {
      id:'hoa-e2', branch:'hoa', topic:'hoa-nhom', short:'Hóa · Câu 11 & 12: Độ cồn & Tác hại rượu bia',
      q:'Câu 11–12 (Hóa). 1) Chai bia 500 mL độ cồn 5° (D = 0,789 g/mL) chứa bao nhiêu gam ethylic alcohol nguyên chất? 2) Chai Strongbow 450 mL độ cồn 4,5° chứa bao nhiêu mL ethylic alcohol nguyên chất? Nêu hậu quả khi lái xe sau khi uống đồ uống có cồn.',
      hint:'V_rượu = V_dd × Độ cồn / 100; m = V × D. Câu 11 → 19,725 g; Câu 12a → 20,25 mL.',
      ideas:[
        { k:'Câu 11: V = 500×5/100 = 25 mL; m = 25 × 0,789 = 19,725 g', alts:'19,725|19.725|25 ml' },
        { k:'Câu 12a: V = 450×4,5/100 = 20,25 mL', alts:'20,25|20.25' },
        { k:'Câu 12b: Giảm tập trung, chậm phản xạ, mất thăng bằng, rối loạn phán đoán', alts:'phan xa|tap trung|than kinh|mat kiem soat' },
        { k:'Câu 12b: Gây tai nạn giao thông nguy hiểm cho bản thân/người khác và vi phạm pháp luật', alts:'tai nan|phap luat|xu phat' }
      ],
      model:[
        { ul:[
          '[[Câu 11 (Bia 500 mL, 5°)]]: V_ethylic alcohol = (500 × 5) / 100 = [[25 mL]] → m_ethylic alcohol = 25 × 0,789 = [[19,725 g]].',
          '[[Câu 12a (Strongbow 450 mL, 4,5°)]]: V_ethylic alcohol = (450 × 4,5) / 100 = [[20,25 mL]].',
          '[[Câu 12b (Hậu quả khi lái xe)]]: Ethanol ức chế hệ thần kinh trung ương, làm [[chậm phản xạ]], mờ mắt, mất thăng bằng và giảm khả năng phán đoán → dễ gây [[tai nạn giao thông]] thương tâm cho bản thân và cộng đồng, đồng thời vi phạm Luật Giao thông đường bộ (bị phạt nặng, tước GPLX).'
        ] }
      ]
    },
    {
      id:'hoa-e3', branch:'hoa', topic:'hoa-nhom', short:'Hóa · Câu 13 & 14: Phương trình Acetic acid',
      q:'Câu 13–14 (Hóa). 1) Hoàn thành 6 PTHH của CH₃COOH với: (1) Na, (2) C₂H₅OH, (3) NaOH, (4) Mg, (5) Na₂CO₃, (6) CaCO₃. 2) Trong các chất K, KOH, ZnO, NaCl, MgCO₃, Ag, C₂H₅OH, chất nào tác dụng được với CH₃COOH? Viết PTHH.',
      hint:'Cả 6 phản ứng câu 13 đều xảy ra. Câu 14: loại NaCl và Ag; còn 5 chất phản ứng (K, KOH, ZnO, MgCO₃, C₂H₅OH).',
      ideas:[
        { k:'Câu 13: Tạo CH₃COONa + H₂ (với Na), CH₃COOC₂H₅ + H₂O (ester), muối + H₂O / CO₂', alts:'ch3coona|ch₃coona|ch3cooc2h5|ch₃cooc₂h₅|co2|co₂|h₂' },
        { k:'Câu 13 cân bằng đúng hệ số 2 trước CH₃COOH với Na, Mg, Na₂CO₃, CaCO₃', alts:'(ch3coo)2mg|(ch₃coo)₂mg|(ch3coo)2ca|(ch₃coo)₂ca' },
        { k:'Câu 14 chọn đúng 5 chất phản ứng: K, KOH, ZnO, MgCO₃, C₂H₅OH (không chọn NaCl và Ag)', alts:'koh|zno|mgco3|mgco₃|c2h5oh|c₂h₅oh' },
        { k:'Giải thích loại NaCl (không kết tủa/khí) và Ag (kim loại đứng sau H)', alts:'nacl|ag' }
      ],
      model:[
        { h:'Câu 13. Hoàn thành 6 phương trình hóa học' },
        { ul:[
          '(1) [[2CH₃COOH + 2Na → 2CH₃COONa + H₂↑]]',
          '(2) [[CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O]] (H₂SO₄ đặc, t°)',
          '(3) [[CH₃COOH + NaOH → CH₃COONa + H₂O]]',
          '(4) [[2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂↑]]',
          '(5) [[2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑]]',
          '(6) [[2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + H₂O + CO₂↑]]'
        ] },
        { h:'Câu 14. Chất tác dụng với Acetic acid & PTHH' },
        { ul:[
          '5 chất tác dụng được: [[K, KOH, ZnO, MgCO₃, C₂H₅OH]]. ([[NaCl]] và [[Ag]] không phản ứng).',
          '[[2CH₃COOH + 2K → 2CH₃COOK + H₂↑]] · [[CH₃COOH + KOH → CH₃COOK + H₂O]]',
          '[[2CH₃COOH + ZnO → (CH₃COO)₂Zn + H₂O]] · [[2CH₃COOH + MgCO₃ → (CH₃COO)₂Mg + H₂O + CO₂↑]]',
          '[[CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O]] (H₂SO₄ đặc, t°)'
        ] }
      ]
    },

    /* ---------- SINH HỌC: BÀI 36–41 ---------- */
    {
      id:'sinh-e1', branch:'sinh', topic:'sinh-dt', short:'Sinh · Tính đa dạng DNA & Mối quan hệ DNA → Tính trạng',
      q:'Câu 1 (Sinh · Bài 36–40). a) Vì sao chỉ từ 4 loại nucleotide (A, T, G, C) nhưng tạo ra được sự đa dạng của phân tử DNA? b) Dựa vào sơ đồ, trình bày mối quan hệ giữa DNA – RNA – Protein – Tính trạng và nêu ý nghĩa di truyền của mối quan hệ này.',
      hint:'a) Nguyên tắc đa phân → khác nhau về số lượng, thành phần, trình tự sắp xếp nu. b) DNA (phiên mã) → mRNA (dịch mã) → Protein → Tính trạng + ý nghĩa truyền đạt TTDT.',
      ideas:[
        { k:'a) DNA cấu tạo theo nguyên tắc đa phân từ 4 loại nucleotide (A, T, G, C)', alts:'da phan|4 loai' },
        { k:'a) Tính đa dạng phụ thuộc vào số lượng, thành phần và trình tự sắp xếp các nucleotide', alts:'so luong|thanh phan|trinh tu' },
        { k:'b) DNA (phiên mã) → mRNA; mRNA (dịch mã) → chuỗi polypeptide/protein → biểu hiện tính trạng', alts:'phien ma|dich ma|mrna|protein|tinh trang' },
        { k:'b) Ý nghĩa: truyền đạt thông tin di truyền từ gene ra tính trạng & cơ sở đa dạng sinh học', alts:'truyen dat thong tin|da dang' }
      ],
      model:[
        { svg: SVG_SH_REL },
        { ul:[
          'a) [[Tính đa dạng của DNA]]: Phân tử DNA được cấu tạo theo nguyên tắc [[đa phân]], đơn phân là 4 loại nucleotide (A, T, G, C). Sự thay đổi về [[số lượng, thành phần và trình tự sắp xếp]] các nucleotide sẽ tạo ra vô số phân tử DNA khác nhau — đặc trưng cho từng loài và từng cá thể.',
          'b) [[Mối quan hệ DNA – RNA – Protein – Tính trạng]]: Trình tự nucleotide trên mạch khuôn của [[gene (DNA)]] thông qua quá trình [[phiên mã]] quy định trình tự ribonucleotide trên [[mRNA]]; trình tự trên mRNA thông qua quá trình [[dịch mã]] quy định trình tự amino acid trong phân tử [[protein]]; protein trực tiếp tham gia cấu trúc/hoạt động sinh lí tế bào để biểu hiện thành [[tính trạng]].',
          '[[Ý nghĩa di truyền]]: Giải thích cơ chế truyền đạt thông tin di truyền từ gene sang tính trạng qua các thế hệ và giải thích cơ sở phân tử của sự đa dạng tính trạng ở sinh vật.'
        ] }
      ]
    },
    {
      id:'sinh-e2', branch:'sinh', topic:'sinh-dt', short:'Sinh · Đột biến gene, Ví dụ, Ý nghĩa & Tác hại',
      q:'Câu 2 (Sinh · Bài 41). Phát biểu khái niệm đột biến gene, lấy ví dụ minh họa và trình bày ý nghĩa, tác hại của đột biến gene.',
      hint:'Khái niệm (biến đổi cấu trúc gene: mất, thêm, thay thế cặp nu) → Ví dụ (hồng cầu hình liềm, bạch tạng, giống lúa chịu mặn) → Ý nghĩa (allele mới, tiến hóa, chọn giống) → Tác hại (gây bệnh/tật di truyền).',
      ideas:[
        { k:'Khái niệm: biến đổi trong cấu trúc của gene (mất, thêm hoặc thay thế cặp nucleotide)', alts:'bien doi|cau truc|mat|them|thay the' },
        { k:'Ví dụ: bệnh hồng cầu hình liềm, bạch tạng hoặc giống lúa đột biến năng suất/chịu mặn', alts:'hong cau hinh liem|bach tang|vi du|giong lua' },
        { k:'Ý nghĩa: tạo allele mới, tăng đa dạng di truyền, nguyên liệu cho tiến hóa và chọn giống', alts:'allele|tien hoa|chon giong|da dang' },
        { k:'Tác hại: phần lớn có hại (phá vỡ hài hòa kiểu gene), gây bệnh, tật di truyền', alts:'co hai|pha vo|benh|tat di truyen' }
      ],
      model:[
        { ul:[
          '[[Khái niệm]]: Đột biến gene là những [[biến đổi trong cấu trúc của gene]], thường liên quan đến một cặp nucleotide gồm 3 dạng: [[mất, thêm hoặc thay thế]] một cặp nucleotide.',
          '[[Ví dụ]]: Ở người có đột biến thay thế 1 cặp nu gây [[bệnh hồng cầu hình liềm]] hoặc đột biến gây [[bệnh bạch tạng]]; ở thực vật có đột biến tạo giống lúa chịu mặn, cứng cây, năng suất cao.',
          '[[Ý nghĩa]]: Tạo ra các [[allele mới]], góp phần tạo sự đa dạng kiểu gene và kiểu hình trong quần thể; cung cấp nguồn [[nguyên liệu quan trọng cho tiến hóa và chọn giống]].',
          '[[Tác hại]]: Đa số đột biến gene phát sinh ngẫu nhiên thường [[có hại]] (hoặc trung tính) vì làm [[phá vỡ sự hài hòa]] vốn có trong kiểu gene, dễ gây suy giảm sức sống, dị tật hoặc bệnh di truyền.'
        ] }
      ]
    }
  ],

  games:{
    sort:[
      {
        id:'khtn-s1', branch:'ly', title:'Thấu kính hội tụ ↔ Thấu kính phân kì (Vật lí)', hint:'So sánh tính chất quang học (Bài 8–10)',
        buckets:['Thấu kính hội tụ','Thấu kính phân kì'],
        items:[['Phần rìa mỏng hơn phần giữa',0],['Tia tới // Δ cho tia ló đi qua F’',0],['Cho ảnh thật hứng được trên màn (d > f)',0],['Làm kính lúp (d < f cho ảnh ảo lớn hơn vật)',0],['Phần rìa dày hơn phần giữa',1],['Tia tới // Δ cho tia ló có đường kéo dài qua F',1],['Mọi vị trí vật luôn cho ảnh ảo nhỏ hơn vật',1]]
      },
      {
        id:'khtn-s2', branch:'hoa', title:'Phân loại tác dụng của Acetic acid (CH₃COOH)', hint:'Câu 13 & 14 Hóa học',
        buckets:['Phản ứng với CH₃COOH','KHÔNG phản ứng với CH₃COOH'],
        items:[['Na, K, Mg (kim loại trước H)',0],['KOH, NaOH (base)',0],['ZnO (oxide kim loại)',0],['CaCO₃, MgCO₃, Na₂CO₃ (muối carbonate)',0],['C₂H₅OH (xúc tác H₂SO₄ đặc, t°)',0],['Ag, Cu (kim loại sau H)',1],['NaCl (muối ăn)',1]]
      },
      {
        id:'khtn-s3', branch:'hoa', title:'Carbohydrate ↔ Lipid/Chất béo ↔ Dẫn xuất đơn chức', hint:'Hóa học Bài 25–29',
        buckets:['Carbohydrate','Lipid / Chất béo','Alcohol / Acid hữu cơ'],
        items:[['Glucose (C₆H₁₂O₆)',0],['Saccharose (C₁₂H₂₂O₁₁)',0],['Tinh bột & Cellulose',0],['Dầu thực vật & Mỡ động vật',1],['Triester (R–COO)₃C₃H₅',1],['Ethylic alcohol (C₂H₅OH)',2],['Acetic acid (CH₃COOH)',2]]
      },
      {
        id:'khtn-s4', branch:'sinh', title:'Phân biệt 3 loại RNA theo chức năng (Sinh học)', hint:'Bài 37–40',
        buckets:['mRNA (thông tin)','tRNA (vận chuyển)','rRNA (ribosome)'],
        items:[['Làm khuôn tổng hợp polypeptide',0],['Mang các bộ ba mã sao (codon)',0],['Vận chuyển amino acid tới ribosome',1],['Giải mã trực tiếp từng codon',1],['Kết hợp protein cấu tạo nên ribosome',2]]
      }
    ],
    order:[
      {
        id:'khtn-o1', branch:'ly', title:'Quy trình xác định O và F ở Hình 2 (Vật lí Câu 4b)',
        items:['Nhận xét ảnh A’B’ cùng chiều lớn hơn vật → ảnh ảo qua TKHT (kính bên phải AB)','Nối B’ với B kéo dài cắt trục chính Δ tại quang tâm O','Dựng thấu kính hội tụ vuông góc Δ tại quang tâm O','Từ B kẻ tia BI song song Δ cắt kính tại I','Nối B’I kéo dài cắt trục chính bên phải kính tại tiêu điểm F’','Lấy F đối xứng F’ qua O (kiểm tra OA < OF)']
      },
      {
        id:'khtn-o2', branch:'hoa', title:'Các bước giải bài toán Độ cồn (Hóa Câu 11–12)',
        items:['Đọc kĩ thể tích dung dịch đồ uống V_dd (mL) và độ cồn Đ (°)','Tính thể tích ethylic alcohol nguyên chất: V_rượu = (V_dd × Đ) / 100','Nhân khối lượng riêng D = 0,789 g/mL để tìm m_rượu = V_rượu × D','Đối chiếu đơn vị (mL hay gam) và trả lời hậu quả khi lái xe có cồn']
      },
      {
        id:'khtn-o3', branch:'sinh', title:'Luồng truyền thông tin di truyền trong tế bào (Sinh)',
        items:['Trình tự nucleotide trên mạch khuôn của Gene (DNA)','Phiên mã trong nhân tổng hợp phân tử mRNA mang các codon','mRNA ra tế bào chất gắn vào ribosome (rRNA + protein)','tRNA mang amino acid khớp mã, dịch mã tạo chuỗi polypeptide','Protein hoàn thiện cấu trúc thực hiện chức năng → biểu hiện Tính trạng']
      }
    ],
    match:[
      {
        id:'khtn-m1', branch:'ly', title:'Đại lượng / Hiện tượng ↔ Biểu thức / Kết quả (Vật lí)',
        pairs:[['Động năng','Wđ = ½·m·v² (J)'],['Thế năng trọng trường','Wt = P·h = 10·m·h (J)'],['Chiết suất môi trường','n = c / v'],['Kính lúp','TKHT tiêu cự ngắn f < 25 cm'],['Áo đỏ dưới đèn xanh lam','Màu đen (hấp thụ xanh lam)'],['Áo trắng dưới đèn xanh lam','Màu xanh lam (tán xạ mạnh)']]
      },
      {
        id:'khtn-m2', branch:'hoa', title:'Hợp chất hữu cơ ↔ Đặc điểm / Phản ứng tiêu biểu (Hóa)',
        pairs:[['(R–COO)₃C₃H₅','Chất béo (triester glycerol & acid béo)'],['C₆H₁₂O₆','Glucose (có nhiều trong quả nho chín)'],['C₁₂H₂₂O₁₁','Saccharose (nhiều ở mía, củ cải đường)'],['CH₄','Thành phần chính khí thiên nhiên & mỏ dầu'],['CH₃COOH + NaOH','CH₃COONa + H₂O'],['CH₃COOH + C₂H₅OH','CH₃COOC₂H₅ + H₂O (H₂SO₄ đặc, t°)']]
      },
      {
        id:'khtn-m3', branch:'sinh', title:'Khái niệm Di truyền ↔ Ý nghĩa (Sinh học)',
        pairs:[['P, F₁, F₂','Bố mẹ xuất phát, con thứ nhất, con thứ hai'],['Gene','Đoạn DNA mã hóa polypeptide hoặc RNA'],['mRNA','Truyền thông tin từ DNA sang ribosome'],['AUG','Codon mở đầu mã hóa methionine'],['UAA, UAG, UGA','3 codon kết thúc dịch mã'],['Hồng cầu hình liềm','Ví dụ đột biến thay thế 1 cặp nucleotide']]
      }
    ],
    fill:[
      { branch:'ly', ref:'Vật lí', t:'Động năng của vật tính bằng công thức {Wđ = ½·m·v²}; thế năng gần mặt đất tính bằng {Wt = P·h = 10·m·h}; chiết suất bằng {n = c/v}.' },
      { branch:'ly', ref:'Vật lí Câu 5', t:'Dưới ánh sáng đơn sắc màu xanh lam, áo trắng tán xạ ánh sáng xanh lam nên có màu {xanh lam}, còn áo đỏ hấp thụ tia xanh lam nên có màu {đen}.' },
      { branch:'hoa', ref:'Hóa Bài 28', t:'Chất béo là triester của {glycerol} và {acid béo}, có công thức tổng quát {(R–COO)₃C₃H₅}; đun với NaOH xảy ra phản ứng {xà phòng hóa}.' },
      { branch:'hoa', ref:'Hóa Câu 11', t:'500 mL bia độ cồn 5° chứa {25} mL ethylic alcohol nguyên chất; với D = 0,789 g/mL thì khối lượng là {19,725} g.' },
      { branch:'sinh', ref:'Sinh Bài 37', t:'Tính đa dạng của DNA chỉ từ 4 loại nucleotide do sự khác nhau về {số lượng}, {thành phần} và {trình tự sắp xếp} các nucleotide.' },
      { branch:'sinh', ref:'Sinh Bài 40–41', t:'Thông tin di truyền truyền theo sơ đồ DNA → {mRNA} → {protein} → {tính trạng}; đột biến gene gồm mất, thêm hoặc {thay thế} cặp nucleotide.' }
    ],
    fillNoise:['15,98','tinh bột','sáp ong','rRNA','đỏ','tím'],
    quiz:[
      { branch:'ly', q:'Đơn vị đo công trong hệ SI là:', opts:['Jun (J)','Oát (W)','Mã lực (HP)','Ampe (A)'], a:0 },
      { branch:'ly', q:'Vật đặt trước thấu kính hội tụ ở vị trí d = 30 cm với f = 10 cm cho ảnh:', opts:['Thật, ngược chiều, nhỏ hơn vật (d’ = 15 cm)','Ảo, cùng chiều, lớn hơn vật','Thật, ngược chiều, lớn hơn vật','Ảo, cùng chiều, nhỏ hơn vật'], a:0 },
      { branch:'ly', q:'Dưới đèn đơn sắc xanh lam, chiếc áo màu đỏ sẽ trông có màu:', opts:['Đen','Xanh lam','Đỏ','Trắng'], a:0 },
      { branch:'hoa', q:'Bốn chất carbohydrate trong Câu 1 đề cương gồm:', opts:['Glucose, saccharose, tinh bột, cellulose','Glucose, ethanol, acetic acid, dầu thực vật','Saccharose, methane, glycerol, cellulose','Tinh bột, ethylic alcohol, methane, đường nho'], a:0 },
      { branch:'hoa', q:'Cấu tạo mỏ dầu dưới đáy biển KHÔNG có thành phần nào?', opts:['Lớp than bùn','Lớp khí mỏ dầu','Lớp dầu lỏng','Lớp nước mặn'], a:0 },
      { branch:'hoa', q:'Acetic acid CH₃COOH KHÔNG tác dụng được với cặp chất nào?', opts:['NaCl và Ag','K và KOH','ZnO và MgCO₃','CaCO₃ và C₂H₅OH'], a:0 },
      { branch:'sinh', q:'Loại RNA vận chuyển amino acid đến ribosome là:', opts:['tRNA','mRNA','rRNA','DNA'], a:0 },
      { branch:'sinh', q:'Ba bộ ba kết thúc trên phân tử mRNA là:', opts:['UAA, UAG, UGA','AUG, UGG, AAA','ATG, TAG, TGA','GGG, CCC, UUU'], a:0 }
    ]
  }
};
})();
