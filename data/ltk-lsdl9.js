/* =====================================================================
   LTK_LSDL9 — Lịch sử và Địa lí 9 · THCS Lý Thường Kiệt · Cuối kì I
   Nguồn nội dung: Đề cương Lịch sử 9 (Bài 4, 6–9) & 2 tài liệu Địa lí (Bài 10–13)
   ===================================================================== */
(function(){
const FIG_H63 = `<svg viewBox="0 0 680 245" width="680" height="245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quá trình ra đời của ba tổ chức cộng sản năm 1929">
  <rect x="0" y="0" width="680" height="245" rx="10" fill="#fff"/>
  <rect x="12" y="14" width="212" height="74" rx="8" fill="#FFF3E0" stroke="#B83227" stroke-width="2"/>
  <text x="118" y="33" text-anchor="middle" font-size="10.8" font-weight="700" fill="#10243A">Các đại biểu Hội Việt Nam</text>
  <text x="118" y="48" text-anchor="middle" font-size="10.8" font-weight="700" fill="#10243A">Cách mạng Thanh niên ở Bắc Kì</text>
  <text x="118" y="63" text-anchor="middle" font-size="10.8" font-weight="700" fill="#10243A">họp tại Hà Nội thành lập</text>
  <text x="118" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="#B83227">Đông Dương Cộng sản đảng</text>
  <rect x="220" y="132" width="240" height="78" rx="8" fill="#FFF3E0" stroke="#B83227" stroke-width="2"/>
  <text x="340" y="151" text-anchor="middle" font-size="10.8" font-weight="700" fill="#10243A">Cán bộ tiên tiến của Hội tại</text>
  <text x="340" y="166" text-anchor="middle" font-size="10.8" font-weight="700" fill="#10243A">Tổng bộ và Kì bộ Nam Kì</text>
  <text x="340" y="181" text-anchor="middle" font-size="10.8" font-weight="700" fill="#10243A">quyết định thành lập</text>
  <text x="340" y="197" text-anchor="middle" font-size="11" font-weight="800" fill="#B83227">An Nam Cộng sản đảng</text>
  <rect x="454" y="14" width="214" height="74" rx="8" fill="#FFF3E0" stroke="#B83227" stroke-width="2"/>
  <text x="561" y="33" text-anchor="middle" font-size="10.8" font-weight="700" fill="#10243A">Đảng viên cấp tiến trong</text>
  <text x="561" y="48" text-anchor="middle" font-size="10.8" font-weight="700" fill="#10243A">Tân Việt Cách mạng đảng</text>
  <text x="561" y="63" text-anchor="middle" font-size="10.8" font-weight="700" fill="#10243A">họp ở Sài Gòn thành lập</text>
  <text x="561" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="#B83227">Đông Dương Cộng sản liên đoàn</text>
  <line x1="16" y1="110" x2="646" y2="110" stroke="#008DDE" stroke-width="6"/>
  <polygon points="642,100 666,110 642,120" fill="#008DDE"/>
  <line x1="118" y1="88" x2="118" y2="122" stroke="#D35400" stroke-width="2"/>
  <line x1="340" y1="98" x2="340" y2="132" stroke="#D35400" stroke-width="2"/>
  <line x1="561" y1="88" x2="561" y2="122" stroke="#D35400" stroke-width="2"/>
  <rect x="80" y="118" width="76" height="22" rx="4" fill="#E67E22"/><text x="118" y="133" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">6 – 1929</text>
  <rect x="302" y="86" width="76" height="22" rx="4" fill="#E67E22"/><text x="340" y="101" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">8 – 1929</text>
  <rect x="523" y="118" width="76" height="22" rx="4" fill="#E67E22"/><text x="561" y="133" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">9 – 1929</text>
  <text x="340" y="234" text-anchor="middle" font-size="12" font-weight="800" fill="#10243A">Ba tổ chức cộng sản ra đời năm 1929 — tiền đề Hội nghị hợp nhất (1930)</text>
</svg>`;

const FIG_DIA12 = `<svg viewBox="0 0 560 156" width="560" height="156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Một số chỉ tiêu dân số vùng Trung du và miền núi phía Bắc so với cả nước">
  <rect x="0" y="0" width="560" height="156" rx="8" fill="#fff"/>
  <text x="280" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="#10243A">So sánh mật độ dân số &amp; tỉ lệ hộ nghèo TDMNPB và Cả nước (tham khảo 2021)</text>
  <rect x="14" y="32" width="532" height="26" fill="#10243A"/>
  <text x="135" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Chỉ tiêu</text>
  <text x="340" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Trung du và miền núi phía Bắc</text>
  <text x="485" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Cả nước</text>
  <g font-size="12" fill="#10243A">
    <rect x="14" y="58" width="532" height="28" fill="#F7FAFD" stroke="#D6E2EF"/>
    <text x="24" y="76" font-weight="700">Mật độ dân số (người/km²)</text><text x="340" y="76" text-anchor="middle">136</text><text x="485" y="76" text-anchor="middle">297</text>
    <rect x="14" y="86" width="532" height="28" fill="#fff" stroke="#D6E2EF"/>
    <text x="24" y="104" font-weight="700">Tỉ lệ dân nông thôn (%)</text><text x="340" y="104" text-anchor="middle">79,5%</text><text x="485" y="104" text-anchor="middle">62,9%</text>
    <rect x="14" y="114" width="532" height="28" fill="#F7FAFD" stroke="#D6E2EF"/>
    <text x="24" y="132" font-weight="700">Tỉ lệ hộ nghèo theo chuẩn đa chiều (%)</text><text x="340" y="132" text-anchor="middle">13,4%</text><text x="485" y="132" text-anchor="middle">4,4%</text>
  </g>
</svg>`;

window.LTK_LSDL9 = {
  meta: { code:'LSDL9-LTK', title:'Lịch sử và Địa lí 9', school:'THCS Lý Thường Kiệt', grade:9, term:'CKI', year:'2026–2027' },
  topics: [
    { id:'su4', branch:'su', lesson:'Bài 4', name:'Chiến tranh thế giới thứ hai (1939–1945)', color:'#7F1710' },
    { id:'su6', branch:'su', lesson:'Bài 6', name:'Nguyễn Ái Quốc & Thành lập ĐCSVN', color:'#B83227' },
    { id:'su7', branch:'su', lesson:'Bài 7', name:'Phong trào 1930–1939 & Xô viết Nghệ – Tĩnh', color:'#D35400' },
    { id:'su8', branch:'su', lesson:'Bài 8', name:'Mặt trận Việt Minh & CMT8 năm 1945', color:'#A93226' },
    { id:'su9', branch:'su', lesson:'Bài 9', name:'Chiến tranh lạnh (1947–1989)', color:'#5B2C6F' },
    { id:'dia10', branch:'dia', lesson:'Bài 10', name:'Dịch vụ & các nhân tố ảnh hưởng', color:'#1E9E5A' },
    { id:'dia11', branch:'dia', lesson:'Bài 11', name:'Xu hướng phát triển Thương mại, Du lịch', color:'#008DDE' },
    { id:'dia12', branch:'dia', lesson:'Bài 12', name:'Vùng Trung du và miền núi phía Bắc', color:'#D68910' },
    { id:'dia13', branch:'dia', lesson:'Bài 13', name:'Kinh tế biển vùng Đồng bằng sông Hồng', color:'#0B7285' }
  ],

  notes: [
    /* ---------- LỊCH SỬ ---------- */
    {
      id:'n-su4', branch:'su', topic:'su4', src:'tl',
      title:'Bài 4. Chiến tranh thế giới thứ hai (1939 – 1945)',
      blocks:[
        { h:'1. Nguyên nhân & Phe tham chiến (Trắc nghiệm trọng tâm)' },
        { ul:[
          'Nguyên nhân sâu xa: Sự phát triển không đều giữa các nước tư bản dẫn đến mâu thuẫn gay gắt về thị trường và thuộc địa sau Chiến tranh thế giới thứ nhất.',
          'Khủng hoảng kinh tế thế giới [[1929 – 1933]] thúc đẩy chủ nghĩa phát xít cầm quyền ở [[Đức, I-ta-li-a và Nhật Bản]] với tham vọng gây chiến chia lại thế giới.',
          'Chính sách dung dưỡng, nhượng bộ của [[Anh, Pháp]] (tiêu biểu là [[Hội nghị Muy-ních 1938]]) nhằm đẩy chiến tranh về phía [[Liên Xô]] đã tạo điều kiện cho phát xít Đức leo thang.',
          'Hai khối đối đầu: [[Phe Trục phát xít]] (Đức – I-ta-li-a – Nhật Bản) và [[Phe Đồng minh chống phát xít]] (Liên Xô – Mỹ – Anh cùng các dân tộc bị xâm lược).'
        ] },
        { h:'2. Hai giai đoạn diễn biến chính' },
        { timeline:[
          { y:'1/9/1939', t:'Đức tấn công [[Ba Lan]]; Anh – Pháp tuyên chiến với Đức → [[Chiến tranh thế giới thứ hai bùng nổ]].' },
          { y:'6/1941', t:'Ngày [[22/6/1941]], Đức bất ngờ tấn công [[Liên Xô]]; ngày [[7/12/1941]], Nhật đánh [[Trân Châu Cảng]] (Mỹ) → chiến tranh lan rộng toàn cầu.' },
          { y:'11/1942–2/1943', t:'Chiến thắng [[Xta-lin-grát]] của Hồng quân Liên Xô tạo bước ngoặt chuyển sang giai đoạn Đồng minh phản công.' },
          { y:'9/5/1945', t:'[[Phát xít Đức]] kí văn bản đầu hàng không điều kiện tại Béc-lin (kết thúc chiến tranh ở châu Âu).' },
          { y:'15/8/1945', t:'Sau đòn tấn công của Hồng quân Liên Xô đánh tan đạo quân Quan Đông và hai quả bom nguyên tử của Mỹ, [[Nhật Bản đầu hàng không điều kiện]] → chiến tranh kết thúc.' }
        ] },
        { h:'3. Hậu quả & Nguyên nhân thắng lợi' },
        { ul:[
          'Hậu quả: Hơn [[60 triệu người chết]], khoảng 90 triệu người bị thương, nhiều thành phố và nền văn minh bị tàn phá nặng nề.',
          'Nguyên nhân thắng lợi: Cuộc chiến đấu chính nghĩa của nhân dân thế giới vì hòa bình, trong đó [[Liên Xô, Mỹ, Anh]] — đặc biệt là [[Liên Xô]] — giữ vai trò quyết định tiêu diệt chủ nghĩa phát xít.'
        ] }
      ]
    },
    {
      id:'n-su6-1', branch:'su', topic:'su6', src:'tl',
      title:'Bài 6. Hoạt động của Nguyễn Ái Quốc & Đánh giá vai trò (1919–1930)',
      blocks:[
        { h:'1. Các chặng hoạt động chuẩn bị chính trị, tư tưởng và tổ chức' },
        { table:{
          head:['Địa bàn & Thời gian','Hoạt động tiêu biểu','Ý nghĩa chuẩn bị cho ĐCSVN'],
          rows:[
            ['Pháp (1919–1923)',['6/1919: Gửi [[Yêu sách của nhân dân An Nam]] tới Hội nghị Véc-xai.','7/1920: Đọc [[Luận cương của Lê-nin]] về dân tộc và thuộc địa.','12/1920: Dự [[Đại hội Tua]], thành lập [[Đảng Cộng sản Pháp]].','1921–1922: Lập Hội Liên hiệp thuộc địa; chủ bút báo [[Người cùng khổ]].'],'Tìm ra con đường cứu nước đúng đắn: [[cách mạng vô sản]]; chuẩn bị bước đầu về [[tư tưởng]].'],
            ['Liên Xô (1923–1924)',['10/1923: Bầu vào Hội đồng Quốc tế Nông dân.','6/1924: Tham luận tại [[Đại hội V Quốc tế Cộng sản]].'],'Khẳng định tính cách mạng và đoàn kết quốc tế của phong trào giải phóng dân tộc.'],
            ['Trung Quốc (1925–1929)',['6/1925: Lập [[Hội Việt Nam Cách mạng Thanh niên]], ra báo [[Thanh niên]].','1927: Xuất bản tác phẩm [[Đường Kách mệnh]].'],'Trực tiếp truyền bá chủ nghĩa Mác – Lê-nin, đào tạo cán bộ → chuẩn bị về [[tổ chức]] và [[cán bộ]].']
          ]
        } },
        { h:'2. Đánh giá vai trò của Nguyễn Ái Quốc trong quá trình thành lập Đảng' },
        { ul:[
          'Tìm ra [[con đường cứu nước đúng đắn]] (con đường cách mạng vô sản), giải quyết cuộc khủng hoảng về đường lối cuối thế kỉ XIX – đầu XX.',
          'Tích cực truyền bá chủ nghĩa Mác – Lê-nin vào phong trào công nhân và phong trào yêu nước, chuẩn bị cả 3 mặt: [[chính trị, tư tưởng và tổ chức]].',
          'Với tư cách phái viên Quốc tế Cộng sản, Người trực tiếp [[triệu tập và chủ trì Hội nghị hợp nhất]] các tổ chức cộng sản đầu năm 1930 tại Hương Cảng.',
          'Trực tiếp soạn thảo [[Chính cương vắn tắt, Sách lược vắn tắt]] — tức [[Cương lĩnh chính trị đầu tiên]], đặt nền móng đường lối đúng đắn cho cách mạng Việt Nam.'
        ] }
      ]
    },
    {
      id:'n-su6-2', branch:'su', topic:'su6', src:'tl',
      title:'Bài 6. Hội nghị hợp nhất các tổ chức cộng sản & Thành lập ĐCSVN (1930)',
      blocks:[
        { svg: FIG_H63 },
        { h:'1. Bối cảnh triệu tập Hội nghị hợp nhất' },
        { p:'Năm [[1929]], tại Việt Nam lần lượt ra đời 3 tổ chức cộng sản ([[Đông Dương Cộng sản đảng]] 6/1929, [[An Nam Cộng sản đảng]] 8/1929, [[Đông Dương Cộng sản liên đoàn]] 9/1929). Ba tổ chức hoạt động riêng rẽ, công kích tranh giành ảnh hưởng, tạo nguy cơ chia rẽ phong trào cách mạng → yêu cầu cấp thiết phải [[thống nhất thành một chính đảng duy nhất]].' },
        { h:'2. Nội dung Hội nghị hợp nhất (đầu năm 1930 tại Cửu Long – Hương Cảng)' },
        { ul:[
          'Do [[Nguyễn Ái Quốc]] triệu tập và chủ trì, bắt đầu từ ngày [[6/1/1930]] (sau lấy ngày [[3/2/1930]] làm ngày thành lập Đảng).',
          'Nhất trí bỏ mọi thành kiến xung đột cũ, hợp nhất thành một đảng duy nhất lấy tên là [[Đảng Cộng sản Việt Nam]].',
          'Thông qua [[Chính cương vắn tắt, Sách lược vắn tắt, Điều lệ vắn tắt]] do Nguyễn Ái Quốc soạn thảo → hợp thành [[Cương lĩnh chính trị đầu tiên]] của Đảng.',
          'Nội dung cốt lõi: tiến hành [[tư sản dân quyền cách mạng]] và [[thổ địa cách mạng]] để đi tới xã hội cộng sản; đánh đổ đế quốc Pháp và phong kiến tay sai, làm cho nước Việt Nam hoàn toàn độc lập.'
        ] },
        { h:'3. Ý nghĩa lịch sử của Hội nghị & việc thành lập Đảng' },
        { ul:[
          'Là bước ngoặt vĩ đại, [[chấm dứt sự khủng hoảng về đường lối cứu nước và giai cấp lãnh đạo]] kéo dài nhiều thập kỉ.',
          'Kết quả của sự kết hợp [[chủ nghĩa Mác – Lê-nin]] với [[phong trào công nhân]] và [[phong trào yêu nước Việt Nam]].',
          'Khẳng định [[giai cấp công nhân]] đủ sức nắm quyền lãnh đạo duy nhất cách mạng Việt Nam và đưa cách mạng nước ta thành bộ phận khăng khít của cách mạng thế giới.'
        ] }
      ]
    },
    {
      id:'n-su7', branch:'su', topic:'su7', src:'tl',
      title:'Bài 7. Phong trào 1930–1931 & Tính ưu việt của Xô viết Nghệ – Tĩnh',
      blocks:[
        { h:'1. Nguyên nhân phong trào cách mạng 1930 – 1931' },
        { ul:[
          'Tác động của cuộc [[khủng hoảng kinh tế thế giới (1929 – 1933)]] làm đời sống công nhân, nông dân, tiểu thương càng thêm bần cùng, kiệt quệ.',
          'Thực dân Pháp tăng cường vơ vét, bóc lột và tiến hành khủng bố trắng sau khởi nghĩa Yên Bái (2/1930), làm hai mâu thuẫn cơ bản ([[dân tộc Việt Nam – thực dân Pháp]] và [[nông dân – địa chủ]]) trở nên gay gắt.',
          '[[Đảng Cộng sản Việt Nam vừa ra đời]] đã kịp thời phát động, lãnh đạo quần chúng vùng lên đấu tranh trên phạm vi cả nước.'
        ] },
        { h:'2. Đỉnh cao Xô viết Nghệ – Tĩnh & Rút ra tính ưu việt của chính quyền' },
        { ul:[
          'Tháng 9–10/1930, phong trào lên cao nhất tại [[Nghệ An và Hà Tĩnh]]. Hệ thống chính quyền thực dân – phong kiến ở nhiều xã, huyện bị tan rã → các [[Ủy ban nông hội (Xô viết)]] lên nắm quyền.',
          'Tính ưu việt về [[chính trị]]: Lần đầu tiên xuất hiện một [[chính quyền kiểu mới của nhân dân, do dân và vì dân]], thủ tiêu bộ máy thống trị của đế quốc – phong kiến, thực hiện quyền tự do dân chủ và lập đội tự vệ đỏ bảo vệ dân.',
          'Tính ưu việt về [[kinh tế]]: Bãi bỏ các thứ thuế vô lí (thuế thân, thuế chợ, thuế đò…), tịch thu ruộng đất công và ruộng của địa chủ phản động chia cho dân cày nghèo, giảm tô cho nông dân.',
          'Tính ưu việt về [[văn hóa – xã hội]]: Mở lớp dạy chữ Quốc ngữ, xóa nạn mù chữ, bài trừ hủ tục mê tín dị đoan, giữ gìn trật tự trị an thôn xóm.'
        ] },
        { h:'3. Ý nghĩa của phong trào cách mạng 1930 – 1931' },
        { ul:[
          'Khẳng định trên thực tế quyền và [[vai trò lãnh đạo của Đảng]] đối với cách mạng Việt Nam.',
          'Hình thành [[khối liên minh công – nông vững chắc]] và để lại những bài học kinh nghiệm quý giá về tập hợp lực lượng và giành – giữ chính quyền ([[cuộc diễn tập đầu tiên]] cho CMT8 1945).'
        ] }
      ]
    },
    {
      id:'n-su8', branch:'su', topic:'su8', src:'tl',
      title:'Bài 8. Mặt trận Việt Minh, CMT8 1945 & Vai trò của Đảng CS Đông Dương',
      blocks:[
        { h:'1. Sự ra đời của Mặt trận Việt Minh (19/5/1941)' },
        { ul:[
          'Bối cảnh: Từ [[9/1940]], Nhật xâm lược Đông Dương, Pháp đầu hàng → nhân dân ta chịu cảnh [[một cổ hai tròng]] Pháp – Nhật.',
          'Tháng [[5/1941]], Nguyễn Ái Quốc chủ trì [[Hội nghị Trung ương 8]] tại Pác Bó (Cao Bằng), xác định nhiệm vụ bức thiết nhất là [[giải phóng dân tộc]].',
          'Ngày [[19/5/1941]], theo sáng kiến của Nguyễn Ái Quốc, [[Việt Nam Độc lập Đồng minh]] (gọi tắt là [[Mặt trận Việt Minh]]) được thành lập với các đoàn thể quần chúng mang tên [[Hội Cứu quốc]].',
          'Mục tiêu: Đoàn kết mọi người Việt Nam yêu nước không phân biệt giai cấp, tôn giáo, đảng phái để đánh đuổi phát xít Pháp – Nhật, giành độc lập tự do.'
        ] },
        { h:'2. Diễn biến Tổng khởi nghĩa tháng Tám năm 1945' },
        { ul:[
          'Thời cơ: Ngày [[15/8/1945]], Nhật Bản đầu hàng Đồng minh không điều kiện; quân Nhật rệu rã, chính quyền tay sai hoang mang trong khi [[quân Đồng minh chưa kịp vào Đông Dương]].',
          '[[18/8/1945]]: Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam là 4 tỉnh lị giành chính quyền sớm nhất.',
          '[[19/8/1945]]: Thắng lợi hoàn toàn ở [[Hà Nội]]; tiếp đó [[Huế (23/8)]], [[Sài Gòn (25/8)]]; 28/8 Đồng Nai Thượng và Hà Tiên là 2 tỉnh cuối cùng.',
          '[[2/9/1945]]: Chủ tịch Hồ Chí Minh đọc [[Tuyên ngôn Độc lập]] tại Quảng trường Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa.'
        ] },
        { h:'3. Đánh giá vai trò của Đảng Cộng sản Đông Dương trong CMT8 1945' },
        { ul:[
          '[[Hoạch định đường lối đúng đắn, sáng tạo]]: Kiên quyết chuyển hướng chiến lược (Hội nghị TW 6–8), đặt nhiệm vụ giải phóng dân tộc lên hàng đầu.',
          '[[Chuẩn bị chu đáo, toàn diện]] suốt 15 năm về lực lượng chính trị (Mặt trận Việt Minh), lực lượng vũ trang ([[Đội VNTTGPQ 22/12/1944]]) và căn cứ địa ([[Khu giải phóng Việt Bắc]]).',
          '[[Chỉ đạo linh hoạt, nhạy bén chớp thời cơ]]: Ra Chỉ thị “[[Nhật – Pháp bắn nhau và hành động của chúng ta]]” (12/3/1945) tạo cao trào kháng Nhật, và kịp thời phát lệnh Tổng khởi nghĩa khi Nhật đầu hàng (8/1945) → thắng lợi nhanh chóng trong vòng 15 ngày, ít đổ máu.'
        ] }
      ]
    },
    {
      id:'n-su9', branch:'su', topic:'su9', src:'tl',
      title:'Bài 9. Chiến tranh lạnh (1947–1989): Hậu quả & Trách nhiệm thế hệ trẻ',
      blocks:[
        { h:'1. Nguồn gốc & Biểu hiện chính (Trắc nghiệm trọng tâm)' },
        { ul:[
          'Khái niệm: Trạng thái đối đầu căng thẳng toàn diện (kinh tế, chính trị, quân sự, ý thức hệ) giữa [[Liên Xô]] (phe XHCN) và [[Mỹ]] (phe TBCN), không bùng nổ xung đột quân sự trực tiếp giữa hai siêu cường.',
          'Khởi đầu: Tháng [[3/1947]], Tổng thống Mỹ [[Tờ-ru-man]] đọc thông điệp công khai chống Liên Xô và các nước Đông Âu; tháng 6/1947 Mỹ đề ra [[Kế hoạch Mác-san]].',
          'Đối đầu quân sự: Mỹ lập khối [[NATO (4/1949)]]; Liên Xô và Đông Âu lập Hội đồng Tương trợ Kinh tế [[SEV (1949)]] và Tổ chức [[Hiệp ước Vác-sa-va (5/1955)]].',
          'Chấm dứt: Tháng [[12/1989]], tại cuộc gặp cấp cao trên đảo [[Man-ta]] (Goóc-ba-chốp và Bu-sơ), hai nước tuyên bố chấm dứt Chiến tranh lạnh.'
        ] },
        { h:'2. Hậu quả của Chiến tranh lạnh (Tự luận trọng tâm)' },
        { ul:[
          'Đẩy thế giới vào tình trạng [[căng thẳng kéo dài]], thường trực nguy cơ bùng nổ [[chiến tranh hạt nhân]] hủy diệt.',
          'Hai siêu cường và nhiều nước phải chi phí khổng lồ cho [[chạy đua vũ trang]], tiêu tốn sức người sức của làm suy yếu kinh tế, trong khi nhân loại thiếu hụt nguồn lực cho giáo dục, y tế, xóa đói giảm nghèo.',
          'Gây ra tình trạng [[chia cắt đất nước]] (Đức, bán đảo Triều Tiên…) và làm bùng nổ, kéo dài hàng loạt cuộc [[chiến tranh cục bộ]] ở châu Á, châu Phi, Mỹ La-tinh (như chiến tranh Triều Tiên, chiến tranh Việt Nam).'
        ] },
        { h:'3. Liên hệ trách nhiệm của thế hệ trẻ trong việc bảo vệ hòa bình hiện nay' },
        { ul:[
          'Hiểu rõ giá trị thiêng liêng của [[hòa bình]], học hỏi lịch sử để trân trọng sự hi sinh của các thế hệ cha anh.',
          'Không ngừng [[học tập, rèn luyện tri thức và kĩ năng]], làm chủ khoa học – công nghệ góp phần xây dựng đất nước hùng cường, tự chủ.',
          'Giữ thái độ [[tôn trọng độc lập, chủ quyền, văn hóa các dân tộc]], kịch liệt lên án chiến tranh xâm lược, bạo lực, phân biệt chủng tộc.',
          'Tích cực lan tỏa lối sống nhân ái, giải quyết mâu thuẫn bằng đối thoại hòa bình, chủ động hội nhập quốc tế hữu nghị và sẵn sàng bảo vệ vững chắc Tổ quốc.'
        ] }
      ]
    },

    /* ---------- ĐỊA LÍ ---------- */
    {
      id:'n-dia10', branch:'dia', topic:'dia10', src:'tl',
      title:'Bài 10. Dịch vụ: Vai trò các nhân tố ảnh hưởng đến phát triển & phân bố',
      blocks:[
        { h:'Phân tích 4 nhóm nhân tố quan trọng (tổng hợp chuẩn xác từ tài liệu)' },
        { ul:[
          '[[Trình độ phát triển kinh tế & Năng suất lao động]]: Quyết định quy mô, tốc độ tăng trưởng và sự đa dạng của các loại hình dịch vụ; thúc đẩy nhu cầu dịch vụ ngày càng phong phú.',
          '[[Quy mô, cơ cấu dân số, lao động & Sức mua]]: Dân số đông tạo thị trường tiêu thụ lớn và nguồn lao động dồi dào; sức mua và thu nhập cao làm mạng lưới dịch vụ tập trung mạnh ở các đô thị lớn.',
          '[[Vốn, khoa học – công nghệ, cơ sở hạ tầng & Chính sách]]: Vốn và KHCN thúc đẩy dịch vụ hiện đại (giao thông thông minh, thương mại điện tử, thanh toán số); cơ sở hạ tầng hiện đại hóa giúp thu hút đầu tư và nâng cao chất lượng dịch vụ; chính sách định hướng mở rộng thị trường.',
          '[[Vị trí địa lí, điều kiện tự nhiên & Văn hóa – lịch sử]]: Vị trí thuận lợi cho giao lưu, vận tải, trao đổi hàng hóa; khí hậu nhiệt đới và tài nguyên thiên nhiên – văn hóa là cơ sở phát triển du lịch quanh năm, ảnh hưởng tới thị hiếu tiêu dùng dịch vụ.'
        ] }
      ]
    },
    {
      id:'n-dia11', branch:'dia', topic:'dia11', src:'tl',
      title:'Bài 11. Thực hành: Xu hướng phát triển mới trong Thương mại & Du lịch',
      blocks:[
        { table:{
          head:['Ngành','Các xu hướng phát triển mới chủ yếu'],
          rows:[
            ['1. Ngành Thương mại',['Phát triển mạnh [[thương mại điện tử]], mua sắm trực tuyến và [[thanh toán không dùng tiền mặt]].','Hiện đại hóa hệ thống phân phối (siêu thị, trung tâm thương mại, chuỗi cung ứng thông minh).','Ứng dụng [[công nghệ số]] trong quản lí và kinh doanh; mở rộng thị trường trong nước và quốc tế.','Hướng đến [[tiêu dùng xanh, thương mại bền vững]] và hội nhập kinh tế quốc tế sâu rộng.']],
            ['2. Ngành Du lịch',['Phát triển [[du lịch bền vững, du lịch xanh]], gắn với bảo vệ môi trường và di sản văn hóa.','Đẩy mạnh [[du lịch trải nghiệm]], khám phá thiên nhiên, du lịch sinh thái, cộng đồng và văn hóa – lịch sử.','Đẩy mạnh [[chuyển đổi số, du lịch thông minh]] trong quảng bá, đặt tour, đặt vé, đặt phòng trực tuyến.','[[Đa dạng hóa sản phẩm và loại hình du lịch]] chất lượng cao, phát huy bản sắc văn hóa dân tộc.']]
          ]
        } }
      ]
    },
    {
      id:'n-dia12', branch:'dia', topic:'dia12', src:'tl',
      title:'Bài 12. Vùng Trung du và miền núi phía Bắc (Tự nhiên & Dân cư)',
      blocks:[
        { h:'1. Các thế mạnh tự nhiên để phát triển kinh tế của vùng' },
        { ul:[
          '[[Địa hình và đất]]: Địa hình đồi núi, cao nguyên rộng lớn với [[đất feralit]] chiếm ưu thế → thuận lợi phát triển lâm nghiệp, cây công nghiệp lâu năm ([[chè]]), cây ăn quả, cây dược liệu và chăn nuôi gia súc lớn.',
          '[[Khí hậu]]: Nhiệt đới ẩm gió mùa [[có mùa đông lạnh]], phân hóa theo độ cao → thích hợp trồng các cây trồng có nguồn gốc [[cận nhiệt và ôn đới]] (chè, rau, quả ôn đới, hồi, quế, tam thất…).',
          '[[Nguồn nước (Thủy điện)]]: Mạng lưới sông ngòi dày đặc, độ dốc lớn (sông Đà, sông Lô, sông Chảy…) → có [[trữ năng thủy điện lớn nhất cả nước]] và thuận lợi nuôi trồng thủy sản nước ngọt.',
          '[[Khoáng sản]]: Giàu tài nguyên khoáng sản (than, sắt, đồng, chì–kẽm, [[a-pa-tít]]…) → thuận lợi phát triển công nghiệp khai khoáng và luyện kim.',
          '[[Rừng & Du lịch]]: Diện tích rừng lớn, đa dạng sinh học cao → phát triển lâm nghiệp, chế biến gỗ; cảnh quan hùng vĩ, khí hậu mát mẻ cùng nhiều di tích lịch sử – văn hóa → phát triển du lịch sinh thái, văn hóa.'
        ] },
        { h:'2. Thành phần dân tộc, phân bố dân cư & chất lượng cuộc sống' },
        { svg: FIG_DIA12 },
        { ul:[
          '[[Thành phần dân tộc]]: Có thành phần dân tộc [[đa dạng nhất cả nước]] (Kinh, Tày, Thái, Mường, Nùng, H’Mông, Dao…); đồng bào [[dân tộc thiểu số chiếm hơn 50%]] dân số vùng, giàu bản sắc văn hóa và kinh nghiệm sản xuất nông – lâm nghiệp.',
          '[[Phân bố dân cư]]: Mật độ dân số [[thấp và phân bố không đều]]; người Kinh tập trung nhiều ở trung du, thung lũng và đô thị; vùng núi cao thưa thớt; dân cư chủ yếu sống ở [[nông thôn]].',
          '[[Chất lượng cuộc sống]]: Đời sống nhân dân ngày càng được cải thiện nhờ phát triển kinh tế – xã hội; tuy nhiên nhìn chung vẫn [[thấp hơn trung bình cả nước]], còn chênh lệch giữa thành thị với nông thôn, vùng cao và khó khăn về thu nhập, giáo dục, y tế → cần tiếp tục đầu tư phát triển bền vững.'
        ] }
      ]
    },
    {
      id:'n-dia13', branch:'dia', topic:'dia13', src:'tl',
      title:'Bài 13. Vùng Đồng bằng sông Hồng: Vấn đề phát triển kinh tế biển',
      blocks:[
        { h:'1. Tiềm năng phát triển kinh tế biển' },
        { ul:[
          'Có [[đường bờ biển dài và vùng biển rộng]] thuộc [[vịnh Bắc Bộ]], là cửa ngõ hướng ra biển của toàn miền Bắc.',
          'Có nhiều bãi biển, vịnh, đảo và quần đảo đẹp nổi tiếng ([[vịnh Hạ Long, Cát Bà, Bạch Long Vĩ]]…) thuận lợi phát triển du lịch biển – đảo.',
          'Có nhiều cửa sông lớn tạo điều kiện xây dựng [[hệ thống cảng biển nước sâu]].',
          'Nguồn lợi [[hải sản phong phú]], nhiều ngư trường lớn gần và xa bờ.'
        ] },
        { h:'2. Các ngành kinh tế biển phát triển' },
        { ul:[
          '[[Khai thác và nuôi trồng thủy sản]]: Đẩy mạnh đánh bắt xa bờ gắn với bảo vệ chủ quyền, nuôi trồng thủy sản nước lợ, nước mặn có giá trị kinh tế cao.',
          '[[Giao thông vận tải biển và cảng biển]]: Phát triển hệ thống cảng biển hiện đại (Hải Phòng, Quảng Ninh), là trung tâm logistics và xuất nhập khẩu lớn phía Bắc.',
          '[[Du lịch biển – đảo]]: Phát triển mạnh du lịch nghỉ dưỡng, tham quan vịnh, du lịch sinh thái biển đảo.',
          '[[Công nghiệp và khu kinh tế ven biển]]: Thu hút đầu tư phát triển công nghiệp gắn với cảng biển và các khu kinh tế ven biển tiêu biểu ([[Vân Đồn, Đình Vũ – Cát Hải]]…).'
        ] },
        { h:'3. Khó khăn & Giải pháp phát triển bền vững' },
        { ul:[
          'Khó khăn: [[Ô nhiễm môi trường biển]] từ chất thải công nghiệp, sinh hoạt và giao thông biển; nguồn lợi thủy sản có nguy cơ suy giảm; thiên tai như [[bão, biến đổi khí hậu, nước biển dâng và xói lở bờ biển]].',
          'Giải pháp: Khai thác tài nguyên biển hợp lí; kiểm soát và bảo vệ môi trường biển – hải đảo; phát triển du lịch biển bền vững; đẩy mạnh ứng dụng [[khoa học – công nghệ]] trong đánh bắt, nuôi trồng và vận hành cảng biển xanh.'
        ] }
      ]
    }
  ],

  mcq:[
    /* ---- LỊCH SỬ (16 câu phủ Bài 4, 6, 8, 9) ---- */
    { id:'su-m1', branch:'su', topic:'su4', q:'Câu 1. Sự kiện nào châm ngòi cho Chiến tranh thế giới thứ hai (1939 – 1945) chính thức bùng nổ ở châu Âu?', opts:['A. Đức tấn công Ba Lan (1/9/1939).','B. Đức tấn công Liên Xô (22/6/1941).','C. Nhật đánh Trân Châu Cảng (7/12/1941).','D. Hội nghị Muy-ních năm 1938.'], ans:0, why:'Ngày 1/9/1939, phát xít Đức tấn công Ba Lan; 3/9/1939 Anh và Pháp tuyên chiến với Đức — Chiến tranh thế giới thứ hai bùng nổ.' },
    { id:'su-m2', branch:'su', topic:'su4', q:'Câu 2. Chiến thắng nào của Hồng quân Liên Xô đã tạo nên bước ngoặt xoay chuyển cục diện Chiến tranh thế giới thứ hai, đẩy phe phát xít vào thế phòng ngự?', opts:['A. Chiến thắng Mát-xcơ-va.','B. Chiến thắng Xta-lin-grát.','C. Chiến dịch đổ bộ Noóc-măng-đi.','D. Chiến thắng Béc-lin.'], ans:1, why:'Chiến thắng Xta-lin-grát (11/1942 – 2/1943) đánh dấu bước ngoặt căn bản của chiến tranh: Liên Xô và Đồng minh chuyển sang phản công trên các mặt trận.' },
    { id:'su-m3', branch:'su', topic:'su4', q:'Câu 3. Quốc gia nào chịu tổn thất nặng nề nhất về người và của nhưng lại giữ vai trò quyết định hàng đầu trong việc tiêu diệt chủ nghĩa phát xít ở Chiến tranh thế giới thứ hai?', opts:['A. Anh.','B. Pháp.','C. Mỹ.','D. Liên Xô.'], ans:3, why:'Liên Xô gánh chịu sức ép chủ lực của quân đội phát xít Đức (hi sinh ~27 triệu người) và giữ vai trò quyết định đánh bại phe phát xít.' },
    { id:'su-m4', branch:'su', topic:'su4', q:'Câu 4. Chiến tranh thế giới thứ hai hoàn toàn kết thúc vào ngày 15/8/1945 gắn với sự kiện nào?', opts:['A. Phát xít Đức đầu hàng tại Béc-lin.','B. Phát xít I-ta-li-a rút khỏi chiến tranh.','C. Quân phiệt Nhật Bản tuyên bố đầu hàng Đồng minh không điều kiện.','D. Quân Đồng minh mở mặt trận thứ hai ở Tây Âu.'], ans:2, why:'Sau khi Mỹ ném bom nguyên tử và Hồng quân Liên Xô đánh tan đạo quân Quan Đông, Nhật Bản đầu hàng không điều kiện ngày 15/8/1945.' },

    { id:'su-m5', branch:'su', topic:'su6', q:'Câu 5. Sự kiện tháng 12/1920 đánh dấu bước ngoặt trong cuộc đời hoạt động của Nguyễn Ái Quốc: từ chủ nghĩa yêu nước đến với chủ nghĩa Mác – Lê-nin và đi theo con đường cách mạng vô sản là', opts:['A. Gửi Yêu sách của nhân dân An Nam tới Hội nghị Véc-xai.','B. Đọc Sơ thảo Luận cương của Lê-nin trên báo Nhân đạo.','C. Tham dự Đại hội Tua, bỏ phiếu gia nhập Quốc tế Cộng sản và sáng lập Đảng Cộng sản Pháp.','D. Xuất bản tác phẩm Đường Kách mệnh ở Quảng Châu.'], ans:2, why:'Tại Đại hội Tua (12/1920), Nguyễn Ái Quốc trở thành người cộng sản Việt Nam đầu tiên, khẳng định con đường cách mạng vô sản.' },
    { id:'su-m6', branch:'su', topic:'su6', q:'Câu 6. Tác phẩm tập hợp các bài giảng chính trị của Nguyễn Ái Quốc tại Quảng Châu (1925–1927), chuẩn bị trực tiếp về tư tưởng và chính trị cho sự ra đời của Đảng là', opts:['A. Bản án chế độ thực dân Pháp.','B. Đường Kách mệnh.','C. Chính cương vắn tắt.','D. Nhật kí trong tù.'], ans:1, why:'Năm 1927, cuốn “Đường Kách mệnh” được xuất bản, trang bị lí luận cách mạng giải phóng dân tộc cho cán bộ Hội VNCM Thanh niên.' },
    { id:'su-m7', branch:'su', topic:'su6', q:'Câu 7. Ba tổ chức cộng sản ra đời trong năm 1929 ở Việt Nam theo đúng thứ tự thời gian là', opts:['A. Đông Dương Cộng sản đảng → An Nam Cộng sản đảng → Đông Dương Cộng sản liên đoàn.','B. An Nam Cộng sản đảng → Đông Dương Cộng sản đảng → Đông Dương Cộng sản liên đoàn.','C. Đông Dương Cộng sản liên đoàn → Đông Dương Cộng sản đảng → An Nam Cộng sản đảng.','D. Hội VNCM Thanh niên → Tân Việt → Đông Dương Cộng sản đảng.'], ans:0, why:'Lần lượt ra đời: 6/1929 Đông Dương Cộng sản đảng (Bắc Kì), 8/1929 An Nam Cộng sản đảng (Nam Kì), 9/1929 Đông Dương Cộng sản liên đoàn (Trung Kì/Sài Gòn).' },
    { id:'su-m8', branch:'su', topic:'su6', q:'Câu 8. Điểm sáng tạo lớn nhất trong Cương lĩnh chính trị đầu tiên của Đảng Cộng sản Việt Nam (2/1930) do Nguyễn Ái Quốc soạn thảo là xác định nhiệm vụ chiến lược:', opts:['A. Chỉ tập trung đấu tranh giai cấp, chưa đặt vấn đề dân tộc.','B. Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản.','C. Kêu gọi thực dân Pháp ban bố quyền tự trị cho Đông Dương.','D. Chỉ sử dụng hình thức đấu tranh nghị trường hòa bình.'], ans:1, why:'Cương lĩnh xác định kết hợp chặt chẽ độc lập dân tộc và ruộng đất dân cày — làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản.' },

    { id:'su-m9', branch:'su', topic:'su8', q:'Câu 9. Tại Hội nghị Trung ương 8 (5/1941) ở Pác Bó (Cao Bằng), Mặt trận nào được thành lập để tập hợp toàn dân đánh Pháp – Nhật?', opts:['A. Mặt trận Dân chủ Đông Dương.','B. Mặt trận Thống nhất dân tộc phản đế Đông Dương.','C. Mặt trận Việt Minh (Việt Nam Độc lập Đồng minh).','D. Mặt trận Liên Việt.'], ans:2, why:'Ngày 19/5/1941, Hội nghị TW 8 quyết định thành lập Mặt trận Việt Minh với các tổ chức quần chúng mang tên Hội Cứu quốc.' },
    { id:'su-m10', branch:'su', topic:'su8', q:'Câu 10. Chỉ thị “Nhật – Pháp bắn nhau và hành động của chúng ta” (12/3/1945) được Ban Thường vụ Trung ương Đảng ban hành ngay sau sự kiện nào?', opts:['A. Nhật đảo chính lật đổ Pháp ở Đông Dương (9/3/1945).','B. Nhật đầu hàng Đồng minh (15/8/1945).','C. Đức tấn công Ba Lan (1/9/1939).','D. Đội VNTTGPQ thành lập (22/12/1944).'], ans:0, why:'Đêm 9/3/1945 Nhật đảo chính Pháp; ngày 12/3/1945 Đảng kịp thời xác định kẻ thù duy nhất là phát xít Nhật và phát động cao trào Kháng Nhật cứu nước.' },
    { id:'su-m11', branch:'su', topic:'su8', q:'Câu 11. Điều kiện khách quan thuận lợi tạo nên “thời cơ ngàn năm có một” cho Tổng khởi nghĩa tháng Tám năm 1945 là', opts:['A. Quân Đồng minh vừa tiến vào giải giáp quân Nhật ở Hà Nội.','B. Nhật Bản tuyên bố đầu hàng Đồng minh không điều kiện và quân Đồng minh chưa kịp tiến vào Đông Dương.','C. Thực dân Pháp vừa quay trở lại chiếm Sài Gòn.','D. Chính phủ Trần Trọng Kim tự nguyện trao trả chính quyền từ đầu tháng 7/1945.'], ans:1, why:'Từ 15/8/1945 đến trước khi quân Đồng minh vào Đông Dương (đầu tháng 9/1945) là khoảng thời gian kẻ thù cũ ngã gục, kẻ thù mới chưa tới.' },
    { id:'su-m12', branch:'su', topic:'su8', q:'Câu 12. Trong Tổng khởi nghĩa tháng Tám năm 1945, thắng lợi ở ba đô thị lớn lần lượt diễn ra vào các ngày nào?', opts:['A. Hà Nội (19/8) → Huế (23/8) → Sài Gòn (25/8).','B. Sài Gòn (19/8) → Hà Nội (23/8) → Huế (25/8).','C. Huế (18/8) → Hà Nội (19/8) → Sài Gòn (28/8).','D. Hà Nội (16/8) → Huế (19/8) → Sài Gòn (23/8).'], ans:0, why:'19/8 giành chính quyền tại Hà Nội, 23/8 tại Huế và 25/8 tại Sài Gòn, làm sụp đổ hoàn toàn bộ máy thống trị của tay sai trên toàn quốc.' },

    { id:'su-m13', branch:'su', topic:'su9', q:'Câu 13. Sự kiện nào thường được xem là mốc mở đầu chính thức của cuộc Chiến tranh lạnh giữa hai siêu cường Mỹ và Liên Xô?', opts:['A. Hội nghị I-an-ta (2/1945).','B. Thông điệp của Tổng thống Mỹ Tờ-ru-man (3/1947).','C. Tổ chức Hiệp ước Vác-sa-va thành lập (5/1955).','D. Cuộc gặp cấp cao tại đảo Man-ta (12/1989).'], ans:1, why:'Tháng 3/1947, Tổng thống Mỹ Tờ-ru-man đọc thông điệp trước Quốc hội, khẳng định sự tồn tại của Liên Xô là nguy cơ lớn và công khai phát động cuộc chiến tranh lạnh.' },
    { id:'su-m14', branch:'su', topic:'su9', q:'Câu 14. Tổ chức quân sự của các nước phương Tây do Mỹ đứng đầu thành lập vào tháng 4/1949 trong Chiến tranh lạnh là', opts:['A. Khối quân sự Bắc Đại Tây Dương (NATO).','B. Hội đồng tương trợ kinh tế (SEV).','C. Tổ chức Hiệp ước Vác-sa-va.','D. Liên hợp quốc (UN).'], ans:0, why:'4/1949 Mỹ và 11 nước đồng minh thành lập khối NATO; đáp lại, 5/1955 Liên Xô và các nước Đông Âu lập Tổ chức Hiệp ước Vác-sa-va.' },
    { id:'su-m15', branch:'su', topic:'su9', q:'Câu 15. Đặc trưng nổi bật của cuộc Chiến tranh lạnh (1947 – 1989) là', opts:['A. Mỹ và Liên Xô trực tiếp tấn công hạt nhân vào lãnh thổ của nhau.','B. Đối đầu gay gắt về chính trị, kinh tế, quân sự, chạy đua vũ trang và chiến tranh cục bộ nhưng không xung đột quân sự trực tiếp giữa Mỹ và Liên Xô.','C. Chỉ diễn ra ở phạm vi châu Âu, không lan sang châu Á.','D. Sự hợp tác chặt chẽ về quân sự giữa NATO và Vác-sa-va.'], ans:1, why:'Hai siêu cường tránh đối đầu quân sự trực tiếp vì cân bằng răn đe hạt nhân, nhưng chạy đua vũ trang khốc liệt và can dự vào các cuộc chiến tranh cục bộ.' },
    { id:'su-m16', branch:'su', topic:'su9', q:'Câu 16. Cuộc gặp gỡ không chính thức giữa M. Goóc-ba-chốp (Liên Xô) và G. Bu-sơ (Mỹ) tại đâu vào tháng 12/1989 đã tuyên bố chấm dứt Chiến tranh lạnh?', opts:['A. Giơ-ne-vơ (Thụy Sĩ).','B. I-an-ta (Liên Xô).','C. Đảo Man-ta (Địa Trung Hải).','D. Pa-ri (Pháp).'], ans:2, why:'Tháng 12/1989 tại đảo Man-ta, Liên Xô và Mỹ cùng tuyên bố chấm dứt Chiến tranh lạnh, mở ra xu thế hòa hoãn đối thoại.' },

    /* ---- ĐỊA LÍ (12 câu phủ Bài 10, 11, 12, 13) ---- */
    { id:'dia-m1', branch:'dia', topic:'dia10', q:'Câu 1. Nhân tố nào có vai trò quyết định đến quy mô, tốc độ tăng trưởng và cơ cấu đa dạng của các ngành dịch vụ?', opts:['A. Trình độ phát triển kinh tế và năng suất lao động.','B. Tài nguyên du lịch tự nhiên.','C. Địa hình và đường bờ biển.','D. Mật độ dân số ở miền núi.'], ans:0, why:'Theo Bài 10: Trình độ phát triển kinh tế và năng suất lao động xã hội quyết định quy mô, tốc độ phát triển và sự đa dạng của các ngành dịch vụ.' },
    { id:'dia-m2', branch:'dia', topic:'dia10', q:'Câu 2. Sự phân bố dày đặc của các trung tâm dịch vụ ở Hà Nội, TP. Hồ Chí Minh, Đà Nẵng chịu tác động trực tiếp nhất từ nhân tố nào?', opts:['A. Trữ lượng khoáng sản lớn.','B. Quy mô dân số đông, sức mua cao và nguồn lao động dồi dào.','C. Diện tích đất feralit lớn.','D. Tỉ lệ người dân tộc thiểu số cao.'], ans:1, why:'Dân cư đông, tập trung cao và sức mua lớn tạo ra nhu cầu tiêu dùng dịch vụ đa dạng, thúc đẩy mạng lưới dịch vụ phát triển mạnh.' },
    { id:'dia-m3', branch:'dia', topic:'dia10', q:'Câu 3. Khoa học – công nghệ hiện đại ảnh hưởng rõ nét nhất đến ngành dịch vụ nước ta hiện nay thông qua biểu hiện nào?', opts:['A. Giảm tỉ trọng thanh toán không dùng tiền mặt.','B. Phát triển thương mại điện tử, giao thông thông minh và số hóa dịch vụ.','C. Thu hẹp quy mô các trung tâm thương mại.','D. Chỉ giữ lại các hình thức vận tải thô sơ.'], ans:1, why:'KHCN hiện đại thúc đẩy số hóa dịch vụ: thương mại điện tử, giao thông thông minh, ngân hàng số và du lịch thông minh.' },

    { id:'dia-m4', branch:'dia', topic:'dia11', q:'Câu 4. Xu hướng nào sau đây KHÔNG phản ánh đúng hướng phát triển mới của ngành thương mại nước ta?', opts:['A. Đẩy mạnh thương mại điện tử và thanh toán không dùng tiền mặt.','B. Hiện đại hóa chuỗi cung ứng và hệ thống phân phối bán lẻ.','C. Hướng tới tiêu dùng xanh, bền vững.','D. Hạn chế mở rộng thị trường xuất khẩu quốc tế, quay về tự cung tự cấp.'], ans:3, why:'Ngành thương mại hiện đại vừa mở rộng thị trường trong nước và quốc tế vừa hội nhập sâu rộng.' },
    { id:'dia-m5', branch:'dia', topic:'dia11', q:'Câu 5. Xu hướng trọng tâm của ngành du lịch Việt Nam hiện nay nhằm vừa thu hút khách vừa gìn giữ môi trường là', opts:['A. Phát triển du lịch bền vững gắn với du lịch xanh và trải nghiệm văn hóa – thiên nhiên.','B. Khai thác ồ ạt di sản tự nhiên không giới hạn sức chứa.','C. Cắt giảm hoàn toàn ứng dụng đặt dịch vụ trực tuyến.','D. Chỉ phát triển một loại hình du lịch duy nhất là nghỉ dưỡng biển.'], ans:0, why:'Bài 11 nhấn mạnh đa dạng hóa loại hình trải nghiệm (sinh thái, cộng đồng, văn hóa), chuyển đổi số và phát triển du lịch xanh bền vững.' },

    { id:'dia-m6', branch:'dia', topic:'dia12', q:'Câu 6. Thế mạnh nổi bật nhất về tài nguyên nước giúp Trung du và miền núi phía Bắc giữ vị trí hàng đầu cả nước về phát triển công nghiệp điện là', opts:['A. Nguồn nước ngầm mặn ven biển.','B. Hệ thống sông ngòi dày đặc chảy qua địa hình dốc (tiềm năng thủy điện lớn nhất cả nước).','C. Sông có độ dốc rất nhỏ, nhiều cửa biển lớn.','D. Khí hậu khô hạn quanh năm, nhiều giờ nắng nhất nước.'], ans:1, why:'Sông ngòi ở đây dày đặc, chảy qua địa hình dốc (như sông Đà) tạo trữ năng thủy điện lớn nhất cả nước.' },
    { id:'dia-m7', branch:'dia', topic:'dia12', q:'Câu 7. Đặc điểm khí hậu nhiệt đới ẩm gió mùa có mùa đông lạnh và phân hóa theo độ cao của TDMNPB tạo thế mạnh đặc biệt gì cho nông nghiệp?', opts:['A. Trồng cây công nghiệp nhiệt đới duy nhất là cao su và dừa.','B. Phát triển các cây công nghiệp, cây ăn quả và dược liệu nguồn gốc cận nhiệt – ôn đới (chè, hồi, quế, tam thất…).','C. Nuôi trồng thủy sản nước lợ quy mô lớn nhất cả nước.','D. Làm muối và đánh bắt hải sản xa bờ.'], ans:1, why:'Mùa đông lạnh kết hợp đất feralit giúp TDMNPB nổi tiếng về chè, cây ăn quả ôn đới và dược liệu quý.' },
    { id:'dia-m8', branch:'dia', topic:'dia12', q:'Câu 8. Loại khoáng sản phi kim loại tập trung trữ lượng lớn ở Lào Cai, là nguyên liệu quan trọng sản xuất phân lân ở Trung du và miền núi phía Bắc là', opts:['A. Dầu mỏ.','B. A-pa-tít.','C. Bô-xít.','D. Cát thủy tinh.'], ans:1, why:'TDMNPB giàu khoáng sản than, sắt, đồng, chì–kẽm và đặc biệt là a-pa-tít ở Lào Cai.' },
    { id:'dia-m9', branch:'dia', topic:'dia12', q:'Câu 9. Nhận xét nào sau đây ĐÚNG về dân cư và xã hội vùng Trung du và miền núi phía Bắc?', opts:['A. Thành phần dân tộc ít đa dạng, dân tộc thiểu số chiếm dưới 10%.','B. Có mật độ dân số cao nhất cả nước.','C. Thành phần dân tộc đa dạng nhất cả nước (DTTS > 50%); dân cư phân bố không đều, chủ yếu sống ở nông thôn.','D. Chất lượng cuộc sống cao hơn hẳn mức trung bình cả nước, không có sự chênh lệch vùng cao – thành thị.'], ans:2, why:'TDMNPB có tỉ lệ DTTS > 50%, mật độ dân số thấp và phân bố không đều; đời sống cải thiện nhưng vẫn thấp hơn TB cả nước.' },

    { id:'dia-m10', branch:'dia', topic:'dia13', q:'Câu 10. Điều kiện tự nhiên nổi bật giúp vùng Đồng bằng sông Hồng phát triển mạnh giao thông vận tải biển và cảng biển là', opts:['A. Vịnh Bắc Bộ rộng, đường bờ biển có nhiều cửa sông đổ ra biển và vũng vịnh kín gió.','B. Địa hình vùng núi cao chia cắt mạnh, nhiều hẻm vực.','C. Diện tích rừng ngập mặn lớn nhất cả nước ở Cà Mau.','D. Vị trí giáp với Campuchia và Lào về phía đông.'], ans:0, why:'ĐBSH tiếp giáp vịnh Bắc Bộ với nhiều cửa sông và khu vực biển kín gió thuận lợi xây dựng cảng biển (Hải Phòng, Cái Lân…).' },
    { id:'dia-m11', branch:'dia', topic:'dia13', q:'Câu 11. Hai khu kinh tế ven biển tiêu biểu ở vùng Đồng bằng sông Hồng đang thu hút mạnh mẽ đầu tư công nghiệp – cảng biển – dịch vụ là', opts:['A. Chu Lai và Dung Quất.','B. Vân Đồn (Quảng Ninh) và Đình Vũ – Cát Hải (Hải Phòng).','C. Nghi Sơn và Vũng Áng.','D. Nhơn Hội và Phú Quốc.'], ans:1, why:'Hai KKT ven biển động lực của kinh tế biển ĐBSH là Vân Đồn (Quảng Ninh) và Đình Vũ – Cát Hải (Hải Phòng).' },
    { id:'dia-m12', branch:'dia', topic:'dia13', q:'Câu 12. Thách thức tự nhiên và môi trường nào ĐANG đặt ra yêu cầu cấp bách khi phát triển kinh tế biển ở Đồng bằng sông Hồng?', opts:['A. Bão, nước biển dâng, xói lở bờ biển cùng nguy cơ ô nhiễm môi trường biển và suy giảm nguồn lợi thủy sản.','B. Động đất và núi lửa phun trào thường xuyên.','C. Khí hậu hoang mạc khô hạn, không có mưa.','D. Thiếu hoàn toàn cảng biển và cửa sông.'], ans:0, why:'Bài 13 nêu rõ các khó khăn chính: ô nhiễm môi trường biển, nguy cơ suy giảm thủy sản, bão, nước biển dâng và xói lở bờ biển.' }
  ],

  tf:[
    {
      id:'su-tf1', branch:'su', topic:'su6',
      stem:'Câu 1. Em hãy quan sát sơ đồ sự ra đời ba tổ chức cộng sản năm 1929:',
      fig: FIG_H63,
      items:[
        { t:'Ba tổ chức cộng sản lần lượt ra đời ở cả ba kì vào nửa cuối năm 1929 (tháng 6, tháng 8 và tháng 9/1929).', ans:true, why:'Sơ đồ thể hiện rõ mốc 6–1929 (ĐDCSĐ), 8–1929 (ANCSĐ) và 9–1929 (ĐDCSLĐ).' },
        { t:'Tân Việt Cách mạng đảng là tổ chức tiền thân trực tiếp phân hóa thành Đông Dương Cộng sản đảng.', ans:false, why:'Hội Việt Nam Cách mạng Thanh niên phân hóa thành Đông Dương Cộng sản đảng (6/1929) và An Nam Cộng sản đảng (8/1929); Tân Việt lập Đông Dương Cộng sản liên đoàn (9/1929).' },
        { t:'Sự tồn tại song song ba tổ chức hoạt động riêng rẽ gây nguy cơ chia rẽ lực lượng cách mạng.', ans:true, why:'Do hoạt động riêng rẽ, công kích tranh giành ảnh hưởng lẫn nhau nên cần hợp nhất gấp.' },
        { t:'Đầu năm 1930, Nguyễn Ái Quốc đã triệu tập và chủ trì Hội nghị hợp nhất tại Hương Cảng để lập Đảng Cộng sản Việt Nam.', ans:true, why:'Đúng theo nội dung Bài 6.' }
      ]
    },
    {
      id:'su-tf2', branch:'su', topic:'su7',
      stem:'Câu 2. Cho đoạn tư liệu về Xô viết Nghệ – Tĩnh (1930–1931): “Từ tháng 9/1930, chính quyền thực dân – phong kiến ở nhiều xã, huyện thuộc Nghệ An và Hà Tĩnh bị tan rã. Các Ủy ban nông hội đứng ra quản lí mọi mặt đời sống chính trị, kinh tế, văn hóa, xã hội ở nông thôn.”',
      items:[
        { t:'Chính quyền Xô viết Nghệ – Tĩnh hình thành khi phong trào cách mạng 1930–1931 phát triển tới đỉnh cao.', ans:true, why:'Đỉnh cao phong trào diễn ra vào tháng 9–10/1930 tại Nghệ An và Hà Tĩnh.' },
        { t:'Chính quyền Xô viết vẫn duy trì nguyên vẹn các thứ thuế thân, thuế chợ do thực dân Pháp đặt ra.', ans:false, why:'Chính quyền Xô viết đã bãi bỏ các thứ thuế vô lí và chia lại ruộng công cho dân cày.' },
        { t:'Xô viết Nghệ – Tĩnh thể hiện tính ưu việt là chính quyền thực sự của dân, do dân và vì dân.', ans:true, why:'Lần đầu tiên nông dân được làm chủ, học chữ Quốc ngữ, bài trừ mê tín và tự bảo vệ chính quyền.' },
        { t:'Phong trào 1930–1931 đã bước đầu hình thành khối liên minh công – nông dưới sự lãnh đạo của Đảng.', ans:true, why:'Đúng theo ý nghĩa lịch sử Bài 7.' }
      ]
    },
    {
      id:'su-tf3', branch:'su', topic:'su9',
      stem:'Câu 3. Cho thông tin về Chiến tranh lạnh (1947 – 1989): “Chiến tranh lạnh là cuộc đối đầu căng thẳng giữa hai phe TBCN (Mỹ đứng đầu) và XHCN (Liên Xô đứng đầu) suốt hơn 4 thập kỉ, đẩy nhân loại đứng trước nhiều hệ lụy nặng nề.”',
      items:[
        { t:'Chiến tranh lạnh kéo dài từ năm 1947 (Thông điệp Tờ-ru-man) đến năm 1989 (gặp gỡ Man-ta).', ans:true, why:'Đúng mốc thời gian 1947 – 1989 của Bài 9.' },
        { t:'Trong Chiến tranh lạnh, Mỹ và Liên Xô đã giao chiến trực tiếp bằng vũ khí hạt nhân.', ans:false, why:'Không xảy ra xung đột quân sự trực tiếp giữa Mỹ và Liên Xô, nhưng có chạy đua vũ trang và chiến tranh cục bộ.' },
        { t:'Hậu quả lớn của Chiến tranh lạnh là tiêu tốn khổng lồ tiền bạc chạy đua vũ trang, chia cắt lãnh thổ và xung đột khu vực kéo dài.', ans:true, why:'Đúng với nội dung phân tích hậu quả Chiến tranh lạnh.' },
        { t:'Bài học lịch sử đặt ra trách nhiệm cho thế hệ trẻ là bảo vệ hòa bình, giải quyết tranh chấp bằng đối thoại và tôn trọng chủ quyền quốc gia.', ans:true, why:'Đúng với phần liên hệ thực tiễn của Bài 9.' }
      ]
    },
    {
      id:'dia-tf1', branch:'dia', topic:'dia10',
      stem:'Câu 4. Cho nhận định về ngành Dịch vụ và Thương mại – Du lịch nước ta (Bài 10 – 11):',
      items:[
        { t:'Kinh tế phát triển làm quy mô và loại hình dịch vụ ngày càng mở rộng, đa dạng.', ans:true, why:'Đúng vai trò nhân tố kinh tế trong Bài 10.' },
        { t:'Thương mại điện tử và thanh toán không dùng tiền mặt đang ngày càng phổ biến trong ngành thương mại.', ans:true, why:'Đúng xu hướng chuyển đổi số ngành thương mại (Bài 11).' },
        { t:'Ngành du lịch chỉ phát triển du lịch đại trà, không cần chú trọng bảo vệ môi trường và di sản văn hóa.', ans:false, why:'Xu hướng mới là phát triển du lịch xanh, du lịch bền vững gắn với bảo vệ môi trường và di sản.' },
        { t:'Vị trí địa lí thuận lợi và khí hậu nhiệt đới tạo điều kiện phát triển du lịch và giao thương quanh năm.', ans:true, why:'Đúng theo nội dung Bài 10.' }
      ]
    },
    {
      id:'dia-tf2', branch:'dia', topic:'dia12',
      stem:'Câu 5. Quan sát bảng số liệu về vùng Trung du và miền núi phía Bắc:',
      fig: FIG_DIA12,
      items:[
        { t:'Mật độ dân số của Trung du và miền núi phía Bắc thấp hơn một nửa mức trung bình cả nước (136 so với 297 người/km²).', ans:true, why:'136 < 297/2 = 148,5 → mật độ dân số rất thấp.' },
        { t:'Dân cư trong vùng tập trung chủ yếu ở các đô thị lớn (trên 70%).', ans:false, why:'Bảng ghi rõ tỉ lệ dân nông thôn là 79,5% (tức dân đô thị chỉ 20,5%).' },
        { t:'Tỉ lệ hộ nghèo theo chuẩn đa chiều của vùng (13,4%) cao hơn đáng kể so với mức trung bình cả nước (4,4%).', ans:true, why:'13,4% cao gấp hơn 3 lần mức trung bình cả nước, phản ánh khó khăn chất lượng cuộc sống vùng cao.' },
        { t:'Địa hình đồi núi cùng mùa đông lạnh tạo bất lợi tuyệt đối, không phát triển được nông – lâm nghiệp hay thủy điện.', ans:false, why:'Ngược lại, đất feralit + mùa đông lạnh thuận lợi chè, cây ăn quả, dược liệu; sông dốc cho thủy điện lớn nhất cả nước.' }
      ]
    },
    {
      id:'dia-tf3', branch:'dia', topic:'dia13',
      stem:'Câu 6. Cho thông tin về phát triển kinh tế biển vùng Đồng bằng sông Hồng (Bài 13):',
      items:[
        { t:'Đồng bằng sông Hồng tiếp giáp vịnh Bắc Bộ với nhiều bãi biển, đảo đẹp như vịnh Hạ Long, Cát Bà, Bạch Long Vĩ.', ans:true, why:'Đúng tiềm năng tự nhiên phát triển kinh tế biển của vùng.' },
        { t:'Hệ thống cảng biển ở Hải Phòng, Quảng Ninh giữ vai trò là cửa ngõ logistics và xuất nhập khẩu trọng điểm miền Bắc.', ans:true, why:'Đúng vai trò ngành GTVT biển và cảng biển (Bài 13).' },
        { t:'Vân Đồn và Đình Vũ – Cát Hải là hai khu kinh tế ven biển lớn góp phần thu hút đầu tư công nghiệp – dịch vụ biển.', ans:true, why:'Đúng theo Bài 13.' },
        { t:'Kinh tế biển ĐBSH không chịu tác động của bão, nước biển dâng hay ô nhiễm môi trường biển.', ans:false, why:'Khó khăn nổi bật của vùng là bão, nước biển dâng, xói lở bờ biển và nguy cơ ô nhiễm môi trường biển.' }
      ]
    }
  ],

  short:[
    {
      id:'dia-s1', branch:'dia', topic:'dia12',
      q:'Câu 1. Dựa vào bảng số liệu Bài 12: năm 2021, mật độ dân số vùng Trung du và miền núi phía Bắc là 136 người/km², cả nước là 297 người/km². Mật độ dân số vùng TDMNPB bằng bao nhiêu phần trăm (%) mức trung bình cả nước (làm tròn 1 chữ số thập phân)?',
      ans:45.8, unit:'%', round:1, tol:0.1,
      steps:['Tỉ lệ = (136 : 297) × 100 = 45,791… %','Làm tròn đến 1 chữ số thập phân → 45,8 %.']
    },
    {
      id:'dia-s2', branch:'dia', topic:'dia12',
      q:'Câu 2. Tỉ lệ dân nông thôn của vùng TDMNPB là 79,5%. Tỉ lệ dân thành thị của vùng chiếm bao nhiêu phần trăm (%)?',
      ans:20.5, unit:'%', round:1, tol:0,
      steps:['Tổng số dân bằng 100% = Thành thị + Nông thôn.','Tỉ lệ dân thành thị = 100% − 79,5% = 20,5 %.']
    },
    {
      id:'su-s3', branch:'su', topic:'su4',
      q:'Câu 3. Chiến tranh thế giới thứ hai bắt đầu từ ngày 1/9/1939 và kết thúc vào ngày 15/8/1945 (tính tròn theo năm: 1939 đến 1945). Cuộc chiến kéo dài gần đúng bao nhiêu năm?',
      ans:6, unit:'năm', round:0, tol:0,
      steps:['1945 − 1939 = 6 năm (chính xác là 5 năm 11 tháng 14 ngày, gần đúng 6 năm).']
    },
    {
      id:'su-s4', branch:'su', topic:'su9',
      q:'Câu 4. Chiến tranh lạnh diễn ra từ năm 1947 đến năm 1989. Cuộc đối đầu này kéo dài bao nhiêu năm?',
      ans:42, unit:'năm', round:0, tol:0,
      steps:['1989 − 1947 = 42 năm (hơn 4 thập kỉ đối đầu Đông – Tây).']
    }
  ],

  essays:[
    /* ---------- 7 CÂU TỰ LUẬN LỊCH SỬ (Bám 100% ảnh đề cương Bài 6, 7, 8, 9) ---------- */
    {
      id:'su-e1', branch:'su', topic:'su6', short:'Bài 6: Hội nghị hợp nhất các tổ chức cộng sản',
      q:'Câu 1 (Sử · Bài 6). Trình bày bối cảnh, nội dung và ý nghĩa của Hội nghị hợp nhất các tổ chức cộng sản đầu năm 1930.',
      hint:'3 phần: Bối cảnh (3 tổ chức 1929 hoạt động riêng rẽ) → Nội dung (tên ĐCSVN, thông qua Cương lĩnh chính trị đầu tiên) → Ý nghĩa.',
      ideas:[
        { k:'Bối cảnh: 3 tổ chức cộng sản 1929 hoạt động riêng rẽ, nguy cơ chia rẽ', alts:'ba to chuc|3 to chuc|rieng re|chia re|1929' },
        { k:'Nguyễn Ái Quốc triệu tập và chủ trì tại Hương Cảng (đầu 1930)', alts:'huong cang|nguyen ai quoc|1930' },
        { k:'Thống nhất lập Đảng Cộng sản Việt Nam', alts:'dang cong san viet nam' },
        { k:'Thông qua Chính cương, Sách lược, Điều lệ vắn tắt (Cương lĩnh chính trị đầu tiên)', alts:'chinh cuong|sach luoc|cuong linh' },
        { k:'Ý nghĩa: chấm dứt khủng hoảng đường lối và giai cấp lãnh đạo; bước ngoặt lịch sử', alts:'khung hoang|buoc ngoat|duong loi' }
      ],
      model:[
        { h:'1. Bối cảnh' },
        { p:'Cuối năm [[1929]], sự tồn tại và hoạt động riêng rẽ, tranh giành ảnh hưởng của [[3 tổ chức cộng sản]] (Đông Dương Cộng sản đảng, An Nam Cộng sản đảng, Đông Dương Cộng sản liên đoàn) đặt phong trào cách mạng trước nguy cơ chia rẽ lớn. Với tư cách phái viên Quốc tế Cộng sản, [[Nguyễn Ái Quốc]] đã triệu tập và chủ trì Hội nghị hợp nhất tại Cửu Long – [[Hương Cảng (Trung Quốc)]] vào đầu năm 1930.' },
        { h:'2. Nội dung Hội nghị' },
        { ul:[
          'Nhất trí thống nhất 3 tổ chức cộng sản thành một chính đảng duy nhất lấy tên là [[Đảng Cộng sản Việt Nam]].',
          'Thông qua [[Chính cương vắn tắt, Sách lược vắn tắt, Điều lệ vắn tắt]] do Nguyễn Ái Quốc soạn thảo — hợp thành [[Cương lĩnh chính trị đầu tiên]] của Đảng (xác định làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản).'
        ] },
        { h:'3. Ý nghĩa' },
        { p:'Tạo nên [[bước ngoặt vĩ đại]] trong lịch sử dân tộc, [[chấm dứt sự khủng hoảng]] về đường lối cứu nước và giai cấp lãnh đạo; đưa cách mạng Việt Nam thành bộ phận khăng khít của cách mạng thế giới.' }
      ]
    },
    {
      id:'su-e2', branch:'su', topic:'su6', short:'Bài 6: Đánh giá vai trò Nguyễn Ái Quốc',
      q:'Câu 2 (Sử · Bài 6). Đánh giá vai trò của Nguyễn Ái Quốc trong quá trình thành lập Đảng Cộng sản Việt Nam.',
      hint:'4 ý lớn: tìm con đường cứu nước vô sản; chuẩn bị tư tưởng–chính trị–tổ chức (Thanh niên, Đường Kách mệnh); chủ trì hợp nhất; soạn Cương lĩnh đầu tiên.',
      ideas:[
        { k:'Tìm ra con đường cứu nước đúng đắn (cách mạng vô sản)', alts:'con duong cuu nuoc|cach mang vo san' },
        { k:'Truyền bá Mác – Lê-nin, chuẩn bị chính trị, tư tưởng, tổ chức (Hội VNCM Thanh niên, Đường Kách mệnh)', alts:'chinh tri|tu tuong|to chuc|thanh nien|duong kach menh' },
        { k:'Triệu tập, chủ trì Hội nghị hợp nhất các tổ chức cộng sản (1930)', alts:'trieu tap|chu tri|hop nhat' },
        { k:'Trực tiếp soạn thảo Cương lĩnh chính trị đầu tiên (Chính cương, Sách lược vắn tắt)', alts:'cuong linh|chinh cuong|sach luoc' }
      ],
      model:[
        { ul:[
          '[[Người tìm đường]]: Từ hành trình bôn ba tìm đường cứu nước, đọc Luận cương Lê-nin và dự Đại hội Tua (1920), Nguyễn Ái Quốc xác định [[con đường cách mạng vô sản]] là con đường cứu nước duy nhất đúng đắn.',
          '[[Người chuẩn bị toàn diện]]: Truyền bá chủ nghĩa Mác – Lê-nin, xuất bản báo Người cùng khổ, sách [[Đường Kách mệnh]], thành lập [[Hội Việt Nam Cách mạng Thanh niên]] (1925) — chuẩn bị cả 3 mặt [[chính trị, tư tưởng và tổ chức]].',
          '[[Người hợp nhất]]: Chủ động triệu tập và chủ trì Hội nghị hợp nhất (1930) tại Hương Cảng, gạt bỏ chia rẽ để thành lập [[Đảng Cộng sản Việt Nam]].',
          '[[Người đặt nền móng đường lối]]: Soạn thảo [[Cương lĩnh chính trị đầu tiên]] vạch ra đường lối chiến lược sáng tạo kết hợp độc lập dân tộc và chủ nghĩa xã hội.'
        ] }
      ]
    },
    {
      id:'su-e3', branch:'su', topic:'su7', short:'Bài 7: Nguyên nhân & Ý nghĩa phong trào 1930–1931',
      q:'Câu 3 (Sử · Bài 7). Trình bày nguyên nhân và ý nghĩa của phong trào cách mạng Việt Nam 1930 – 1931.',
      hint:'Nguyên nhân: khủng hoảng kinh tế 1929–1933, mâu thuẫn xã hội gay gắt, Đảng vừa ra đời lãnh đạo. Ý nghĩa: khẳng định vai trò Đảng, liên minh công–nông, diễn tập đầu tiên.',
      ideas:[
        { k:'Ảnh hưởng khủng hoảng kinh tế thế giới 1929 – 1933', alts:'khung hoang kinh te|1929' },
        { k:'Hai mâu thuẫn gay gắt (dân tộc với Pháp; nông dân với địa chủ) & Pháp khủng bố trắng', alts:'mau thuan|dan toc|nong dan|khung bo' },
        { k:'Đảng Cộng sản Việt Nam vừa ra đời kịp thời lãnh đạo đấu tranh', alts:'dang cong san|lanh dao' },
        { k:'Ý nghĩa: khẳng định vai trò lãnh đạo của Đảng & khối liên minh công – nông', alts:'vai tro lanh dao|lien minh cong nong|cong - nong|dien tap dau tien' }
      ],
      model:[
        { h:'1. Nguyên nhân' },
        { ul:[
          'Tác động của [[khủng hoảng kinh tế thế giới (1929 – 1933)]] làm đời sống các tầng lớp nhân dân lao động khốn cùng.',
          'Mâu thuẫn giữa [[dân tộc Việt Nam với thực dân Pháp]] và giữa [[nông dân với địa chủ phong kiến]] hết sức gay gắt, cộng thêm chính sách khủng bố trắng của Pháp.',
          '[[Đảng Cộng sản Việt Nam]] vừa ra đời đã kịp thời lãnh đạo nhân dân cả nước đứng lên đấu tranh.'
        ] },
        { h:'2. Ý nghĩa lịch sử' },
        { ul:[
          'Khẳng định trên thực tế [[quyền và vai trò lãnh đạo]] đúng đắn của Đảng đối với cách mạng.',
          'Từ trong đấu tranh hình thành [[khối liên minh công – nông]] vững chắc.',
          'Là [[cuộc diễn tập đầu tiên]] cho Cách mạng tháng Tám năm 1945, để lại nhiều bài học quý về xây dựng lực lượng và chính quyền.'
        ] }
      ]
    },
    {
      id:'su-e4', branch:'su', topic:'su7', short:'Bài 7: Tính ưu việt của chính quyền Xô viết Nghệ – Tĩnh',
      q:'Câu 4 (Sử · Bài 7). Rút ra tính ưu việt của chính quyền Xô viết Nghệ – Tĩnh.',
      hint:'Phân tích 3 phương diện: Chính trị (của dân, do dân, vì dân; tự vệ đỏ), Kinh tế (xóa thuế vô lí, chia ruộng), Văn hóa–Xã hội (dạy chữ Quốc ngữ, bỏ mê tín).',
      ideas:[
        { k:'Chính quyền kiểu mới thực sự của dân, do dân, vì dân', alts:'cua dan|do dan|vi dan|kieu moi' },
        { k:'Chính trị: xóa bỏ chính quyền thực dân phong kiến, lập tự vệ đỏ, quyền tự do dân chủ', alts:'tu ve do|tu do dan chu|chinh tri' },
        { k:'Kinh tế: bãi bỏ thuế vô lí (thuế thân, thuế chợ, đò), chia lại ruộng công, giảm tô', alts:'thue|ruong|giam to|kinh te' },
        { k:'Văn hóa – xã hội: dạy chữ Quốc ngữ, bài trừ mê tín dị đoan, giữ trật tự trị an', alts:'quoc ngu|me tin|tri an|van hoa' }
      ],
      model:[
        { p:'Dù chỉ tồn tại một thời gian ngắn, Xô viết Nghệ – Tĩnh đã chứng tỏ là một [[chính quyền kiểu mới]] với tính ưu việt nổi bật:' },
        { ul:[
          'Về [[chính trị]]: Là chính quyền thực sự [[của dân, do dân, vì dân]] — đập tan bộ máy cai trị thực dân – phong kiến ở cơ sở, thực hiện quyền tự do dân chủ cho nhân dân và lập các [[đội tự vệ đỏ]] bảo vệ dân.',
          'Về [[kinh tế]]: Bãi bỏ các thứ [[thuế vô lí]] (thuế thân, thuế chợ, thuế đò…), thực hiện giảm tô và [[chia lại ruộng đất công]] cho dân cày nghèo.',
          'Về [[văn hóa – xã hội]]: Tổ chức các lớp học [[chữ Quốc ngữ]], bài trừ hủ tục [[mê tín dị đoan]], nạn trộm cắp và giữ gìn trật tự trị an thôn xóm.'
        ] }
      ]
    },
    {
      id:'su-e5', branch:'su', topic:'su8', short:'Bài 8: Sự ra đời của Mặt trận Việt Minh',
      q:'Câu 5 (Sử · Bài 8). Trình bày sự ra đời của Mặt trận Việt Minh.',
      hint:'Bối cảnh Pháp–Nhật 1940–1941; Hội nghị TW 8 (5/1941) tại Pác Bó; ngày 19/5/1941 lập Việt Minh; Hội Cứu quốc & mục tiêu.',
      ideas:[
        { k:'Bối cảnh: Nhật vào Đông Dương câu kết Pháp (1940), nhân dân một cổ hai tròng', alts:'phap nhat|phap - nhat|1940|hai trong' },
        { k:'Hội nghị Trung ương 8 (5/1941) do Nguyễn Ái Quốc chủ trì ở Pác Bó (Cao Bằng)', alts:'hoi nghi trung uong 8|pac bo|5/1941|1941' },
        { k:'Ngày 19/5/1941 thành lập Việt Nam Độc lập Đồng minh (Mặt trận Việt Minh)', alts:'19/5/1941|viet nam doc lap dong minh|viet minh' },
        { k:'Gồm các đoàn thể Hội Cứu quốc nhằm đoàn kết toàn dân giành độc lập', alts:'hoi cuu quoc|doan ket|giai phong dan toc|doc lap' }
      ],
      model:[
        { ul:[
          'Bối cảnh: Từ tháng 9/1940, Nhật tiến vào Đông Dương cấu kết với Pháp bóc lột nhân dân ta (cảnh [[một cổ hai tròng]]). Nhiệm vụ giải phóng dân tộc trở nên cấp bách hàng đầu.',
          'Tháng [[5/1941]], lãnh tụ Nguyễn Ái Quốc chủ trì [[Hội nghị lần thứ 8 Ban Chấp hành Trung ương Đảng]] tại Pác Bó (Cao Bằng), đặt quyền lợi giải phóng dân tộc lên trên hết.',
          'Theo sáng kiến của Nguyễn Ái Quốc, ngày [[19/5/1941]], [[Mặt trận Việt Nam Độc lập Đồng minh]] (gọi tắt là [[Mặt trận Việt Minh]]) chính thức ra đời.',
          'Mặt trận bao gồm các tổ chức quần chúng lấy tên là [[Hội Cứu quốc]], đoàn kết rộng rãi mọi tầng lớp yêu nước để đánh đổ phát xít Pháp – Nhật, giành độc lập tự do cho Tổ quốc.'
        ] }
      ]
    },
    {
      id:'su-e6', branch:'su', topic:'su8', short:'Bài 8: Vai trò của ĐCS Đông Dương trong CMT8',
      q:'Câu 6 (Sử · Bài 8). Đánh giá vai trò của Đảng Cộng sản Đông Dương trong Cách mạng tháng Tám năm 1945.',
      hint:'3 trụ cột: (1) Đề ra đường lối đúng đắn; (2) Chuẩn bị lực lượng 15 năm (chính trị, vũ trang, căn cứ địa); (3) Nhạy bén chớp thời cơ (Chỉ thị 12/3, Quân lệnh số 1 tháng 8/1945).',
      ideas:[
        { k:'Đề ra đường lối cách mạng đúng đắn, sáng tạo (giải phóng dân tộc lên hàng đầu)', alts:'duong loi|giai phong dan toc' },
        { k:'Chuẩn bị lực lượng chính trị (Việt Minh), lực lượng vũ trang (VNTTGPQ) và căn cứ địa Việt Bắc', alts:'luc luong|viet minh|vu trang|can cu dia|viet bac|15 nam' },
        { k:'Chỉ đạo linh hoạt, ra Chỉ thị Nhật – Pháp bắn nhau (12/3/1945)', alts:'nhat – phap ban nhau|nhat - phap ban nhau|nhat phap ban nhau|ban nhau|12/3/1945|khang nhat' },
        { k:'Nhạy bén chớp thời cơ Nhật đầu hàng (8/1945) lãnh đạo Tổng khởi nghĩa thắng lợi nhanh, ít đổ máu', alts:'chop thoi co|thoi co|tong khoi nghia|nhanh chong' }
      ],
      model:[
        { p:'[[Đảng Cộng sản Đông Dương]] (đứng đầu là Hồ Chí Minh) giữ vai trò lãnh đạo quyết định thắng lợi của Cách mạng tháng Tám năm 1945:' },
        { ul:[
          '[[Hoạch định đường lối đúng đắn, sáng tạo]]: Chuyển hướng chỉ đạo chiến lược (Hội nghị TW 6–8), đặt nhiệm vụ [[giải phóng dân tộc]] lên hàng đầu.',
          '[[Chuẩn bị toàn diện về mọi mặt]]: Suốt 15 năm xây dựng lực lượng chính trị ([[Mặt trận Việt Minh]]), lực lượng vũ trang ([[Đội VNTTGPQ]] → Việt Nam Giải phóng quân) và căn cứ địa cách mạng ([[Khu giải phóng Việt Bắc]]).',
          '[[Nhạy bén phát động cao trào và chớp thời cơ]]: Ngay khi Nhật đảo chính Pháp (9/3/1945) đã ra Chỉ thị [[“Nhật – Pháp bắn nhau và hành động của chúng ta”]]; khi Nhật đầu hàng Đồng minh (15/8/1945) kịp thời phát lệnh [[Tổng khởi nghĩa]] trước khi quân Đồng minh vào Đông Dương, giúp cách mạng thắng lợi nhanh gọn, ít đổ máu.'
        ] }
      ]
    },
    {
      id:'su-e7', branch:'su', topic:'su9', short:'Bài 9: Hậu quả Chiến tranh lạnh & Trách nhiệm thế hệ trẻ',
      q:'Câu 7 (Sử · Bài 9). Trình bày hậu quả của Chiến tranh lạnh (1947 – 1989). Liên hệ ý thức trách nhiệm của thế hệ trẻ trong việc gìn giữ và bảo vệ hòa bình thế giới hiện nay.',
      hint:'2 phần rõ ràng: (1) Hậu quả (căng thẳng hạt nhân, chạy đua vũ trang tốn kém, chia cắt lãnh thổ & chiến tranh cục bộ); (2) Trách nhiệm thế hệ trẻ (học tập, phản đối bạo lực, tôn trọng độc lập & lan tỏa hòa bình).',
      ideas:[
        { k:'Thế giới luôn trong tình trạng căng thẳng, đe dọa chiến tranh hạt nhân', alts:'cang thang|hat nhan' },
        { k:'Tốn kém khổng lồ chạy đua vũ trang làm suy yếu kinh tế, thiếu nguồn lực phát triển', alts:'chay dua vu trang|ton kem|kinh te' },
        { k:'Gây chia cắt nhiều nước và kéo dài các cuộc chiến tranh cục bộ', alts:'chia cat|chien tranh cuc bo|xung dot' },
        { k:'Trách nhiệm thế hệ trẻ: học tập rèn luyện, tôn trọng độc lập chủ quyền các nước', alts:'hoc tap|ton trong|doc lap|chu quyen' },
        { k:'Phản đối chiến tranh bạo lực, lan tỏa thông điệp hòa bình & bảo vệ Tổ quốc', alts:'phan doi chien tranh|bao ve hoa binh|doi thoai|hoa binh' }
      ],
      model:[
        { h:'1. Hậu quả của Chiến tranh lạnh (1947 – 1989)' },
        { ul:[
          'Đẩy thế giới vào tình trạng [[căng thẳng kéo dài]] suốt hơn 40 năm, luôn đứng trước nguy cơ bùng nổ [[chiến tranh hạt nhân]] hủy diệt.',
          'Cuộc [[chạy đua vũ trang]] tiêu tốn hàng nghìn tỉ đô-la và nguồn chất xám khổng lồ, làm suy giảm tăng trưởng kinh tế và trì hoãn giải quyết các vấn đề xã hội toàn cầu.',
          'Gây [[chia cắt lãnh thổ]] nhiều quốc gia (Đức, Triều Tiên…) và châm ngòi cho nhiều cuộc [[chiến tranh cục bộ]], xung đột khu vực gây mất mát nặng nề.'
        ] },
        { h:'2. Liên hệ trách nhiệm của thế hệ trẻ hiện nay' },
        { ul:[
          'Trân trọng giá trị [[hòa bình]], tích cực học tập lịch sử và trau dồi tri thức, khoa học công nghệ để xây dựng đất nước giàu mạnh.',
          'Tôn trọng [[độc lập, chủ quyền]], toàn vẹn lãnh thổ và sự đa dạng văn hóa giữa các quốc gia, dân tộc.',
          'Kiên quyết lên án, phản đối chiến tranh xâm lược và bạo lực; ủng hộ giải quyết mọi bất đồng bằng [[đối thoại hòa bình]] và luật pháp quốc tế.',
          'Chủ động giao lưu hữu nghị quốc tế và rèn luyện bản lĩnh góp phần bảo vệ vững chắc hòa bình của Tổ quốc và thế giới.'
        ] }
      ]
    },

    /* ---------- 5 CÂU TỰ LUẬN ĐỊA LÍ (Phủ 100% 2 tài liệu Địa lí Bài 10, 11, 12, 13) ---------- */
    {
      id:'dia-e1', branch:'dia', topic:'dia10', short:'Bài 10: Nhân tố ảnh hưởng ngành Dịch vụ',
      q:'Câu 1 (Địa · Bài 10). Phân tích vai trò của các nhân tố quan trọng ảnh hưởng đến sự phát triển và phân bố các ngành dịch vụ.',
      hint:'Phân tích 4–5 ý: Kinh tế & năng suất lao động; Dân cư, lao động & sức mua; Vốn, KHCN & cơ sở hạ tầng; Vị trí địa lí & tự nhiên; Văn hóa–chính sách.',
      ideas:[
        { k:'Trình độ phát triển kinh tế & năng suất lao động quyết định quy mô, tốc độ, đa dạng', alts:'phat trien kinh te|nang suat lao dong|quy mo' },
        { k:'Dân cư, lao động & sức mua tạo thị trường tiêu thụ lớn và nguồn lao động dồi dào', alts:'dan cu|lao dong|suc mua|thi truong' },
        { k:'Vốn, KHCN & cơ sở hạ tầng thúc đẩy dịch vụ hiện đại, số hóa, thu hút đầu tư', alts:'von|khoa hoc|cong nghe|co so ha tang|so hoa' },
        { k:'Vị trí địa lí & tự nhiên thuận lợi giao lưu hàng hóa và phát triển du lịch quanh năm', alts:'vi tri dia li|dieu kien tu nhien|tai nguyen|du lich' },
        { k:'Văn hóa – xã hội và chính sách định hướng thị trường, thói quen tiêu dùng', alts:'van hoa|chinh sach|thoi quen' }
      ],
      model:[
        { ul:[
          '[[Trình độ phát triển kinh tế và năng suất lao động]]: Thúc đẩy nhu cầu sử dụng dịch vụ trong sản xuất và đời sống, quyết định quy mô, tốc độ tăng trưởng và sự đa dạng các loại hình dịch vụ.',
          '[[Quy mô, cơ cấu dân số, lao động và sức mua]]: Dân số đông tạo thị trường tiêu thụ lớn và nguồn lao động dồi dào; nơi đông dân và thu nhập cao có mạng lưới dịch vụ phát triển mạnh.',
          '[[Vốn, khoa học – công nghệ và cơ sở hạ tầng]]: Công nghệ hiện đại thúc đẩy dịch vụ số (thương mại điện tử, giao thông thông minh…); cơ sở hạ tầng ngày càng hiện đại hóa giúp thu hút đầu tư và nâng cao chất lượng dịch vụ.',
          '[[Vị trí địa lí và điều kiện tự nhiên]]: Vị trí địa lí thuận lợi giao lưu, trao đổi hàng hóa; khí hậu nhiệt đới và tài nguyên thiên nhiên là cơ sở phát triển du lịch quanh năm.',
          '[[Văn hóa – xã hội và chính sách]]: Ảnh hưởng tới thói quen tiêu dùng dịch vụ, đồng thời chính sách Nhà nước giúp mở rộng thị trường dịch vụ.'
        ] }
      ]
    },
    {
      id:'dia-e2', branch:'dia', topic:'dia11', short:'Bài 11: Xu hướng Thương mại và Du lịch',
      q:'Câu 2 (Địa · Bài 11). Phân tích một số xu hướng phát triển mới trong ngành thương mại và du lịch ở nước ta.',
      hint:'Chia 2 phần: (1) Thương mại (TMĐT, thanh toán số, phân phối hiện đại, tiêu dùng xanh, mở rộng thị trường); (2) Du lịch (bền vững/xanh, trải nghiệm/sinh thái, chuyển đổi số, bảo vệ môi trường & di sản).',
      ideas:[
        { k:'Thương mại: phát triển thương mại điện tử, mua bán trực tuyến & thanh toán không dùng tiền mặt', alts:'thuong mai dien tu|truc tuyen|khong dung tien mat' },
        { k:'Thương mại: hiện đại hóa phân phối (siêu thị, TTTM), mở rộng thị trường & tiêu dùng xanh', alts:'sieu thi|chuoi cung ung|tieu dung xanh|thi truong|thuong mai xanh' },
        { k:'Du lịch: phát triển du lịch bền vững, du lịch xanh, bảo vệ môi trường và di sản văn hóa', alts:'du lich ben vung|du lich xanh|di san|moi truong' },
        { k:'Du lịch: đa dạng loại hình gắn trải nghiệm (sinh thái, cộng đồng, văn hóa – lịch sử)', alts:'trai nghiem|sinh thai|cong dong|da dang' },
        { k:'Du lịch: đẩy mạnh chuyển đổi số, du lịch thông minh (đặt tour, vé, quảng bá số)', alts:'chuyen doi so|du lich thong minh|quang ba|cong nghe so' }
      ],
      model:[
        { h:'1. Ngành thương mại' },
        { ul:[
          'Phát triển mạnh [[thương mại điện tử]], mua sắm trực tuyến và [[thanh toán không dùng tiền mặt]].',
          'Hiện đại hóa hệ thống phân phối (siêu thị, trung tâm thương mại, chuỗi cung ứng) gắn với ứng dụng [[công nghệ số]] trong kinh doanh.',
          'Mở rộng thị trường trong nước và quốc tế, hội nhập sâu rộng; hướng đến [[tiêu dùng xanh và thương mại bền vững]].'
        ] },
        { h:'2. Ngành du lịch' },
        { ul:[
          'Phát triển [[du lịch bền vững, du lịch xanh]], gắn với bảo vệ môi trường và gìn giữ di sản, bản sắc văn hóa.',
          'Đẩy mạnh [[du lịch trải nghiệm]], đa dạng hóa loại hình như du lịch sinh thái, du lịch cộng đồng, văn hóa – lịch sử.',
          'Đẩy mạnh [[chuyển đổi số, du lịch thông minh]] trong quảng bá, đặt tour và đặt dịch vụ trực tuyến.'
        ] }
      ]
    },
    {
      id:'dia-e3', branch:'dia', topic:'dia12', short:'Bài 12: Thế mạnh tự nhiên vùng TDMNPB',
      q:'Câu 3 (Địa · Bài 12). Trình bày các thế mạnh tự nhiên để phát triển kinh tế của vùng Trung du và miền núi phía Bắc.',
      hint:'5–6 yếu tố: Địa hình & đất feralit; Khí hậu có mùa đông lạnh; Nguồn nước & thủy điện; Khoáng sản; Rừng & lâm nghiệp; Cảnh quan du lịch.',
      ideas:[
        { k:'Địa hình đồi núi, cao nguyên và đất feralit → cây công nghiệp lâu năm, cây ăn quả, dược liệu', alts:'dia hinh|feralit|cay cong nghiep|duoc lieu|chan nuoi' },
        { k:'Khí hậu nhiệt đới ẩm gió mùa có mùa đông lạnh → cây cận nhiệt và ôn đới (chè, rau quả)', alts:'mua dong lanh|can nhiet|on doi|che' },
        { k:'Nguồn nước: sông ngòi dày đặc, độ dốc lớn → tiềm năng thủy điện lớn nhất cả nước & thủy sản nước ngọt', alts:'thuy dien|song ngoi|nguon nuoc' },
        { k:'Khoáng sản phong phú (than, sắt, đồng, a-pa-tít) → khai khoáng và luyện kim', alts:'khoang san|a-pa-tit|apatit|khai khoang|luyen kim' },
        { k:'Rừng diện tích lớn → lâm nghiệp, chế biến gỗ & cảnh quan khí hậu phát triển du lịch', alts:'rung|lam nghiep|che bien go|du lich' }
      ],
      model:[
        { ul:[
          '[[Địa hình và đất]]: Đồi núi, cao nguyên với [[đất feralit]] rộng lớn thuận lợi phát triển lâm nghiệp, cây công nghiệp lâu năm, cây ăn quả, dược liệu và chăn nuôi gia súc lớn.',
          '[[Khí hậu]]: Nhiệt đới ẩm gió mùa [[có mùa đông lạnh]], có sự phân hóa thuận lợi trồng cây cận nhiệt và ôn đới (chè, rau quả, dược liệu…).',
          '[[Nguồn nước]]: Sông ngòi dày đặc, độ dốc lớn tạo tiềm năng [[thủy điện lớn nhất cả nước]] và thuận lợi nuôi trồng thủy sản nước ngọt.',
          '[[Khoáng sản]]: Phong phú (than, sắt, đồng, [[a-pa-tít]]…), thuận lợi phát triển công nghiệp khai khoáng và luyện kim.',
          '[[Rừng và cảnh quan du lịch]]: Diện tích rừng lớn phát triển lâm nghiệp, chế biến gỗ; nhiều cảnh quan đẹp, khí hậu mát mẻ, di tích lịch sử – văn hóa thuận lợi phát triển du lịch sinh thái, văn hóa.'
        ] }
      ]
    },
    {
      id:'dia-e4', branch:'dia', topic:'dia12', short:'Bài 12: Dân tộc, phân bố & đời sống TDMNPB',
      q:'Câu 4 (Địa · Bài 12). Nhận xét đặc điểm nổi bật về thành phần dân tộc, phân bố dân cư và chất lượng cuộc sống dân cư vùng Trung du và miền núi phía Bắc.',
      hint:'3 mục rõ ràng: Thành phần dân tộc (đa dạng nhất, DTTS > 50%); Phân bố dân cư (thưa, không đều, nông thôn là chính); Chất lượng cuộc sống (cải thiện nhưng còn thấp hơn cả nước).',
      ideas:[
        { k:'Thành phần dân tộc: đa dạng nhất cả nước (Kinh, Tày, Nùng, Thái, H’Mông, Dao…; DTTS > 50%)', alts:'dan toc|thieu so|50%|da dang|tay|thai|mong' },
        { k:'Phân bố dân cư: mật độ thấp và không đều (tập trung trung du, đô thị; vùng cao thưa thớt)', alts:'khong deu|mat do|trung du|thua thot' },
        { k:'Dân cư chủ yếu sống ở nông thôn, có kinh nghiệm sản xuất nông – lâm nghiệp', alts:'nong thon|kinh nghiem' },
        { k:'Chất lượng cuộc sống: ngày càng cải thiện nhưng vẫn thấp hơn trung bình cả nước', alts:'cai thien|thap hon|trung binh ca nuoc|doi song' },
        { k:'Còn chênh lệch giữa thành thị với nông thôn, vùng cao (khó khăn thu nhập, giáo dục, y tế)', alts:'chenh lech|thu nhap|giao duc|y te|vung cao' }
      ],
      model:[
        { ul:[
          '[[Thành phần dân tộc]]: Có thành phần dân tộc [[đa dạng nhất cả nước]] với nhiều dân tộc cùng sinh sống (Kinh, Tày, Thái, Mường, Nùng, H’Mông, Dao…); đồng bào dân tộc thiểu số chiếm [[hơn 50%]] dân số vùng, giàu bản sắc văn hóa.',
          '[[Phân bố dân cư]]: Mật độ dân số thấp và [[phân bố không đều]]; người Kinh tập trung nhiều ở trung du, thung lũng và đô thị, vùng núi cao thưa thớt; dân cư chủ yếu sống ở [[nông thôn]] với kinh nghiệm sản xuất nông – lâm nghiệp.',
          '[[Chất lượng cuộc sống]]: Đời sống ngày càng được cải thiện, song nhìn chung vẫn [[thấp hơn trung bình cả nước]], còn chênh lệch giữa thành thị với nông thôn, vùng cao; vẫn còn khó khăn về thu nhập, giáo dục và y tế nên cần tiếp tục đẩy mạnh phát triển kinh tế nâng cao đời sống.'
        ] }
      ]
    },
    {
      id:'dia-e5', branch:'dia', topic:'dia13', short:'Bài 13: Phát triển kinh tế biển vùng ĐBSH',
      q:'Câu 5 (Địa · Bài 13). Phân tích vấn đề phát triển kinh tế biển của vùng Đồng bằng sông Hồng (tiềm năng, các ngành kinh tế biển, khó khăn và giải pháp).',
      hint:'Đủ 4 phần: (1) Tiềm năng (vịnh Bắc Bộ, Hạ Long/Cát Bà/Bạch Long Vĩ, cửa sông, hải sản); (2) 4 ngành; (3) Khó khăn (ô nhiễm, suy giảm thủy sản, bão/xói lở); (4) Giải pháp.',
      ideas:[
        { k:'Tiềm năng: bờ biển dài, vịnh Bắc Bộ, nhiều đảo (Hạ Long, Cát Bà, Bạch Long Vĩ), cửa sông & hải sản', alts:'vinh bac bo|ha long|cat ba|bach long vi|hai san|cua song' },
        { k:'Ngành kinh tế biển: khai thác – nuôi trồng thủy sản & GTVT biển, cảng biển (logistics)', alts:'thuy san|cang bien|giao thong van tai|logistics' },
        { k:'Ngành kinh tế biển: du lịch biển – đảo & công nghiệp, khu kinh tế ven biển (Vân Đồn, Đình Vũ – Cát Hải)', alts:'du lich bien|khu kinh te|van don|dinh vu' },
        { k:'Khó khăn: ô nhiễm môi trường biển, suy giảm thủy sản, bão, nước biển dâng & xói lở bờ biển', alts:'o nhiem|suy giam|bao|nuoc bien dang|xoi lo|bien doi khi hau' },
        { k:'Giải pháp: khai thác hợp lí, bảo vệ môi trường biển đảo, du lịch bền vững & ứng dụng KHCN', alts:'hop li|bao ve moi truong|ben vung|khoa hoc' }
      ],
      model:[
        { h:'1. Tiềm năng phát triển' },
        { p:'ĐBSH có đường bờ biển dài, vùng biển rộng ở [[vịnh Bắc Bộ]], là cửa ngõ ra biển của miền Bắc; nhiều bãi biển, đảo và quần đảo đẹp ([[vịnh Hạ Long, Cát Bà, Bạch Long Vĩ]]…); có nhiều cửa sông thuận lợi xây dựng cảng biển và nguồn lợi hải sản phong phú.' },
        { h:'2. Các ngành kinh tế biển' },
        { ul:[
          '[[Khai thác và nuôi trồng thủy sản]]: Đẩy mạnh đánh bắt xa bờ và nuôi trồng thủy sản nước lợ, nước mặn.',
          '[[Giao thông vận tải biển và cảng biển]]: Hệ thống cảng biển hiện đại là trung tâm logistics và xuất nhập khẩu lớn phía Bắc.',
          '[[Du lịch biển – đảo]]: Phát triển du lịch nghỉ dưỡng, tham quan biển đảo và sinh thái biển.',
          '[[Công nghiệp và khu kinh tế ven biển]]: Thu hút đầu tư phát triển công nghiệp gắn với kinh tế biển tại các khu kinh tế như [[Vân Đồn, Đình Vũ – Cát Hải]]…'
        ] },
        { h:'3. Khó khăn & 4. Giải pháp' },
        { ul:[
          'Khó khăn: Nguy cơ [[ô nhiễm môi trường biển]], suy giảm nguồn lợi thủy sản, thiên tai như [[bão, biến đổi khí hậu, nước biển dâng và xói lở bờ biển]].',
          'Giải pháp: Khai thác tài nguyên biển hợp lí; bảo vệ môi trường biển và hải đảo; phát triển du lịch biển bền vững; ứng dụng khoa học – công nghệ vào khai thác, nuôi trồng thủy sản và vận tải biển.'
        ] }
      ]
    }
  ],

  timelineMilestones:[
    { id:'t1', stage:1, lesson:'Bài 6', date:'6/1919', title:'Yêu sách của nhân dân An Nam', detail:'Nguyễn Tất Thành gửi Yêu sách 8 điểm tới Hội nghị Véc-xai.', game:true },
    { id:'t2', stage:1, lesson:'Bài 6', date:'12/1920', title:'Đại hội Tua (Pháp)', detail:'Tham gia sáng lập ĐCS Pháp, bước ngoặt đi theo con đường cách mạng vô sản.', game:true },
    { id:'t3', stage:1, lesson:'Bài 6', date:'6/1925', title:'Hội VN Cách mạng Thanh niên', detail:'Lập Hội tại Quảng Châu, xuất bản báo Thanh niên, đào tạo cán bộ.', game:true },
    { id:'t4', stage:1, lesson:'Bài 6', date:'6–9/1929', title:'Ba tổ chức cộng sản', detail:'ĐDCSĐ (6/1929), ANCSĐ (8/1929), ĐDCSLĐ (9/1929) lần lượt ra đời.' },
    { id:'t5', stage:1, lesson:'Bài 6', date:'Đầu 1930', title:'Thành lập Đảng Cộng sản Việt Nam', detail:'Nguyễn Ái Quốc chủ trì Hội nghị hợp nhất tại Hương Cảng, thông qua Cương lĩnh đầu tiên.', game:true },
    { id:'t6', stage:1, lesson:'Bài 7', date:'9–10/1930', title:'Xô viết Nghệ – Tĩnh', detail:'Đỉnh cao phong trào 1930–1931; chính quyền Xô viết kiểu mới của công nông ra đời.', game:true },
    { id:'t7', stage:2, lesson:'Bài 4', date:'1/9/1939', title:'Chiến tranh thế giới II bùng nổ', detail:'Đức tấn công Ba Lan, chiến tranh lan rộng thành cuộc chiến toàn cầu.', game:true },
    { id:'t8', stage:2, lesson:'Bài 8', date:'19/5/1941', title:'Thành lập Mặt trận Việt Minh', detail:'Hội nghị TW 8 tại Pác Bó thành lập Việt Minh cùng các Hội Cứu quốc.', game:true },
    { id:'t9', stage:2, lesson:'Bài 4', date:'11/1942–2/1943', title:'Bước ngoặt Xta-lin-grát', detail:'Hồng quân Liên Xô phản công thắng lợi, đảo chiều Chiến tranh thế giới thứ hai.' },
    { id:'t10', stage:2, lesson:'Bài 8', date:'12/3/1945', title:'Chỉ thị “Nhật – Pháp bắn nhau…”', detail:'Phát động cao trào Kháng Nhật cứu nước sau cuộc đảo chính 9/3.', game:true },
    { id:'t11', stage:2, lesson:'Bài 8', date:'19/8/1945', title:'Tổng khởi nghĩa tại Hà Nội', detail:'Quần chúng giành thắng lợi hoàn toàn ở Thủ đô, cổ vũ toàn quốc.', game:true },
    { id:'t12', stage:2, lesson:'Bài 8', date:'2/9/1945', title:'Tuyên ngôn Độc lập', detail:'Chủ tịch Hồ Chí Minh khai sinh nước Việt Nam Dân chủ Cộng hòa tại Ba Đình.', game:true },
    { id:'t13', stage:3, lesson:'Bài 9', date:'3/1947', title:'Thông điệp Tờ-ru-man (Mở đầu CTL)', detail:'Mỹ công khai phát động cuộc Chiến tranh lạnh chống Liên Xô và phe XHCN.', game:true },
    { id:'t14', stage:3, lesson:'Bài 9', date:'1949 & 1955', title:'NATO & Hiệp ước Vác-sa-va', detail:'Hai khối quân sự đối đầu Đông – Tây chính thức hình thành ở châu Âu.' },
    { id:'t15', stage:3, lesson:'Bài 9', date:'12/1989', title:'Cuộc gặp đảo Man-ta', detail:'Liên Xô (Goóc-ba-chốp) và Mỹ (Bu-sơ) tuyên bố chấm dứt Chiến tranh lạnh.', game:true }
  ],

  games:{
    sort:[
      {
        id:'ls-s1', branch:'su', title:'Phe Trục Phát xít ↔ Phe Đồng minh (Bài 4)', hint:'Chiến tranh thế giới thứ hai (1939–1945)',
        buckets:['Phe Trục phát xít','Phe Đồng minh'],
        items:[['Phát xít Đức',0],['Phát xít I-ta-li-a',0],['Quân phiệt Nhật Bản',0],['Liên Xô',1],['Mỹ',1],['Anh',1]]
      },
      {
        id:'ls-s2', branch:'su', title:'Xô viết Nghệ – Tĩnh ↔ CMT8 1945 ↔ Chiến tranh lạnh', hint:'Phân biệt sự kiện Sử Bài 7, 8, 9',
        buckets:['Xô viết Nghệ – Tĩnh (Bài 7)','Mặt trận Việt Minh & CMT8 (Bài 8)','Chiến tranh lạnh (Bài 9)'],
        items:[
          ['Ủy ban nông hội, tự vệ đỏ',0],['Xóa thuế thân, chia lại ruộng công',0],['Dạy chữ Quốc ngữ, bỏ mê tín (1930–31)',0],
          ['Hội nghị TW 8 (5/1941) & Hội Cứu quốc',1],['Chỉ thị Nhật – Pháp bắn nhau (12/3/1945)',1],['Tuyên ngôn Độc lập (2/9/1945)',1],
          ['Thông điệp Tờ-ru-man & Kế hoạch Mác-san',2],['Khối NATO (1949) & Vác-sa-va (1955)',2],['Cuộc gặp đảo Man-ta (12/1989)',2]
        ]
      },
      {
        id:'dia-s1', branch:'dia', title:'Vùng TDMNPB (Bài 12) ↔ Kinh tế biển ĐBSH (Bài 13)', hint:'Phân biệt đặc trưng tự nhiên & kinh tế 2 vùng',
        buckets:['Trung du & miền núi phía Bắc','Kinh tế biển ĐB sông Hồng'],
        items:[
          ['Mùa đông lạnh trồng chè, cây ôn đới',0],['Trữ năng thủy điện lớn nhất cả nước',0],['Khoáng sản than, sắt, a-pa-tít Lào Cai',0],['Dân tộc thiểu số chiếm hơn 50%',0],
          ['Vịnh Hạ Long, đảo Cát Bà, Bạch Long Vĩ',1],['KKT ven biển Vân Đồn, Đình Vũ – Cát Hải',1],['Hệ thống cảng biển & logistics phía Bắc',1],['Đối mặt bão, nước biển dâng, xói lở bờ biển',1]
        ]
      },
      {
        id:'dia-s2', branch:'dia', title:'Xu hướng Thương mại ↔ Xu hướng Du lịch (Bài 11)', hint:'Địa lí Bài 11',
        buckets:['Ngành Thương mại','Ngành Du lịch'],
        items:[
          ['Thương mại điện tử & mua sắm trực tuyến',0],['Thanh toán không dùng tiền mặt',0],['Chuỗi cung ứng & siêu thị hiện đại',0],['Tiêu dùng xanh, thương mại bền vững',0],
          ['Du lịch sinh thái, cộng đồng, trải nghiệm',1],['Du lịch thông minh (đặt tour/vé online)',1],['Bảo tồn di sản & bản sắc văn hóa',1]
        ]
      }
    ],
    order:[
      {
        id:'ls-o1', branch:'su', title:'Các mốc lớn Lịch sử 1919 → 1945 (Bài 6–8)',
        items:['6/1919: Yêu sách của nhân dân An Nam','12/1920: Đại hội Tua lập ĐCS Pháp','Đầu 1930: Thành lập Đảng Cộng sản Việt Nam','9/1930: Đỉnh cao Xô viết Nghệ – Tĩnh','19/5/1941: Thành lập Mặt trận Việt Minh','2/9/1945: Đọc Tuyên ngôn Độc lập']
      },
      {
        id:'ls-o2', branch:'su', title:'Diễn biến Chiến tranh thế giới II & Chiến tranh lạnh (Bài 4 & 9)',
        items:['1/9/1939: Đức tấn công Ba Lan, CTTG II bùng nổ','2/1943: Thắng lợi Xta-lin-grát xoay chuyển cục diện','15/8/1945: Nhật Bản đầu hàng, CTTG II kết thúc','3/1947: Thông điệp Tờ-ru-man mở đầu Chiến tranh lạnh','1949–1955: Lập khối NATO và Tổ chức Vác-sa-va','12/1989: Gặp gỡ Man-ta chấm dứt Chiến tranh lạnh']
      },
      {
        id:'dia-o1', branch:'dia', title:'Chuỗi phân tích Kinh tế biển ĐBSH (Bài 13)',
        items:['Tiềm năng: vịnh Bắc Bộ, Hạ Long, Cát Bà, cửa sông, hải sản','Phát triển 4 ngành: thủy sản, cảng biển, du lịch, KKT ven biển','Khó khăn: ô nhiễm biển, suy giảm thủy sản, bão, xói lở','Giải pháp: khai thác hợp lí, bảo vệ môi trường, ứng dụng KHCN']
      }
    ],
    match:[
      {
        id:'ls-m1', branch:'su', title:'Mốc sự kiện ↔ Ý nghĩa / Nội dung (Sử 4, 6–9)',
        pairs:[['1/9/1939','CTTG II bùng nổ (Đức đánh Ba Lan)'],['Đầu 1930','Hội nghị hợp nhất lập ĐCSVN'],['1930–1931','Xô viết Nghệ – Tĩnh của công nông'],['19/5/1941','Thành lập Mặt trận Việt Minh'],['15/8/1945','Nhật đầu hàng — thời cơ CMT8'],['12/1989','Đảo Man-ta chấm dứt Chiến tranh lạnh']]
      },
      {
        id:'dia-m1', branch:'dia', title:'Nhân tố / Địa danh ↔ Đặc trưng Địa lí (Bài 10–13)',
        pairs:[['Kinh tế phát triển','Quyết định quy mô & đa dạng dịch vụ'],['Thương mại điện tử','Xu hướng chủ đạo ngành thương mại'],['Đất feralit & mùa đông lạnh','Thế mạnh chè, dược liệu TDMNPB'],['A-pa-tít Lào Cai','Khoáng sản tiêu biểu vùng TDMNPB'],['Vân Đồn & Đình Vũ – Cát Hải','Khu kinh tế ven biển ĐBSH'],['Cát Bà & Bạch Long Vĩ','Đảo tiêu biểu ở vịnh Bắc Bộ (ĐBSH)']]
      }
    ],
    fill:[
      { branch:'su', ref:'Bài 6', t:'Nguyễn Ái Quốc chủ trì Hội nghị hợp nhất lập {Đảng Cộng sản Việt Nam}, thông qua {Cương lĩnh chính trị đầu tiên}, chấm dứt khủng hoảng đường lối.' },
      { branch:'su', ref:'Bài 7', t:'Chính quyền {Xô viết Nghệ – Tĩnh} là chính quyền kiểu mới của dân, do dân, vì dân: xóa bỏ {thuế vô lí}, chia ruộng công và mở lớp dạy {chữ Quốc ngữ}.' },
      { branch:'su', ref:'Bài 8', t:'Ngày {19/5/1941}, {Mặt trận Việt Minh} ra đời gồm các {Hội Cứu quốc} nhằm đoàn kết toàn dân giải phóng dân tộc.' },
      { branch:'su', ref:'Bài 9', t:'Chiến tranh lạnh (1947–1989) tiêu tốn nguồn lực cho {chạy đua vũ trang}, gây {chia cắt lãnh thổ} và chiến tranh cục bộ; thế hệ trẻ cần bảo vệ {hòa bình}.' },
      { branch:'dia', ref:'Bài 12', t:'Trung du và miền núi phía Bắc có thành phần dân tộc {đa dạng nhất} cả nước, tiềm năng {thủy điện} lớn nhất và thế mạnh cây trồng {cận nhiệt và ôn đới}.' },
      { branch:'dia', ref:'Bài 13', t:'Đồng bằng sông Hồng phát triển kinh tế biển tại vịnh {Bắc Bộ} với hai khu kinh tế ven biển tiêu biểu là {Vân Đồn} và {Đình Vũ – Cát Hải}.' }
    ],
    fillNoise:['địa chủ','thuế thân','quân chủ','Đông Nam Bộ','Cà Mau','NATO'],
    quiz:[
      { branch:'su', q:'Chiến tranh thế giới thứ hai kết thúc vào tháng 8/1945 bằng sự kiện:', opts:['Nhật Bản đầu hàng Đồng minh không điều kiện','Đức tấn công Ba Lan','Mỹ thành lập khối NATO','Liên Xô thắng ở Xta-lin-grát'], a:0 },
      { branch:'su', q:'Tổ chức cộng sản đầu tiên thành lập tại Bắc Kì (6/1929) là:', opts:['Đông Dương Cộng sản đảng','An Nam Cộng sản đảng','Đông Dương Cộng sản liên đoàn','Hội VNCM Thanh niên'], a:0 },
      { branch:'su', q:'Mặt trận Việt Minh ra đời ngày 19/5/1941 tại Hội nghị:', opts:['Hội nghị Trung ương 8 (Pác Bó)','Hội nghị hợp nhất (Hương Cảng)','Đại hội Tua (Pháp)','Hội nghị Man-ta'], a:0 },
      { branch:'su', q:'Cuộc gặp tại đảo Man-ta (12/1989) có ý nghĩa:', opts:['Chấm dứt Chiến tranh lạnh','Mở đầu Chiến tranh lạnh','Kí Hiệp ước Vác-sa-va','Kết thúc CTTG I'], a:0 },
      { branch:'dia', q:'Nhân tố quyết định quy mô và tốc độ phát triển ngành dịch vụ là:', opts:['Trình độ phát triển kinh tế và năng suất lao động','Diện tích rừng núi','Số lượng mỏ khoáng sản','Số giờ nắng trong năm'], a:0 },
      { branch:'dia', q:'Tỉ lệ đồng bào dân tộc thiểu số ở Trung du và miền núi phía Bắc chiếm:', opts:['Hơn 50% dân số vùng','Dưới 10% dân số vùng','Khoảng 20% dân số vùng','Đúng 5% dân số vùng'], a:0 },
      { branch:'dia', q:'Hai KKT ven biển tiêu biểu ở Đồng bằng sông Hồng là:', opts:['Vân Đồn và Đình Vũ – Cát Hải','Dung Quất và Chu Lai','Vũng Áng và Nghi Sơn','Nhơn Hội và Năm Căn'], a:0 },
      { branch:'dia', q:'Ngành thủy sản ĐBSH đang chú trọng hướng nào để vừa hiệu quả vừa bảo vệ biển?', opts:['Đẩy mạnh đánh bắt xa bờ và ứng dụng KHCN','Đánh bắt tận diệt ven bờ','Xả thải trực tiếp ra cửa sông','Phá bỏ toàn bộ rừng ngập mặn'], a:0 }
    ]
  }
};
window.LTK_LSDL9.mapGeo = {"vnm":["M246,370.8L244.9,366.9L247.4,363.7L243.8,361L243.2,358.3L248.6,357L251.4,348.8L248.5,345.9L248,343.3L245,342.9L244.8,340.5L243.1,339.4L240.4,340L235.5,334.1L235,331.3L232.1,329.1L233.5,325.8L240.6,323.5L243.2,319.9L242.8,317.6L237.7,317.8L231.8,313.4L230.6,309.9L224.9,308.3L221.1,304.1L220.8,299.6L216.8,303.9L214.2,303L213,297.4L209.3,294.6L208.7,281.7L207.6,282.7L204.4,281.5L203.8,278.6L200.5,274.4L199.7,270.2L196,271.3L182.2,257.1L178.6,255L174.2,248L174.2,243.7L169,235.2L166.9,234.4L165.2,236.4L162.6,234.7L162.5,232.4L160.3,232.6L157.7,230.3L157.6,228L154.5,224.6L155.8,219.6L157.9,218.3L155.7,215.1L140.6,211.3L132.7,204.5L129.5,204L123.7,199.2L121.9,199.4L119.5,196.2L113,194.5L108.3,191.6L112.2,188.1L115.4,187.2L117.4,184.4L114,176.8L117.3,177.9L122.6,175.8L125.1,177.8L128.3,176.6L133,179.8L137,179.6L139.3,175L144.2,172.5L144.6,170.2L142.3,169.5L143.3,167.9L146.8,165L149.6,164.5L150.2,161.3L147.9,159L148,157.5L144.7,155.7L138.6,156L139.5,151L135.6,148.2L127.5,147.2L130.7,143.5L132.6,144.3L134.3,143.4L137.1,139.1L132.5,136.9L131,134.5L128.6,134.2L124.5,129.5L117.5,126.8L105.9,131.3L104.8,135.3L103,136.1L103.3,138.1L101.9,138.7L98.2,135.7L94.9,135L93,132.5L89.5,133.5L80.8,130.4L77,123.7L74.7,122.6L72.3,118.8L72.3,116.5L69,115.4L71.8,113.4L73.4,107.7L70.9,108.7L75.5,102.9L74.5,96.6L70.8,97.8L69.3,92.7L67.2,98.7L63.4,99.6L61.2,90.1L56.9,88L57.1,85.5L46.8,76.7L43.4,70.8L47.2,70.3L48.5,67L53.1,62.3L52.3,60.2L54.3,59.3L55.6,56.5L58.3,57.2L59.1,59.2L61,58.4L70.2,62.9L72.8,67.7L77.6,69.5L78.2,67.3L81.8,65.3L81.8,62.6L85.7,60.2L88.1,55.6L91.6,57.5L93.3,62.2L95.4,63.6L98.6,56.3L100.8,55.1L112.5,66.5L114.9,58.3L117.3,55.4L123,54.1L122.9,57.4L126.8,59.5L134.8,53.7L136.1,54.8L140.3,54.4L144.9,50.3L143.9,44L146.3,42.6L146.6,40.9L149.1,41.3L153.8,38.2L159,37.4L160.7,34.4L163.2,33L171.3,41.2L172.2,45L177.4,45.6L183.5,51L187.5,49.9L189,48.3L194,48.3L196.6,49.4L198.6,53L206.2,51.6L207.3,50.2L211.9,53L214,52.5L216.4,55.2L218.6,55.2L214.5,63.7L210.6,63.1L208.8,69.2L209.3,72.8L212.8,74.2L213.9,77.6L213.5,87.5L216.3,86L221.4,87.5L223.5,89.5L226.9,89.1L226.6,93.7L233,97.4L236.7,97.3L239.6,101.9L242.5,99.9L245.3,102.6L255.7,99.7L263.7,106.4L261.4,108L260.6,104.8L258.9,104.6L257.8,106.3L257.5,104.8L257.3,106.1L255.3,105L256,107.4L254.6,109.3L250.3,110.4L250.6,112L248.6,113.8L246.1,111.7L246.2,113.6L242.1,112.5L243.1,114.1L240.3,114.6L240,116L239.8,117.8L241.1,118.1L239.8,122.1L240.5,124.2L234.4,125.6L235.2,126.1L233.9,127.7L229,126.9L232.1,123.7L229.6,125.1L228.5,124L228.2,125.3L227.5,124L228,125.3L226.4,124.5L227.5,126.4L226.5,127.2L221,125.6L224.4,128.8L221.8,127.7L221.5,129.9L218,127L219.8,126.2L218.9,124.3L213.1,124.5L214.6,125.1L213.6,125.1L214.4,126.9L217.3,127.7L216.9,129.9L215.2,129.9L216.9,131.2L217.1,132.9L215.9,132.8L219.2,137.9L217.8,136.5L213.8,137.1L215.4,138.6L212.9,139.8L211,138.4L212.4,141.1L208.4,143.2L210.7,143L210.7,145.6L208.4,147.2L211.3,146.8L210,149.6L211.2,153.6L207.7,152.3L209.6,152.9L210.4,155.3L203.3,156L195.6,164.6L193,165.7L193,163L192.1,165.7L189.9,164.3L187.3,167.2L186.3,172.3L184,173.1L186.1,173.4L184,175.2L182.2,180.4L181.2,179.8L182.2,180.9L182,186.8L180.4,187.6L181.8,192.4L179.4,194.3L179.1,199.1L175.6,200.8L174.5,203.9L175.3,206.8L178.4,209L176.8,209L177.3,210.1L179.7,211.6L179.7,216.5L180.9,213.2L182.5,219.1L193.1,231.6L192.5,232.2L195.2,231.9L199.2,234.3L202,237.1L200.5,238.4L201.8,238.4L202,240L202.5,238.4L205.3,237.5L205,239.5L208.7,244.3L205.4,246.9L207.7,253.6L199.7,251.2L205.1,252.8L203.4,253.3L204.3,254.7L204.7,253.5L207.9,254.7L212.8,263L217.6,268.2L230.7,277.9L231,280.6L234.1,284.4L231.8,286.5L234.6,284.9L250.3,297.4L243.1,295L248.8,297.4L250.3,298.5L249.3,299L251.4,298.8L251.4,300.9L252.6,300L258,305.5L256.4,305.2L257,308.1L260.1,309.5L261.7,308.1L261.4,306.5L264.4,307.9L265.6,306.8L267.5,311.1L266,310.1L266,311.1L271.7,311.8L269.3,314.5L271.4,317.5L272.6,316.8L272.7,318.9L271.4,320.2L273.7,319.9L272.4,315.3L273.2,314L276.4,314.2L277.1,315L275.8,316.4L274,316.1L274.5,320.5L278.6,324.3L278.1,325.4L279.4,324.9L281.1,330.2L287.2,338.7L289.6,339.1L287.6,341.5L288.5,342.2L290.1,340.2L293,344.2L293,346.6L294.8,345.8L293.6,344.7L294,342.6L295,342.6L297.2,348.1L299.7,349.5L297.9,350.6L298.7,351.4L297.7,353.3L296.3,353.4L297.7,354.6L298.1,353.6L301,365.7L304.7,370.4L304.8,375.3L303.8,376.3L306.2,380.1L310.5,393.1L308,392.2L310,394.2L311.5,401.4L313,403.1L312.9,407.7L311.6,407.8L310.9,402.6L309.8,405.9L311.2,407L309.9,409.1L310.8,413L312.9,415.1L312.5,416.6L309.4,412.7L314.2,419.1L313,421.4L311.7,420.5L312.8,419.3L310.7,418.4L310.2,422L313,423.5L312.5,425.7L311.2,425.7L312.5,428.1L313.4,426L313,432.1L318.9,440.7L318.7,443.1L317.7,443.3L317.9,442L315.3,444.1L317.3,449.3L319.2,450.7L318.4,454L316.7,452.2L316.6,449.5L315.6,451.4L314.3,450.6L316.1,448.5L315,445.2L309.2,451.1L309.2,454.8L310.8,453.5L310.4,455.9L314.5,460.8L312.7,462.6L308.4,458.4L307.1,459.1L310.6,464.4L309.2,466L308.1,465.5L309.9,468.5L308.4,468.7L310,470.9L309.8,474.3L312.3,477.6L311.5,479.8L312.5,481.3L309.9,481L309.7,475.7L308.5,471.7L307.6,471.9L309.3,477.2L306.6,480.4L306.4,482.9L309.2,481.4L309.1,484.7L310.6,486.6L306.6,493.1L302.3,490.6L303,494.1L302,494.1L301.7,501.9L299.7,503.2L295.4,502.4L293.1,504L291.4,508.2L283.9,509.3L281.7,513.2L277.8,514.4L275.3,518.7L273.7,517.2L268,518.5L263.9,527L261,526.2L257.4,527.3L248.3,532.1L245.7,534.7L239,536.6L236.7,539.5L233.6,538.5L234.6,537.4L233.1,535.7L228.7,535.5L228.7,534.5L226.2,535.5L227.7,533.8L227.7,530.6L225.9,527L227.5,533.1L226.4,532.9L226.2,529.9L226.9,533.9L225.1,536.1L224.4,530.9L222.1,528.9L220.1,529.7L218.5,527.8L217,528L218,530.8L216.5,533.9L213.6,533.9L214.1,535L211.3,537.2L210.7,535.3L210.8,536.6L212.1,537.3L213.6,535.8L214.9,537.4L216.8,536L218.6,539L218.7,543.2L204.8,541.9L218.9,548.2L216.6,552.2L215.4,552.4L215.1,551L213.3,555.3L206.6,552L202.5,545.7L200,544.1L206.3,552.9L215.1,558.3L214.1,560.4L213.8,558.8L212.9,561.1L211,561.2L193.2,545.2L210.6,564.5L209.4,570.5L207.2,572L203.4,571.9L198.4,568.7L186.5,556L182.2,554L191.8,564.1L196.4,572.2L196.9,575L195.3,577L196.3,578.9L171.7,588.3L166.8,593.3L163.3,600.6L158.4,603.4L155.3,607.6L146.1,610.2L141.1,608.8L145.3,606.5L145.2,605L148.2,605.6L150.1,604.2L146,604.5L148.8,603.2L148.6,600.7L144.6,602.2L143,600.4L144.4,595.8L146.1,564.5L147.5,560.1L150.4,560L153.6,556.9L154.8,556.8L155.7,559.9L155.5,556.1L151.6,550.7L147.8,550.5L142.9,545.5L140.5,545.6L138.4,548.7L137,548.7L136.1,544.1L134.2,543.3L132.7,539.8L133.7,537.9L131.6,539.5L130.9,537.9L132.5,537.6L135.3,533.7L146,533.6L148.9,529.7L154,526.5L151.9,519.8L154.4,517.4L163.4,521.6L166.9,516.7L169.3,517.6L179.7,514.7L184.5,522L186.4,519.3L189.7,522.3L195.6,524.4L193.6,518.2L193.9,516.5L196,516.2L195,513.2L193.3,511.9L192.2,513.1L183.2,504L184.2,498L183.5,494L181.1,492.4L181.7,490.9L183.7,489.5L186.5,490.2L189.6,485.3L197.4,487L199.3,488.9L205,489.5L203.9,485.6L205.5,481.6L203.8,477.5L215.3,477.4L217.9,473.7L224.8,473.1L234.4,464.4L238.5,463.5L242.1,466.4L245.8,462.9L247.7,452.6L243.8,436.5L249.3,422.9L249.2,417.9L243.1,406.7L242.7,398.9L239.8,398.2L238.5,393.6L239.7,385L241,381.8L243.9,380.8L246,370.8Z","M196.9,569.1L200,570.4L199.9,571.4L199.1,572.5L198.2,572.4L198.3,571.5L196.4,569.5L197.5,571.3L196.4,571L193.7,567.1L192.5,563.6L196.9,569.1Z","M216.2,543.8L217.5,544.8L216.2,545.5L214.9,544.5L208.2,542.8L216.2,543.8Z","M233,536.2L234.4,537.7L233.6,537.4L229.8,541.7L229.5,539.1L232.1,538.1L233,536.2Z","M224.1,537.2L225.6,538.5L222.3,539.8L221.8,537.7L222.3,534.6L223.8,534L224.6,534.5L224.1,537.2Z","M223.1,533.5L222.4,533.8L221,532.4L221.7,530.6L221,529.7L222.3,529.6L223.9,531L223.6,533.1L222.6,531.8L223.1,533.5Z","M213.8,603.4L213,603.5L213.6,605L211.6,605.2L211.6,606.7L210.7,606.7L210,605.7L210.4,604.8L213.7,602.4L213.8,603.4Z","M207.7,558.5L209.4,560.6L208.5,560.6L204.8,556.7L207.7,558.5Z","M117.1,539.8L117.2,544.6L115.3,550.6L115.9,551.6L115.9,554L114.4,553.1L112.4,545.2L108.7,541.8L108.2,539.8L111.5,540L114.2,536.7L117.1,539.8Z","M221.8,536.3L219.7,536.1L221.2,537.5L220.5,538.5L217.9,536.2L217.2,532.2L218.2,531.8L218.5,530.8L217.2,528.3L218.4,528.4L220.8,530.4L220.5,532.5L221.7,534.2L220.5,535L221.8,536.3Z","M229.5,133.1L229,132.5L229.3,133.9L228.8,134L227.7,133.6L229.3,135.7L228.7,135.5L228.2,136.8L228.2,136L227.2,136L228,135.7L227.7,135.2L226.4,134.9L226.7,135.7L225.9,135.2L223.1,132.4L223.2,131.7L224.9,130.1L225.1,130.9L226.7,131.5L227.8,130.9L228.1,131.9L230.5,133.1L229.5,133.1Z","M220.5,130L222.1,132.3L221.8,133.5L220.8,133.2L219.7,130.1L219.7,131.5L217.9,130.8L218.5,128L219.9,128.6L220.5,130Z","M246.2,128.8L247.2,126.4L247.3,127.8L244.7,132.3L243.9,132.5L244.6,130.6L244.2,129.9L246.2,128.8Z","M246.5,124.5L247.4,123.9L245.7,128.3L241.3,129.3L244.9,126.7L245.4,124.5L246,124.8L246.5,123.7L246.5,124.5Z","M249.8,120.8L248.2,126L247.5,125.8L248.8,121.8L249.8,120.8Z","M248.3,117L249.2,116.8L248.6,117.8L247,119.2L246.2,119.1L244.2,121.6L241.1,123.4L240.5,123L242.2,117.6L243.4,117.3L243.6,114.5L246.1,116.3L246.5,117.5L248.3,117Z","M259.1,110.1L263.9,109.6L261.9,110.9L258,111.7L258.3,110.9L258.6,111.4L259.2,110.7L257.5,110.6L259.1,110.1Z"],"nbr":["M-36,-22.9L610,-22.9L610,52L556.9,57.2L552.2,52.1L553.9,49.9L547.5,53.2L541.7,50.2L549.5,52.6L546.6,60.2L540,58.8L541.9,55.6L535.3,55.6L537.9,51.1L526,59.4L521.3,56.5L525.2,59.9L522.6,64.9L516.9,62.5L518.1,54.5L508.6,58.8L511.1,61.2L507.6,64.4L512.2,66.2L508.3,68.6L503.8,62.4L484.9,68.6L479.9,56.9L474.2,53.3L475.4,45.9L473.9,50.5L474.6,45.9L473.1,49.7L471.3,46.9L473.3,43.5L482.6,42.7L467.2,43.5L469.6,50.3L459.5,51L470,56.1L465.7,56.4L474,63.9L473.5,77L469.6,80.2L457.7,63.9L466.6,79.3L457.4,85.3L454.7,78.2L452.5,88.3L448.2,91.9L445,87.6L434.7,95.2L430,92.3L432.5,87.6L428.6,88L428.9,83.6L429.1,94L424.7,97.7L421.2,92.4L415.1,94.2L415.5,90.8L412.8,93.2L409.9,89.2L414,95.1L409,98.9L407.8,95.4L401.9,94.8L406,101.3L400.1,104.6L394.4,105.3L392.7,101.8L386.5,108.2L387.8,105.8L377.5,104.2L376.2,108.7L367.8,109.8L363.4,115.1L362.9,110.9L367.5,108L362.8,110.4L362.9,116.3L355.2,117.8L357.2,112.2L352.4,108.3L354,118.4L346.3,122.5L344.9,131.2L352.8,131.2L354.4,135L351.8,132.3L350.3,138.7L359,145.6L349.5,154.4L335.9,155L333.9,148.5L338.3,150.6L339.4,147.4L332.3,144.2L329.7,138L333.8,136.4L331,137.3L326.3,128.1L330.2,111.4L336.2,111.2L336.9,106.1L332,107.4L330.5,102.6L330.5,106.4L325.9,105L323.8,96.2L318.9,99.4L323,102.6L321.4,106.1L306.7,109.6L303,107.7L306.6,101.8L298.8,101.3L296.1,98.6L298.7,95.4L294.1,93.4L296.3,100.2L292,101.8L289.4,93.5L286.3,96.4L285.5,88.2L282.4,91.9L281.2,89.5L281.9,98.1L285.2,98.8L281.7,103.4L278.6,102.9L281.7,99.1L276.8,97L274.6,104.1L271.9,105.8L271.7,100.2L263.7,103.9L267,106.4L262.9,108.5L256.9,100L239.6,101.9L236.7,97.3L226.6,93.7L226.9,89.1L213.5,87.5L213.9,77.6L208.8,69.2L218.6,55.2L207.3,50.2L198.6,53L194,48.3L183.5,51L172.2,45L163.2,33L146.6,40.9L144.9,50.3L140.3,54.4L134.8,53.7L126.8,59.5L123,54.1L117.3,55.4L112.5,66.5L100.8,55.1L95.4,63.6L88.1,55.6L77.6,69.5L56.5,56.3L47.2,70.3L34,71.5L27.3,67.6L20.8,76.7L29.7,93.5L31.7,101.7L28.3,112.8L32.4,116.6L28.4,120.1L20.9,115.8L11.8,118.5L6,95.7L-12.7,107L-23.2,104.6L-29,108.6L-32.6,104.7L-30.6,99.8L-36,98.5L-36,-22.9Z","M376.9,176.6L371.9,182.2L368.8,179.9L360.8,197.2L357,196.7L359.8,199.9L360.8,197.4L355.2,210.3L357.5,211.4L357.9,207.9L359,211.7L340.3,222.3L340.5,227.4L337.8,227.1L339.8,224.7L329.5,226.9L328.1,234.2L322.5,235.7L322.5,232.2L319.5,234.8L318,231L307.6,231.1L289.7,222.2L287.5,192.6L301.8,180L313,175.6L311.7,172.3L307.6,175L311.1,168.3L323.3,169.9L321.3,166.2L328.5,163.9L332.8,167L336.8,164.7L338.6,168L344.9,161.7L351.9,162L354.7,167.3L353.4,161.1L361.7,167.3L360.2,161.6L364.4,157.9L368.6,163.9L374,164.5L376.9,176.6Z","M359.5,123.8L358.4,127.7L348.2,125.8L353.6,121.6L359.5,123.8Z","M362.1,117.8L359.4,121.2L354.7,118.3L362.1,117.8Z","M246,370.8L243.9,380.8L239.7,385L238.5,393.6L239.8,398.2L242.7,398.9L243.1,406.7L249.2,417.9L243.8,436.5L247.7,452.6L246.1,462L242.1,466.4L238.5,463.5L234.4,464.4L224.8,473.1L217.9,473.7L215.3,477.4L203.8,477.5L205,489.5L189.6,485.3L186.5,490.2L181.7,490.9L184.2,498L183.2,504L192.2,513.1L195,513.2L196,516.2L193.6,518.2L195.6,524.4L186.4,519.3L184.5,522L179.7,514.7L166.9,516.7L163.4,521.6L154.4,517.4L151.9,519.8L153.1,527.4L146,533.6L135.3,533.7L131.6,538.1L125.2,535.5L123.4,532.1L112,531.4L109,527L107.3,533.1L102.8,532.4L104.5,534.4L99.9,534.8L95.3,530.2L97.8,526L102.3,525.4L103.6,519.4L101.8,512.8L96.5,509L94.1,509.4L91.6,519.8L86.9,517.9L81.3,519.9L80.9,509.5L78.7,506.7L82.2,502.9L78.9,497.9L83,498.7L81.8,495.5L78.9,495.7L77.9,491.7L77.6,494.1L74.8,493.6L78.1,490.9L75.3,490.4L76,487.9L79.7,486.9L75.8,487.4L72.5,482.9L75.3,487.4L74.8,493.1L73.3,490.1L73.3,485.4L65,469.3L67.6,459.3L57.2,450.5L57.4,437.5L51.3,426.6L50.8,416.2L61.4,413.7L59.3,411.2L65.2,407.6L74,390.5L80.9,386.1L100.4,381L109.7,385L120.6,382.5L134.4,384.2L142.9,381.1L150.5,383.5L153.3,390L158.4,384.8L164.2,394L171.5,391.9L179.4,394.9L185.2,401.3L191.6,401.6L194.6,396.2L188,384L195.5,383.9L197.6,379.2L204.7,380.1L208.2,375.3L219.3,386.1L224,385.8L237.3,375L242.1,377.1L246,370.8Z","M43.4,70.8L46.8,76.7L57.1,85.5L56.9,88L61.2,90.1L63.4,99.6L67.2,98.7L69.3,92.7L70.8,97.8L74.5,96.6L75.5,102.9L70.9,108.7L73.4,107.7L71.8,113.4L69,115.4L72.3,116.5L81.4,131L93,132.5L101.9,138.7L105.9,131.3L117.5,126.8L137.1,139.1L134.3,143.4L130.7,143.5L127.5,147.2L139.5,151L138.6,156L148,157.5L149.6,164.5L143.3,167.9L144.2,172.5L139.3,175L137,179.6L122.6,175.8L114,176.8L117.4,184.4L108.3,191.6L119.5,196.2L140.6,211.3L155.7,215.1L157.9,218.3L154.5,224.6L157.7,230.3L165.2,236.4L169,235.2L178.6,255L196,271.3L199.7,270.2L204.4,281.5L208.7,281.7L209.3,294.6L213,297.4L214.2,303L216.8,303.9L220.8,299.6L221.1,304.1L224.9,308.3L230.6,309.9L237.7,317.8L242.8,317.6L240.6,323.5L233.5,325.8L232.1,329.1L240.4,340L244.8,340.5L251.4,348.8L248.6,357L243.2,358.3L247.4,363.7L242.1,377.1L237.3,375L230.3,382.4L227.5,381.3L224.5,385.7L220.3,386.3L208.2,375.3L203.8,380.5L197.6,379.2L195.5,383.9L187.9,384.5L194.6,396.2L191.6,401.6L185.2,401.3L179.4,394.9L171.5,391.9L165.2,394.2L161.1,391.2L158.4,384.8L167.1,381.6L170.5,376.3L169.8,367.6L173.7,359.7L168.1,354.1L172.6,348.7L169.4,345.5L174.2,342.2L175.5,332.7L167,328.1L165,323.4L167.3,319.9L153.7,315.6L152.1,309.5L142.7,300.4L141.8,281.2L144.6,266.8L140.3,260.7L131,255.3L113.1,229.4L109.3,231.3L97.1,226.1L88,225.7L85.3,228.4L87.6,231.1L82.8,232.6L77.9,242.7L71,243.4L64.2,247.6L64.6,249.7L61.3,248.5L61.5,244L54.5,242.5L45.4,234.5L41.9,234L35.4,240.9L31.1,239.4L28.8,245.7L23.2,247.4L19.1,253.2L16.1,252.9L6.5,263.3L-2.8,258.9L1.5,246.8L7.7,240.2L7.3,229.7L2.6,225.6L10.3,216.6L9.9,208.2L13.7,202.5L10.3,198.3L8,188.6L11.1,182L-3,179.4L-7.8,184.5L-12.3,182.2L-18.2,182.8L-21.8,174.2L-17.9,169L-15.5,157.8L-18.7,156.9L-23.1,149.1L-27,149.8L-30.3,155L-32.3,150.2L-25.7,134.6L-11.5,130.1L-16.6,129L-8.8,113.1L-4.1,113L7.5,103.7L11.2,118.3L20.9,115.8L23.3,118.4L30.3,119.4L32.4,116.2L28.3,112.1L29.1,103L31.6,100.9L20.8,76.7L24,75.5L28.2,67.1L33.1,71.3L38.8,68.9L43.4,70.8Z","M73.3,490.1L67.8,475.8L61.7,467.7L59.9,469.1L60.8,474.4L56.8,470.5L50.1,468.9L48.9,465L52.2,462L49.9,463.9L50.4,459.6L46.7,459.3L49.3,463.6L47.6,463.7L41.4,454L39.3,454.3L41.1,458L30.2,448.8L17.2,453.1L4.8,449.8L0.5,453L-3.8,450.8L-1.5,444.7L-3.6,440.4L-1,437.2L-3.1,433.5L1.3,417.9L-10.5,417.4L-13.8,415.7L-13.6,413.4L-15.2,417.4L-25.7,417.1L-36,422.8L-36,428.8L-32.1,435.1L-36,445.5L-36,609.7L-30.6,617.1L-29,616.8L-31.1,612.2L-27.7,614.8L-19.5,652.7L-14.5,663.1L-20,660.9L-21.4,649.2L-25.8,650.6L-23.7,645.7L-25.2,640.6L-30.6,643.2L-29.3,650.6L-25.5,657.2L-22.1,658.3L-19.6,665.1L-15.2,665.7L-14,662.5L-7.3,671.3L41.7,671.3L-36,671.3L-36,146.9L-31.6,154.6L-24.5,148.7L-18.7,156.9L-15.5,157.8L-17.9,169L-21.8,174.2L-18.2,182.8L-12.3,182.2L-7.8,184.5L-3,179.4L10.9,181.4L8,188.6L10.3,198.3L13.7,202.5L9.9,208.2L10.3,216.6L2.6,225.6L7.3,229.7L7.7,240.2L1.5,246.8L-2.8,258.9L6.5,263.3L16.1,252.9L19.1,253.2L23.2,247.4L28.8,245.7L31.1,239.4L35.4,240.9L41.9,234L45.4,234.5L54.5,242.5L61.5,244L61.3,248.5L64.6,249.7L64.2,247.6L71,243.4L77.9,242.7L82.8,232.6L87.6,231.1L85.3,228.4L88,225.7L97.1,226.1L109.3,231.3L113.1,229.4L131,255.3L140.3,260.7L144.6,266.8L141.8,281.2L142.7,300.4L152.1,309.5L153.7,315.6L167.3,319.9L165,323.4L167,328.1L175.5,332.7L174.2,342.2L169.4,345.5L172.6,348.7L168.1,355L173.7,359.7L169.8,367.6L170.5,376.3L167.1,381.6L157.3,385.4L153.3,390L150.5,383.5L142.9,381.1L134.4,384.2L120.6,382.5L109.7,385L100.4,381L81.7,385.8L73.4,391.1L65.2,407.6L59.3,411.2L61.4,413.7L50.8,416.2L51.3,426.6L57.4,437.5L57,449.9L67.6,459.3L65,469.3L73.3,485.4L73.3,490.1Z","M54,474.6L55.5,477.6L49.9,477.3L48.4,470.3L54,474.6Z"]};
})();

