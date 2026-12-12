/* =====================================================================
   LSDL9 — Lịch sử và Địa lí 9 · THCS FPT · Ôn tập Cuối kì I (2026–2027)
   Nguồn: "6. Lịch sử và Địa lí.pdf" (20 trang) & "LCH SU HKI.docx"
   Câu hỏi và phương án chép nguyên văn từ PDF; bài mẫu tự luận từ DOCX + PDF.
   ===================================================================== */
(function(){
const FIG_H63 = `<svg viewBox="0 0 640 235" width="640" height="235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hình 6.3. Quá trình ra đời của ba tổ chức cộng sản">
  <rect x="0" y="0" width="640" height="235" rx="10" fill="#fff"/>
  <rect x="18" y="14" width="188" height="72" rx="8" fill="#FFF3E0" stroke="#C0392B" stroke-width="2"/>
  <text x="112" y="33" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10243A">Các đại biểu của Hội Việt Nam</text>
  <text x="112" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10243A">Cách mạng Thanh niên ở Bắc Kì</text>
  <text x="112" y="63" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10243A">họp tại Hà Nội tuyên bố thành lập</text>
  <text x="112" y="78" text-anchor="middle" font-size="11.5" font-weight="800" fill="#C0392B">Đông Dương Cộng sản đảng.</text>

  <rect x="216" y="130" width="212" height="76" rx="8" fill="#FFF3E0" stroke="#C0392B" stroke-width="2"/>
  <text x="322" y="149" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10243A">Các cán bộ tiên tiến của Hội Việt Nam</text>
  <text x="322" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10243A">Cách mạng Thanh niên tại Tổng bộ</text>
  <text x="322" y="179" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10243A">và Kì bộ Nam Kì quyết định thành lập</text>
  <text x="322" y="194" text-anchor="middle" font-size="11.5" font-weight="800" fill="#C0392B">An Nam Cộng sản đảng.</text>

  <rect x="424" y="14" width="198" height="72" rx="8" fill="#FFF3E0" stroke="#C0392B" stroke-width="2"/>
  <text x="523" y="33" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10243A">Những đảng viên cấp tiến trong</text>
  <text x="523" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10243A">Tân Việt Cách mạng đảng đã họp ở</text>
  <text x="523" y="63" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10243A">Sài Gòn và thành lập</text>
  <text x="523" y="78" text-anchor="middle" font-size="11.5" font-weight="800" fill="#C0392B">Đông Dương Cộng sản liên đoàn.</text>

  <line x1="20" y1="108" x2="608" y2="108" stroke="#008DDE" stroke-width="6"/>
  <polygon points="604,98 626,108 604,118" fill="#008DDE"/>
  <line x1="112" y1="86" x2="112" y2="122" stroke="#D35400" stroke-width="2"/>
  <line x1="322" y1="96" x2="322" y2="130" stroke="#D35400" stroke-width="2"/>
  <line x1="523" y1="86" x2="523" y2="122" stroke="#D35400" stroke-width="2"/>

  <rect x="74" y="116" width="76" height="22" rx="4" fill="#E67E22"/><text x="112" y="131" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">6 – 1929</text>
  <rect x="284" y="84" width="76" height="22" rx="4" fill="#E67E22"/><text x="322" y="99" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">8 – 1929</text>
  <rect x="485" y="116" width="76" height="22" rx="4" fill="#E67E22"/><text x="523" y="131" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">9 – 1929</text>
  <text x="320" y="226" text-anchor="middle" font-size="12" font-weight="800" fill="#10243A">Hình 6.3. Quá trình ra đời của ba tổ chức cộng sản</text>
</svg>`;

const FIG_DIA_C3 = `<svg viewBox="0 0 560 148" width="560" height="148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bảng sản lượng khai thác một số khoáng sản 2010–2024">
  <rect x="0" y="0" width="560" height="148" rx="8" fill="#fff"/>
  <text x="280" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="#10243A">Sản lượng khai thác một số khoáng sản ở nước ta giai đoạn 2010–2024</text>
  <rect x="14" y="30" width="532" height="26" fill="#10243A"/>
  <text x="106" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Sản phẩm</text>
  <text x="242" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">2010</text>
  <text x="330" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">2015</text>
  <text x="418" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">2020</text>
  <text x="506" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">2024</text>
  <g font-size="12" fill="#10243A">
    <rect x="14" y="56" width="532" height="26" fill="#F7FAFD" stroke="#D6E2EF"/>
    <text x="24" y="73" font-weight="700">Dầu thô (triệu tấn)</text><text x="242" y="73" text-anchor="middle">15,0</text><text x="330" y="73" text-anchor="middle">18,7</text><text x="418" y="73" text-anchor="middle">11,5</text><text x="506" y="73" text-anchor="middle">9,9</text>
    <rect x="14" y="82" width="532" height="26" fill="#fff" stroke="#D6E2EF"/>
    <text x="24" y="99" font-weight="700">Than sạch (triệu tấn)</text><text x="242" y="99" text-anchor="middle">44,8</text><text x="330" y="99" text-anchor="middle">41,7</text><text x="418" y="99" text-anchor="middle">44,6</text><text x="506" y="99" text-anchor="middle">45,3</text>
    <rect x="14" y="108" width="532" height="26" fill="#F7FAFD" stroke="#D6E2EF"/>
    <text x="24" y="125" font-weight="700">Khí tự nhiên (tỉ m³)</text><text x="242" y="125" text-anchor="middle">9,4</text><text x="330" y="125" text-anchor="middle">10,7</text><text x="418" y="125" text-anchor="middle">9,2</text><text x="506" y="125" text-anchor="middle">6,4</text>
  </g>
</svg>`;

const FIG_DIA_C4 = `<svg viewBox="0 0 560 156" width="560" height="156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bảng sản lượng dệt may, giày dép 2010–2024">
  <rect x="0" y="0" width="560" height="156" rx="8" fill="#fff"/>
  <text x="280" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#10243A">Sản lượng một số sản phẩm của ngành công nghiệp dệt và sản xuất trang phục;</text>
  <text x="280" y="33" text-anchor="middle" font-size="12" font-weight="800" fill="#10243A">sản xuất giày, dép ở nước ta giai đoạn 2010 - 2024</text>
  <rect x="14" y="42" width="532" height="26" fill="#10243A"/>
  <text x="150" y="59" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Sản phẩm</text>
  <text x="350" y="59" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">2010</text>
  <text x="476" y="59" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">2024</text>
  <g font-size="12" fill="#10243A">
    <rect x="14" y="68" width="532" height="26" fill="#F7FAFD" stroke="#D6E2EF"/>
    <text x="24" y="85" font-weight="700">Vải (tỉ m²)</text><text x="350" y="85" text-anchor="middle">1,2</text><text x="476" y="85" text-anchor="middle">3,2</text>
    <rect x="14" y="94" width="532" height="26" fill="#fff" stroke="#D6E2EF"/>
    <text x="24" y="111" font-weight="700">Quần áo mặc thường (tỉ cái)</text><text x="350" y="111" text-anchor="middle">2,6</text><text x="476" y="111" text-anchor="middle">5,9</text>
    <rect x="14" y="120" width="532" height="26" fill="#F7FAFD" stroke="#D6E2EF"/>
    <text x="24" y="137" font-weight="700">Giày, dép da (triệu đôi)</text><text x="350" y="137" text-anchor="middle">192,2</text><text x="476" y="137" text-anchor="middle">344,2</text>
  </g>
</svg>`;

window.LSDL9 = {
  meta: {
    code: 'LSDL9',
    title: 'Lịch sử và Địa lí 9',
    grade: 9,
    term: 'CKI',
    year: '2026–2027',
    exam: {
      minutes: 60,
      parts: [
        { name: 'Phần Lịch sử', points: 5.0, tn: 3.5, tl: 1.5 },
        { name: 'Phần Địa lí', points: 5.0, tn: 3.5, tl: 1.5 }
      ]
    }
  },

  topics: [
    { id: 'su6', branch: 'su', lesson: 'Bài 6', name: 'Nguyễn Ái Quốc & Thành lập ĐCSVN', color: '#C0392B' },
    { id: 'su7', branch: 'su', lesson: 'Bài 7', name: 'Phong trào cách mạng 1930 – 1939', color: '#D35400' },
    { id: 'su8', branch: 'su', lesson: 'Bài 8', name: 'Cách mạng tháng Tám năm 1945', color: '#A93226' },
    { id: 'dia8', branch: 'dia', lesson: 'Bài 8', name: 'Công nghiệp', color: '#1E9E5A' },
    { id: 'dia10', branch: 'dia', lesson: 'Bài 10', name: 'Dịch vụ', color: '#008DDE' },
    { id: 'dia11', branch: 'dia', lesson: 'Bài 11', name: 'Xu hướng thương mại & du lịch', color: '#2E86C1' }
  ],

  notes: [
    /* ---------- LỊCH SỬ ---------- */
    {
      id: 'n-su6-1', branch: 'su', topic: 'su6', src: 'tl',
      title: 'Hoạt động của Nguyễn Ái Quốc từ năm 1918 đến năm 1930',
      blocks: [
        { h: 'Hoạt động của Nguyễn Ái Quốc tại Pháp' },
        { ul: [
          'Đầu năm [[1919]]: gia nhập [[Đảng Xã hội Pháp]].',
          'Tháng [[6/1919]]: thay mặt những người Việt Nam yêu nước tại Pháp, Nguyễn Tất Thành đã gửi bản [[Yêu sách của nhân dân An Nam]] tới [[Hội nghị Véc-xai]].',
          'Tháng [[7/1920]]: đọc [[Sơ thảo lần thứ nhất những Luận cương về vấn đề dân tộc và vấn đề thuộc địa]] của Lê-nin.',
          'Tháng [[12/1920]]: tham dự [[Đại hội Tua]], bỏ phiếu tán thành Đảng Xã hội Pháp gia nhập [[Quốc tế Cộng sản]], tham gia thành lập [[Đảng Cộng sản Pháp]], đánh dấu bước ngoặt trong hoạt động cách mạng của Nguyễn Ái Quốc: [[từ chủ nghĩa yêu nước đến chủ nghĩa Mác – Lê-nin và đi theo con đường cách mạng vô sản]].',
          'Năm [[1921]]: cùng một số nhà cách mạng các nước thuộc địa Pháp lập ra [[Hội Liên hiệp thuộc địa]].',
          'Năm [[1922]]: là Chủ nhiệm (kiêm chủ bút) báo [[Người cùng khổ]].'
        ] },
        { h: 'Hoạt động của Nguyễn Ái Quốc tại Liên Xô' },
        { ul: [
          'Tháng [[10/1923]]: được bầu vào [[Hội đồng Quốc tế Nông dân]].',
          'Tháng [[6/1924]]: trình bày tham luận tại [[Đại hội lần thứ V của Quốc tế Cộng sản]].',
          'Từ năm 1923 đến năm 1924: viết bài cho tạp chí [[Thư tín quốc tế]], báo [[Sự thật]],...'
        ] },
        { h: 'Hoạt động của Nguyễn Ái Quốc tại Trung Quốc' },
        { ul: [
          'Từ năm 1925 đến năm 1927: sáng lập [[Hội Việt Nam Cách mạng Thanh niên]], xuất bản tờ báo [[Thanh niên]]; trực tiếp mở các lớp huấn luyện chính trị đào tạo thanh niên trở thành những cán bộ cách mạng của hội.',
          'Tháng [[7/1925]]: tham gia sáng lập [[Hội liên hiệp các dân tộc bị áp bức]].',
          'Đầu năm [[1927]]: Tác phẩm [[“Đường Kách mệnh”]] gồm các bài giảng của Nguyễn Ái Quốc ở các lớp huấn luyện tại Quảng Châu được xuất bản.',
          'Từ giữa 1927 đến cuối 1929: tiếp tục có thời gian hoạt động cách mạng tại Pháp, Bỉ, Đức, Xiêm,... trước khi quay trở lại Trung Quốc triệu tập [[Hội nghị hợp nhất các tổ chức cộng sản]].'
        ] }
      ]
    },
    {
      id: 'n-su6-2', branch: 'su', topic: 'su6', src: 'tl',
      title: 'Sự thành lập Đảng Cộng sản Việt Nam (đầu năm 1930)',
      blocks: [
        { h: 'a) Quá trình thành lập' },
        { ul: [
          'Bối cảnh: sự ra đời của các tổ chức cộng sản đã tác động tích cực tới phong trào cách mạng trong nước nhưng hoạt động riêng rẽ, tranh giành ảnh hưởng với nhau, có nguy cơ dẫn đến chia rẽ lớn, Nguyễn Ái Quốc với tư cách là [[phái viên của Quốc tế Cộng sản]] đã triệu tập và chủ trì Hội nghị hợp nhất các tổ chức cộng sản tại [[Hương Cảng (Trung Quốc)]] vào [[đầu năm 1930]].',
          'Hội nghị nhất trí tán thành việc thống nhất các tổ chức cộng sản để thành lập một đảng duy nhất là [[Đảng Cộng sản Việt Nam]].',
          'Hội nghị thông qua [[Chính cương vắn tắt, Sách lược vắn tắt, Điều lệ vắn tắt, Chương trình tóm tắt]] của Đảng do [[Nguyễn Ái Quốc soạn thảo]]; định kế hoạch thực hiện việc thống nhất trong nước,...',
          'Các văn kiện được thông qua tại Hội nghị trở thành [[Cương lĩnh chính trị đầu tiên của Đảng]], đã đề ra đường lối cơ bản cho cách mạng Việt Nam, nêu rõ đường lối chiến lược là làm [[tư sản dân quyền cách mạng]] và [[thổ địa cách mạng]] để đi tới xã hội cộng sản.'
        ] },
        { h: 'b) Ý nghĩa của việc thành lập Đảng Cộng sản Việt Nam' },
        { ul: [
          'Là một [[sự kiện chính trị trọng đại]], một [[bước ngoặt lịch sử]] trong sự nghiệp đấu tranh giải phóng dân tộc của nhân dân Việt Nam.',
          'Là kết quả của sự kết hợp giữa [[chủ nghĩa Mác – Lê-nin]] với [[phong trào công nhân]] và [[phong trào yêu nước Việt Nam]].',
          '[[Chấm dứt sự khủng hoảng]] về [[đường lối cứu nước]] và [[giai cấp lãnh đạo]] của cách mạng Việt Nam.',
          'Cách mạng Việt Nam trở thành một [[bộ phận khăng khít của cách mạng thế giới]]. Đây cũng là [[bước chuẩn bị tất yếu đầu tiên]] cho những bước phát triển nhảy vọt về sau của cách mạng Việt Nam.'
        ] }
      ]
    },
    {
      id: 'n-su7-1', branch: 'su', topic: 'su7', src: 'tl',
      title: 'Phong trào cách mạng trong những năm 1930 – 1931',
      blocks: [
        { h: 'Nguyên nhân' },
        { ul: [
          'Việt Nam là thuộc địa của Pháp nên cũng chịu ảnh hưởng của cuộc [[khủng hoảng kinh tế thế giới (1929 – 1933)]].',
          'Mâu thuẫn trong xã hội ngày càng sâu sắc, nổi lên với hai mâu thuẫn cơ bản là: mâu thuẫn giữa [[toàn thể dân tộc Việt Nam với thực dân Pháp]] và mâu thuẫn giữa [[nông dân với địa chủ phong kiến]].',
          'Trong bối cảnh đó, Đảng Cộng sản Việt Nam vừa ra đời đã kịp thời lãnh đạo cách mạng và đẩy mạnh cuộc đấu tranh trên phạm vi toàn quốc.'
        ] },
        { h: 'Diễn biến chính' },
        { ul: [
          'Đầu năm 1930, một số cuộc đấu tranh của công nhân, nông dân và các tầng lớp lao động khác đã nổ ra với mục tiêu đòi cải thiện đời sống, đòi tăng lương, giảm giờ làm, giảm sưu thuế,...',
          'Từ tháng [[5/1930]], phong trào phát triển mạnh mẽ trong phạm vi cả nước.',
          'Đến tháng 9 và tháng 10/1930, phong trào đạt đến đỉnh cao, quyết liệt nhất là ở [[Nghệ An và Hà Tĩnh]].',
          'Thực dân Pháp tiến hành khủng bố cực kì tàn bạo, cho máy bay ném bom tàn sát cuộc biểu tình của [[8 000 nông dân Hưng Nguyên]] ngày [[12/9/1930]].',
          'Đầu năm 1931, thực dân Pháp tập trung lực lượng đàn áp, khủng bố phong trào. Nhiều tổ chức của Đảng bị phá vỡ, hàng vạn cán bộ, đảng viên, người yêu nước bị bắt giam. Phong trào cách mạng 1930 – 1931 tạm thời lắng xuống.'
        ] },
        { h: 'Ý nghĩa lịch sử' },
        { p: 'Khẳng định [[vai trò lãnh đạo cách mạng của Đảng]]. Từ trong phong trào, [[khối liên minh công - nông]] được hình thành, để lại nhiều bài học quý báu cho phong trào cách mạng sau này.' }
      ]
    },
    {
      id: 'n-su7-2', branch: 'su', topic: 'su7', src: 'tl',
      title: 'Phong trào cách mạng trong những năm 1936 – 1939',
      blocks: [
        { h: 'Nguyên nhân' },
        { ul: [
          'Tháng [[7/1935]], [[Đại hội VII của Quốc tế Cộng sản]] đã họp và chủ trương thành lập [[Mặt trận Nhân dân]] ở các nước nhằm tập hợp các lực lượng dân chủ chống chủ nghĩa phát xít và nguy cơ chiến tranh.',
          'Năm 1936, Mặt trận Nhân dân lên cầm quyền tại Pháp thi hành các chính sách tiến bộ.',
          'Ở Việt Nam, cuối năm 1934 – 1935, các tổ chức Đảng và phong trào quần chúng dần được phục hồi.',
          'Tháng [[7/1936]], Hội nghị Ban Chấp hành Trung ương Đảng Cộng sản Đông Dương xác định nhiệm vụ trước mắt là đấu tranh chống [[chế độ phản động thuộc địa]], chống phát xít và nguy cơ chiến tranh, đòi [[tự do, dân sinh, dân chủ, cơm áo và hoà bình]].',
          'Hội nghị chủ trương thành lập [[Mặt trận Nhân dân phản đế Đông Dương]] (sau đổi tên là [[Mặt trận Dân chủ Đông Dương]]).'
        ] },
        { h: 'Diễn biến chính' },
        { ul: [
          'Mở đầu là phong trào [[Đông Dương đại hội]]: Quốc hội Pháp cử phái đoàn sang điều tra tình hình Đông Dương, Đảng chủ trương phát động một phong trào đấu tranh công khai, rộng lớn của quần chúng nhằm thu thập nguyện vọng của họ, tiến tới triệu tập Đông Dương đại hội.',
          'Đầu năm [[1937]], nhân dịp đón [[Gô-đa]] – phái viên của Chính phủ Pháp sang điều tra tình hình Đông Dương và [[Brê-vi-ê]] sang nhậm chức Toàn quyền Đông Dương, nhiều cuộc mít tinh, biểu tình, đưa [[“dân nguyện”]] ... đã diễn ra.',
          'Phong trào [[đấu tranh nghị trường]]: mở rộng lực lượng của Mặt trận Dân chủ và vạch trần chính sách phản động của chính quyền thực dân và tay sai, bênh vực nhân dân lao động.',
          'Phong trào đấu tranh công khai, hợp pháp bị thu hẹp dần từ cuối năm 1938 và chấm dứt khi [[Chiến tranh thế giới thứ hai bùng nổ (9/1939)]].'
        ] },
        { h: 'Ý nghĩa lịch sử' },
        { ul: [
          'Buộc chính quyền thực dân phải nhượng bộ một số yêu sách cụ thể về [[dân sinh, dân chủ]].',
          'Được xem là [[cuộc diễn tập thứ hai]] cho Cách mạng tháng Tám năm 1945. Từ phong trào, Đảng tích luỹ được nhiều bài học kinh nghiệm trong lãnh đạo, tổ chức đấu tranh,...'
        ] }
      ]
    },
    {
      id: 'n-su8-1', branch: 'su', topic: 'su8', src: 'tl',
      title: 'Việt Nam dưới ách Pháp – Nhật & Công cuộc chuẩn bị (1940–8/1945)',
      blocks: [
        { h: '1. Tình hình Việt Nam dưới ách thống trị của Pháp – Nhật Bản' },
        { ul: [
          'Tháng [[9/1940]], quân phiệt Nhật Bản tiến đánh Việt Nam ở [[Lạng Sơn]], từng bước xâm chiếm toàn bộ Đông Dương. Quân Pháp kháng cự yếu ớt rồi đầu hàng, câu kết với quân Nhật ra sức bóc lột nhân dân Đông Dương. Việt Nam chịu ách thống trị của cả Pháp và Nhật Bản.',
          'Về chính trị: cả Nhật Bản và Pháp đều tiến hành phát xít hoá bộ máy cai trị, thẳng tay đàn áp phong trào cách mạng, thủ tiêu các quyền lợi mà nhân dân Việt Nam đã giành được trong những năm 1936 – 1939.',
          'Về kinh tế: thực dân Pháp thực hiện chính sách [[“Kinh tế chỉ huy”]], tăng cường các loại thuế,...; quân Nhật bắt nhân dân ta [[nhổ lúa trồng đay]], thu mua lương thực theo lối cưỡng bức với giá rẻ mạt,...',
          'Những thủ đoạn tàn ác này đã gây nên [[nạn đói nghiêm trọng]] ở Bắc Kì và Bắc Trung Kì vào cuối năm 1944 – đầu năm 1945.'
        ] },
        { h: '2. Công cuộc chuẩn bị và tiến tới khởi nghĩa' },
        { h3: 'a) Sự chuyển hướng chiến lược' },
        { ul: [
          'Nhiệm vụ của cách mạng Việt Nam lúc này là [[cuộc cách mạng giải phóng dân tộc]], nhằm đánh đổ đế quốc Pháp và tay sai để giành độc lập.',
          'Xác định: giải quyết vấn đề dân tộc trong phạm vi từng nước Đông Dương; [[chuẩn bị khởi nghĩa vũ trang]] để giành chính quyền là nhiệm vụ trung tâm, đi từ [[khởi nghĩa từng phần tiến lên tổng khởi nghĩa]]; dự báo về thời cơ của cuộc tổng khởi nghĩa giành chính quyền;...'
        ] },
        { h3: 'b) Sự ra đời của Mặt trận Việt Minh' },
        { ul: [
          'Ngày [[19/5/1941]], [[Mặt trận Việt Minh]] được thành lập, bao gồm các tổ chức quần chúng lấy tên là [[Hội Cứu quốc]].',
          'Ngày [[22/12/1944]], theo chỉ thị của Hồ Chí Minh, [[Đội Việt Nam Tuyên truyền Giải phóng quân]] được thành lập tại Cao Bằng. Ngay sau khi thành lập, Đội đã đánh thắng hai trận liên tiếp tại [[Phay Khắt và Nà Ngần]] (Cao Bằng).'
        ] },
        { h3: 'c) Sự ra đời của căn cứ địa' },
        { ul: [
          'Từ những năm 1941 – 1944, Trung ương Đảng đã chỉ đạo xây dựng căn cứ địa [[Bắc Sơn – Võ Nhai]], sau đó phát triển thành hai chiến khu: [[Cao – Bắc – Lạng]] và [[Thái – Tuyên – Hà]].',
          'Tháng [[5/1945]], lãnh tụ Hồ Chí Minh rời Pác Bó về [[Tân Trào]] (tỉnh Tuyên Quang). Theo chỉ thị của Hồ Chí Minh, [[Khu giải phóng Việt Bắc]] được thành lập, “trở thành căn cứ địa chính của cách mạng cả nước. Khu giải phóng được xem là hình ảnh thu nhỏ của nước Việt Nam mới”.'
        ] },
        { h3: 'd) Cao trào kháng Nhật cứu nước (3/1945 – giữa 8/1945)' },
        { ul: [
          'Ngày [[12/3/1945]], Ban Thường vụ Trung ương Đảng Cộng sản Đông Dương ra chỉ thị [[“Nhật – Pháp bắn nhau và hành động của chúng ta”]], phát động cao trào [[“Kháng Nhật cứu nước”]] làm tiền đề cho cuộc tổng khởi nghĩa.',
          'Ngày [[15/4/1945]], Hội nghị Quân sự cách mạng Bắc Kì quyết định thống nhất Cứu quốc quân và Việt Nam Tuyên truyền Giải phóng quân thành [[Việt Nam Giải phóng quân]].'
        ] }
      ]
    },
    {
      id: 'n-su8-2', branch: 'su', topic: 'su8', src: 'tl',
      title: 'Cách mạng tháng Tám 1945, Nguyên nhân thắng lợi & Ý nghĩa lịch sử',
      blocks: [
        { h: '3. Thời cơ, diễn biến chính và sự ra đời nước VNDCCH' },
        { note: 'Thời cơ: Quân phiệt [[Nhật Bản đầu hàng Đồng minh không điều kiện (15/8/1945)]], quân Nhật ở Đông Dương rệu rã, Chính phủ thân Nhật Trần Trọng Kim hoang mang cực độ. [[Quân Đồng minh chưa tiến vào Việt Nam]]. => Thời cơ tổng khởi nghĩa đã đến.' },
        { timeline: [
          { y: '14/8', t: 'Một số cấp bộ Đảng và tổ chức Việt Minh ở nhiều xã, huyện thuộc các tỉnh đồng bằng châu thổ sông Hồng, Thanh Hoá, Nghệ An, Hà Tĩnh,... đã phát động nhân dân khởi nghĩa giành chính quyền.' },
          { y: '16/8', t: 'Võ Nguyên Giáp chỉ huy một đơn vị Giải phóng quân xuất phát từ [[Tân Trào]] tiến về giải phóng thị xã [[Thái Nguyên]], mở đường tiến về Hà Nội.' },
          { y: '18/8', t: 'Nhân dân [[Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam]] giành được chính quyền ở tỉnh lị sớm nhất trong cả nước.' },
          { y: '19/8', t: 'Tại [[Hà Nội]], quần chúng cách mạng có sự hỗ trợ của các đội tự vệ chiến đấu lần lượt chiếm Phủ Khâm sai, Sở Cảnh sát Trung ương, Trại Bảo an binh,... Đến tối, cuộc khởi nghĩa giành thắng lợi hoàn toàn.' },
          { y: '23/8', t: 'Tại [[Huế]], hàng vạn nhân dân nội, ngoại thành thành phố Huế kéo về biểu tình thị uy, chiếm các công sở, giành chính quyền về tay nhân dân.' },
          { y: '25/8', t: 'Tại [[Sài Gòn]], tối 24/8, cuộc khởi nghĩa cơ bản giành thắng lợi. Ngày 25/8, hàng chục vạn nhân dân Sài Gòn, Chợ Lớn, Gia Định và các tỉnh lân cận kéo về trung tâm thành phố dự cuộc mít tinh chào mừng thắng lợi.' },
          { y: '28/8', t: '[[Đồng Nai Thượng và Hà Tiên]] là 2 tỉnh cuối cùng giành được chính quyền.' },
          { y: '30/8', t: 'Chính phủ cách mạng lâm thời tiếp nhận sự thoái vị của [[Bảo Đại]].' },
          { y: '2/9', t: 'Tại [[Quảng trường Ba Đình (Hà Nội)]], Chủ tịch Hồ Chí Minh thay mặt Chính phủ lâm thời đọc [[Tuyên ngôn Độc lập]] khai sinh ra nước [[Việt Nam Dân chủ Cộng hoà]].' }
        ] },
        { h: '4. Nguyên nhân thắng lợi, ý nghĩa lịch sử' },
        { h3: 'a) Nguyên nhân thắng lợi' },
        { ul: [
          'Dân tộc ta vốn có [[truyền thống yêu nước nồng nàn]], luôn kiên cường, bất khuất, kiên quyết đấu tranh vì độc lập, tự do.',
          '[[Đảng Cộng sản Đông Dương]] với [[đường lối đúng đắn, sáng tạo]] đã lãnh đạo nhân dân tiến hành cuộc cách mạng và giành thắng lợi hoàn toàn.',
          '[[Mặt trận Việt Minh]] linh hoạt, sáng tạo trong chỉ đạo khởi nghĩa, [[chớp thời cơ]] phát động quần chúng nổi dậy giành chính quyền.',
          'Chiến thắng của [[Hồng quân Liên Xô và quân Đồng minh]] trong cuộc chiến tranh chống phát xít đã cổ vũ tinh thần, củng cố niềm tin và tạo thời cơ để nhân dân ta đứng lên tổng khởi nghĩa.'
        ] },
        { h3: 'b) Ý nghĩa lịch sử' },
        { ul: [
          'Là sự kiện lịch sử vĩ đại trong lịch sử dân tộc Việt Nam, [[phá tan xiềng xích nô lệ]] của thực dân Pháp và ách thống trị của quân phiệt Nhật Bản, [[chấm dứt sự tồn tại của chế độ quân chủ]] trên đất nước ta, mở ra một kỉ nguyên mới trong lịch sử dân tộc: kỉ nguyên [[đất nước độc lập, tự do dưới chế độ dân chủ cộng hoà]].',
          '[[Cổ vũ mạnh mẽ]] tinh thần đấu tranh của các dân tộc thuộc địa và phụ thuộc trên thế giới, đặc biệt là nhân dân hai nước [[Cam-pu-chia và Lào]].'
        ] }
      ]
    },

    /* ---------- ĐỊA LÍ ---------- */
    {
      id: 'n-dia8-1', branch: 'dia', topic: 'dia8', src: 'tl',
      title: 'Bài 8: Các nhân tố ảnh hưởng đến phát triển và phân bố công nghiệp',
      blocks: [
        { h: 'Nhân tố tự nhiên' },
        { ul: [
          '[[Vị trí địa lí]]: nằm ở khu vực [[Đông Nam Á]], có khả năng kết nối với các thị trường trong khu vực và thế giới, tạo thuận lợi thu hút đầu tư nước ngoài và phát triển công nghiệp.',
          '[[Khoáng sản]]: cơ cấu đa dạng, một số loại có trữ lượng lớn như than đá, than nâu, khí tự nhiên, dầu mỏ, đá vôi, a-pa-tít, bô-xít,… thuận lợi phát triển các ngành công nghiệp khai khoáng, sản xuất kim loại.',
          '[[Nguồn nước]]: mạng lưới sông ngòi dày đặc, nước ngầm dồi dào cung cấp nước cho các ngành công nghiệp. Sông chảy qua địa hình dốc có trữ năng thủy điện lớn, tạo điều kiện phát triển thủy điện.',
          '[[Sinh vật]]: Tài nguyên sinh vật phong phú, đa dạng, nhiều loài có giá trị kinh tế và dược liệu cao; nguồn hải sản dồi dào. Đây là nguồn nguyên liệu cho công nghiệp sản xuất, chế biến thực phẩm và dược phẩm.',
          '[[Các điều kiện khí hậu, địa hình]]: Khí hậu nhiệt đới gió mùa tạo điều kiện phát triển nền nông nghiệp đa dạng, cung cấp nguyên liệu cho công nghiệp chế biến thực phẩm. Số giờ nắng cao, lượng bức xạ lớn và gió hoạt động quanh năm là cơ sở để phát triển điện mặt trời, điện gió.',
          '[[Hạn chế]]: phần lớn các mỏ khoáng sản nước ta có quy mô nhỏ, phân bố không tập trung, nhiều loại có nguy cơ cạn kiệt; khí hậu nhiệt đới ẩm làm tăng chi phí làm mát, bảo quản máy móc,…'
        ] },
        { h: 'Nhân tố kinh tế – xã hội' },
        { ul: [
          '[[Dân cư và lao động]]: Dân số đông, tạo thị trường tiêu thụ rộng lớn. Lực lượng lao động dồi dào, trình độ ngày càng được nâng cao, tạo điều kiện tiếp thu và ứng dụng công nghệ tiên tiến vào sản xuất. Lao động trong các làng nghề, cơ sở sản xuất tiểu thủ công nghiệp có tay nghề cao và kinh nghiệm sản xuất phong phú.',
          '[[Chính sách]]: các chính sách công nghiệp như chính sách phân bố không gian và chuyển dịch cơ cấu ngành công nghiệp, phát triển các ngành công nghiệp ưu tiên, chính sách tạo lập môi trường đầu tư, kinh doanh thuận lợi,…',
          '[[Thị trường]]: trong nước và quốc tế ngày càng mở rộng, góp phần phát triển các ngành công nghiệp. Tham gia kí kết các hiệp định thương mại tự do, nhiều sản phẩm công nghiệp đã xuất khẩu sang thị trường các nước phát triển.',
          '[[Khoa học công nghệ, vốn và cơ sở vật chất kĩ thuật]]: tăng cường đầu tư cho nghiên cứu và chuyển giao công nghệ, áp dụng nhiều công nghệ tiên tiến vào sản xuất như hệ thống điều khiển tự động, công nghệ nano, vật liệu mới, công nghệ sinh học,… nâng cao năng suất và giá trị các sản phẩm công nghiệp.',
          '[[Hạn chế]]: thị trường ngày càng cạnh tranh, cơ sở vật chất kĩ thuật một số ngành công nghiệp đã lạc hậu,…'
        ] }
      ]
    },
    {
      id: 'n-dia8-2', branch: 'dia', topic: 'dia8', src: 'tl',
      title: 'Bài 8: Các ngành công nghiệp chủ yếu & Công nghiệp xanh',
      blocks: [
        { h: '2.a) Sự phát triển của ngành công nghiệp ở nước ta' },
        { ul: [
          'Đóng góp quan trọng vào tăng trưởng và phát triển kinh tế cả nước, chiếm tỉ trọng cao trong cơ cấu kinh tế. Giá trị sản xuất tăng nhanh trong giai đoạn 2010 - 2024.',
          'Cơ cấu chuyển dịch theo hướng [[tăng tỉ trọng ngành công nghiệp chế biến, chế tạo]] và các ngành có [[hàm lượng công nghệ cao]], ứng dụng khoa học công nghệ trong sản xuất được đẩy mạnh.',
          'Phân bố công nghiệp tập trung nhất ở một số vùng như [[Đồng bằng sông Hồng, Đông Nam Bộ]].'
        ] },
        { h: '2.b) Một số ngành công nghiệp chủ yếu' },
        { kv: [
          ['Khai khoáng', 'Lịch sử lâu đời; tỉ trọng và sản lượng khai thác có xu hướng [[giảm dần]]. Than chủ yếu ở [[Quảng Ninh]]; dầu thô & khí tự nhiên ở [[thềm lục địa phía Nam]]; ti-tan ở Duyên hải Nam Trung Bộ và Tây Nguyên; sắt ở Trung du và miền núi Bắc Bộ.'],
          ['Sản xuất điện', 'Năm 2024 đạt [[293,1 tỉ kWh]]. Cơ cấu thay đổi theo hướng [[tăng tỉ trọng điện gió, điện mặt trời]] và các loại điện tái tạo khác. Thuỷ điện: [[Sơn La, Hòa Bình, Lai Châu, Trị An, Y-a-li]]; Nhiệt điện than: [[Uông Bí, Vũng Áng, Vĩnh Tân]]; Nhiệt điện khí: [[Phú Mỹ, Cà Mau]]; Điện gió: Quảng Trị, Khánh Hòa, Cà Mau; Điện mặt trời: Khánh Hòa, Lâm Đồng, Đắk Lắk, An Giang, Vĩnh Long.'],
          ['Chế biến thực phẩm', 'Chiếm tỉ trọng cao trong công nghiệp chế biến, chế tạo; ứng dụng đông khô, sấy lạnh, in 3D, công nghệ sinh học; phát triển mạnh ở Hà Nội, TP. Hồ Chí Minh, Hải Phòng, Đà Nẵng.'],
          ['Điện tử, máy vi tính', 'Ngành có [[hàm lượng công nghệ cao]], sản lượng tăng nhanh, đem lại giá trị kinh tế lớn (linh kiện điện tử, máy vi tính, thiết bị truyền thông, điện dân dụng).'],
          ['Dệt may, giày dép', 'Ngành sản xuất hàng tiêu dùng quan trọng, là [[mặt hàng xuất khẩu chủ lực]]. Trung tâm lớn: TP. Hồ Chí Minh, Hà Nội, Đà Nẵng, Ninh Bình.']
        ] },
        { h: '3. Vấn đề phát triển công nghiệp xanh' },
        { ul: [
          'Giúp [[tái sử dụng các chất thải]], nâng cao hiệu quả sử dụng tài nguyên và năng lượng, bảo vệ môi trường và giảm nhẹ biến đổi khí hậu, đảm bảo sức khỏe của người dân và tạo ra các sản phẩm an toàn.',
          '[[Giảm thiểu chất thải công nghiệp]], khắc phục ô nhiễm nhờ vận hành [[chuỗi sản xuất khép kín, tuần hoàn]] giữa các doanh nghiệp (đầu ra của doanh nghiệp này là đầu vào của doanh nghiệp khác).',
          'Tạo ra sản phẩm chất lượng cao, đáp ứng tiêu chuẩn khắt khe của thị trường thế giới, [[chịu mức thuế thấp hơn]] khi xuất khẩu.',
          '[[Tiết kiệm chi phí đầu vào]], nhiên liệu, nguyên liệu và năng lượng trong sản xuất.'
        ] }
      ]
    },
    {
      id: 'n-dia10-1', branch: 'dia', topic: 'dia10', src: 'tl',
      title: 'Bài 10: Các nhân tố ảnh hưởng & Một số ngành dịch vụ',
      blocks: [
        { h: '1. Các nhân tố ảnh hưởng đến phát triển và phân bố dịch vụ' },
        { ul: [
          '[[Vị trí địa lí]]: gần trung tâm Đông Nam Á, trong khu vực kinh tế phát triển năng động châu Á - Thái Bình Dương, tạo thuận lợi mở rộng thị trường xuất nhập khẩu, xây dựng các tuyến du lịch, giao thông.',
          '[[Điều kiện tự nhiên]]: khí hậu nhiệt đới thuận lợi hoạt động quanh năm; đồi núi, bãi biển, cảnh quan đẹp phát triển du lịch; bờ biển có nhiều vũng vịnh xây cảng (Hải Phòng, Đà Nẵng, Khánh Hòa); sông ngòi phát triển du lịch sông nước, giao thông đường sông.',
          '[[Sự phát triển kinh tế]]: có [[vai trò quyết định]] đến sự phát triển của ngành dịch vụ (kinh tế phát triển → quy mô và tốc độ tăng trưởng dịch vụ tăng). [[Đông Nam Bộ, Đồng bằng sông Hồng]] phát triển đa dạng nhất.',
          '[[Dân cư và nguồn lao động]]: số dân đông → thị trường tiêu thụ lớn; mức sống cao → sức mua tăng, đa dạng hoá dịch vụ; lao động dồi dào, chất lượng nâng lên.',
          '[[Vốn và KHCN]]: làm thay đổi toàn diện hoạt động dịch vụ, mở rộng nhiều loại hình mới (giao thông thông minh, truyền thông số, thương mại điện tử).',
          '[[Cơ sở hạ tầng & Chính sách]]: hạ tầng hiện đại hóa (Hà Nội, TP. Hồ Chí Minh là trung tâm đổi mới sáng tạo); chính sách định hướng, các hiệp định thương mại mở rộng thị trường.'
        ] },
        { h: '2.a) Giao thông vận tải' },
        { kv: [
          ['Đường bộ', 'Là loại hình giao thông [[quan trọng nhất]] ở nước ta (Quốc lộ 1, Đường Hồ Chí Minh, Đường cao tốc Bắc Nam).'],
          ['Đường sắt', 'Tuyến đường quan trọng nhất là [[đường sắt Thống Nhất]].'],
          ['Đường biển', '34 cảng biển (2024); tuyến quan trọng: Hải Phòng – Tokyo, TP. Hồ Chí Minh – Xin-ga-po.'],
          ['Đường thuỷ nội địa', 'Phát triển trên hệ thống [[sông Hồng]] và hệ thống [[sông Cửu Long]].'],
          ['Đường hàng không', '23 cảng hàng không (2024), trong đó 12 cảng quốc tế. Ba cảng hàng không quốc tế quan trọng: [[Nội Bài]] (Hà Nội), [[Đà Nẵng]] (Đà Nẵng), [[Tân Sơn Nhất]] (TP. Hồ Chí Minh).']
        ] },
        { h: '2.b) Bưu chính viễn thông' },
        { ul: [
          'Doanh thu tăng nhanh và liên tục giai đoạn 2010 - 2021. Năm 2024, tổng doanh thu đạt [[397,3 nghìn tỉ đồng]].',
          '[[Bưu chính]]: từng bước [[chuyển sang dịch vụ số]], hợp tác với tài chính ngân hàng, logistics, vận tải.',
          '[[Viễn thông]]: chuyển đổi số, phát triển dịch vụ dựa trên [[5G, Internet vạn vật, dữ liệu lớn, trí tuệ nhân tạo]], khai thác cáp quang biển quốc tế và trạm thông tin vệ tinh.'
        ] }
      ]
    },
    {
      id: 'n-dia11-1', branch: 'dia', topic: 'dia11', src: 'tl',
      title: 'Bài 11: Xu hướng phát triển mới của ngành thương mại, du lịch',
      blocks: [
        { h: '1. Thương mại' },
        { ul: [
          'Phát triển mạnh [[thương mại điện tử]]: hình thức kinh doanh trực tuyến, sử dụng nền tảng công nghệ thông tin và Internet để thực hiện giao dịch mua bán, trao đổi và thanh toán.',
          'Chuyển dịch theo hướng [[văn minh, hiện đại]]: siêu thị, trung tâm thương mại; hình thức kinh doanh đa dạng (bán hàng lưu động, phát sóng trực tiếp), hệ thống chỉ dẫn địa lí.',
          'Tăng xuất khẩu [[sản phẩm chế biến sâu]], giá trị gia tăng cao (điện thoại, linh kiện, hàng điện tử,...).',
          '[[Đa dạng hoá thị trường]] xuất khẩu, nhập khẩu: thị trường lớn (EU, Nhật Bản, Hàn Quốc), thị trường tiềm năng (Hoa Kỳ, Liên bang Nga, Đông Âu, Bắc Âu).',
          'Xác định các mặt hàng, thị trường chiến lược; chú trọng sản phẩm thương hiệu Việt để tham gia sâu vào chuỗi sản xuất và cung ứng toàn cầu.'
        ] },
        { h: '2. Du lịch' },
        { ul: [
          'Phát triển [[du lịch bền vững]]: gắn với bảo vệ tài nguyên, bảo tồn và phát huy giá trị di sản, bản sắc văn hóa dân tộc. Du lịch xanh, du lịch có trách nhiệm được ưa chuộng.',
          'Tăng cường [[chuyển đổi số]]: phát triển du lịch thông minh, ứng dụng đặt phòng, đặt tour, tham quan bằng thực tế ảo,...',
          '[[Đa dạng hoá sản phẩm du lịch]]: chất lượng, độc đáo, giá trị gia tăng cao và tăng trải nghiệm (tham gia lễ hội, thực hành tại làng nghề, trải nghiệm văn hoá địa phương,...).'
        ] }
      ]
    }
  ],

  mcq: [
    /* ---------- 10 CÂU LỊCH SỬ (nguyên văn PDF trang 6–7) ---------- */
    {
      id: 'su-m1', branch: 'su', topic: 'su7', src: 'tl',
      q: 'Câu 1. Hai mâu thuẫn cơ bản trong xã hội Việt Nam đầu những năm 1930 là gì?',
      opts: [
        'A. Dân tộc với thực dân Pháp; nông dân với địa chủ.',
        'B. Công nhân với tư sản; nông dân với tiểu tư sản.',
        'C. Dân tộc với địa chủ; công nhân với thực dân Pháp.',
        'D. Nông dân với tư sản; công nhân với địa chủ.'
      ],
      ans: 0,
      why: 'Theo Bài 7 mục 1: Mâu thuẫn trong xã hội ngày càng sâu sắc, nổi lên với hai mâu thuẫn cơ bản là mâu thuẫn giữa toàn thể dân tộc Việt Nam với thực dân Pháp và mâu thuẫn giữa nông dân với địa chủ phong kiến.'
    },
    {
      id: 'su-m2', branch: 'su', topic: 'su8', src: 'tl',
      q: 'Câu 2. Sự kiện nào tạo thời cơ thuận lợi cho Tổng khởi nghĩa tháng Tám năm 1945?',
      opts: [
        'A. Pháp đầu hàng quân Đức năm 1940.',
        'B. Nhật đầu hàng Đồng minh ngày 15/8/1945.',
        'C. Quân Đồng minh tiến vào Đông Dương.',
        'D. Chiến tranh thế giới thứ hai bùng nổ.'
      ],
      ans: 1,
      why: 'Theo Bài 8 mục 3a: Quân phiệt Nhật Bản đầu hàng Đồng minh không điều kiện (15/8/1945), quân Nhật ở Đông Dương rệu rã, Chính phủ thân Nhật Trần Trọng Kim hoang mang cực độ trong khi quân Đồng minh chưa tiến vào Việt Nam.'
    },
    {
      id: 'su-m3', branch: 'su', topic: 'su7', src: 'tl',
      q: 'Câu 3. Phong trào cách mạng 1930 – 1931 chịu ảnh hưởng của cuộc khủng hoảng kinh tế thế giới giai đoạn nào?',
      opts: ['A. 1929 – 1933.', 'B. 1925 – 1929.', 'C. 1933 – 1936.', 'D. 1936 – 1939.'],
      ans: 0,
      why: 'Theo Bài 7 mục 1: Việt Nam là thuộc địa của Pháp nên cũng chịu ảnh hưởng của cuộc khủng hoảng kinh tế thế giới (1929 – 1933).'
    },
    {
      id: 'su-m4', branch: 'su', topic: 'su6', src: 'tl',
      q: 'Câu 4. Việc bỏ phiếu tán thành gia nhập Quốc tế Cộng sản tại Đại hội Tua (12/1920) đánh dấu bước ngoặt nào của Nguyễn Ái Quốc?',
      opts: [
        'A. Từ chủ nghĩa Mác – Lê-nin quay về chủ nghĩa yêu nước.',
        'B. Từ hoạt động ở Pháp sang hoạt động ở Liên Xô.',
        'C. Từ con đường bạo động sang con đường cải cách.',
        'D. Từ chủ nghĩa yêu nước đến chủ nghĩa Mác – Lê-nin.'
      ],
      ans: 3,
      why: 'Theo Bài 6 mục 1: Tháng 12/1920, tại Đại hội Tua, Nguyễn Ái Quốc bỏ phiếu tán thành gia nhập Quốc tế Cộng sản, tham gia thành lập Đảng Cộng sản Pháp, đánh dấu bước ngoặt từ chủ nghĩa yêu nước đến chủ nghĩa Mác – Lê-nin và đi theo con đường cách mạng vô sản.'
    },
    {
      id: 'su-m5', branch: 'su', topic: 'su6', src: 'tl',
      q: 'Câu 5. Sắp xếp theo trình tự thời gian các hoạt động của Nguyễn Ái Quốc:\n(a) Sáng lập Hội Việt Nam Cách mạng Thanh niên\n(b) Tham dự Đại hội Tua\n(c) Gửi Yêu sách tới Hội nghị Véc-xai\n(d) Triệu tập Hội nghị hợp nhất các tổ chức cộng sản',
      opts: ['A. a – b – c – d.', 'B. b – c – a – d.', 'C. c – a – b – d.', 'D. c – b – a – d.'],
      ans: 3,
      why: 'Theo Bài 6: (c) 6/1919 gửi Yêu sách tới Hội nghị Véc-xai → (b) 12/1920 tham dự Đại hội Tua → (a) 1925 sáng lập Hội Việt Nam Cách mạng Thanh niên → (d) đầu 1930 triệu tập Hội nghị hợp nhất.'
    },
    {
      id: 'su-m6', branch: 'su', topic: 'su7', src: 'tl',
      q: 'Câu 6. Ngày 12/9/1930, thực dân Pháp cho máy bay ném bom cuộc biểu tình của 8000 nông dân ở',
      opts: ['A. Thanh Chương.', 'B. Nam Đàn.', 'C. Hương Sơn.', 'D. Hưng Nguyên.'],
      ans: 3,
      why: 'Theo Bài 7 mục 1: Thực dân Pháp cho máy bay ném bom tàn sát cuộc biểu tình của 8 000 nông dân Hưng Nguyên ngày 12/9/1930.'
    },
    {
      id: 'su-m7', branch: 'su', topic: 'su7', src: 'tl',
      q: 'Câu 7. Đầu năm 1937, nhân dân tổ chức mít tinh, biểu tình, đưa “dân nguyện” nhân dịp đón Gô-đa và Brê-vi-ê. Hoạt động này thuộc',
      opts: [
        'A. phong trào cách mạng 1936 – 1939.',
        'B. cao trào Kháng Nhật cứu nước.',
        'C. phong trào cách mạng 1930 – 1931.',
        'D. Tổng khởi nghĩa tháng Tám 1945.'
      ],
      ans: 0,
      why: 'Theo Bài 7 mục 2: Đầu năm 1937, nhân dịp đón Gô-đa và Brê-vi-ê, nhiều cuộc mít tinh, biểu tình, đưa “dân nguyện” đã diễn ra — đây là diễn biến của phong trào cách mạng 1936 – 1939.'
    },
    {
      id: 'su-m8', branch: 'su', topic: 'su8', src: 'tl',
      q: 'Câu 8. Ngày 12/3/1945, Ban Thường vụ Trung ương Đảng Cộng sản Đông Dương ra chỉ thị “Nhật – Pháp bắn nhau và hành động của chúng ta”, phát động',
      opts: [
        'A. Phong trào Đông Dương đại hội.',
        'B. Tổng khởi nghĩa giành chính quyền.',
        'C. Chống phát xít, chống chiến tranh.',
        'D. Cao trào kháng Nhật cứu nước.'
      ],
      ans: 3,
      why: 'Theo Bài 8 mục 2d: Ngày 12/3/1945, Ban Thường vụ Trung ương Đảng ra chỉ thị “Nhật – Pháp bắn nhau và hành động của chúng ta”, phát động cao trào “Kháng Nhật cứu nước” làm tiền đề cho cuộc tổng khởi nghĩa.'
    },
    {
      id: 'su-m9', branch: 'su', topic: 'su8', src: 'tl',
      q: 'Câu 9. Thời cơ tổng khởi nghĩa tháng 8/1945 xuất hiện khi',
      opts: [
        'A. Nhật đầu hàng, Đồng minh chưa vào nước ta.',
        'B. Pháp đầu hàng, Nhật chưa vào Đông Dương.',
        'C. Đồng minh vào nước ta, Nhật còn mạnh.',
        'D. Nhật thắng Đồng minh, Pháp suy yếu.'
      ],
      ans: 0,
      why: 'Theo Bài 8 mục 3a: Nhật đầu hàng Đồng minh không điều kiện (15/8/1945) và quân Đồng minh chưa tiến vào Việt Nam — đó là thời cơ tổng khởi nghĩa.'
    },
    {
      id: 'su-m10', branch: 'su', topic: 'su8', src: 'tl',
      q: 'Câu 10. Hai trận đánh nào sau đây là những trận thắng đầu tiên của Đội Việt Nam Tuyên truyền Giải phóng quân ngay sau khi thành lập?',
      opts: [
        'A. Phai Khắt và Nà Ngần.',
        'B. Bắc Sơn và Võ Nhai.',
        'C. Hưng Nguyên và Thanh Chương.',
        'D. Đình Bảng và Tân Trào.'
      ],
      ans: 0,
      why: 'Theo Bài 8 mục 2b: Ngay sau khi thành lập (22/12/1944), Đội đã đánh thắng hai trận liên tiếp tại Phay Khắt và Nà Ngần (Cao Bằng). Ghi chú: “Phai Khắt” (trong câu hỏi) và “Phay Khắt” (trong phần lí thuyết) là hai cách viết của cùng một địa danh.'
    },

    /* ---------- 8 CÂU ĐỊA LÍ (nguyên văn PDF trang 16–17) ---------- */
    {
      id: 'dia-m1', branch: 'dia', topic: 'dia8', src: 'tl',
      q: 'Câu 1. Nhận định nào sau đây không đúng về tình hình phát triển công nghiệp ở nước ta?',
      opts: [
        'A. Công nghiệp giữ vai trò quan trọng trong phát triển kinh tế.',
        'B. Cơ cấu ngành công nghiệp ngày càng đa dạng, hiện đại.',
        'C. Công nghiệp chế biến, chế tạo ngày càng được chú trọng.',
        'D. Công nghiệp phát triển tập trung ở khu vực Bắc Trung Bộ.'
      ],
      ans: 3,
      why: 'Theo Bài 8 mục 2a: Hoạt động công nghiệp tập trung nhất ở một số vùng như Đồng bằng sông Hồng, Đông Nam Bộ — không phải Bắc Trung Bộ.'
    },
    {
      id: 'dia-m2', branch: 'dia', topic: 'dia8', src: 'tl',
      q: 'Câu 2. Cơ cấu công nghiệp nước ta đang chuyển dịch theo hướng nào sau đây?',
      opts: [
        'A. Tăng tỉ trọng công nghiệp khai khoáng, giảm tỉ trọng công nghiệp chế biến, chế tạo.',
        'B. Tăng tỉ trọng công nghiệp chế biến, chế tạo và các ngành có hàm lượng công nghệ cao.',
        'C. Giảm tỉ trọng các ngành ứng dụng khoa học – công nghệ hiện đại.',
        'D. Chỉ tập trung phát triển các ngành công nghiệp sử dụng nhiều lao động.'
      ],
      ans: 1,
      why: 'Theo Bài 8 mục 2a: Cơ cấu chuyển dịch theo hướng tăng tỉ trọng ngành công nghiệp chế biến, chế tạo và các ngành có hàm lượng công nghệ cao.'
    },
    {
      id: 'dia-m3', branch: 'dia', topic: 'dia8', src: 'tl',
      q: 'Câu 3. Cho bảng số liệu:\nNhận xét nào sau đây đúng nhất về sản lượng khai thác một số khoáng sản ở nước ta giai đoạn 2010 - 2024?',
      fig: FIG_DIA_C3,
      opts: [
        'A. Sản lượng dầu thô và khí tự nhiên đều tăng liên tục trong cả giai đoạn.',
        'B. Sản lượng than sạch có biến động nhưng nhìn chung tăng nhẹ.',
        'C. Sản lượng dầu thô tăng liên tục, trong khi sản lượng than sạch giảm.',
        'D. Sản lượng khí tự nhiên tăng nhanh hơn sản lượng dầu thô.'
      ],
      ans: 1,
      why: 'Từ bảng số liệu: Than sạch biến động qua các năm (44,8 → giảm xuống 41,7 năm 2015 → tăng lên 44,6 năm 2020 → 45,3 triệu tấn năm 2024), nhìn chung tăng nhẹ (+0,5 triệu tấn). Dầu thô và khí tự nhiên đều giảm vào 2020 và 2024.'
    },
    {
      id: 'dia-m4', branch: 'dia', topic: 'dia8', src: 'tl',
      q: 'Câu 4. Cho bảng số liệu:\nNhận định nào sau đây đúng về ngành công nghiệp dệt và sản xuất trang phục; sản xuất giày, dép ở nước ta?',
      fig: FIG_DIA_C4,
      opts: [
        'A. Sản lượng các sản phẩm tăng, đây là ngành sản xuất hàng tiêu dùng quan trọng.',
        'B. Sản lượng các sản phẩm giảm, đây là ngành công nghiệp khai thác tài nguyên.',
        'C. Sản lượng các sản phẩm tăng, chủ yếu phục vụ nhu cầu tiêu dùng trong nước.',
        'D. Sản lượng các sản phẩm giảm, hoạt động sản xuất chưa hướng đến xuất khẩu.'
      ],
      ans: 0,
      why: 'Từ bảng số liệu và Bài 8 mục 2b: Vải tăng (1,2 → 3,2 tỉ m²), quần áo tăng (2,6 → 5,9 tỉ cái), giày dép da tăng (192,2 → 344,2 triệu đôi); đây là ngành sản xuất hàng tiêu dùng quan trọng và là mặt hàng xuất khẩu chủ lực.'
    },
    {
      id: 'dia-m5', branch: 'dia', topic: 'dia8', src: 'tl',
      q: 'Câu 5. Hoạt động công nghiệp ở nước ta tập trung nhất tại hai vùng nào sau đây?',
      opts: [
        'A. Trung du và miền núi phía Bắc, Tây Nguyên.',
        'B. Bắc Trung Bộ, Duyên hải Nam Trung Bộ.',
        'C. Đồng bằng sông Hồng, Đông Nam Bộ.',
        'D. Tây Nguyên, Đồng bằng sông Cửu Long.'
      ],
      ans: 2,
      why: 'Theo Bài 8 mục 2a: Hoạt động công nghiệp tập trung nhất ở Đồng bằng sông Hồng và Đông Nam Bộ.'
    },
    {
      id: 'dia-m6', branch: 'dia', topic: 'dia10', src: 'tl',
      q: 'Câu 6. Sự phát triển kinh tế có ảnh hưởng như thế nào đến sự phát triển và phân bố các ngành dịch vụ ở nước ta?',
      opts: [
        'A. Làm thay đổi nhu cầu và thu hẹp các hoạt động dịch vụ.',
        'B. Thúc đẩy nhu cầu, mở rộng quy mô và sự đa dạng của dịch vụ.',
        'C. Làm giảm tốc độ phát triển và mở rộng mạng lưới dịch vụ.',
        'D. Làm thay đổi cơ cấu và thu hẹp phạm vi phân bố dịch vụ.'
      ],
      ans: 1,
      why: 'Theo Bài 10 mục 1: Kinh tế phát triển → quy mô và tốc độ tăng trưởng của ngành dịch vụ tăng; các ngành sản xuất phát triển → nhu cầu sử dụng dịch vụ tăng lên, dịch vụ phát triển đa dạng.'
    },
    {
      id: 'dia-m7', branch: 'dia', topic: 'dia10', src: 'tl',
      q: 'Câu 7. Nhận định nào sau đây không đúng về sự phát triển ngành bưu chính – viễn thông ở nước ta?',
      opts: [
        'A. Mạng lưới bưu chính – viễn thông ngày càng mở rộng.',
        'B. Dịch vụ bưu chính từng bước chuyển đổi theo hướng số hóa.',
        'C. Viễn thông ngày càng ứng dụng công nghệ hiện đại.',
        'D. Bưu chính chủ yếu duy trì dịch vụ thư tín truyền thống.'
      ],
      ans: 3,
      why: 'Theo Bài 10 mục 2b: Các dịch vụ bưu chính truyền thống (chuyển, nhận thư, bưu kiện…) từng bước chuyển sang dịch vụ số, hợp tác với tài chính ngân hàng, logistics, vận tải — không chỉ duy trì thư tín truyền thống.'
    },
    {
      id: 'dia-m8', branch: 'dia', topic: 'dia10', src: 'tl',
      q: 'Câu 8. Tuyến đường sắt nào giữ vai trò chủ đạo trong việc kết nối giao thông giữa miền Bắc và miền Nam nước ta?',
      opts: [
        'A. Đường sắt Hà Nội – Lào Cai.',
        'B. Đường sắt Thống Nhất.',
        'C. Đường sắt Hà Nội – Hải Phòng.',
        'D. Đường sắt Hà Nội – Đồng Đăng.'
      ],
      ans: 1,
      why: 'Theo Bài 10 mục 2a: Tuyến đường sắt quan trọng nhất là đường sắt Thống Nhất.'
    }
  ],

  tf: [
    /* ---------- 5 CÂU ĐÚNG/SAI LỊCH SỬ (nguyên văn PDF trang 8–9) ---------- */
    {
      id: 'su-tf11', branch: 'su', topic: 'su6',
      stem: 'Câu 11. Em hãy quan sát sơ đồ sau:',
      fig: FIG_H63,
      items: [
        { t: 'Sơ đồ trên trình bày quá trình ra đời của ba tổ chức cộng sản ở Việt Nam trong năm 1929.', ans: true, why: 'Hình 6.3 thể hiện 3 tổ chức cộng sản ra đời lần lượt vào tháng 6/1929, 8/1929 và 9/1929.' },
        { t: 'Đông Dương Cộng sản đảng ra đời vào tháng 8/1929 tại Hà Nội.', ans: false, why: 'Đông Dương Cộng sản đảng ra đời vào tháng 6/1929 (không phải 8/1929).' },
        { t: 'An Nam Cộng sản đảng được thành lập bởi các cán bộ tiên tiến của Hội Việt Nam Cách mạng Thanh niên tại Tổng bộ và Kì bộ Nam Kì.', ans: true, why: 'Đúng theo thông tin tại mốc 8 – 1929 trong Hình 6.3.' },
        { t: 'Sự ra đời của ba tổ chức cộng sản năm 1929 đặt ra yêu cầu cấp thiết phải thống nhất các tổ chức này thành một chính đảng duy nhất.', ans: true, why: 'Theo Bài 6 mục 2a: ba tổ chức hoạt động riêng rẽ, có nguy cơ chia rẽ lớn nên cần hợp nhất thành một đảng duy nhất.' }
      ]
    },
    {
      id: 'su-tf12', branch: 'su', topic: 'su8',
      stem: 'Câu 12. Cho đoạn tư liệu: “Từ khi Mặt trận Việt Minh ra đời, “toàn bộ phong trào chống phát xít Pháp – Nhật của nhân dân ta mang tên là phong trào Việt Minh, cái tên tiêu biểu cho lòng yêu nước, ý chí quật cường của dân tộc ta”.” (Ban Nghiên cứu Lịch sử Đảng Trung ương, Cách mạng tháng Tám (1945), NXB Sự thật, Hà Nội, 1971, tr. 27)',
      items: [
        { t: 'Tư liệu trên đề cập đến sự ra đời của Mặt trận Việt Minh.', ans: true, why: 'Câu mở đầu tư liệu nêu trực tiếp “Từ khi Mặt trận Việt Minh ra đời…”.' },
        { t: 'Cụm từ “phong trào chống phát xít Pháp – Nhật” cho thấy kẻ thù trực tiếp của nhân dân ta lúc này là Pháp và Nhật.', ans: true, why: 'Theo Bài 8 mục 1: Việt Nam chịu ách thống trị của cả Pháp và Nhật Bản.' },
        { t: 'Mặt trận Việt Minh chỉ tập hợp công nhân, không thu hút được nông dân và các tầng lớp khác.', ans: false, why: 'Theo Bài 8 mục 2b: Mặt trận Việt Minh đã thu hút đông đảo quần chúng nhân dân (các Hội Cứu quốc), không chỉ riêng công nhân.' },
        { t: 'Việc “toàn bộ phong trào” mang tên Việt Minh cho thấy Mặt trận đã trở thành lực lượng tập hợp phong trào chống Pháp – Nhật trên cả nước.', ans: true, why: 'Phản ánh đúng ý nghĩa câu trích và nội dung Bài 8 mục 2b.' }
      ]
    },
    {
      id: 'su-tf13', branch: 'su', topic: 'su6',
      stem: 'Câu 13. Cho đoạn tư liệu: “Sự thành lập của Đảng Cộng sản Việt Nam là một sự kiện chính trị trọng đại, một bước ngoặt lịch sử trong sự nghiệp đấu tranh giải phóng dân tộc của nhân dân Việt Nam. Đảng Cộng sản Việt Nam ra đời là kết quả của sự kết hợp giữa chủ nghĩa Mác – Lê-nin với phong trào công nhân và phong trào yêu nước Việt Nam.” (Theo Viện Sử học, Lịch sử Việt Nam, Tập 8, NXB Khoa học xã hội, 2017, tr. 571).',
      items: [
        { t: 'Tư liệu trên đề cập nội dung Hội nghị hợp nhất các tổ chức cộng sản do Nguyễn Ái Quốc chủ trì, họp tại Hương Cảng (Trung Quốc) vào đầu năm 1930.', ans: true, why: 'Tư liệu nói về sự thành lập Đảng Cộng sản Việt Nam — kết quả của Hội nghị hợp nhất các tổ chức cộng sản tại Hương Cảng (Trung Quốc) đầu năm 1930 do Nguyễn Ái Quốc chủ trì; các chi tiết lịch sử trong phát biểu đều đúng (lưu ý: đoạn trích chủ yếu nêu ý nghĩa và sự kết hợp ra đời của Đảng, không liệt kê trực tiếp các văn kiện thông qua tại Hội nghị).' },
        { t: 'Trước khi Đảng ra đời, Nguyễn Ái Quốc chưa có hoạt động nào chuẩn bị về tư tưởng và tổ chức cho sự kết hợp nêu trong tư liệu.', ans: false, why: 'Theo Bài 6 mục 1: Nguyễn Ái Quốc đã chuẩn bị tích cực về chính trị, tư tưởng và tổ chức (báo Người cùng khổ, Hội VNCM Thanh niên, báo Thanh niên, Đường Kách mệnh…).' },
        { t: 'Nếu các tổ chức cộng sản tiếp tục hoạt động riêng rẽ, tranh giành ảnh hưởng thì nguy cơ chia rẽ trong phong trào cách mạng sẽ giảm đi.', ans: false, why: 'Theo Bài 6 mục 2a: hoạt động riêng rẽ, tranh giành ảnh hưởng làm nguy cơ chia rẽ TĂNG lên (dẫn đến chia rẽ lớn), không phải giảm đi.' },
        { t: 'Việc Đảng ra đời đã chấm dứt sự khủng hoảng về đường lối cứu nước và giai cấp lãnh đạo của cách mạng Việt Nam.', ans: true, why: 'Đúng theo Bài 6 mục 2b.' }
      ]
    },
    {
      id: 'su-tf14', branch: 'su', topic: 'su7',
      stem: 'Câu 14. Cho đoạn thông tin sau: Việt Nam là thuộc địa của Pháp nên cũng chịu ảnh hưởng của cuộc đại suy thoái kinh tế thế giới (1929 – 1933). Mâu thuẫn trong xã hội ngày càng sâu sắc, nổi lên với hai mâu thuẫn cơ bản là: mâu thuẫn giữa toàn thể dân tộc Việt Nam với thực dân Pháp và mâu thuẫn giữa nông dân với địa chủ phong kiến. Trong bối cảnh đó, Đảng Cộng sản Việt Nam vừa ra đời đã kịp thời lãnh đạo cách mạng và đẩy mạnh cuộc đấu tranh trên phạm vi toàn quốc. (Tổng hợp Sách giáo khoa Lịch sử và Địa lí 9)',
      items: [
        { t: 'Theo tư liệu, hai mâu thuẫn cơ bản là mâu thuẫn giữa công nhân với tư sản và mâu thuẫn giữa nông dân với địa chủ.', ans: false, why: 'Tư liệu nêu rõ hai mâu thuẫn cơ bản là toàn thể dân tộc Việt Nam với thực dân Pháp và nông dân với địa chủ phong kiến.' },
        { t: 'Mâu thuẫn giữa toàn thể dân tộc Việt Nam với thực dân Pháp thúc đẩy nhân dân đứng lên đấu tranh chống ách thống trị của thực dân.', ans: true, why: 'Theo Bài 7 mục 1: mâu thuẫn dân tộc sâu sắc là nguyên nhân thúc đẩy phong trào 1930–1931.' },
        { t: 'Đầu năm 1930, các cuộc đấu tranh đòi tăng lương, giảm giờ làm, giảm sưu thuế phản ánh tác động của khủng hoảng kinh tế đến đời sống nhân dân.', ans: true, why: 'Theo Bài 7 mục 1: đầu 1930 công nhân, nông dân đấu tranh đòi cải thiện đời sống, tăng lương, giảm giờ làm, giảm sưu thuế.' },
        { t: 'Ngày 12/9/1930, Pháp cho máy bay ném bom cuộc biểu tình của nông dân Hưng Nguyên, cho thấy Pháp đã nhượng bộ yêu sách của nhân dân.', ans: false, why: 'Theo Bài 7 mục 1: đó là hành động khủng bố cực kì tàn bạo, không phải nhượng bộ.' }
      ]
    },
    {
      id: 'su-tf15', branch: 'su', topic: 'su6',
      stem: 'Câu 15. Cho đoạn thông tin sau: Sự ra đời của các tổ chức cộng sản đã tác động tích cực tới phong trào cách mạng trong nước. Tuy nhiên, ba tổ chức này hoạt động riêng rẽ, tranh giành ảnh hưởng với nhau, làm cho phong trào cách mạng trong nước có nguy cơ dẫn đến chia rẽ lớn. Trong bối cảnh đó, Nguyễn Ái Quốc với tư cách là phái viên của Quốc tế Cộng sản đã triệu tập và chủ trì Hội nghị hợp nhất các tổ chức cộng sản tại Hương Cảng (Trung Quốc) vào đầu năm 1930. (Tổng hợp Sách giáo khoa Lịch sử và Địa lí 9)',
      items: [
        { t: 'Theo tư liệu, Nguyễn Ái Quốc triệu tập và chủ trì Hội nghị hợp nhất với tư cách là phái viên của Quốc tế Cộng sản.', ans: true, why: 'Nêu nguyên văn trong đoạn thông tin (Bài 6 mục 2a).' },
        { t: 'Hội nghị hợp nhất nhằm chấm dứt tình trạng hoạt động riêng rẽ, thống nhất các tổ chức cộng sản thành một đảng duy nhất.', ans: true, why: 'Đúng theo Bài 6 mục 2a.' },
        { t: 'Các văn kiện được thông qua tại Hội nghị (Chính cương vắn tắt, Sách lược vắn tắt,…) do Quốc tế Cộng sản soạn thảo.', ans: false, why: 'Theo Bài 6 mục 2a: các văn kiện đó do Nguyễn Ái Quốc soạn thảo.' },
        { t: 'Việc thành lập Đảng đã chấm dứt sự khủng hoảng về đường lối cứu nước và giai cấp lãnh đạo của cách mạng Việt Nam.', ans: true, why: 'Đúng theo Bài 6 mục 2b.' }
      ]
    },

    /* ---------- 3 CÂU ĐÚNG/SAI ĐỊA LÍ (nguyên văn PDF trang 17–18) ---------- */
    {
      id: 'dia-tf9', branch: 'dia', topic: 'dia8',
      stem: 'Câu 9. Cho đoạn thông tin sau: Công nghiệp nước ta đang phát triển theo hướng hiện đại, trong đó ngành sản xuất sản phẩm điện tử, máy vi tính ngày càng được chú trọng. Vị trí địa lí thuận lợi cùng nguồn lao động dồi dào, có trình độ ngày càng nâng cao là những điều kiện quan trọng thúc đẩy phát triển công nghiệp. Bên cạnh việc ứng dụng công nghệ tiên tiến vào sản xuất, các doanh nghiệp cần đẩy mạnh sử dụng hiệu quả tài nguyên, tiết kiệm năng lượng và giảm thiểu chất thải, hướng đến phát triển công nghiệp xanh.',
      items: [
        { t: 'Vị trí địa lí thuận lợi giúp Việt Nam tăng cường kết nối với thị trường khu vực và quốc tế, góp phần thu hút đầu tư nước ngoài vào công nghiệp.', ans: true, why: 'Đúng theo Bài 8 mục 1 (Nhân tố tự nhiên – Vị trí địa lí).' },
        { t: 'Lực lượng lao động dồi dào, trình độ ngày càng nâng cao tạo điều kiện thuận lợi cho việc tiếp thu và ứng dụng công nghệ tiên tiến trong sản xuất công nghiệp.', ans: true, why: 'Đúng theo Bài 8 mục 1 (Nhân tố kinh tế - xã hội).' },
        { t: 'Công nghiệp sản xuất sản phẩm điện tử, máy vi tính là ngành có hàm lượng công nghệ cao, ứng dụng nhiều công nghệ hiện đại và đem lại giá trị kinh tế lớn.', ans: true, why: 'Đúng theo Bài 8 mục 2b.' },
        { t: 'Phát triển công nghiệp xanh chỉ làm tăng chi phí sản xuất, không mang lại lợi ích về kinh tế và môi trường cho doanh nghiệp.', ans: false, why: 'Theo Bài 8 mục 3: công nghiệp xanh giúp tiết kiệm chi phí đầu vào, nhiên liệu, năng lượng, giảm chất thải và chịu mức thuế thấp hơn khi xuất khẩu.' }
      ]
    },
    {
      id: 'dia-tf10', branch: 'dia', topic: 'dia8',
      stem: 'Câu 10. Cho đoạn thông tin sau: Ngành công nghiệp sản xuất điện ở nước ta ngày càng phát triển, sản lượng điện liên tục tăng nhằm đáp ứng nhu cầu sản xuất và sinh hoạt. Cơ cấu nguồn điện ngày càng đa dạng, trong đó điện gió và điện mặt trời đang được chú trọng phát triển. Việc ứng dụng khoa học – công nghệ hiện đại trong sản xuất và quản lí hệ thống điện góp phần nâng cao hiệu quả sử dụng năng lượng. Bên cạnh đó, phát triển các nguồn năng lượng tái tạo cũng là một trong những giải pháp hướng đến nền công nghiệp xanh, giảm tác động tiêu cực đến môi trường.',
      items: [
        { t: 'Nguồn nước dồi dào và địa hình dốc tạo điều kiện thuận lợi để nước ta phát triển công nghiệp thủy điện.', ans: true, why: 'Đúng theo Bài 8 mục 1 (Nguồn nước).' },
        { t: 'Việc ứng dụng khoa học – công nghệ hiện đại không có vai trò trong việc nâng cao hiệu quả sản xuất và quản lí hệ thống điện.', ans: false, why: 'Đoạn thông tin và Bài 8 mục 2b khẳng định KHCN hiện đại góp phần nâng cao hiệu quả sử dụng năng lượng, vận hành lưới điện thông minh.' },
        { t: 'Cơ cấu sản lượng điện của nước ta đang thay đổi theo hướng giảm tỉ trọng điện gió, điện mặt trời và các loại điện tái tạo khác.', ans: false, why: 'Theo Bài 8 mục 2b: đang thay đổi theo hướng TĂNG tỉ trọng điện gió, điện mặt trời và các loại điện tái tạo khác.' },
        { t: 'Phát triển công nghiệp xanh góp phần tiết kiệm tài nguyên, nâng cao hiệu quả sử dụng năng lượng và giảm thiểu ô nhiễm môi trường.', ans: true, why: 'Đúng theo Bài 8 mục 3.' }
      ]
    },
    {
      id: 'dia-tf11', branch: 'dia', topic: 'dia10',
      stem: 'Câu 11. Cho đoạn thông tin sau: Giao thông vận tải nước ta ngày càng phát triển nhằm đáp ứng nhu cầu đi lại và vận chuyển hàng hóa. Sự phát triển kinh tế, hoạt động giao thương mở rộng cùng với việc đầu tư cơ sở hạ tầng đã thúc đẩy mạng lưới giao thông ngày càng hoàn thiện. Trong đó, đường bộ giữ vai trò quan trọng, đường sắt, đường biển và đường hàng không từng bước được hiện đại hóa, góp phần tăng cường kết nối giữa các vùng và hội nhập quốc tế.',
      items: [
        { t: 'Sự phát triển kinh tế không ảnh hưởng đến nhu cầu vận tải và sự phát triển của ngành giao thông vận tải nước ta.', ans: false, why: 'Theo Bài 10 mục 1: sự phát triển kinh tế có vai trò quyết định đến sự phát triển của các ngành dịch vụ, trong đó có GTVT.' },
        { t: 'Việc đầu tư cơ sở hạ tầng giao thông không góp phần mở rộng mạng lưới giao thông vận tải.', ans: false, why: 'Đầu tư cơ sở hạ tầng đã thúc đẩy mạng lưới giao thông ngày càng hoàn thiện và mở rộng.' },
        { t: 'Đường bộ là loại hình giao thông vận tải quan trọng nhất ở nước ta.', ans: true, why: 'Đúng theo Bài 10 mục 2a.' },
        { t: 'Ba cảng hàng không quốc tế quan trọng là Nội Bài, Đà Nẵng và Tân Sơn Nhất.', ans: true, why: 'Đúng theo Bài 10 mục 2a.' }
      ]
    }
  ],

  short: [
    {
      id: 'dia-s12', branch: 'dia', topic: 'dia8',
      q: 'Câu 12. Năm 2024, tổng sản lượng điện của nước ta đạt 293,1 tỉ kWh, trong đó nhiệt điện chiếm 56,6% tổng sản lượng điện. Căn cứ vào số liệu trên, hãy tính sản lượng điện từ nhiệt điện của nước ta năm 2024 (làm tròn kết quả đến một chữ số thập phân).',
      ans: 165.9, unit: 'tỉ kWh', round: 1, tol: 0,
      steps: [
        'Áp dụng công thức: Sản lượng nhiệt điện = Tổng sản lượng điện × Tỉ trọng (%)',
        '293,1 × 56,6% = 293,1 × 0,566 = 165,8946 tỉ kWh',
        'Làm tròn đến 1 chữ số thập phân (chữ số thứ hai là 9 ≥ 5) → 165,9 tỉ kWh'
      ]
    },
    {
      id: 'dia-s13', branch: 'dia', topic: 'dia10',
      q: 'Câu 13. Năm 2024, doanh thu ngành bưu chính và viễn thông của nước ta đạt 397,3 nghìn tỉ đồng. Nếu doanh thu được phân bổ đồng đều trong năm, hãy tính doanh thu trung bình mỗi tháng của ngành (làm tròn kết quả đến một chữ số thập phân).',
      ans: 33.1, unit: 'nghìn tỉ đồng', round: 1, tol: 0,
      steps: [
        'Một năm có 12 tháng.',
        'Doanh thu trung bình mỗi tháng = 397,3 : 12 = 33,1083… nghìn tỉ đồng',
        'Làm tròn đến 1 chữ số thập phân → 33,1 nghìn tỉ đồng'
      ]
    },
    {
      id: 'dia-s14', branch: 'dia', topic: 'dia10',
      q: 'Câu 14. Theo Niên giám thống kê Việt Nam năm 2024, khối lượng hàng hóa vận chuyển bằng đường bộ đạt 2 030 triệu tấn, đường sắt đạt 5,1 triệu tấn. Vậy khối lượng hàng hóa vận chuyển bằng đường bộ gấp bao nhiêu lần đường sắt (làm tròn kết quả đến một chữ số thập phân)?',
      ans: 398.0, unit: 'lần', round: 1, tol: 0,
      steps: [
        'Số lần gấp = Khối lượng đường bộ : Khối lượng đường sắt',
        '2 030 : 5,1 = 398,0392… lần',
        'Làm tròn đến 1 chữ số thập phân → 398,0 lần'
      ]
    },
    {
      id: 'dia-s15', branch: 'dia', topic: 'dia8',
      q: 'Câu 15. Năm 2010, sản lượng sữa tươi của nước ta đạt 520,6 triệu lít, năm 2024 đạt 1 601,6 triệu lít. Vậy sản lượng sữa tươi năm 2024 tăng bao nhiêu phần trăm so với năm 2010 (làm tròn kết quả đến một chữ số thập phân)?',
      ans: 207.6, unit: '%', round: 1, tol: 0,
      steps: [
        'Tỉ lệ tăng (%) = ((1 601,6 : 520,6) − 1) × 100 = (1 081 : 520,6) × 100 = 207,6450… %',
        'Chữ số thứ hai sau dấu phẩy là 4 (< 5) nên giữ nguyên 6 → 207,6 % (không làm tròn thành 207,7).'
      ]
    }
  ],

  essays: [
    /* ---------- 5 CÂU TỰ LUẬN LỊCH SỬ ---------- */
    {
      id: 'su-e1', branch: 'su', topic: 'su6', short: 'Ý nghĩa thành lập ĐCSVN',
      q: 'Câu 1. Việc thành lập Đảng Cộng sản Việt Nam có ý nghĩa như thế nào đối với cách mạng Việt Nam?',
      hint: '4 ý theo Bài 6 mục 2b (sự kiện trọng đại, kết hợp 3 yếu tố, chấm dứt khủng hoảng, bộ phận khăng khít).',
      ideas: [
        { k: 'Sự kiện chính trị trọng đại, bước ngoặt lịch sử', alts: 'trong dai|buoc ngoat lich su' },
        { k: 'Kết hợp chủ nghĩa Mác – Lê-nin với phong trào công nhân và phong trào yêu nước', alts: 'mac' },
        { k: 'Chấm dứt khủng hoảng về đường lối cứu nước và giai cấp lãnh đạo', alts: 'khung hoang' },
        { k: 'Bộ phận khăng khít của cách mạng thế giới; bước chuẩn bị tất yếu đầu tiên', alts: 'khang khit|chuan bi tat yeu' }
      ],
      model: [
        { ul: [
          'Là một [[sự kiện chính trị trọng đại]], một [[bước ngoặt lịch sử]] trong sự nghiệp đấu tranh giải phóng dân tộc của nhân dân Việt Nam.',
          'Là kết quả của sự kết hợp giữa [[chủ nghĩa Mác – Lê-nin]] với [[phong trào công nhân]] và [[phong trào yêu nước Việt Nam]].',
          '[[Chấm dứt sự khủng hoảng]] về [[đường lối cứu nước]] và [[giai cấp lãnh đạo]] của cách mạng Việt Nam.',
          'Cách mạng Việt Nam trở thành một [[bộ phận khăng khít của cách mạng thế giới]]. Đây cũng là [[bước chuẩn bị tất yếu đầu tiên]] cho những bước phát triển nhảy vọt về sau của cách mạng Việt Nam.'
        ] }
      ]
    },
    {
      id: 'su-e2', branch: 'su', topic: 'su6', short: 'Vai trò của Nguyễn Ái Quốc',
      q: 'Câu 2. Nguyễn Ái Quốc có vai trò như thế nào trong quá trình thành lập Đảng Cộng sản Việt Nam?',
      hint: '3 ý lớn: tìm ra con đường cứu nước; truyền bá + chuẩn bị chính trị, tư tưởng, tổ chức; chủ trì Hội nghị + soạn thảo Cương lĩnh.',
      ideas: [
        { k: 'Tìm thấy và lựa chọn con đường cứu nước đúng đắn', alts: 'con duong cuu nuoc' },
        { k: 'Truyền bá chủ nghĩa Mác – Lê-nin, chuẩn bị chính trị, tư tưởng và tổ chức', alts: 'chinh tri|tu tuong|to chuc' },
        { k: 'Chủ trì Hội nghị thành lập Đảng, soạn Chính cương vắn tắt, Sách lược vắn tắt, Điều lệ vắn tắt', alts: 'chu tri|chinh cuong|sach luoc' }
      ],
      model: [
        { ul: [
          'Nguyễn Ái Quốc là người đã [[tìm thấy và lựa chọn con đường cứu nước đúng đắn]] cho dân tộc ta.',
          'Nguyễn Ái Quốc sau khi tìm thấy con đường cứu nước đúng đắn đã tích cực [[truyền bá chủ nghĩa Mác – Lê-nin]] vào trong nước và [[chuẩn bị những điều kiện về chính trị, tư tưởng và tổ chức]] cho sự ra đời của Đảng Cộng sản Việt Nam.',
          'Nguyễn Ái Quốc [[chủ trì Hội nghị thành lập Đảng Cộng sản Việt Nam]], đồng thời soạn thảo [[Chính cương vắn tắt, Sách lược vắn tắt và Điều lệ vắn tắt]] của Đảng.'
        ] }
      ]
    },
    {
      id: 'su-e3', branch: 'su', topic: 'su8', short: 'Vì sao CMT8 là sự kiện vĩ đại',
      q: 'Câu 3. Vì sao nói Cách mạng tháng Tám năm 1945 là sự kiện lịch sử vĩ đại trong lịch sử dân tộc Việt Nam?',
      hint: 'Ý nghĩa trong nước (phá xiềng xích Pháp–Nhật, chấm dứt quân chủ, mở kỉ nguyên độc lập) và quốc tế (Cam-pu-chia, Lào).',
      ideas: [
        { k: 'Phá tan xiềng xích Pháp và Nhật, chấm dứt chế độ quân chủ', alts: 'xieng xich|quan chu' },
        { k: 'Mở ra kỉ nguyên độc lập, tự do dưới chế độ dân chủ cộng hoà', alts: 'doc lap|dan chu cong hoa|ki nguyen' },
        { k: 'Cổ vũ các dân tộc thuộc địa, đặc biệt là Cam-pu-chia và Lào', alts: 'thuoc dia|cam-pu-chia|lao' }
      ],
      model: [
        { ul: [
          'Là sự kiện lịch sử vĩ đại trong lịch sử dân tộc Việt Nam, [[phá tan xiềng xích nô lệ]] của thực dân Pháp và ách thống trị của quân phiệt Nhật Bản, [[chấm dứt sự tồn tại của chế độ quân chủ]] trên đất nước ta, mở ra một kỉ nguyên mới trong lịch sử dân tộc: [[kỉ nguyên đất nước độc lập, tự do dưới chế độ dân chủ cộng hoà]].',
          '[[Cổ vũ mạnh mẽ]] tinh thần đấu tranh của các dân tộc thuộc địa và phụ thuộc trên thế giới, đặc biệt là nhân dân hai nước [[Cam-pu-chia và Lào]].'
        ] }
      ]
    },
    {
      id: 'su-e4', branch: 'su', topic: 'su8', short: 'Nguyên nhân thắng lợi CMT8',
      q: 'Câu 4. Em hãy trình bày nguyên nhân thắng lợi của Cách mạng tháng Tám năm 1945.',
      hint: '4 nguyên nhân (truyền thống yêu nước, đường lối Đảng, Mặt trận Việt Minh chớp thời cơ, thắng lợi của Liên Xô & Đồng minh).',
      ideas: [
        { k: 'Truyền thống yêu nước nồng nàn, kiên cường, bất khuất', alts: 'truyen thong yeu nuoc' },
        { k: 'Đảng Cộng sản Đông Dương với đường lối đúng đắn, sáng tạo', alts: 'duong loi dung dan|dang cong san' },
        { k: 'Mặt trận Việt Minh linh hoạt, sáng tạo, chớp thời cơ', alts: 'viet minh|chop thoi co' },
        { k: 'Chiến thắng của Hồng quân Liên Xô và quân Đồng minh', alts: 'lien xo|dong minh' }
      ],
      model: [
        { ul: [
          'Dân tộc ta vốn có [[truyền thống yêu nước nồng nàn]], luôn kiên cường, bất khuất, kiên quyết đấu tranh vì độc lập, tự do.',
          '[[Đảng Cộng sản Đông Dương]] với [[đường lối đúng đắn, sáng tạo]] đã lãnh đạo nhân dân tiến hành cuộc cách mạng và giành thắng lợi hoàn toàn.',
          '[[Mặt trận Việt Minh]] linh hoạt, sáng tạo trong chỉ đạo khởi nghĩa, [[chớp thời cơ]] phát động quần chúng nổi dậy giành chính quyền.',
          'Chiến thắng của [[Hồng quân Liên Xô và quân Đồng minh]] trong cuộc chiến tranh chống phát xít đã cổ vũ tinh thần, củng cố niềm tin và tạo thời cơ để nhân dân ta đứng lên tổng khởi nghĩa.'
        ] }
      ]
    },
    {
      id: 'su-e5', branch: 'su', topic: 'su8', short: 'CMT8 có phải nhờ may mắn?',
      q: 'Câu 5. Có ý kiến cho rằng: “Cách mạng tháng Tám thành công nhanh chóng, ít đổ máu nhờ may mắn.” Em có đồng ý không? Vì sao?',
      hint: 'Khẳng định Không đồng ý → chuẩn bị lâu dài 15 năm, đường lối đúng, Việt Minh, chớp thời cơ.',
      ideas: [
        { k: 'Không đồng ý', alts: 'khong dong y' },
        { k: 'Chuẩn bị lâu dài 15 năm (từ 1930–1945)', alts: '15 nam|chuan bi lau dai|chuan bi ky|chuan bi ki' },
        { k: 'Đường lối đúng đắn của Đảng, Mặt trận Việt Minh', alts: 'duong loi|viet minh' },
        { k: 'Biết chớp thời cơ (thời cơ chỉ phát huy khi có sự chuẩn bị kĩ lưỡng)', alts: 'chop thoi co|thoi co' }
      ],
      model: [
        { ul: [
          '[[Không đồng ý]].',
          'Thành công do [[chuẩn bị lâu dài 15 năm]] xây dựng lực lượng (có các cuộc diễn tập 1930–1931 và 1936–1939), [[đường lối đúng của Đảng]], [[Mặt trận Việt Minh]] và [[biết chớp thời cơ]]. Thời cơ này chỉ phát huy khi có sự [[chuẩn bị kỹ lưỡng]] của Đảng.'
        ] }
      ]
    },

    /* ---------- 5 CÂU TỰ LUẬN ĐỊA LÍ ---------- */
    {
      id: 'dia-e1', branch: 'dia', topic: 'dia8', short: 'Nhân tố tự nhiên phát triển CN',
      q: 'Câu 1. Phân tích ảnh hưởng của các nhân tố tự nhiên đến sự phát triển và phân bố công nghiệp ở nước ta.',
      hint: '5 thuận lợi (vị trí địa lí, khoáng sản, nguồn nước, sinh vật, khí hậu & địa hình) + hạn chế.',
      ideas: [
        { k: 'Vị trí địa lí (Đông Nam Á, kết nối thị trường, thu hút ĐTNN)', alts: 'vi tri dia li|dong nam a' },
        { k: 'Khoáng sản đa dạng (than đá, than nâu, khí, dầu, đá vôi, a-pa-tít, bô-xít)', alts: 'khoang san' },
        { k: 'Nguồn nước (sông ngòi, thủy điện, nước khoáng Quang Hanh, Kim Bôi, Vĩnh Hảo)', alts: 'nguon nuoc|thuy dien|nuoc khoang' },
        { k: 'Sinh vật phong phú, hải sản dồi dào (chế biến thực phẩm, dược phẩm)', alts: 'sinh vat|hai san' },
        { k: 'Khí hậu, địa hình (nông nghiệp đa dạng, nắng & gió → điện mặt trời, điện gió)', alts: 'khi hau|dia hinh|dien mat troi|dien gio' },
        { k: 'Hạn chế (mỏ nhỏ, phân bố không tập trung, cạn kiệt; khí hậu ẩm tăng chi phí bảo quản)', alts: 'han che|quy mo nho|can kiet' }
      ],
      model: [
        { ul: [
          '[[Vị trí địa lí]]: nằm ở trung tâm của Đông Nam Á, khu vực phát triển năng động trên thế giới, thuận lợi thu hút đầu tư nước ngoài, phát triển công nghiệp.',
          '[[Khoáng sản]]: cơ cấu đa dạng, một số loại có trữ lượng lớn như than đá, than nâu, khí tự nhiên, dầu mỏ, đá vôi, a-pa-tít, bô-xít,… thuận lợi phát triển các ngành công nghiệp khai khoáng, sản xuất kim loại.',
          '[[Nguồn nước]]: mạng lưới sông ngòi dày đặc, nước ngầm dồi dào cung cấp nước cho các ngành công nghiệp. Sông chảy qua địa hình dốc có trữ năng thủy điện lớn, tạo điều kiện phát triển thủy điện. Các mỏ nước khoáng trữ lượng lớn như Quang Hanh, Kim Bôi, Vĩnh Hảo,… tạo thuận lợi phát triển ngành công nghiệp sản xuất đồ uống.',
          '[[Sinh vật]]: tài nguyên sinh vật phong phú, đa dạng, nhiều loài có giá trị kinh tế và giá trị dược liệu cao; nguồn hải sản dồi dào. Là nguồn nguyên liệu cho ngành công nghiệp sản xuất, chế biến thực phẩm, dược phẩm.',
          '[[Các điều kiện khí hậu, địa hình]]: khí hậu nhiệt đới gió mùa tạo điều kiện phát triển nông nghiệp đa dạng, năng suất cao, cung cấp nguyên liệu dồi dào cho ngành công nghiệp sản xuất, chế biến thực phẩm. Có số giờ nắng cao, lượng bức xạ lớn, gió quanh năm là cơ sở phát triển điện mặt trời, điện gió.',
          '[[Hạn chế]]: phần lớn các mỏ khoáng sản nước ta có quy mô nhỏ, phân bố không tập trung, nhiều loại có nguy cơ cạn kiệt; khí hậu nhiệt đới ẩm làm tăng chi phí làm mát, bảo quản máy móc,…'
        ] }
      ]
    },
    {
      id: 'dia-e2', branch: 'dia', topic: 'dia8', short: 'Nhân tố KT-XH phát triển CN',
      q: 'Câu 2. Chứng minh các nhân tố kinh tế - xã hội có vai trò quan trọng đối với sự phát triển và phân bố công nghiệp ở nước ta.',
      hint: 'Dân cư & lao động (100,3 triệu người 2024), chính sách, thị trường, KHCN–vốn–CSVC kĩ thuật, hạn chế.',
      ideas: [
        { k: 'Dân cư và lao động (100,3 triệu người 2024; trình độ nâng lên; làng nghề tay nghề cao)', alts: 'dan cu|lao dong|100,3' },
        { k: 'Chính sách (phân bố không gian, chuyển dịch cơ cấu, ngành ưu tiên, môi trường đầu tư)', alts: 'chinh sach' },
        { k: 'Thị trường trong nước và quốc tế mở rộng, hiệp định thương mại tự do', alts: 'thi truong|hiep dinh' },
        { k: 'KHCN, vốn, cơ sở vật chất kĩ thuật (tự động hóa, nano, vật liệu mới, sinh học)', alts: 'khoa hoc cong nghe|khcn|von|co so vat chat' },
        { k: 'Hạn chế (thị trường cạnh tranh, CSVCKT một số ngành lạc hậu)', alts: 'han che|canh tranh|lac hau' }
      ],
      model: [
        { ul: [
          '[[Dân cư và lao động]]: Dân số đông (100,3 triệu người 2024), tạo thị trường tiêu thụ rộng lớn. Lực lượng lao động dồi dào, trình độ lao động ngày càng nâng lên, tạo điều kiện tiếp thu và ứng dụng công nghệ tiên tiến vào sản xuất. Lao động trong các làng nghề, cơ sở sản xuất tiểu thủ công nghiệp có tay nghề cao, kinh nghiệm sản xuất phong phú.',
          '[[Chính sách]]: các chính sách công nghiệp như chính sách phân bố không gian và chuyển dịch cơ cấu ngành công nghiệp, phát triển các ngành công nghiệp ưu tiên, chính sách tạo lập môi trường đầu tư, kinh doanh thuận lợi,…',
          '[[Thị trường]]: trong nước và quốc tế ngày càng mở rộng, tham gia kí kết các hiệp định thương mại tự do, nhiều sản phẩm công nghiệp đã xuất khẩu sang thị trường các nước phát triển.',
          '[[Khoa học công nghệ, vốn và cơ sở vật chất kĩ thuật]]: áp dụng nhiều công nghệ tiên tiến (hệ thống điều khiển tự động, công nghệ nano, vật liệu mới, công nghệ sinh học,…); vốn đầu tư ngày càng tăng; cơ sở vật chất kĩ thuật được đầu tư phát triển hiện đại.',
          '[[Hạn chế]]: thị trường ngày càng cạnh tranh, cơ sở vật chất kĩ thuật một số ngành công nghiệp đã lạc hậu,…'
        ] }
      ]
    },
    {
      id: 'dia-e3', branch: 'dia', topic: 'dia8', short: 'Vai trò công nghiệp xanh',
      q: 'Câu 3. Vì sao phát triển công nghiệp xanh được xem là giải pháp quan trọng nhằm thúc đẩy phát triển công nghiệp bền vững ở nước ta?',
      hint: 'Tái sử dụng chất thải; chuỗi khép kín tuần hoàn; chất lượng cao & thuế thấp; tiết kiệm chi phí đầu vào.',
      ideas: [
        { k: 'Tái sử dụng chất thải, nâng cao hiệu quả tài nguyên & năng lượng, giảm biến đổi khí hậu', alts: 'tai su dung|bien doi khi hau|hieu qua' },
        { k: 'Giảm thiểu chất thải nhờ chuỗi sản xuất khép kín, tuần hoàn', alts: 'khep kin|tuan hoan|giam thieu chat thai' },
        { k: 'Sản phẩm chất lượng cao, đáp ứng tiêu chuẩn khắt khe, thuế thấp hơn khi xuất khẩu', alts: 'chat luong cao|thue thap' },
        { k: 'Tiết kiệm chi phí đầu vào, nhiên liệu, nguyên liệu và năng lượng', alts: 'tiet kiem chi phi|dau vao' }
      ],
      model: [
        { ul: [
          'Phát triển công nghiệp xanh sẽ giúp [[tái sử dụng các chất thải]], nâng cao hiệu quả sử dụng tài nguyên và năng lượng, bảo vệ môi trường và giảm nhẹ biến đổi khí hậu, đảm bảo sức khỏe của người dân và tạo ra các sản phẩm an toàn.',
          '[[Giảm thiểu chất thải công nghiệp]], khắc phục tình trạng ô nhiễm môi trường nhờ vận hành [[chuỗi sản xuất khép kín, tuần hoàn]] giữa các doanh nghiệp (đầu ra của doanh nghiệp này là đầu vào của doanh nghiệp khác).',
          'Tạo ra [[sản phẩm công nghiệp chất lượng cao]], đáp ứng các tiêu chuẩn khắt khe của thị trường thế giới, [[chịu mức thuế thấp hơn]] khi xuất khẩu.',
          '[[Tiết kiệm chi phí đầu vào]], nhiên liệu, nguyên liệu và năng lượng trong sản xuất.'
        ] }
      ]
    },
    {
      id: 'dia-e4', branch: 'dia', topic: 'dia11', short: 'Bảng xuất khẩu & xu hướng thương mại',
      q: 'Câu 4. Cho bảng số liệu Giá trị xuất khẩu hàng hóa Việt Nam 2000–2024 (14,5 / 72,2 / 282,6 / 405,9 tỉ USD). a) Nhận xét sự thay đổi. b) Phân tích một số xu hướng phát triển mới của ngành thương mại nước ta.',
      hint: 'a) Tăng liên tục +391,4 tỉ (~28 lần); từng giai đoạn +57,7 / +210,4 / +123,3. b) TMĐT chủ đạo, đa dạng phương thức, cải thiện môi trường KD, xuất khẩu chế biến sâu, đa dạng thị trường.',
      ideas: [
        { k: 'Tăng liên tục và nhanh (2000–2024 tăng 391,4 tỉ USD, gấp khoảng 28 lần)', alts: 'tang lien tuc|391,4|28 lan' },
        { k: 'Giai đoạn 2000–2010 (+57,7), 2010–2020 (+210,4 mạnh nhất), 2020–2024 (+123,3)', alts: '57,7|210,4|123,3' },
        { k: 'Thương mại điện tử phát triển mạnh / thành hình thức chủ đạo', alts: 'thuong mai dien tu' },
        { k: 'Đa dạng phương thức kinh doanh, văn minh hiện đại, cải thiện môi trường kinh doanh', alts: 'da dang|hien dai|moi truong' },
        { k: 'Tăng xuất khẩu chế biến sâu, đa dạng hoá thị trường, nâng chất lượng nhân lực', alts: 'che bien sau|thi truong|nhan luc' }
      ],
      model: [
        { h: 'a) Nhận xét giá trị xuất khẩu (2000–2024)' },
        { ul: [
          'Giá trị xuất khẩu hàng hóa của Việt Nam [[tăng liên tục và tăng nhanh]] trong giai đoạn 2000–2024.',
          'Từ năm 2000 đến năm 2024, giá trị xuất khẩu tăng từ 14,5 tỉ USD lên 405,9 tỉ USD, [[tăng 391,4 tỉ USD]], [[gấp khoảng 28 lần]] (27,99 lần).',
          'Giai đoạn 2000–2010 tăng [[57,7 tỉ USD]]; 2010–2020 tăng [[210,4 tỉ USD]] (mạnh nhất); 2020–2024 tăng [[123,3 tỉ USD]].'
        ] },
        { h: 'b) Một số xu hướng phát triển mới của ngành thương mại' },
        { ul: [
          'Phát triển mạnh [[thương mại điện tử]] trở thành hình thức thương mại chủ đạo.',
          'Chuyển dịch theo hướng văn minh, hiện đại; phát triển [[đa dạng phương thức]] và hình thức tổ chức kinh doanh.',
          'Tiếp tục [[cải thiện môi trường đầu tư, kinh doanh]] trong nước; nâng cao chất lượng [[nguồn nhân lực]] chuyên nghiệp; đổi mới quản lí Nhà nước tôn trọng quy tắc thị trường.',
          'Tăng xuất khẩu sản phẩm [[chế biến sâu]], [[đa dạng hoá thị trường]] và xác định mặt hàng, thị trường chiến lược.'
        ] }
      ]
    },
    {
      id: 'dia-e5', branch: 'dia', topic: 'dia11', short: 'Bảng khách quốc tế & xu hướng du lịch',
      q: 'Câu 5. Cho bảng số liệu Số lượt khách quốc tế đến Việt Nam 2000–2024 (2,1 / 5,0 / 3,7 / 17,6 triệu lượt). a) Nhận xét sự thay đổi. b) Phân tích một số xu hướng phát triển mới của ngành du lịch nước ta.',
      hint: 'a) Tăng nhưng có biến động (+2,9; -1,3; +13,9); cao nhất 2024, thấp nhất 2000, gấp ~8,4 lần. b) Du lịch bền vững, chuyển đổi số, đa dạng sản phẩm, du lịch văn hoá, quốc tế & nội địa.',
      ideas: [
        { k: 'Nhìn chung tăng nhưng có biến động qua các năm', alts: 'bien dong' },
        { k: '2000–2010 tăng 2,9 triệu; 2010–2020 giảm 1,3 triệu; 2020–2024 tăng nhanh 13,9 triệu', alts: '2,9|1,3|13,9' },
        { k: 'Cao nhất năm 2024 (17,6 triệu), thấp nhất năm 2000 (2,1 triệu), gấp khoảng 8,4 lần', alts: '8,4|17,6|2,1' },
        { k: 'Phát triển du lịch bền vững, tăng trưởng xanh, ngành kinh tế mũi nhọn', alts: 'ben vung|mui nhon|tang truong xanh' },
        { k: 'Tăng cường chuyển đổi số, đa dạng hoá sản phẩm, chú trọng du lịch văn hoá, quốc tế & nội địa', alts: 'chuyen doi so|da dang|van hoa|noi dia' }
      ],
      model: [
        { h: 'a) Nhận xét số lượt khách quốc tế (2000–2024)' },
        { ul: [
          'Nhìn chung, số lượt khách quốc tế đến Việt Nam giai đoạn 2000–2024 có xu hướng [[tăng nhưng có sự biến động]] qua các năm.',
          'Giai đoạn 2000–2010: tăng từ 2,1 triệu lên 5,0 triệu lượt ([[tăng 2,9 triệu lượt]]).',
          'Giai đoạn 2010–2020: giảm từ 5,0 triệu xuống 3,7 triệu lượt ([[giảm 1,3 triệu lượt]]).',
          'Giai đoạn 2020–2024: tăng nhanh từ 3,7 triệu lên 17,6 triệu lượt ([[tăng 13,9 triệu lượt]]).',
          'Năm 2024 cao nhất (17,6 triệu lượt), năm 2000 thấp nhất (2,1 triệu lượt); năm 2024 cao gấp khoảng [[8,4 lần]] năm 2000.'
        ] },
        { h: 'b) Một số xu hướng phát triển mới của ngành du lịch' },
        { ul: [
          'Phát triển du lịch trở thành ngành [[kinh tế mũi nhọn]]; phát triển [[du lịch bền vững]] trên nền tảng tăng trưởng xanh.',
          'Tăng cường [[chuyển đổi số]] (du lịch thông minh, đặt tour, thực tế ảo…).',
          'Chú trọng [[du lịch văn hoá]], gắn với bảo tồn di sản và bản sắc dân tộc.',
          'Phát triển theo hướng chuyên nghiệp, [[đa dạng hoá sản phẩm]], phát triển đồng thời [[du lịch quốc tế và du lịch nội địa]].'
        ] }
      ]
    }
  ],

  /* ---------- DỮ LIỆU ĐẶC THÙ: DÒNG THỜI GIAN, BẢN ĐỒ, BIỂU ĐỒ ---------- */
  timelineMilestones: [
    { id: 't1', stage: 1, lesson: 'Bài 6', date: '6/1919', title: 'Yêu sách của nhân dân An Nam', detail: 'Thay mặt những người Việt Nam yêu nước tại Pháp, Nguyễn Tất Thành gửi bản Yêu sách của nhân dân An Nam tới Hội nghị Véc-xai.', game: true },
    { id: 't2', stage: 1, lesson: 'Bài 6', date: '7/1920', title: 'Sơ thảo Luận cương của Lê-nin', detail: 'Đọc Sơ thảo lần thứ nhất những Luận cương về vấn đề dân tộc và vấn đề thuộc địa của Lê-nin.' },
    { id: 't3', stage: 1, lesson: 'Bài 6', date: '12/1920', title: 'Đại hội Tua', detail: 'Bỏ phiếu tán thành Đảng Xã hội Pháp gia nhập Quốc tế Cộng sản, tham gia thành lập Đảng Cộng sản Pháp — bước ngoặt từ chủ nghĩa yêu nước đến chủ nghĩa Mác – Lê-nin.', game: true },
    { id: 't4', stage: 1, lesson: 'Bài 6', date: '1921', title: 'Hội Liên hiệp thuộc địa', detail: 'Cùng một số nhà cách mạng các nước thuộc địa Pháp lập ra Hội Liên hiệp thuộc địa.' },
    { id: 't5', stage: 1, lesson: 'Bài 6', date: '1922', title: 'Báo Người cùng khổ', detail: 'Nguyễn Ái Quốc là Chủ nhiệm (kiêm chủ bút) báo Người cùng khổ.' },
    { id: 't6', stage: 1, lesson: 'Bài 6', date: '6/1924', title: 'Đại hội V Quốc tế Cộng sản', detail: 'Trình bày tham luận tại Đại hội lần thứ V của Quốc tế Cộng sản tại Liên Xô.' },
    { id: 't7', stage: 1, lesson: 'Bài 6', date: '1925', title: 'Hội VN Cách mạng Thanh niên', detail: 'Từ 1925–1927: sáng lập Hội Việt Nam Cách mạng Thanh niên, xuất bản báo Thanh niên, mở lớp huấn luyện tại Quảng Châu.', game: true },
    { id: 't8', stage: 1, lesson: 'Bài 6', date: 'Đầu 1927', title: 'Đường Kách mệnh', detail: 'Tác phẩm “Đường Kách mệnh” gồm các bài giảng ở các lớp huấn luyện tại Quảng Châu được xuất bản.' },
    { id: 't9', stage: 1, lesson: 'Bài 6', date: '6/1929', title: 'Đông Dương Cộng sản đảng', detail: 'Các đại biểu Hội Việt Nam Cách mạng Thanh niên ở Bắc Kì họp tại Hà Nội tuyên bố thành lập Đông Dương Cộng sản đảng.' },
    { id: 't10', stage: 1, lesson: 'Bài 6', date: '8/1929', title: 'An Nam Cộng sản đảng', detail: 'Các cán bộ tiên tiến của Hội tại Tổng bộ và Kì bộ Nam Kì quyết định thành lập An Nam Cộng sản đảng.' },
    { id: 't11', stage: 1, lesson: 'Bài 6', date: '9/1929', title: 'Đông Dương Cộng sản liên đoàn', detail: 'Những đảng viên cấp tiến trong Tân Việt Cách mạng đảng họp ở Sài Gòn thành lập Đông Dương Cộng sản liên đoàn.' },
    { id: 't12', stage: 1, lesson: 'Bài 6', date: 'Đầu 1930', title: 'Hội nghị hợp nhất (Hương Cảng)', detail: 'Nguyễn Ái Quốc triệu tập và chủ trì Hội nghị hợp nhất tại Hương Cảng (Trung Quốc), thành lập Đảng Cộng sản Việt Nam.', game: true },
    { id: 't13', stage: 2, lesson: 'Bài 7', date: '5/1930', title: 'Phong trào lan rộng toàn quốc', detail: 'Từ tháng 5/1930, phong trào cách mạng phát triển mạnh mẽ trong phạm vi cả nước.' },
    { id: 't14', stage: 2, lesson: 'Bài 7', date: '12/9/1930', title: 'Biểu tình Hưng Nguyên', detail: 'Thực dân Pháp cho máy bay ném bom tàn sát cuộc biểu tình của 8 000 nông dân Hưng Nguyên.', game: true },
    { id: 't15', stage: 2, lesson: 'Bài 7', date: '7/1935', title: 'Đại hội VII Quốc tế Cộng sản', detail: 'Chủ trương thành lập Mặt trận Nhân dân ở các nước chống chủ nghĩa phát xít và nguy cơ chiến tranh.' },
    { id: 't16', stage: 2, lesson: 'Bài 7', date: '7/1936', title: 'Hội nghị BCH TW Đảng', detail: 'Xác định nhiệm vụ trước mắt chống chế độ phản động thuộc địa, chống phát xít, đòi tự do, dân sinh, dân chủ, cơm áo, hoà bình.', game: true },
    { id: 't17', stage: 2, lesson: 'Bài 7', date: 'Đầu 1937', title: 'Đón Gô-đa / Brê-vi-ê', detail: 'Nhiều cuộc mít tinh, biểu tình, đưa “dân nguyện” diễn ra nhân dịp đón phái viên Gô-đa và Toàn quyền Brê-vi-ê.' },
    { id: 't18', stage: 2, lesson: 'Bài 7', date: '9/1939', title: 'Chiến tranh thế giới II bùng nổ', detail: 'Phong trào đấu tranh công khai, hợp pháp chấm dứt khi Chiến tranh thế giới thứ hai bùng nổ.' },
    { id: 't19', stage: 3, lesson: 'Bài 8', date: '9/1940', title: 'Nhật tiến đánh Lạng Sơn', detail: 'Quân phiệt Nhật Bản tiến đánh Việt Nam ở Lạng Sơn; Việt Nam chịu ách thống trị của cả Pháp và Nhật Bản.' },
    { id: 't20', stage: 3, lesson: 'Bài 8', date: '19/5/1941', title: 'Thành lập Mặt trận Việt Minh', detail: 'Mặt trận Việt Minh được thành lập, bao gồm các tổ chức quần chúng lấy tên là Hội Cứu quốc.', game: true },
    { id: 't21', stage: 3, lesson: 'Bài 8', date: '22/12/1944', title: 'Đội VNTTGPQ thành lập', detail: 'Thành lập tại Cao Bằng, đánh thắng hai trận liên tiếp tại Phay Khắt và Nà Ngần.', game: true },
    { id: 't22', stage: 3, lesson: 'Bài 8', date: '12/3/1945', title: 'Chỉ thị “Nhật – Pháp bắn nhau…”', detail: 'Phát động cao trào “Kháng Nhật cứu nước” làm tiền đề cho cuộc tổng khởi nghĩa.', game: true },
    { id: 't23', stage: 3, lesson: 'Bài 8', date: '15/4/1945', title: 'Hội nghị Quân sự Bắc Kì', detail: 'Thống nhất Cứu quốc quân và Việt Nam Tuyên truyền Giải phóng quân thành Việt Nam Giải phóng quân.' },
    { id: 't24', stage: 3, lesson: 'Bài 8', date: '5/1945', title: 'Hồ Chí Minh về Tân Trào', detail: 'Rời Pác Bó về Tân Trào (Tuyên Quang); thành lập Khu giải phóng Việt Bắc.' },
    { id: 't25', stage: 3, lesson: 'Bài 8', date: '14/8/1945', title: 'Khởi nghĩa nhiều xã, huyện', detail: 'Một số cấp bộ Đảng, Việt Minh ở đồng bằng sông Hồng, Thanh Hoá, Nghệ An, Hà Tĩnh phát động khởi nghĩa.' },
    { id: 't26', stage: 3, lesson: 'Bài 8', date: '16/8/1945', title: 'Giải phóng thị xã Thái Nguyên', detail: 'Võ Nguyên Giáp chỉ huy đơn vị Giải phóng quân từ Tân Trào tiến về giải phóng Thái Nguyên.' },
    { id: 't27', stage: 3, lesson: 'Bài 8', date: '18/8/1945', title: '4 tỉnh lị giành chính quyền sớm nhất', detail: 'Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam giành chính quyền ở tỉnh lị sớm nhất cả nước.' },
    { id: 't28', stage: 3, lesson: 'Bài 8', date: '19/8/1945', title: 'Khởi nghĩa thắng lợi tại Hà Nội', detail: 'Quần chúng chiếm Phủ Khâm sai, Sở Cảnh sát Trung ương, Trại Bảo an binh; đến tối thắng lợi hoàn toàn.', game: true },
    { id: 't29', stage: 3, lesson: 'Bài 8', date: '23/8/1945', title: 'Giành chính quyền tại Huế', detail: 'Hàng vạn nhân dân nội, ngoại thành Huế biểu tình thị uy, chiếm công sở, giành chính quyền.' },
    { id: 't30', stage: 3, lesson: 'Bài 8', date: '25/8/1945', title: 'Mít tinh thắng lợi tại Sài Gòn', detail: 'Tối 24/8 khởi nghĩa cơ bản thắng lợi; ngày 25/8 hàng chục vạn nhân dân mít tinh chào mừng.', game: true },
    { id: 't31', stage: 3, lesson: 'Bài 8', date: '28/8/1945', title: 'Đồng Nai Thượng, Hà Tiên', detail: 'Hai tỉnh cuối cùng giành được chính quyền.' },
    { id: 't32', stage: 3, lesson: 'Bài 8', date: '30/8/1945', title: 'Bảo Đại thoái vị', detail: 'Chính phủ cách mạng lâm thời tiếp nhận sự thoái vị của Bảo Đại.' },
    { id: 't33', stage: 3, lesson: 'Bài 8', date: '2/9/1945', title: 'Tuyên ngôn Độc lập', detail: 'Tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hoà.', game: true }
  ],

  games: {
    sort: [
      {
        id: 'ls-s1', branch: 'su', title: 'Phong trào 1930–1931 ↔ 1936–1939', hint: 'Bài 7 — nguyên nhân, diễn biến, ý nghĩa',
        buckets: ['1930 – 1931', '1936 – 1939'],
        items: [
          ['Khủng hoảng kinh tế 1929 – 1933', 0],
          ['Đỉnh cao quyết liệt ở Nghệ An và Hà Tĩnh', 0],
          ['Biểu tình 8 000 nông dân Hưng Nguyên (12/9/1930)', 0],
          ['Hình thành khối liên minh công - nông', 0],
          ['Đại hội VII Quốc tế Cộng sản (7/1935)', 1],
          ['Mặt trận Dân chủ Đông Dương', 1],
          ['Phong trào Đông Dương đại hội', 1],
          ['Đón Gô-đa và Brê-vi-ê (đầu 1937), đưa “dân nguyện”', 1],
          ['Đấu tranh nghị trường, đòi tự do, dân sinh, dân chủ', 1]
        ]
      },
      {
        id: 'ls-s2', branch: 'su', title: 'Hoạt động của NAQ: Pháp ↔ Liên Xô ↔ Trung Quốc', hint: 'Bài 6 mục 1 (1918–1930)',
        buckets: ['Pháp', 'Liên Xô', 'Trung Quốc'],
        items: [
          ['Gửi Yêu sách tới Hội nghị Véc-xai (6/1919)', 0],
          ['Đọc Luận cương của Lê-nin (7/1920)', 0],
          ['Dự Đại hội Tua (12/1920), lập ĐCS Pháp', 0],
          ['Lập Hội Liên hiệp thuộc địa (1921), báo Người cùng khổ (1922)', 0],
          ['Bầu vào Hội đồng Quốc tế Nông dân (10/1923)', 1],
          ['Tham luận tại Đại hội V Quốc tế Cộng sản (6/1924)', 1],
          ['Viết bài cho Thư tín quốc tế, báo Sự thật', 1],
          ['Sáng lập Hội VN Cách mạng Thanh niên (1925), báo Thanh niên', 2],
          ['Xuất bản tác phẩm “Đường Kách mệnh” (đầu 1927)', 2],
          ['Chủ trì Hội nghị hợp nhất tại Hương Cảng (đầu 1930)', 2]
        ]
      },
      {
        id: 'ls-s3', branch: 'dia', title: 'Nhân tố tự nhiên ↔ Kinh tế – xã hội (Công nghiệp)', hint: 'Địa lí Bài 8 mục 1',
        buckets: ['Nhân tố tự nhiên', 'Nhân tố kinh tế – xã hội'],
        items: [
          ['Vị trí địa lí ở Đông Nam Á', 0],
          ['Khoáng sản (than đá, dầu mỏ, bô-xít, a-pa-tít)', 0],
          ['Nguồn nước, trữ năng thủy điện', 0],
          ['Tài nguyên sinh vật và hải sản', 0],
          ['Khí hậu nhiệt đới gió mùa, giờ nắng, gió', 0],
          ['Dân cư và nguồn lao động dồi dào', 1],
          ['Chính sách phát triển công nghiệp', 1],
          ['Thị trường trong nước và quốc tế, các FTA', 1],
          ['Khoa học công nghệ, vốn, cơ sở vật chất kĩ thuật', 1]
        ]
      },
      {
        id: 'ls-s4', branch: 'dia', title: 'Phân loại nhà máy điện Việt Nam', hint: 'Địa lí Bài 8 mục 2b',
        buckets: ['Thủy điện', 'Nhiệt điện than', 'Nhiệt điện khí', 'Điện gió / mặt trời'],
        items: [
          ['Sơn La', 0], ['Hòa Bình', 0], ['Lai Châu', 0], ['Trị An', 0], ['Y-a-li', 0],
          ['Uông Bí', 1], ['Vũng Áng', 1], ['Vĩnh Tân', 1],
          ['Phú Mỹ', 2], ['Cà Mau (nhiệt điện khí)', 2],
          ['Điện gió Quảng Trị, Khánh Hòa', 3], ['Điện mặt trời Đắk Lắk, An Giang, Vĩnh Long', 3]
        ]
      },
      {
        id: 'ls-s5', branch: 'dia', title: 'Xu hướng Thương mại ↔ Du lịch', hint: 'Địa lí Bài 11',
        buckets: ['Thương mại', 'Du lịch'],
        items: [
          ['Phát triển mạnh thương mại điện tử', 0],
          ['Chuyển dịch sang siêu thị, trung tâm thương mại hiện đại', 0],
          ['Tăng xuất khẩu sản phẩm chế biến sâu', 0],
          ['Đa dạng hoá thị trường xuất nhập khẩu (EU, Nhật, Mỹ…)', 0],
          ['Phát triển du lịch bền vững, du lịch xanh', 1],
          ['Ứng dụng đặt phòng, đặt tour, tham quan thực tế ảo', 1],
          ['Đa dạng hoá sản phẩm: lễ hội, làng nghề, văn hoá địa phương', 1]
        ]
      }
    ],

    order: [
      {
        id: 'ls-o1', branch: 'su', title: 'Diễn biến Cách mạng tháng Tám (14/8 → 2/9/1945)',
        items: [
          '14/8: Một số xã, huyện ĐBSH, Thanh Hoá, Nghệ An, Hà Tĩnh khởi nghĩa',
          '16/8: Giải phóng quân từ Tân Trào tiến về giải phóng Thái Nguyên',
          '18/8: Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam giành chính quyền sớm nhất',
          '19/8: Khởi nghĩa giành thắng lợi hoàn toàn tại Hà Nội',
          '23/8: Nhân dân Huế giành chính quyền về tay nhân dân',
          '25/8: Hàng chục vạn nhân dân Sài Gòn mít tinh chào mừng thắng lợi',
          '28/8: Đồng Nai Thượng và Hà Tiên giành chính quyền cuối cùng',
          '30/8: Chính phủ lâm thời tiếp nhận sự thoái vị của Bảo Đại',
          '2/9: Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Ba Đình'
        ]
      },
      {
        id: 'ls-o2', branch: 'su', title: 'Các mốc hoạt động của Nguyễn Ái Quốc (1919–1930)',
        items: [
          '6/1919: Gửi Yêu sách của nhân dân An Nam tới Hội nghị Véc-xai',
          '7/1920: Đọc Sơ thảo Luận cương của Lê-nin',
          '12/1920: Dự Đại hội Tua, thành lập Đảng Cộng sản Pháp',
          '6/1924: Trình bày tham luận tại Đại hội V Quốc tế Cộng sản',
          '1925: Sáng lập Hội Việt Nam Cách mạng Thanh niên',
          'Đầu 1930: Chủ trì Hội nghị hợp nhất tại Hương Cảng'
        ]
      },
      {
        id: 'ls-o3', branch: 'su', title: 'Công cuộc chuẩn bị & Cao trào kháng Nhật (1941–1945)',
        items: [
          '19/5/1941: Thành lập Mặt trận Việt Minh',
          '22/12/1944: Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân',
          '12/3/1945: Chỉ thị “Nhật – Pháp bắn nhau và hành động của chúng ta”',
          '15/4/1945: Hội nghị Quân sự Bắc Kì lập Việt Nam Giải phóng quân',
          '5/1945: Hồ Chí Minh về Tân Trào, lập Khu giải phóng Việt Bắc'
        ]
      }
    ],

    match: [
      {
        id: 'ls-m1', branch: 'su', title: 'Mốc thời gian ↔ Sự kiện lịch sử',
        pairs: [
          ['6/1919', 'Gửi Yêu sách của nhân dân An Nam tới Hội nghị Véc-xai'],
          ['12/1920', 'Đại hội Tua — bỏ phiếu gia nhập Quốc tế Cộng sản'],
          ['12/9/1930', 'Pháp ném bom 8 000 nông dân Hưng Nguyên'],
          ['19/5/1941', 'Thành lập Mặt trận Việt Minh'],
          ['22/12/1944', 'Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân'],
          ['12/3/1945', 'Chỉ thị “Nhật – Pháp bắn nhau và hành động của chúng ta”']
        ]
      },
      {
        id: 'ls-m2', branch: 'su', title: 'Tổ chức cộng sản 1929 & Địa danh CMT8',
        pairs: [
          ['6/1929 (Hà Nội)', 'Đông Dương Cộng sản đảng'],
          ['8/1929 (Nam Kì)', 'An Nam Cộng sản đảng'],
          ['9/1929 (Sài Gòn)', 'Đông Dương Cộng sản liên đoàn'],
          ['18/8/1945', 'Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam'],
          ['28/8/1945', 'Đồng Nai Thượng và Hà Tiên'],
          ['2/9/1945', 'Tuyên ngôn Độc lập tại Quảng trường Ba Đình']
        ]
      },
      {
        id: 'ls-m3', branch: 'dia', title: 'Nhà máy / Vùng ↔ Loại hình / Ngành',
        pairs: [
          ['Sơn La, Hòa Bình, Lai Châu, Trị An, Y-a-li', 'Nhà máy thủy điện'],
          ['Uông Bí, Vũng Áng, Vĩnh Tân', 'Nhiệt điện than'],
          ['Phú Mỹ, Cà Mau', 'Nhiệt điện khí'],
          ['Nội Bài, Đà Nẵng, Tân Sơn Nhất', '3 cảng hàng không quốc tế quan trọng'],
          ['Quảng Ninh', 'Vùng khai thác than chủ yếu'],
          ['Đồng bằng sông Hồng, Đông Nam Bộ', '2 vùng công nghiệp tập trung nhất']
        ]
      }
    ],

    fill: [
      { branch: 'su', ref: 'Bài 6 – Ý nghĩa', t: 'Việc thành lập ĐCSVN là sự kiện chính trị trọng đại, chấm dứt sự {khủng hoảng} về {đường lối cứu nước} và {giai cấp lãnh đạo} của cách mạng Việt Nam.' },
      { branch: 'su', ref: 'Bài 6 – Ý nghĩa', t: 'ĐCSVN ra đời là kết quả của sự kết hợp giữa {chủ nghĩa Mác – Lê-nin} với phong trào {công nhân} và phong trào {yêu nước} Việt Nam.' },
      { branch: 'su', ref: 'Bài 8 – Nguyên nhân', t: 'Nguyên nhân thắng lợi CMT8: dân tộc có truyền thống {yêu nước} nồng nàn; {Đảng Cộng sản Đông Dương} lãnh đạo đúng đắn; {Mặt trận Việt Minh} linh hoạt chớp {thời cơ}.' },
      { branch: 'su', ref: 'Bài 8 – Ý nghĩa', t: 'CMT8 phá tan {xiềng xích} của Pháp – Nhật, chấm dứt chế độ {quân chủ}, mở ra kỉ nguyên đất nước độc lập, tự do dưới chế độ {dân chủ cộng hoà}.' },
      { branch: 'dia', ref: 'Bài 8, 10', t: 'Năm 2024, sản lượng điện đạt {293,1} tỉ kWh; tổng doanh thu bưu chính viễn thông đạt {397,3} nghìn tỉ đồng.' },
      { branch: 'dia', ref: 'Bài 10', t: 'Loại hình giao thông quan trọng nhất là {đường bộ}; tuyến đường sắt quan trọng nhất là {đường sắt Thống Nhất}.' }
    ],
    fillNoise: ['địa chủ', 'phát xít', 'thuộc địa', 'thương mại', 'đường biển', '207,6', 'tư bản'],

    quiz: [
      { branch: 'su', q: 'Tháng 12/1920, tại Đại hội Tua, Nguyễn Ái Quốc tham gia thành lập:', opts: ['Đảng Cộng sản Pháp', 'Đảng Xã hội Pháp', 'Hội Liên hiệp thuộc địa', 'Mặt trận Việt Minh'], a: 0 },
      { branch: 'su', q: 'Văn kiện nào KHÔNG do Nguyễn Ái Quốc soạn thảo tại Hội nghị hợp nhất 1930?', opts: ['Luận cương chính trị 10/1930', 'Chính cương vắn tắt', 'Sách lược vắn tắt', 'Điều lệ vắn tắt'], a: 0 },
      { branch: 'su', q: 'Mặt trận Việt Minh được thành lập vào ngày tháng năm nào?', opts: ['19/5/1941', '22/12/1944', '12/3/1945', '15/8/1945'], a: 0 },
      { branch: 'su', q: 'Bốn tỉnh lị giành chính quyền sớm nhất cả nước ngày 18/8/1945 gồm:', opts: ['Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam', 'Hà Nội, Huế, Sài Gòn, Hải Phòng', 'Cao Bằng, Bắc Kạn, Lạng Sơn, Thái Nguyên', 'Đồng Nai Thượng, Hà Tiên, Nghệ An, Thanh Hoá'], a: 0 },
      { branch: 'su', q: 'Hai tỉnh cuối cùng giành được chính quyền (28/8/1945) là:', opts: ['Đồng Nai Thượng và Hà Tiên', 'Bắc Giang và Hải Dương', 'Nghệ An và Hà Tĩnh', 'Quảng Nam và Huế'], a: 0 },
      { branch: 'dia', q: 'Hai vùng tập trung công nghiệp nhất nước ta là:', opts: ['Đồng bằng sông Hồng và Đông Nam Bộ', 'Bắc Trung Bộ và Tây Nguyên', 'Trung du miền núi Bắc Bộ và ĐBSCL', 'Duyên hải Nam Trung Bộ và Tây Nguyên'], a: 0 },
      { branch: 'dia', q: 'Cơ cấu nguồn điện nước ta đang thay đổi theo hướng nào?', opts: ['Tăng tỉ trọng điện gió, điện mặt trời và điện tái tạo', 'Giảm điện mặt trời, tăng khai thác than', 'Chỉ phát triển thủy điện miền núi', 'Loại bỏ hoàn toàn nhiệt điện khí'], a: 0 },
      { branch: 'dia', q: 'Ba cảng hàng không quốc tế quan trọng của nước ta là:', opts: ['Nội Bài, Đà Nẵng, Tân Sơn Nhất', 'Cát Bi, Phú Bài, Cam Ranh', 'Vân Đồn, Chu Lai, Cần Thơ', 'Vinh, Liên Khương, Phú Quốc'], a: 0 }
    ]
  }
};
})();
