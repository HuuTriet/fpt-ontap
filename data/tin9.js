/* =====================================================================
   TIN9 — Tin học 9 ("Balo học tập Tin học lớp 9", KNTT) · THCS FPT
   Nguồn: "9. Tin học.pdf" (3 trang) + SGK Tin học 9 Kết nối tri thức
   (Bài 5–6 trang 20–22, Bài 9b trang 55–57: src:'sgk').
   Các câu hỏi Đố nhanh / Thẻ nhớ được gắn nhãn "Câu tự soạn để ôn".
   ===================================================================== */
(function(){

window.TIN9 = {
  meta: {
    code: 'TIN9',
    title: 'Tin học 9 — Balo học tập',
    grade: 9,
    term: 'CKI',
    year: '2026–2027'
  },

  topics: [
    { id:'n1', lesson:'Nhánh 1 (Bài 2, 3)', name:'Thông tin trong môi trường số', color:'#008DDE' },
    { id:'n2', lesson:'Nhánh 2 (Bài 4)', name:'Sử dụng Internet đúng pháp luật', color:'#53B848' },
    { id:'n3', lesson:'Nhánh 3 (Bài 5, 6)', name:'Phần mềm mô phỏng', color:'#F37124' },
    { id:'n4', lesson:'Nhánh 4 (Bài 7, 8)', name:'Trình bày & trao đổi thông tin', color:'#8E44AD' },
    { id:'n5', lesson:'Nhánh 5 (Bài 9b)', name:'Phần mềm làm video', color:'#E11B22' }
  ],

  /* 5 nhánh kiến thức cho Sổ tay (nguyên văn tài liệu + phần xác minh từ SGK KNTT đánh dấu src:'sgk') */
  notes: [
    {
      id: 'tin-n1', topic: 'n1', src: 'tl',
      title: 'Nhánh 1: Thông tin trong môi trường số (Bài 2, 3)',
      blocks: [
        { h: 'Đặc điểm của thông tin số' },
        { ul: [
          'Được [[thu thập nhanh và nhiều]].',
          'Được [[xử lí bằng máy tính]].',
          'Được [[chia sẻ, lan truyền rộng]].',
          '[[Khó xóa bỏ hoàn toàn]].'
        ] },
        { h: '04 tiêu chí đánh giá chất lượng thông tin' },
        { kv: [
          ['1. Tính mới', 'Thông tin được cập nhật kịp thời, phù hợp với thời điểm sử dụng (chú ý ngày đăng tải, phiên bản mới).'],
          ['2. Tính chính xác', 'Thông tin đúng sự thật, có căn cứ rõ ràng, nguồn uy tín và không bị bóp méo.'],
          ['3. Tính đầy đủ', 'Cung cấp đủ các khía cạnh, số liệu cần thiết để giải quyết vấn đề.'],
          ['4. Tính sử dụng được', 'Phù hợp với nhu cầu người dùng, dễ đọc, định dạng truy cập được và áp dụng vào thực tế.']
        ] }
      ]
    },
    {
      id: 'tin-n2', topic: 'n2', src: 'tl',
      title: 'Nhánh 2: Sử dụng Internet đúng pháp luật (Bài 4)',
      blocks: [
        { h: 'Hành vi vi phạm pháp luật khi sử dụng Internet' },
        { ul: [
          '[[Vi phạm bản quyền]] (sao chép, sử dụng, phát tán trái phép phần mềm, hình ảnh, video, tài liệu có bản quyền).',
          '[[Phát tán tin giả]] (đăng tải, chia sẻ thông tin sai sự thật gây hoang mang, thiệt hại).',
          '[[Xâm phạm thông tin cá nhân]] của người khác (tự ý thu thập, đăng ảnh, chia sẻ số điện thoại, đời tư khi chưa được phép).'
        ] },
        { h: 'Việc cần làm để sử dụng đúng quy định' },
        { ul: [
          '[[Ghi nguồn]] khi dùng hình ảnh, thông tin (ghi rõ tên trang web và đường dẫn, hoặc ghi “tự vẽ”).',
          '[[Kiểm chứng]] thông tin trước khi chia sẻ.',
          '[[Dùng phần mềm có bản quyền]] (hoặc phần mềm mã nguồn mở, miễn phí hợp pháp).'
        ] }
      ]
    },
    {
      id: 'tin-n3', topic: 'n3', src: 'sgk',
      title: 'Nhánh 3: Phần mềm mô phỏng (Bài 5, 6)',
      blocks: [
        { h: 'Khái niệm & Lợi ích (theo tài liệu)' },
        { ul: [
          'Khái niệm: Phần mềm mô phỏng [[tái hiện hiện tượng thực tế trên máy tính]].',
          'Lợi ích: [[thử nhiều lần]], [[an toàn]], [[tiết kiệm]], [[quan sát được hiện tượng khó thấy]].'
        ] },
        { h: 'Ví dụ phần mềm mô phỏng (Bổ sung từ SGK Tin học 9 KNTT, tr. 20–22)' },
        { ul: [
          '[[Phần mềm mô phỏng pha màu]] (ví dụ trang web Trycolors – hệ màu RGB / CMYK): thử pha trộn màu nhiều lần mà không tốn màu vẽ thật.',
          '[[Crocodile Physics]] (hoặc Crocodile Chemistry): phần mềm mô phỏng thí nghiệm Vật lí (mạch điện, quang học, cơ học) giúp thực hành an toàn, tiết kiệm.',
          '[[PhET]] (phet.colorado.edu/vi): kho thí nghiệm mô phỏng trực tuyến miễn phí về Vật lí, Hóa học, Toán học.',
          '[[GeoGebra]] (hoặc Flowgorithm): mô phỏng hình học động / chạy thử thuật toán sơ đồ khối.'
        ] },
        { note: 'Trong sơ đồ tư duy cần thêm <b>01 điều em đã khám phá</b> khi thực hành mô phỏng (hãy trải nghiệm ở mục “🧪 Góc mô phỏng” rồi tự viết khám phá của riêng em).' }
      ]
    },
    {
      id: 'tin-n4', topic: 'n4', src: 'tl',
      title: 'Nhánh 4: Trình bày và trao đổi thông tin (Bài 7, 8)',
      blocks: [
        { h: 'Các công cụ trực quan trình bày thông tin' },
        { ul: [
          '[[Bảng]] (so sánh, tổng hợp dữ liệu có cấu trúc hàng/cột).',
          '[[Sơ đồ]] (biểu diễn quy trình, cấu trúc, mối quan hệ).',
          '[[Biểu đồ]] (so sánh số liệu, xu hướng tăng giảm, tỉ lệ).',
          '[[Hình ảnh]] (minh họa sinh động, trực quan).',
          '[[Sơ đồ tư duy]] (hệ thống hóa kiến thức theo nhánh, từ khóa, màu sắc, biểu tượng).'
        ] },
        { h: 'Phần mềm tạo các công cụ trực quan' },
        { p: 'Ví dụ: [[Word]], [[PowerPoint]], [[Excel]], [[Canva]], [[phần mềm vẽ sơ đồ tư duy]] (XMind, MindMeister, Draw.io…).' }
      ]
    },
    {
      id: 'tin-n5', topic: 'n5', src: 'sgk',
      title: 'Nhánh 5: Phần mềm làm video (Bài 9b)',
      blocks: [
        { h: 'Tên phần mềm làm video (Bổ sung từ SGK Tin học 9 KNTT, tr. 55–57)' },
        { ul: [
          '[[Video Editor]]: phần mềm làm video cơ bản tích hợp sẵn trên Windows 10 (được SGK Tin học 9 KNTT hướng dẫn thực hành với dự án SanPhamTinHoc).',
          'Các phần mềm làm video phổ biến khác: [[CapCut]], [[OpenShot]], [[Clipchamp]], [[Canva]].'
        ] },
        { h: 'Chức năng chính của phần mềm làm video (theo tài liệu)' },
        { ul: [
          '[[Tạo mới]] dự án làm video.',
          '[[Chỉnh sửa video]] (cắt, ghép, sắp xếp các đoạn trên bản dựng/timeline).',
          '[[Thêm hiệu ứng]] (chuyển cảnh, bộ lọc, chuyển động).',
          '[[Kết hợp ảnh – video – âm thanh – văn bản]] (nhạc nền, thuyết minh, tiêu đề, phụ đề).',
          '[[Xuất video]] thành tệp hoàn chỉnh (MP4…) để trình chiếu, chia sẻ.'
        ] },
        { h: 'Liên kết giữa các nhánh & Yêu cầu nộp bài' },
        { ul: [
          'Liên kết ví dụ tài liệu: dùng hình ảnh trong video phải ghi nguồn ([[Nhánh 5 ↔ Nhánh 2]]).',
          'Gợi ý thêm: kiểm chứng thông tin (Nhánh 1) trước khi đưa vào sơ đồ/biểu đồ (Nhánh 4); quay màn hình phần mềm mô phỏng (Nhánh 3) để làm video (Nhánh 5); tôn trọng bản quyền phần mềm mô phỏng (Nhánh 3 ↔ Nhánh 2).',
          'Đặt tên file nộp bài: [[Lớp_HọVàTên_BaloTinCK1]] (ví dụ: 9A2_NguyenVanAn_BaloTinCK1.pdf), định dạng PDF hoặc PNG/JPG.'
        ] }
      ]
    }
  ],

  /* Thẻ nhớ tự soạn để ôn 5 nhánh */
  cards: [
    { id:'tc1', topic:'n1', src:'tl', front:'[Câu tự soạn để ôn] Nêu 04 đặc điểm của thông tin số.',
      blocks:[{ ul:['Được [[thu thập nhanh và nhiều]]','Được [[xử lí bằng máy tính]]','Được [[chia sẻ, lan truyền rộng]]','[[Khó xóa bỏ hoàn toàn]]'] }] },
    { id:'tc2', topic:'n1', src:'tl', front:'[Câu tự soạn để ôn] Nêu 04 tiêu chí đánh giá chất lượng thông tin.',
      blocks:[{ ul:['[[Tính mới]]','[[Tính chính xác]]','[[Tính đầy đủ]]','[[Tính sử dụng được]]'] }] },
    { id:'tc3', topic:'n2', src:'tl', front:'[Câu tự soạn để ôn] 03 hành vi vi phạm và 03 việc cần làm khi dùng Internet?',
      blocks:[{ kv:[['Vi phạm','[[Vi phạm bản quyền]]; [[phát tán tin giả]]; [[xâm phạm thông tin cá nhân]]'],['Cần làm','[[Ghi nguồn]] khi dùng ảnh/thông tin; [[kiểm chứng]] trước khi chia sẻ; [[dùng phần mềm có bản quyền]]']] }] },
    { id:'tc4', topic:'n3', src:'sgk', front:'[Câu tự soạn để ôn] Phần mềm mô phỏng là gì? Nêu 04 lợi ích và 02 ví dụ trong SGK KNTT.',
      blocks:[{ ul:['Tái hiện [[hiện tượng thực tế trên máy tính]]','Lợi ích: [[thử nhiều lần, an toàn, tiết kiệm, quan sát hiện tượng khó thấy]]','Ví dụ (SGK tr.20–22): [[Phần mềm pha màu (Trycolors)]], [[Crocodile Physics]], [[PhET]], [[GeoGebra]]'] }] },
    { id:'tc5', topic:'n4', src:'tl', front:'[Câu tự soạn để ôn] Kể tên 05 công cụ trực quan và phần mềm tạo chúng.',
      blocks:[{ ul:['Công cụ trực quan: [[bảng, sơ đồ, biểu đồ, hình ảnh, sơ đồ tư duy]]','Phần mềm tạo: [[Word, PowerPoint, Excel, Canva, phần mềm vẽ sơ đồ tư duy]]'] }] },
    { id:'tc6', topic:'n5', src:'sgk', front:'[Câu tự soạn để ôn] Tên phần mềm làm video SGK KNTT và 05 chức năng chính?',
      blocks:[{ ul:['Tên phần mềm (SGK tr.55–57): [[Video Editor]] (Windows 10), ngoài ra có CapCut, OpenShot, Canva…','Chức năng chính: [[tạo mới]], [[chỉnh sửa video]], [[thêm hiệu ứng]], [[kết hợp ảnh – video – âm thanh – văn bản]], [[xuất video]]'] }] }
  ],

  /* 12 câu Đố nhanh tự soạn để ôn */
  mcq: [
    { id:'tin-q1', topic:'n1', src:'tl', q:'[Câu tự soạn để ôn] Đâu KHÔNG phải là đặc điểm của thông tin số trong môi trường số?',
      opts:['A. Được thu thập nhanh và nhiều.','B. Dễ dàng xóa bỏ hoàn toàn mọi dấu vết trên Internet.','C. Được xử lí bằng máy tính.','D. Được chia sẻ, lan truyền rộng.'], ans:1,
      why:'Thông tin số khó xóa bỏ hoàn toàn một khi đã chia sẻ lên mạng (Bài 2, 3).' },
    { id:'tin-q2', topic:'n1', src:'tl', q:'[Câu tự soạn để ôn] Bốn tiêu chí đánh giá chất lượng thông tin gồm những tiêu chí nào?',
      opts:['A. Tính mới, tính chính xác, tính đầy đủ, tính sử dụng được.','B. Tính nhanh, tính rẻ, tính đẹp, tính bảo mật.','C. Tính độc đáo, tính giải trí, tính ngắn gọn, tính lan truyền.','D. Tính cá nhân, tính ẩn danh, tính miễn phí, tính phổ biến.'], ans:0,
      why:'4 tiêu chí đánh giá chất lượng thông tin là: tính mới, tính chính xác, tính đầy đủ, tính sử dụng được (Bài 3).' },
    { id:'tin-q3', topic:'n1', src:'tl', q:'[Câu tự soạn để ôn] Khi tìm tài liệu ôn thi năm 2026 nhưng em mở một bài viết từ năm 2015 có nội dung đã lỗi thời, tiêu chí nào chưa đạt?',
      opts:['A. Tính mới.','B. Tính ẩn danh.','C. Tính lan truyền.','D. Tính giải trí.'], ans:0,
      why:'Thông tin cũ, không còn cập nhật với thời điểm hiện tại là chưa bảo đảm tính mới (Bài 3).' },
    { id:'tin-q4', topic:'n2', src:'tl', q:'[Câu tự soạn để ôn] Hành vi nào sau đây vi phạm pháp luật khi sử dụng Internet?',
      opts:['A. Ghi rõ tên trang web và đường dẫn khi sử dụng hình ảnh minh họa.','B. Kiểm chứng thông tin từ nguồn chính thống trước khi chia sẻ.','C. Đăng tải thông tin cá nhân và ảnh riêng tư của bạn khi chưa xin phép.','D. Sử dụng phần mềm miễn phí hợp pháp hoặc có bản quyền.'], ans:2,
      why:'Đăng tải thông tin cá nhân người khác khi chưa được phép là hành vi xâm phạm thông tin cá nhân (Bài 4).' },
    { id:'tin-q5', topic:'n2', src:'tl', q:'[Câu tự soạn để ôn] Khi lấy hình ảnh từ Internet đưa vào sơ đồ tư duy “Balo học tập Tin học 9”, rubric yêu cầu em làm gì?',
      opts:['A. Không cần ghi gì thêm nếu ảnh đẹp.','B. Ghi đầy đủ nguồn gồm tên trang web và đường dẫn (hoặc ghi “tự vẽ”).','C. Xóa chữ kí tác giả trên ảnh.','D. Chỉ ghi chung chung là “nguồn: Google”.'], ans:1,
      why:'Rubric Hình thức (Mục VI) quy định rõ: có ghi nguồn cho hình ảnh lấy từ Internet (hoặc ghi “tự vẽ”), nguồn ghi đủ tên trang web và đường dẫn.' },
    { id:'tin-q6', topic:'n3', src:'tl', q:'[Câu tự soạn để ôn] Phần mềm mô phỏng có đặc điểm cơ bản nào sau đây?',
      opts:['A. Tái hiện hiện tượng thực tế trên máy tính.','B. Chỉ dùng để soạn thảo văn bản hành chính.','C. Tự động tạo ra bài làm thay cho học sinh.','D. Bắt buộc phải có thí nghiệm thật mới chạy được.'], ans:0,
      why:'Phần mềm mô phỏng tái hiện hiện tượng thực tế trên máy tính (Bài 5).' },
    { id:'tin-q7', topic:'n3', src:'tl', q:'[Câu tự soạn để ôn] Đâu là 4 lợi ích của phần mềm mô phỏng được nêu trong hướng dẫn ôn tập?',
      opts:['A. Thử nhiều lần, an toàn, tiết kiệm, quan sát được hiện tượng khó thấy.','B. Miễn phí hoàn toàn mọi thiết bị, không cần điện, tự làm bài tập.','C. Tăng dung lượng bộ nhớ, làm máy chạy nhanh hơn.','D. Thay thế hoàn toàn sách giáo khoa và giáo viên.'], ans:0,
      why:'4 lợi ích của phần mềm mô phỏng: thử nhiều lần, an toàn, tiết kiệm, quan sát được hiện tượng khó thấy (Bài 5, 6).' },
    { id:'tin-q8', topic:'n3', src:'sgk', q:'[Câu tự soạn để ôn] Trong SGK Tin học 9 (Kết nối tri thức, trang 20–22), phần mềm nào sau đây là ví dụ về phần mềm mô phỏng?',
      opts:['A. Crocodile Physics và phần mềm mô phỏng pha màu (Trycolors / PhET).','B. Chỉ có phần mềm gõ văn bản Notepad.','C. Trình phát nhạc Windows Media Player.','D. Công cụ nén tệp WinRAR.'], ans:0,
      why:'SGK Tin học 9 KNTT trang 20–22 giới thiệu phần mềm mô phỏng pha màu (Trycolors), Crocodile Physics/Chemistry và kho thí nghiệm PhET.' },
    { id:'tin-q9', topic:'n4', src:'tl', q:'[Câu tự soạn để ôn] Để hệ thống hóa toàn bộ kiến thức học kì I theo nhánh, từ khóa, màu sắc và liên kết, công cụ trực quan nào phù hợp nhất?',
      opts:['A. Sơ đồ tư duy.','B. Tệp âm thanh MP3.','C. Văn bản thuần túy không định dạng.','D. Bảng kê hóa đơn.'], ans:0,
      why:'Sơ đồ tư duy là công cụ trực quan giúp hệ thống hóa và liên kết kiến thức theo nhánh và từ khóa (Bài 7, 8).' },
    { id:'tin-q10', topic:'n5', src:'sgk', q:'[Câu tự soạn để ôn] Trong SGK Tin học 9 (Kết nối tri thức, trang 55–57), phần mềm làm video cơ bản tích hợp trên Windows 10 được hướng dẫn thực hành là gì?',
      opts:['A. Video Editor.','B. Paint 2D.','C. Excel.','D. Calculator.'], ans:0,
      why:'Bài 9b SGK Tin học 9 KNTT (trang 55–57) giới thiệu phần mềm Video Editor (cùng một số phần mềm khác như CapCut, OpenShot…).' },
    { id:'tin-q11', topic:'n5', src:'tl', q:'[Câu tự soạn để ôn] Chức năng nào thuộc nhóm chức năng chính của phần mềm làm video?',
      opts:['A. Tạo mới, chỉnh sửa video, thêm hiệu ứng, kết hợp ảnh – video – âm thanh – văn bản, xuất video.','B. Tính thuế và lập hóa đơn bán hàng.','C. Cài đặt hệ điều hành máy tính.','D. Nén ổ đĩa cứng.'], ans:0,
      why:'5 chức năng chính trong hướng dẫn ôn tập: tạo mới, chỉnh sửa video, thêm hiệu ứng, kết hợp ảnh – video – âm thanh – văn bản, xuất video (Bài 9b).' },
    { id:'tin-q12', topic:'n2', src:'tl', q:'[Câu tự soạn để ôn] Quy định đặt tên file nộp bài “Balo học tập Tin học 9” nào sau đây đúng với ví dụ trong hướng dẫn ôn tập?',
      opts:['A. 9A2_NguyenVanAn_BaloTinCK1.pdf','B. BaiTapTinHoc.docx','C. Nguyen Van An lop 9A2.txt','D. Balo_AI_tao_tu_dong.pptx'], ans:0,
      why:'Mục VII quy định tên file theo công thức Lớp_HọVàTên_BaloTinCK1 (định dạng PDF hoặc PNG, JPG), ví dụ 9A2_NguyenVanAn_BaloTinCK1.pdf.' }
  ],

  /* Tình huống HƯ CẤU cho Thám tử tin giả */
  fakeNews: [
    {
      id: 'fn1', author: 'Trang tin Góc Phố 24h (Hư cấu)', time: '2 giờ trước',
      content: 'KHẨN CẤP: Nghe nói từ ngày mai tất cả học sinh cấp THCS phải nộp 500.000đ tiền thẻ thư viện điện tử nếu không sẽ bị khóa tài khoản học tập!! Chia sẻ ngay cho cả lớp biết đi mọi người ơi!!!',
      imgHint: 'Ảnh chụp màn hình mờ, cắt mất tiêu đề, không có tên cơ quan ban hành hay ngày tháng.',
      best: 'verify', // share | verify | ignore
      explain: 'KHÔNG nên chia sẻ ngay! Bài đăng thiếu căn cứ (vi phạm tính chính xác), cắt mất ngày tháng/cơ quan (thiếu tính đầy đủ & tính mới), mang dấu hiệu kích động chia sẻ tin giả (Bài 4). Cần kiểm chứng qua thông báo chính thức của nhà trường hoặc GVCN trước.'
    },
    {
      id: 'fn2', author: 'Cổng Thông tin Khoa học Trẻ (Hư cấu)', time: 'Hôm nay, 08:30',
      content: 'Hướng dẫn ôn tập phần mềm mô phỏng Vật lí trực tuyến PhET (phet.colorado.edu/vi) đã được cập nhật phiên bản tiếng Việt mới nhất năm 2026, kèm hướng dẫn sử dụng miễn phí cho học sinh.',
      imgHint: 'Có dẫn đường dẫn rõ ràng tới trang chính thức phet.colorado.edu/vi và ngày cập nhật 2026.',
      best: 'share',
      explain: 'Đảm bảo cả 4 tiêu chí: có tính mới (cập nhật 2026), tính chính xác (dẫn đúng trang chính thức), tính đầy đủ (nêu rõ nội dung + đường dẫn) và tính sử dụng được (học sinh truy cập thực hành ngay được). Có thể chia sẻ kèm ghi nguồn.'
    },
    {
      id: 'fn3', author: 'Tài khoản Ẩn Danh 999 (Hư cấu)', time: 'Vừa xong',
      content: 'Link tải phần mềm làm video bản Pro bẻ khóa (crack) miễn phí 100%, tắt diệt virus trước khi giải nén nhé các bạn. Kèm ảnh chụp riêng tư của một bạn cùng khối làm ảnh chế.',
      imgHint: 'Đường dẫn rút gọn lạ, chứa ảnh chụp trộm người khác.',
      best: 'ignore',
      explain: 'Vi phạm nghiêm trọng Bài 4: (1) Dùng phần mềm bẻ khóa là vi phạm bản quyền và tiềm ẩn mã độc; (2) Dùng ảnh riêng tư của người khác làm ảnh chế là xâm phạm thông tin cá nhân. Không cài đặt, không chia sẻ — bỏ qua hoặc báo cáo vi phạm.'
    },
    {
      id: 'fn4', author: 'Blog Mẹo Công Nghệ Cũ (Hư cấu)', time: 'Đăng năm 2016',
      content: 'Mẹo dùng phần mềm Flash Player phiên bản 2014 để chạy các bài thí nghiệm mô phỏng trên trình duyệt web.',
      imgHint: 'Bài viết ghi rõ ngày đăng 12/04/2016; Adobe Flash Player đã ngừng hỗ trợ từ lâu.',
      best: 'ignore',
      explain: 'Thông tin vi phạm tiêu chí Tính mới và Tính sử dụng được: Flash Player đã ngừng hỗ trợ trên mọi trình duyệt hiện đại, không áp dụng được cho học tập hiện nay.'
    }
  ],

  /* Rubric 10 điểm nguyên văn Mục VI (trang 3 PDF) */
  rubric: [
    {
      group: '1. Đánh giá về hình thức', max: 4.0,
      items: [
        { id:'r-ht1', auto:'center', pts:0.5, text:'Chủ đề trung tâm có tên đề tài, họ tên, lớp' },
        { id:'r-ht2', auto:'branches5', pts:0.5, text:'Đủ 05 nhánh chính; mỗi nhánh chính có nhánh con' },
        { id:'r-ht3', auto:'links2', pts:0.5, text:'Có ít nhất 02 đường liên kết giữa các nhánh, có ghi chú ngắn vì sao liên quan' },
        { id:'r-ht4', pts:0.5, text:'Viết từ khóa, cụm từ ngắn; không viết đoạn văn' },
        { id:'r-ht5', auto:'branches5', pts:0.5, text:'Mỗi nhánh một màu; chữ rõ, các nhánh không chồng lên nhau' },
        { id:'r-ht6', auto:'icons5', pts:0.5, text:'Mỗi nhánh chính có ít nhất 01 hình ảnh hoặc biểu tượng' },
        { id:'r-ht7', pts:0.25, text:'Hình ảnh, biểu tượng rõ nét, phù hợp với nội dung nhánh' },
        { id:'r-ht8', auto:'source', pts:0.5, text:'Có ghi nguồn cho hình ảnh lấy từ Internet (hoặc ghi "tự vẽ")' },
        { id:'r-ht9', pts:0.25, text:'Nguồn ghi đủ tên trang web và đường dẫn' }
      ]
    },
    {
      group: '2. Đánh giá về nội dung', max: 4.0,
      items: [
        { id:'r-nd1', pts:0.35, text:'Nêu đúng 02 đặc điểm của thông tin số' },
        { id:'r-nd2', pts:0.4, text:'Nêu đủ 04 tiêu chí đánh giá chất lượng thông tin: tính mới, tính chính xác, tính đầy đủ, tính sử dụng được' },
        { id:'r-nd3', pts:0.35, text:'Nêu đúng 02 hành vi vi phạm pháp luật khi sử dụng Internet' },
        { id:'r-nd4', pts:0.35, text:'Nêu đúng 02 việc cần làm để sử dụng Internet đúng quy định' },
        { id:'r-nd5', pts:0.3, text:'Nêu đúng phần mềm mô phỏng là gì' },
        { id:'r-nd6', pts:0.35, text:'Nêu đúng 02 lợi ích của phần mềm mô phỏng' },
        { id:'r-nd7', pts:0.35, text:'Nêu đúng 02 phần mềm mô phỏng ví dụ' },
        { id:'r-nd8', pts:0.35, text:'Nêu 01 điều em đã khám phá khi thực hành mô phỏng' },
        { id:'r-nd9', pts:0.35, text:'Nêu đúng 03 công cụ trực quan (ví dụ: bảng, sơ đồ, biểu đồ, hình ảnh)' },
        { id:'r-nd10', pts:0.25, text:'Nêu đúng 01 phần mềm dùng để tạo các công cụ đó' },
        { id:'r-nd11', pts:0.25, text:'Nêu đúng tên 01 phần mềm làm video' },
        { id:'r-nd12', pts:0.35, text:'Nêu đúng 02 chức năng chính của phần mềm làm video' }
      ]
    },
    {
      group: '3. Phẩm chất, thái độ', max: 2.0,
      items: [
        { id:'r-pc1', pts:0.5, text:'Tự thực hiện sơ đồ, không sao chép bài của bạn' },
        { id:'r-pc2', pts:0.5, text:'Không dùng AI tạo cả sơ đồ; có sử dụng AI để tìm hiểu, kiểm tra kiến thức thì ghi rõ tên công cụ AI ở góc sơ đồ' },
        { id:'r-pc3', auto:'center', pts:0.5, text:'Nộp đúng hạn, đặt tên file đúng quy định (Lớp_HọVàTên_BaloTinCK1)' },
        { id:'r-pc4', pts:0.5, text:'File đúng định dạng (PDF hoặc PNG, JPG), rõ nét, đọc được toàn bộ nội dung' }
      ]
    }
  ],

  games: {
    sort: [
      {
        id:'tin-s1', title:'Hành vi vi phạm ↔ Hành vi đúng pháp luật (Bài 4)', hint:'Sử dụng Internet an toàn, hợp pháp',
        buckets:['Hành vi vi phạm','Hành vi đúng quy định'],
        items:[
          ['Tải phim, phần mềm lậu (bẻ khóa)',0],
          ['Đăng ảnh riêng tư của bạn khi chưa xin phép',0],
          ['Chia sẻ tin giật gân chưa kiểm chứng',0],
          ['Lấy ảnh trên mạng không ghi nguồn',0],
          ['Ghi nguồn đầy đủ tên trang web và đường dẫn',1],
          ['Kiểm chứng thông tin trước khi chia sẻ',1],
          ['Dùng phần mềm có bản quyền hoặc miễn phí hợp pháp',1]
        ]
      },
      {
        id:'tin-s2', title:'Tình huống ↔ Tiêu chí chất lượng bị vi phạm', hint:'4 tiêu chí đánh giá chất lượng thông tin (Bài 3)',
        buckets:['Tính mới','Tính chính xác','Tính đầy đủ','Tính sử dụng được'],
        items:[
          ['Dùng số liệu dân số năm 2010 cho báo cáo năm 2026',0],
          ['Bài đăng bịa đặt tin đồn sai sự thật',1],
          ['Biểu đồ thiếu chú giải và đơn vị đo nên không hiểu hết',2],
          ['Tệp tài liệu bị lỗi font, không mở đọc được',3]
        ]
      },
      {
        id:'tin-s3', title:'Loại dữ liệu ↔ Công cụ trực quan phù hợp', hint:'Bài 7, 8 — Trình bày thông tin',
        buckets:['Bảng / Biểu đồ','Sơ đồ','Sơ đồ tư duy'],
        items:[
          ['So sánh doanh số bán hàng qua các năm',0],
          ['Tổng hợp điểm thi của 40 học sinh theo môn',0],
          ['Mô tả các bước tuần tự của một quy trình',1],
          ['Hệ thống hóa 5 nhánh kiến thức học kì I bằng từ khóa',2]
        ]
      }
    ],
    order: [
      {
        id:'tin-o1', title:'Quy trình làm video (Bài 9b)',
        items:[
          'Tạo dự án mới trong phần mềm làm video',
          'Nhập ảnh, video, âm thanh vào thư viện tư liệu',
          'Đưa dữ liệu lên bản dựng (timeline) để cắt ghép, sắp xếp',
          'Thêm hiệu ứng, văn bản, nhạc nền',
          'Xem trước và xuất video ra định dạng MP4'
        ]
      },
      {
        id:'tin-o2', title:'6 bước hoàn thiện sản phẩm “Balo học tập Tin học 9”',
        items:[
          'Ôn Nhánh 1, 2 (Thông tin số & Pháp luật Internet)',
          'Ôn Nhánh 3 (Phần mềm mô phỏng & 1 điều khám phá)',
          'Ôn Nhánh 4, 5 (Công cụ trực quan & Phần mềm làm video)',
          'Tìm ít nhất 02 đường liên kết giữa các nhánh có ghi chú',
          'Vẽ sơ đồ tư duy (ghi họ tên, lớp, nguồn ảnh, tên AI nếu dùng)',
          'Tự kiểm tra theo bảng tiêu chí 10 điểm và xuất PDF/PNG đúng tên file'
        ]
      }
    ],
    quiz: [
      { q:'Thông tin số có đặc điểm nào sau đây?', opts:['Khó xóa bỏ hoàn toàn','Không thể chia sẻ rộng','Chỉ thu thập được rất chậm','Không xử lí được bằng máy tính'], a:0 },
      { q:'4 tiêu chí đánh giá chất lượng thông tin gồm: tính mới, tính chính xác, tính đầy đủ và:', opts:['Tính sử dụng được','Tính giải trí','Tính ẩn danh','Tính hài hước'], a:0 },
      { q:'Lợi ích của phần mềm mô phỏng là:', opts:['Thử nhiều lần, an toàn, tiết kiệm, quan sát hiện tượng khó thấy','Tự làm bài thi thay học sinh','Không cần máy tính','Tăng tiền điện'], a:0 },
      { q:'Trong SGK KNTT Tin 9 (Bài 9b), phần mềm làm video sẵn trên Windows 10 là:', opts:['Video Editor','Notepad','Paint','WordPad'], a:0 },
      { q:'Sơ đồ tư duy “Balo học tập Tin học 9” cần có tối thiểu bao nhiêu đường liên kết có ghi chú giữa các nhánh?', opts:['02 đường liên kết','0 đường liên kết','10 đường liên kết','Chỉ cần 1 gạch nối không chữ'], a:0 },
      { q:'Cách đặt tên file nộp bài đúng quy định là:', opts:['Lớp_HọVàTên_BaloTinCK1','BaiLamTinHoc','HocSinhLop9','TenBatKy123'], a:0 }
    ]
  }
};
})();
