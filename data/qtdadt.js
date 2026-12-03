/* =====================================================================
   QTDADT — Quản trị dự án đầu tư · Trường Đại học Duy Tân
   Nguồn: "ÔN TẬP CÂU HỎI LÝ THUYẾT" (15 câu). Nội dung giữ NGUYÊN VĂN tài liệu;
   chỉ sửa 2 lỗi gõ hiển nhiên ("Vận thành thử" → "Vận hành thử", "du tính" → "dự tính")
   và tách 1 gạch đầu dòng bị dính dòng ở Câu 2. Bảng "Phân biệt Đầu tư và Dự án đầu tư"
   (Câu 2) được chép lại từ hình trong tài liệu.

   Cú pháp:  [[...]] = từ khóa bị che (bấm để hiện) trong chế độ tự kiểm tra.
   Khối nội dung (blocks):
     {h:'Tiêu đề'} · {h3:'Tiêu đề phụ'} · {p:'đoạn'} · {ul:[mục | {t:'mục', sub:[...]}]}
     {table:{head:[...], rows:[[ô | [mục,...]], ...]}} · {flow:[{k,t,items}]}
     {kv:[[nhãn, nội dung],...]} · {timeline:[{y,t}]} · {note:'...'} · {sum:{title, ul}}
   ideas (chấm bài viết): mỗi ý = {t:'ý', k:['a|b', 'c']} — khớp khi MỌI nhóm trong k
   có ít nhất một phương án xuất hiện trong bài (so khớp không dấu, không phân biệt hoa thường).
   ===================================================================== */
window.QTDADT = {
  meta: {
    code: 'QTDADT',
    name: 'Quản trị dự án đầu tư',
    school: 'Trường Đại học Duy Tân',
    source: 'ÔN TẬP CÂU HỎI LÝ THUYẾT',
    total: 15
  },

  /* Từ viết tắt dùng trong tài liệu */
  abbr: [
    ['DA', 'Dự án'], ['DADT', 'Dự án đầu tư'], ['SPDA', 'Sản phẩm dự án'],
    ['sp / SP', 'Sản phẩm'], ['MMTB', 'Máy móc thiết bị'], ['NVL', 'Nguyên vật liệu'],
    ['LN', 'Lợi nhuận'], ['KT-XH', 'Kinh tế – xã hội'], ['DN', 'Doanh nghiệp'],
    ['KH', 'Khách hàng'], ['CN', 'Công nghệ'], ['CSTK', 'Công suất thiết kế'],
    ['NPV', 'Giá trị hiện tại ròng'], ['IRR', 'Tỷ lệ lợi nhuận nội bộ'], ['B/C', 'Tỷ lệ lợi ích / chi phí']
  ],

  topics: [
    { key: 'tq', name: 'Tổng quan đầu tư & dự án', color: '#0651A0' },
    { key: 'tt', name: 'Thị trường & nhu cầu', color: '#008DDE' },
    { key: 'kt', name: 'Kỹ thuật – công nghệ – công suất', color: '#53B848' },
    { key: 'tc', name: 'Tổ chức & hiệu quả tài chính', color: '#F37124' },
    { key: 'th', name: 'Vai trò & tình huống thực tế', color: '#7A4FD8' }
  ],

  questions: [
    /* ---------------- CÂU 1 ---------------- */
    {
      n: 1, topic: 'tq', short: 'Đầu tư: khái niệm, đặc điểm, phân loại',
      q: 'Đầu tư là gì? Những quan điểm và đặc trưng của hoạt động đầu tư? Phân loại các hoạt động đầu tư?',
      frame: ['Khái niệm', '4 đặc điểm', '8 loại hình đầu tư'],
      blocks: [
        { h: 'Khái niệm' },
        { p: 'Đầu tư là hoạt động sử dụng [[tiền, tài nguyên]] để [[kinh doanh]] một [[thời gian tương đối dài]] nhằm thu về [[lợi nhuận và lợi ích KT-XH]].' },
        { h: 'Đặc điểm' },
        { ul: ['Phải có [[vốn]].', 'Thời gian [[khoảng 2 năm trở lên]].', '[[Lợi ích tài chính và lợi ích kinh tế]].', 'Phạm vi nghiên cứu là [[đầu tư kinh doanh]].'] },
        { h: 'Phân loại' },
        { ul: ['Đầu tư [[trực tiếp]]', 'Đầu tư [[gián tiếp]]', 'Đầu tư [[trong nước]]', 'Đầu tư [[nước ngoài tại Việt Nam]]', 'Đầu tư [[ra nước ngoài]]', 'Đầu tư [[mới]]', 'Đầu tư [[theo chiều sâu]]', 'Đầu tư [[phát triển]]'] }
      ],
      ideas: [
        { t: 'Khái niệm: dùng tiền, tài nguyên để kinh doanh', k: ['tien|tai nguyen|von', 'kinh doanh'] },
        { t: 'Khái niệm: thu về lợi nhuận và lợi ích KT-XH', k: ['loi nhuan|ln'] },
        { t: 'Đặc điểm: phải có vốn', k: ['co von|phai co von|can von'] },
        { t: 'Đặc điểm: thời gian khoảng 2 năm trở lên', k: ['2 nam|hai nam'] },
        { t: 'Đặc điểm: lợi ích tài chính và lợi ích kinh tế', k: ['loi ich tai chinh|tai chinh', 'loi ich kinh te|kinh te'] },
        { t: 'Đặc điểm: phạm vi là đầu tư kinh doanh', k: ['dau tu kinh doanh'] },
        { t: 'Đầu tư trực tiếp', k: ['truc tiep'] },
        { t: 'Đầu tư gián tiếp', k: ['gian tiep'] },
        { t: 'Đầu tư trong nước', k: ['trong nuoc'] },
        { t: 'Đầu tư nước ngoài tại Việt Nam', k: ['nuoc ngoai tai viet nam|nuoc ngoai tai vn|nuoc ngoai vao viet nam|nuoc ngoai vao vn'] },
        { t: 'Đầu tư ra nước ngoài', k: ['ra nuoc ngoai'] },
        { t: 'Đầu tư mới', k: ['dau tu moi'] },
        { t: 'Đầu tư theo chiều sâu', k: ['chieu sau'] },
        { t: 'Đầu tư phát triển', k: ['dau tu phat trien'] }
      ]
    },

    /* ---------------- CÂU 2 ---------------- */
    {
      n: 2, topic: 'tq', short: 'Dự án đầu tư: khái niệm, phân biệt, vai trò',
      q: 'Dự án đầu tư là gì? Phân biệt giữa đầu tư và dự án đầu tư? Nêu vai trò của dự án đầu tư đối với các đối tượng liên quan trong quá trình đầu tư?',
      frame: ['3 góc nhìn khái niệm', 'Bảng phân biệt 6 tiêu chí', 'Vai trò với 3 đối tượng'],
      blocks: [
        { h: 'Dự án đầu tư là gì?' },
        { ul: [
          'Xét về mặt hình thức: là [[tập hồ sơ tài liệu]]',
          'Trên góc độ quản lý: là [[công cụ]]',
          'Về mặt nội dung: [[hành động liên quan]], [[kế hoạch]], [[mục tiêu đã xác định]] bằng [[kết quả cụ thể]] ([[time, nguồn lực cố định]])'
        ] },
        { h: 'Phân biệt Đầu tư và Dự án đầu tư' },
        { table: {
          head: ['Đặc điểm', 'Đầu tư', 'Dự án đầu tư'],
          rows: [
            ['Bản chất', '[[Quá trình]]', '[[Sản phẩm]]'],
            ['Mục đích', '[[Thu LN, tạo ra giá trị, phát triển kinh tế - xã hội]]', '[[Thực hiện mục tiêu đầu tư cụ thể]]'],
            ['Hình thức', '[[Nhiều hình thức khác nhau]]', '[[Tập hợp các hoạt động đầu tư]]'],
            ['Thời gian', '[[Không xác định]]', '[[Trong thời gian cố định]]'],
            ['Vốn đầu tư', '[[Không xác định]]', '[[Cụ thể]]'],
            ['Kết quả', '[[Có hoặc không]]', '[[Có kết quả đầu ra cụ thể]]']
          ]
        } },
        { h: 'Vai trò' },
        { h3: 'Đối với nhà đầu tư' },
        { ul: [
          'Là [[căn cứ quan trọng nhất]] để xem có nên đầu tư không, [[soạn thảo hợp đồng]] và [[giải quyết tranh chấp]]',
          'Là phương tiện để [[thuyết phục các tổ chức tài chính tài trợ vốn]]',
          'Là cơ sở để [[xây dựng kế hoạch đầu tư, theo dõi và kiểm tra]] (quá trình thực hiện DA)',
          'Là công cụ để [[tìm kiếm đối tác liên doanh]], [[xác định cơ hội đầu tư]] nhằm [[giảm thiểu rủi ro và chi phí cơ hội]]'
        ] },
        { h3: 'Đối với nhà nước' },
        { p: 'Là tài liệu để [[xét duyệt cấp giấy phép]] và [[căn cứ pháp lý]] để xem xét, giải quyết khi có tranh chấp' },
        { h3: 'Đối với tổ chức tài trợ vốn' },
        { p: 'Để [[xem xét tính khả thi của dự án]] để quyết định tài trợ, [[tài trợ đến mức độ nào]] để đảm bảo [[rủi ro ít nhất]]' }
      ],
      ideas: [
        { t: 'Hình thức: tập hồ sơ tài liệu', k: ['ho so'] },
        { t: 'Góc độ quản lý: là công cụ', k: ['cong cu'] },
        { t: 'Nội dung: kế hoạch, mục tiêu, kết quả cụ thể', k: ['ke hoach|muc tieu', 'ket qua cu the|ket qua'] },
        { t: 'Bản chất: đầu tư là quá trình – DADT là sản phẩm', k: ['qua trinh', 'san pham'] },
        { t: 'Mục đích: LN, giá trị, phát triển KT-XH – mục tiêu cụ thể', k: ['muc tieu dau tu cu the|muc tieu cu the'] },
        { t: 'Hình thức: nhiều hình thức – tập hợp các hoạt động đầu tư', k: ['nhieu hinh thuc|tap hop cac hoat dong'] },
        { t: 'Thời gian: không xác định – thời gian cố định', k: ['khong xac dinh', 'co dinh'] },
        { t: 'Vốn đầu tư: không xác định – cụ thể', k: ['von'] },
        { t: 'Kết quả: có hoặc không – kết quả đầu ra cụ thể', k: ['co hoac khong|dau ra'] },
        { t: 'Nhà đầu tư: căn cứ quyết định đầu tư, soạn HĐ, giải quyết tranh chấp', k: ['nha dau tu|ndt', 'co nen dau tu|can cu|hop dong|tranh chap'] },
        { t: 'Nhà đầu tư: thuyết phục tổ chức tài chính tài trợ vốn', k: ['thuyet phuc'] },
        { t: 'Nhà đầu tư: xây dựng kế hoạch, theo dõi, kiểm tra', k: ['theo doi|kiem tra'] },
        { t: 'Nhà đầu tư: tìm đối tác liên doanh, giảm rủi ro', k: ['doi tac|lien doanh'] },
        { t: 'Nhà nước: xét duyệt cấp giấy phép, căn cứ pháp lý', k: ['nha nuoc', 'giay phep|phap ly'] },
        { t: 'Tổ chức tài trợ vốn: xem tính khả thi, mức tài trợ', k: ['tai tro', 'kha thi|muc do'] }
      ]
    },

    /* ---------------- CÂU 3 ---------------- */
    {
      n: 3, topic: 'tq', short: 'Các giai đoạn quản trị dự án đầu tư',
      q: 'Trình bày các giai đoạn trong quá trình quản trị dự án đầu tư? Nêu đặc điểm các giai đoạn đó?',
      frame: ['3 giai đoạn', 'Các công việc từng giai đoạn', '3 đặc điểm'],
      blocks: [
        { flow: [
          { k: 'Giai đoạn 1', t: '[[Tiền đầu tư]]', items: ['Nghiên cứu [[cơ hội]]', 'Nghiên cứu [[tiền khả thi]]', 'Nghiên cứu [[khả thi]]', '[[Thẩm định]] và [[quyết định đầu tư]]'] },
          { k: 'Giai đoạn 2', t: '[[Thực hiện đầu tư]]', items: ['[[Đàm phán ký kết hợp đồng]]', '[[Thiết kế và xây dựng công trình]]', '[[Lắp đặt và điều chỉnh MMTB]]', '[[Vận hành thử, nghiệm thu]]'] },
          { k: 'Giai đoạn 3', t: '[[Vận hành khai thác dự án]]', items: [] }
        ] },
        { h: 'Đặc điểm' },
        { ul: [
          '[[Triển khai ý đồ đầu tư ban đầu]] → [[đường lối đầu tư cụ thể]] → [[đánh giá xác nhận cơ hội đầu tư]].',
          '[[Quan trọng nhất]], giai đoạn này [[hình thành nên dự án]].',
          '[[Quyết định hiệu quả]] mà việc đầu tư mang lại.'
        ] }
      ],
      ideas: [
        { t: 'Giai đoạn 1: Tiền đầu tư', k: ['tien dau tu'] },
        { t: 'Giai đoạn 2: Thực hiện đầu tư', k: ['thuc hien dau tu'] },
        { t: 'Giai đoạn 3: Vận hành khai thác dự án', k: ['van hanh khai thac|khai thac du an'] },
        { t: 'Nghiên cứu cơ hội', k: ['nghien cuu co hoi|co hoi'] },
        { t: 'Nghiên cứu tiền khả thi', k: ['tien kha thi'] },
        { t: 'Nghiên cứu khả thi', k: ['kha thi'] },
        { t: 'Thẩm định và quyết định đầu tư', k: ['tham dinh'] },
        { t: 'Đàm phán ký kết hợp đồng', k: ['dam phan|ky ket'] },
        { t: 'Thiết kế và xây dựng công trình', k: ['thiet ke|xay dung cong trinh'] },
        { t: 'Lắp đặt và điều chỉnh MMTB', k: ['lap dat'] },
        { t: 'Vận hành thử, nghiệm thu', k: ['van hanh thu|nghiem thu'] },
        { t: 'Đặc điểm: ý đồ → đường lối → xác nhận cơ hội đầu tư', k: ['y do|duong loi'] },
        { t: 'Đặc điểm: quan trọng nhất, hình thành nên dự án', k: ['quan trong nhat|hinh thanh'] },
        { t: 'Đặc điểm: quyết định hiệu quả đầu tư', k: ['quyet dinh hieu qua|hieu qua'] }
      ]
    },

    /* ---------------- CÂU 4 ---------------- */
    {
      n: 4, topic: 'tt', short: 'Nghiên cứu thị trường: mục đích & nội dung',
      q: 'Mục đích cơ bản của việc nghiên cứu thị trường trong dự án đầu tư? Nêu những nội dung cơ bản của việc nghiên cứu thị trường trong dự án đầu tư?',
      frame: ['Đánh giá nhu cầu sản phẩm', 'Nhân tố tác động đến khả năng thâm nhập', 'Đối thủ & sản phẩm thay thế'],
      blocks: [
        { ul: [
          '[[Đánh giá nhu cầu về sản phẩm dự án]]: Đánh giá tình hình [[cung – cầu]] các sản phẩm và dịch vụ mà dự án dự tính cung cấp trên thị trường ở [[thời điểm hiện tại]], đồng thời dự tính [[tiềm năng phát triển của thị trường trong tương lai]].',
          '[[Nghiên cứu tình hình cạnh tranh]]: Xác định các [[nhân tố kinh tế và phi kinh tế]] cùng với chiều hướng tác động của chúng đến [[khả năng thâm nhập thị trường]] đối với sản phẩm của dự án.',
          '[[Nghiên cứu tình hình cạnh tranh]]: Nghiên cứu về [[đối thủ]], [[sản phẩm tương đồng, thay thế]], hiện có hoặc có thể xuất hiện.'
        ] }
      ],
      ideas: [
        { t: 'Đánh giá nhu cầu về sản phẩm dự án', k: ['nhu cau'] },
        { t: 'Tình hình cung – cầu hiện tại', k: ['cung', 'cau'] },
        { t: 'Tiềm năng phát triển thị trường tương lai', k: ['tuong lai|tiem nang'] },
        { t: 'Nhân tố kinh tế và phi kinh tế', k: ['phi kinh te'] },
        { t: 'Khả năng thâm nhập thị trường', k: ['tham nhap'] },
        { t: 'Nghiên cứu tình hình cạnh tranh', k: ['canh tranh'] },
        { t: 'Đối thủ, sản phẩm tương đồng, thay thế', k: ['doi thu|thay the|tuong dong'] }
      ]
    },

    /* ---------------- CÂU 5 ---------------- */
    {
      n: 5, topic: 'tt', short: 'Nghiên cứu tình hình cạnh tranh',
      q: 'Nghiên cứu tình hình cạnh tranh nhằm mục đích gì? Việc nghiên cứu này bao gồm những nội dung nào?',
      frame: ['3 nội dung', '3 mục đích'],
      blocks: [
        { table: {
          head: ['NỘI DUNG', 'MỤC ĐÍCH'],
          rows: [[
            ['Xác định [[khả năng chiếm lĩnh thị trường]].', 'Dự đoán [[vị thế cạnh tranh]].', 'Nghiên cứu [[đối thủ]].'],
            ['Hiểu rõ [[thị trường]].', 'Xác định [[vị thế cạnh tranh]].', 'Đưa ra các [[quyết định chiến lược]].']
          ]]
        } }
      ],
      ideas: [
        { t: 'Nội dung: xác định khả năng chiếm lĩnh thị trường', k: ['chiem linh'] },
        { t: 'Nội dung: dự đoán vị thế cạnh tranh', k: ['du doan'] },
        { t: 'Nội dung: nghiên cứu đối thủ', k: ['doi thu'] },
        { t: 'Mục đích: hiểu rõ thị trường', k: ['hieu ro'] },
        { t: 'Mục đích: xác định vị thế cạnh tranh', k: ['vi the'] },
        { t: 'Mục đích: đưa ra quyết định chiến lược', k: ['chien luoc'] }
      ]
    },

    /* ---------------- CÂU 6 ---------------- */
    {
      n: 6, topic: 'tt', short: 'Kỹ thuật dự báo nhu cầu thị trường',
      q: 'Nêu các kỹ thuật cơ bản để dự báo nhu cầu thị trường trong thực hiện dự án đầu tư? Mục đích của việc dự báo nhu cầu thị trường là gì?',
      frame: ['5 kỹ thuật dự báo', '1 mục đích'],
      blocks: [
        { h: 'Các kỹ thuật' },
        { ul: ['Phương pháp [[bình quân số học]].', 'Phương pháp [[dự báo tỷ lệ]].', 'Phương pháp [[ngoại suy theo hàm tuyến tính]].', 'Dự báo theo [[hàm đa thức bậc hai]].', 'Dự báo bằng [[phương pháp chuyên gia]].'] },
        { h: 'Mục đích' },
        { ul: ['Thể hiện khả năng SPDA [[có thể hay không thể thâm nhập vào thị trường]]'] }
      ],
      ideas: [
        { t: 'Bình quân số học', k: ['binh quan'] },
        { t: 'Dự báo tỷ lệ', k: ['ty le'] },
        { t: 'Ngoại suy theo hàm tuyến tính', k: ['tuyen tinh|ngoai suy'] },
        { t: 'Hàm đa thức bậc hai', k: ['bac hai|bac 2|da thuc'] },
        { t: 'Phương pháp chuyên gia', k: ['chuyen gia'] },
        { t: 'Mục đích: SPDA có thâm nhập được thị trường không', k: ['tham nhap'] }
      ]
    },

    /* ---------------- CÂU 7 ---------------- */
    {
      n: 7, topic: 'kt', short: 'Lựa chọn công nghệ: mục đích, nội dung, nhân tố',
      q: 'Nêu mục đích và nội dung các bước công việc trong việc lựa chọn công nghệ thực hiện dự án đầu tư? Những nhân tố nào mà nhà đầu tư cần quan tâm khi tiến hành lựa chọn kỹ thuật và phương pháp lựa chọn công nghệ cho dự án?',
      frame: ['7 mục đích', '6 nội dung', '6 nhân tố', '2 phương pháp'],
      blocks: [
        { h: 'Mục đích' },
        { ul: [
          'Làm rõ [[bản chất của công nghệ và kĩ thuật sản xuất]]',
          'Yêu cầu [[tay nghề]] đối với người sử dụng cũng như những [[điều kiện cần thiết]] mà bên sử dụng phải có để [[tiếp nhận kĩ thuật]]',
          'Yêu cầu về [[nguyên vật liệu và năng lượng]] sử dụng nếu áp dụng công nghệ đó vào sản xuất.',
          'Đánh giá khả năng có thể [[chuyển sang sản xuất các loại sản phẩm khác]] một cách hiệu quả nếu vì một lí do nào đó dự án không thể tiếp tục sản xuất các sản phẩm theo dự định ban đầu',
          'Phân tích đánh giá khả năng [[tiếp cận với các nhà cung cấp máy móc, thiết bị, kỹ thuật]] nếu như nó được lựa chọn.',
          'Dự kiến những [[rủi ro]] có thể xảy ra hoặc các [[khó khăn]] có thể có trong việc lựa chọn nguồn thức cung cấp và vấn đề [[quyền sở hữu công nghiệp]] liên quan đến công nghệ đã chọn hoặc dạng công nghệ và phương pháp có thể xảy ra hay sẽ sử dụng vào việc lựa chọn.',
          'Dự kiến khả năng có thể [[cải tiến phương pháp công nghệ]] lựa chọn đối với tất cả các phương án công nghệ và các phương án sản xuất được đưa ra xem xét.'
        ] },
        { sum: { title: 'Tóm tắt', ul: [
          'Làm rõ [[bản chất công nghệ và kỹ thuật sản xuất]]',
          'Yêu cầu về [[tay nghề]] và [[điều kiện tiếp nhận kỹ thuật]]',
          'Nhu cầu về [[nguyên liệu và năng lượng]]',
          'Khả năng [[chuyển đổi sản xuất]] khi cần thiết',
          'Khả năng [[tiếp cận máy móc, thiết bị, kỹ thuật]]',
          'Những [[rủi ro và khó khăn]] liên quan đến công nghệ',
          'Khả năng [[cải tiến và nâng cấp công nghệ]]'
        ] } },
        { h: 'Nội dung' },
        { ul: [
          'Lựa chọn [[công nghệ sản xuất và phương pháp sản xuất]]',
          'Lựa chọn [[công suất thiết kế và công suất hoạt động]] của dự án',
          'Xây dựng [[chương trình cung cấp nguyên vật liệu]] cho dự án',
          'Đảm bảo [[cơ sở hạ tầng]] phục vụ cho dự án',
          'Lựa chọn [[địa điểm]] thực hiện dự án',
          'Xây dựng [[nhà xưởng]]'
        ] },
        { kv: [
          ['Những nhân tố', '[[Công suất]], [[chất lượng]], [[vận hành]], [[hỗ trợ kỹ thuật]], [[điều kiện môi trường]], [[giá công nghệ]]'],
          ['Phương pháp', '[[Trọng số]], [[phân tích cân bằng sản lượng chi phí]]']
        ] }
      ],
      ideas: [
        { t: 'Mục đích: làm rõ bản chất công nghệ, kỹ thuật SX', k: ['ban chat'] },
        { t: 'Mục đích: tay nghề, điều kiện tiếp nhận kỹ thuật', k: ['tay nghe|tiep nhan'] },
        { t: 'Mục đích: nguyên vật liệu và năng lượng', k: ['nang luong'] },
        { t: 'Mục đích: khả năng chuyển đổi sản xuất', k: ['chuyen doi|chuyen sang'] },
        { t: 'Mục đích: tiếp cận nhà cung cấp MMTB, kỹ thuật', k: ['tiep can|nha cung cap'] },
        { t: 'Mục đích: rủi ro, khó khăn, quyền sở hữu công nghiệp', k: ['rui ro|kho khan|so huu'] },
        { t: 'Mục đích: cải tiến, nâng cấp công nghệ', k: ['cai tien|nang cap'] },
        { t: 'Nội dung: chọn công nghệ & phương pháp sản xuất', k: ['phuong phap san xuat|cong nghe san xuat'] },
        { t: 'Nội dung: chọn công suất thiết kế & hoạt động', k: ['cong suat'] },
        { t: 'Nội dung: chương trình cung cấp NVL', k: ['nguyen vat lieu|nvl'] },
        { t: 'Nội dung: cơ sở hạ tầng', k: ['ha tang'] },
        { t: 'Nội dung: địa điểm thực hiện dự án', k: ['dia diem'] },
        { t: 'Nội dung: xây dựng nhà xưởng', k: ['nha xuong'] },
        { t: 'Nhân tố: công suất, chất lượng, vận hành, hỗ trợ KT, môi trường, giá CN', k: ['chat luong', 'moi truong|gia cong nghe|ho tro ky thuat'] },
        { t: 'Phương pháp: trọng số, cân bằng sản lượng chi phí', k: ['trong so|can bang'] }
      ]
    },

    /* ---------------- CÂU 8 ---------------- */
    {
      n: 8, topic: 'tc', short: 'Mô hình tổ chức quản lý dự án',
      q: 'Nêu các mô hình tổ chức quản lý thông dụng được sử dụng trong việc thực hiện dự án đầu tư? Phân tích ưu và nhược điểm của các mô hình đó?',
      frame: ['3 mô hình', 'Ưu điểm từng mô hình', 'Nhược điểm từng mô hình'],
      blocks: [
        { table: {
          head: ['CÁC MÔ HÌNH', 'ƯU ĐIỂM', 'NHƯỢC ĐIỂM'],
          rows: [
            ['Dạng [[chức năng]]',
              ['Linh hoạt trong việc [[huy động và sử dụng nhân lực]]', 'Tính [[chuyên nghiệp cao]]'],
              ['[[Khó điều hành]]', 'Tổ chức [[lỏng lẻo]], môi trường [[bất ổn]]', 'Các hoạt động DA [[không nhận được sự ưu tiên cần thiết]]']],
            ['Dạng [[dự án]]',
              ['Đội ngũ [[ổn định]], tổ chức theo yêu cầu khách hàng [[phản ứng nhanh]]', 'Nhà quản lý có [[đầy đủ quyền lực]] đối với DA, [[dễ điều hành]]', 'Các thành viên chịu sự [[điều hành trực tiếp của giám đốc dự án]]', 'Nhà quản lý có thể [[thuê chuyên gia giỏi bên ngoài]]'],
              ['[[Lãng phí nhân lực]]']],
            ['Dạng [[ma trận]]',
              ['Trao quyền cho trưởng DA thực hiện DA đúng [[y/cầu kỹ thuật, tiến độ, ngân sách]]', 'Tài năng chuyên môn được [[phân cho nhiều DA khác nhau]]', 'Kết thúc DA, các nhà chuyên môn lại [[trở về các phòng chức năng]]', 'Tổ chức theo yêu cầu khách hàng [[phản ứng nhanh]]'],
              ['Quyền & trách nhiệm [[phức tạp]], có thể gây [[trùng chéo, mâu thuẫn, trái ngược nhau]]', 'Vi phạm [[chế độ một thủ trưởng]]']]
          ]
        } }
      ],
      ideas: [
        { t: 'Mô hình dạng chức năng', k: ['chuc nang'] },
        { t: 'Mô hình dạng dự án', k: ['dang du an|mo hinh du an'] },
        { t: 'Mô hình dạng ma trận', k: ['ma tran'] },
        { t: 'Chức năng – ưu: linh hoạt nhân lực, chuyên nghiệp cao', k: ['linh hoat|chuyen nghiep'] },
        { t: 'Chức năng – nhược: khó điều hành, lỏng lẻo, DA không được ưu tiên', k: ['kho dieu hanh|long leo|uu tien'] },
        { t: 'Dự án – ưu: đầy đủ quyền lực, dễ điều hành, thuê chuyên gia', k: ['quyen luc|thue chuyen gia|on dinh'] },
        { t: 'Dự án – nhược: lãng phí nhân lực', k: ['lang phi'] },
        { t: 'Ma trận – ưu: trao quyền trưởng DA, chuyên môn dùng cho nhiều DA', k: ['trao quyen|phong chuc nang|nhieu da|nhieu du an'] },
        { t: 'Ma trận – nhược: quyền & trách nhiệm phức tạp, chồng chéo', k: ['phuc tap|trung cheo|chong cheo|mau thuan'] },
        { t: 'Ma trận – nhược: vi phạm chế độ một thủ trưởng', k: ['thu truong'] }
      ]
    },

    /* ---------------- CÂU 9 ---------------- */
    {
      n: 9, topic: 'th', short: 'Vì sao cần đầu tư + dự án thất bại PVTex',
      q: 'Vì sao muốn phát triển kinh tế xã hội của đất nước thì cần phải tiến hành đầu tư? Hãy nêu tên một dự án đầu tư bị thất bại mà em biết? Cho biết năm đầu tư, năm kết thúc dự án? Diễn biến đầu tư và phân tích nguyên nhân thất bại?',
      frame: ['3 lý do cần đầu tư', 'Ví dụ: PVTex Đình Vũ', 'Diễn biến 2008 → 2015', '5 nguyên nhân thất bại'],
      blocks: [
        { h: 'Vì sao phải đầu tư?' },
        { p: 'Muốn phát triển kinh tế xã hội của đất nước thì cần phải tiến hành đầu tư vì:' },
        { ul: [
          '[[Chuyển dịch cơ cấu kinh tế]]: Đầu tư giúp hình thành các [[ngành công nghiệp, dịch vụ mới]]; [[giảm phụ thuộc nông nghiệp]]; thúc đẩy [[hiện đại hoá nền kinh tế]].',
          '[[Tăng trưởng kinh tế]]: Đầu tư làm tăng [[vốn cố định]], [[mở rộng sản xuất]], [[đổi mới công nghệ]] → tạo ra [[năng lực sản xuất mới]], đóng góp trực tiếp vào [[tăng GDP]].',
          '[[Cải thiện đời sống nhân dân]]: Đầu tư vào [[hạ tầng, giáo dục, y tế, phúc lợi]]… giúp nâng cao chất lượng sống và tạo [[công ăn việc làm, thu nhập]] cho người dân.'
        ] },
        { h: 'DADT thất bại' },
        { p: 'Ví dụ dự án đầu tư thất bại: Nhà máy xơ sợi Đình Vũ (PVTex)' },
        { kv: [
          ['Tên dự án', '[[Nhà máy sản xuất xơ sợi Polyester Đình Vũ (PVTex)]]'],
          ['Năm đầu tư', '[[2008]]'],
          ['Năm kết thúc', '[[2015]]']
        ] },
        { h3: 'Diễn biến đầu tư' },
        { timeline: [
          { y: '2008', t: 'Dự án được khởi công vào năm 2008 với tổng mức đầu tư [[hơn 7.000 tỷ đồng]] do [[Công ty CP Xơ sợi Dầu khí thuộc Tập đoàn Dầu khí Việt Nam]] làm chủ đầu tư. Mục tiêu [[sản xuất xơ sợi tổng hợp trong nước, giảm nhập khẩu]] và hình thành [[ngành công nghiệp phụ trợ cho dệt may]].' },
          { y: '2014', t: 'Sau nhiều năm xây dựng, dự án hoàn thành và bắt đầu vận hành vào năm 2014. Tuy nhiên, ngay từ khi chạy thử, nhà máy đã cho thấy [[hiệu quả thấp, vận hành không ổn định]], [[sản phẩm khó tiêu thụ]] và [[chi phí sản xuất cao hơn giá thị trường]].' },
          { y: '2015', t: 'Do [[thua lỗ kéo dài và không cạnh tranh được]], đến năm 2015, nhà máy chính thức [[dừng hoạt động hoàn toàn]], trở thành một trong những dự án thua lỗ lớn của ngành Công Thương, với mức lỗ lũy kế [[hơn 1.000 tỷ đồng]].' }
        ] },
        { h3: 'Nguyên nhân thất bại' },
        { ul: [
          '[[Công nghệ và thiết bị lạc hậu]]: Dây chuyền sản xuất không ổn định, chất lượng xơ sợi thấp → sản phẩm khó cạnh tranh với hàng nhập khẩu.',
          '[[Quản trị yếu kém]]: Ban quản lý và đội ngũ vận hành thiếu kinh nghiệm, nhiều hạng mục triển khai không đồng bộ.',
          '[[Đội vốn nghiêm trọng]]: Tổng mức đầu tư tăng từ [[3.300 tỷ]] lên [[hơn 7.000 tỷ đồng]], gây áp lực tài chính lớn và làm giảm hiệu quả đầu tư.',
          '[[Dự báo thị trường sai]]: Nhu cầu xơ sợi trong nước thấp hơn dự tính',
          '[[Giám sát và điều hành dự án chưa chặt chẽ]]: Việc đánh giá rủi ro và kiểm tra tiến độ chưa kịp thời, dẫn đến thua lỗ kéo dài'
        ] }
      ],
      ideas: [
        { t: 'Chuyển dịch cơ cấu kinh tế', k: ['co cau'] },
        { t: 'Tăng trưởng kinh tế, tăng GDP', k: ['tang truong|gdp'] },
        { t: 'Cải thiện đời sống nhân dân, việc làm', k: ['doi song|viec lam'] },
        { t: 'Tên dự án: Nhà máy xơ sợi Polyester Đình Vũ (PVTex)', k: ['dinh vu|pvtex|xo soi'] },
        { t: 'Năm đầu tư 2008', k: ['2008'] },
        { t: 'Năm kết thúc 2015', k: ['2015'] },
        { t: 'Vận hành năm 2014, hiệu quả thấp', k: ['2014|hieu qua thap|khong on dinh'] },
        { t: 'Lỗ lũy kế hơn 1.000 tỷ đồng', k: ['1.000|1000|thua lo|lo luy ke'] },
        { t: 'Nguyên nhân: công nghệ, thiết bị lạc hậu', k: ['lac hau'] },
        { t: 'Nguyên nhân: quản trị yếu kém', k: ['yeu kem|quan tri'] },
        { t: 'Nguyên nhân: đội vốn 3.300 → hơn 7.000 tỷ', k: ['doi von|3.300|3300|7.000|7000'] },
        { t: 'Nguyên nhân: dự báo thị trường sai', k: ['du bao'] },
        { t: 'Nguyên nhân: giám sát, điều hành chưa chặt chẽ', k: ['giam sat|chat che'] }
      ]
    },

    /* ---------------- CÂU 10 ---------------- */
    {
      n: 10, topic: 'tt', short: 'Yếu tố định tính ảnh hưởng nhu cầu sản phẩm',
      q: 'Hãy phân tích định tính các yếu tố ảnh hưởng đến việc đánh giá nhu cầu sản phẩm của một dự án đầu tư kinh doanh?',
      frame: ['4 yếu tố định tính'],
      blocks: [
        { ul: [
          'Mức độ phù hợp của sp với [[chủ trương, chính sách, kế hoạch phát triển]] của nhà nước, địa phương, vùng',
          '[[Sở trường của DN]], [[tính độc đáo của sp]]',
          'Khả năng [[đảm bảo các nguồn lực]]',
          '[[Chu kỳ sống]] của sản phẩm'
        ] }
      ],
      ideas: [
        { t: 'Phù hợp chủ trương, chính sách, kế hoạch phát triển', k: ['chu truong|chinh sach|ke hoach phat trien'] },
        { t: 'Sở trường của DN, tính độc đáo của sp', k: ['so truong|doc dao'] },
        { t: 'Khả năng đảm bảo các nguồn lực', k: ['nguon luc'] },
        { t: 'Chu kỳ sống của sản phẩm', k: ['chu ky song|vong doi'] }
      ]
    },

    /* ---------------- CÂU 11 ---------------- */
    {
      n: 11, topic: 'kt', short: 'Ảnh hưởng của nguồn nguyên vật liệu',
      q: 'Phân tích nguồn và khả năng cung cấp nguyên vật liệu ảnh hưởng như thế nào đến dự án đầu tư kinh doanh?',
      frame: ['Chi phí đầu vào', 'Hiệu suất sản xuất', 'Chất lượng', 'Khả năng mở rộng'],
      blocks: [
        { ul: [
          '[[Chi phí đầu vào]]: NVL [[dồi dào, chất lượng tốt, giá cạnh tranh]] => dự án sản xuất cao và ngược lại',
          '[[Hiệu suất sản xuất]]: nguồn NVL [[ổn định, đáp ứng được]] => hiệu suất sản xuất cao và ngược lại',
          '[[Chất lượng]]: NVL chất lượng tốt => [[chất lượng sp dự án cao]] và ngược lại',
          '[[Khả năng mở rộng sản xuất]]: NVL đáp ứng được [[nhu cầu sản xuất trong tương lai]] => dự án có khả năng mở rộng dễ dàng và ngược lại'
        ] }
      ],
      ideas: [
        { t: 'Chi phí đầu vào: NVL dồi dào, tốt, giá cạnh tranh', k: ['chi phi'] },
        { t: 'Hiệu suất sản xuất: NVL ổn định, đáp ứng được', k: ['hieu suat'] },
        { t: 'Chất lượng: NVL tốt → chất lượng sp cao', k: ['chat luong'] },
        { t: 'Khả năng mở rộng sản xuất trong tương lai', k: ['mo rong'] }
      ]
    },

    /* ---------------- CÂU 12 ---------------- */
    {
      n: 12, topic: 'kt', short: 'Phân kỳ đầu tư',
      q: 'Phân kỳ đầu tư là gì? Nêu ý nghĩa của phân kỳ đầu tư đối với chủ đầu tư?',
      frame: ['Khái niệm: phối hợp 2 yếu tố', 'Chú ý số giai đoạn', '4 ý nghĩa'],
      blocks: [
        { h: 'Phân kỳ đầu tư là gì?' },
        { p: 'Là sự phối hợp hai yếu tố với nhau:' },
        { ul: ['[[Công suất dự án tăng lên dần]]', 'Thiết bị mua về phải [[khai thác hết công suất]] khi đưa vào sử dụng'] },
        { note: 'Chú ý: 1 phân kỳ đầu tư thông thường chia [[2,3 giai đoạn]] không nên chia nhiều [[khó quản lý thực hiện]]' },
        { h: 'Ý nghĩa' },
        { ul: ['[[Giảm thiểu rủi ro]]', 'Tăng khả năng [[huy động vốn]]', 'Tăng [[tính linh hoạt]] trong quản lý dự án', 'Tăng [[hiệu quả đầu tư]]'] }
      ],
      ideas: [
        { t: 'Công suất dự án tăng lên dần', k: ['tang dan|tang len dan'] },
        { t: 'Thiết bị phải khai thác hết công suất', k: ['khai thac het|het cong suat'] },
        { t: 'Thường chia 2–3 giai đoạn', k: ['2,3|2-3|2 – 3|2 den 3|2 hoac 3|hai ba|2 3 giai doan|2 giai doan|3 giai doan'] },
        { t: 'Giảm thiểu rủi ro', k: ['rui ro'] },
        { t: 'Tăng khả năng huy động vốn', k: ['huy dong von'] },
        { t: 'Tăng tính linh hoạt trong quản lý', k: ['linh hoat'] },
        { t: 'Tăng hiệu quả đầu tư', k: ['hieu qua'] }
      ]
    },

    /* ---------------- CÂU 13 ---------------- */
    {
      n: 13, topic: 'tt', short: 'Yếu tố ảnh hưởng dự báo nhu cầu',
      q: 'Nêu và đánh giá các yếu tố ảnh hưởng đến dự báo nhu cầu của một dự án đầu tư?',
      frame: ['Vĩ mô', 'Vi mô', 'Cạnh tranh', 'Công nghệ', 'Mỗi yếu tố 1 ví dụ'],
      blocks: [
        { ul: [
          '[[Yếu tố kinh tế vĩ mô]]: [[GDP, lãi suất, tỷ giá hối đoái]], VD: GDP tăng => thu nhập => Nhu cầu mua sắm tăng',
          '[[Yếu tố kinh tế vi mô]]: [[Quy mô, cơ cấu dân số, mức sống, xu hướng tiêu dùng]], VD: Dân số tăng => nhu cầu về sản phẩm dịch vụ thiết yếu tăng',
          '[[Yếu tố cạnh tranh]]: [[Đối thủ tiềm ẩn, hiện tại, sản phẩm thay thế]], VD: Đối thủ tiềm năng ẩn tăng => nhu cầu sản phẩm DN giảm',
          '[[Yếu tố công nghệ]]: [[Sự phát triển CN mới tác động đến nhu cầu KH]], VD: Công nghệ điện thoại thông minh => nhu cầu sử dụng điện thoại thông minh tăng.'
        ] }
      ],
      ideas: [
        { t: 'Vĩ mô: GDP, lãi suất, tỷ giá', k: ['vi mo|gdp|lai suat|ty gia'] },
        { t: 'Vi mô: quy mô, cơ cấu dân số, mức sống, xu hướng tiêu dùng', k: ['dan so|muc song|tieu dung'] },
        { t: 'Cạnh tranh: đối thủ tiềm ẩn, hiện tại, sp thay thế', k: ['doi thu|thay the|canh tranh'] },
        { t: 'Công nghệ: CN mới tác động nhu cầu KH', k: ['cong nghe|cn moi'] },
        { t: 'Có ví dụ minh họa (VD)', k: ['vd|vi du|=>|dien thoai'] }
      ]
    },

    /* ---------------- CÂU 14 ---------------- */
    {
      n: 14, topic: 'kt', short: 'Công suất lý thuyết – thiết kế – thực tế',
      q: 'Thế nào là công suất lý thuyết, công suất thiết kế và công suất thực tế? Việc xác định và lựa chọn công suất hoạt động của dự án giúp chủ đầu tư giải quyết vấn đề gì trong quá trình đầu tư?',
      frame: ['3 loại công suất', 'Lộ trình 50% → 75% → 90%', '3 vấn đề giải quyết', '4 ý nghĩa'],
      blocks: [
        { ul: [
          'Công suất lý thuyết: là [[công suất tối đa theo điều kiện lý thuyết]] (điều kiện: MMTB hoạt động [[24h/ ngày]] và 1 năm [[365 ngày]])',
          'Công suất thiết kế: là công suất đạt được trong [[điều kiện làm việc bình thường]] [[8h/ ngày]] và 1 năm [[300 ngày]].',
          { t: 'Công suất thực tế: lúc đầu [[thấp sau tăng dần]] và tính [[90% công suất thiết kế]]', sub: ['Năm 1: [[50%]] công suất thiết kế', 'Năm 2: [[75%]] công suất thiết kế', 'Năm 3: [[90%]] công suất thiết kế'] }
        ] },
        { h: 'Giải quyết vấn đề' },
        { ul: ['Đảm bảo [[đáp ứng nhu cầu thị trường]]', 'Lựa chọn [[nguồn lực đầu tư phù hợp]]', '[[Tối ưu hóa hiệu quả đầu tư]]'] },
        { h: 'Ý nghĩa' },
        { ul: ['[[Giảm thiểu rủi ro]]', 'Tăng khả năng [[huy động vốn]]', 'Tăng [[tính linh hoạt]] trong quản lý dự án', 'Tăng [[hiệu quả đầu tư]]'] }
      ],
      ideas: [
        { t: 'CS lý thuyết: tối đa, 24h/ngày, 365 ngày', k: ['24', '365'] },
        { t: 'CS thiết kế: điều kiện bình thường 8h/ngày, 300 ngày', k: ['8h|8 h|8 gio', '300'] },
        { t: 'CS thực tế: lúc đầu thấp, tăng dần, 90% CSTK', k: ['90'] },
        { t: 'Năm 1: 50%', k: ['50'] },
        { t: 'Năm 2: 75%', k: ['75'] },
        { t: 'Đáp ứng nhu cầu thị trường', k: ['nhu cau thi truong|dap ung'] },
        { t: 'Lựa chọn nguồn lực đầu tư phù hợp', k: ['nguon luc'] },
        { t: 'Tối ưu hóa hiệu quả đầu tư', k: ['toi uu|hieu qua'] }
      ]
    },

    /* ---------------- CÂU 15 ---------------- */
    {
      n: 15, topic: 'tc', short: 'Chỉ tiêu hiệu quả tài chính: NPV, IRR…',
      q: 'Nêu các chỉ tiêu định lượng cơ bản đánh giá hiệu quả tài chính của dự án đầu tư? Nêu ưu điểm và hạn chế của từng chỉ tiêu?',
      frame: ['NPV', 'IRR', 'Thời gian hoàn vốn', 'B/C', 'Mỗi chỉ tiêu: ưu + nhược'],
      blocks: [
        { table: {
          head: ['Chỉ tiêu', 'Ưu điểm', 'Nhược điểm'],
          rows: [
            ['[[Giá trị hiện tại ròng]] (NPV)', 'Có thể [[so sánh hiệu quả của các dự án có thời gian hoạt động khác nhau]], [[tính đến giá trị thời gian của tiền]]', '[[Khó tính toán]]'],
            ['[[Tỷ lệ lợi nhuận nội bộ]] (IRR)', 'Có thể được sử dụng để [[xác định chi phí vốn tối đa]] của dự án', '[[Khó tính toán]], có thể dẫn đến [[kết quả không chính xác]] (khi dòng tiền dự án có giá trị âm lớn)'],
            ['[[Thời gian hoàn vốn]]', '[[Dễ tính toán]], thích hợp với các dự án có [[dòng tiền ổn định]]', '[[Không tính đến giá trị thời gian của tiền]]'],
            ['[[Tỷ lệ lợi ích/ chi phí]] (B/C)', '[[Không phụ thuộc vào lãi suất chiết khấu]]', 'Chỉ phù hợp với các dự án có [[lợi ích và chi phí có thể định lượng được]]']
          ]
        } }
      ],
      ideas: [
        { t: 'NPV – giá trị hiện tại ròng', k: ['npv|hien tai rong'] },
        { t: 'NPV ưu: so sánh DA khác thời gian, tính giá trị thời gian của tiền', k: ['gia tri thoi gian|thoi gian hoat dong khac nhau'] },
        { t: 'IRR – tỷ lệ lợi nhuận nội bộ', k: ['irr|noi bo'] },
        { t: 'IRR ưu: xác định chi phí vốn tối đa', k: ['chi phi von'] },
        { t: 'IRR nhược: khó tính, sai khi dòng tiền âm lớn', k: ['am lon|khong chinh xac'] },
        { t: 'Thời gian hoàn vốn', k: ['hoan von'] },
        { t: 'Hoàn vốn ưu: dễ tính, dòng tiền ổn định', k: ['de tinh|dong tien on dinh'] },
        { t: 'Hoàn vốn nhược: không tính giá trị thời gian của tiền', k: ['khong tinh'] },
        { t: 'B/C – tỷ lệ lợi ích/chi phí', k: ['b/c|bc|loi ich'] },
        { t: 'B/C ưu: không phụ thuộc lãi suất chiết khấu', k: ['chiet khau'] },
        { t: 'B/C nhược: chỉ hợp DA có lợi ích & chi phí định lượng được', k: ['dinh luong'] }
      ]
    }
  ],

  /* ============================ MINIGAME ============================
     Toàn bộ dữ liệu game soạn tay từ tài liệu; mỗi mục chỉ có MỘT đáp án đúng.
     Những ý xuất hiện ở hai nơi trong tài liệu (vd "tổ chức theo yêu cầu khách hàng
     phản ứng nhanh" có ở cả mô hình dự án lẫn ma trận, "khó tính toán" ở cả NPV lẫn IRR)
     đã được loại khỏi game phân loại để không gây đáp án kép. */
  games: {
    /* ---- Phân loại (kéo thả vào nhóm) ---- */
    sort: [
      { id: 's1', ref: 2, title: 'Đầu tư hay Dự án đầu tư?', hint: 'Bảng phân biệt 6 tiêu chí',
        buckets: ['Đầu tư', 'Dự án đầu tư'],
        items: [
          ['Bản chất: Quá trình', 0], ['Bản chất: Sản phẩm', 1],
          ['Thu LN, tạo ra giá trị, phát triển KT-XH', 0], ['Thực hiện mục tiêu đầu tư cụ thể', 1],
          ['Nhiều hình thức khác nhau', 0], ['Tập hợp các hoạt động đầu tư', 1],
          ['Thời gian: không xác định', 0], ['Trong thời gian cố định', 1],
          ['Vốn đầu tư: không xác định', 0], ['Vốn đầu tư: cụ thể', 1],
          ['Kết quả: có hoặc không', 0], ['Có kết quả đầu ra cụ thể', 1]
        ] },
      { id: 's2', ref: 8, title: 'Ý này thuộc mô hình nào?', hint: 'Ưu & nhược điểm 3 mô hình tổ chức',
        buckets: ['Dạng chức năng', 'Dạng dự án', 'Dạng ma trận'],
        items: [
          ['Linh hoạt trong việc huy động và sử dụng nhân lực', 0], ['Tính chuyên nghiệp cao', 0],
          ['Khó điều hành', 0], ['Tổ chức lỏng lẻo, môi trường bất ổn', 0],
          ['Các hoạt động DA không nhận được sự ưu tiên cần thiết', 0],
          ['Nhà quản lý có đầy đủ quyền lực đối với DA, dễ điều hành', 1],
          ['Các thành viên chịu sự điều hành trực tiếp của giám đốc dự án', 1],
          ['Nhà quản lý có thể thuê chuyên gia giỏi bên ngoài', 1], ['Lãng phí nhân lực', 1],
          ['Trao quyền cho trưởng DA thực hiện đúng y/cầu kỹ thuật, tiến độ, ngân sách', 2],
          ['Tài năng chuyên môn được phân cho nhiều DA khác nhau', 2],
          ['Kết thúc DA, các nhà chuyên môn trở về các phòng chức năng', 2],
          ['Quyền & trách nhiệm phức tạp, có thể gây trùng chéo, mâu thuẫn', 2],
          ['Vi phạm chế độ một thủ trưởng', 2]
        ] },
      { id: 's3', ref: 15, title: 'Đặc điểm của chỉ tiêu nào?', hint: 'NPV · IRR · Thời gian hoàn vốn · B/C',
        buckets: ['NPV', 'IRR', 'Thời gian hoàn vốn', 'B/C'],
        items: [
          ['So sánh được các dự án có thời gian hoạt động khác nhau', 0],
          ['Tính đến giá trị thời gian của tiền', 0],
          ['Xác định chi phí vốn tối đa của dự án', 1],
          ['Có thể cho kết quả không chính xác khi dòng tiền có giá trị âm lớn', 1],
          ['Dễ tính toán', 2], ['Thích hợp với dự án có dòng tiền ổn định', 2],
          ['Không tính đến giá trị thời gian của tiền', 2],
          ['Không phụ thuộc vào lãi suất chiết khấu', 3],
          ['Chỉ phù hợp với DA có lợi ích & chi phí định lượng được', 3]
        ] },
      { id: 's4', ref: 3, title: 'Công việc thuộc giai đoạn nào?', hint: 'Quy trình quản trị dự án đầu tư',
        buckets: ['GĐ 1 · Tiền đầu tư', 'GĐ 2 · Thực hiện đầu tư'],
        items: [
          ['Nghiên cứu cơ hội', 0], ['Nghiên cứu tiền khả thi', 0], ['Nghiên cứu khả thi', 0],
          ['Thẩm định và quyết định đầu tư', 0], ['Đàm phán ký kết hợp đồng', 1],
          ['Thiết kế và xây dựng công trình', 1], ['Lắp đặt và điều chỉnh MMTB', 1],
          ['Vận hành thử, nghiệm thu', 1]
        ] },
      { id: 's5', ref: 13, title: 'Yếu tố ảnh hưởng dự báo nhu cầu', hint: 'Vĩ mô · Vi mô · Cạnh tranh · Công nghệ',
        buckets: ['Kinh tế vĩ mô', 'Kinh tế vi mô', 'Cạnh tranh', 'Công nghệ'],
        items: [
          ['GDP', 0], ['Lãi suất', 0], ['Tỷ giá hối đoái', 0],
          ['Quy mô dân số', 1], ['Cơ cấu dân số', 1], ['Mức sống', 1], ['Xu hướng tiêu dùng', 1],
          ['Đối thủ tiềm ẩn', 2], ['Đối thủ hiện tại', 2], ['Sản phẩm thay thế', 2],
          ['Sự phát triển CN mới tác động đến nhu cầu KH', 3]
        ] },
      { id: 's6', ref: 5, title: 'Nội dung hay Mục đích?', hint: 'Nghiên cứu tình hình cạnh tranh',
        buckets: ['Nội dung', 'Mục đích'],
        items: [
          ['Xác định khả năng chiếm lĩnh thị trường', 0], ['Dự đoán vị thế cạnh tranh', 0],
          ['Nghiên cứu đối thủ', 0], ['Hiểu rõ thị trường', 1],
          ['Xác định vị thế cạnh tranh', 1], ['Đưa ra các quyết định chiến lược', 1]
        ] },
      { id: 's7', ref: 1, title: 'Đặc điểm hay Loại hình đầu tư?', hint: 'Câu 1 — đặc điểm & phân loại',
        buckets: ['Đặc điểm', 'Phân loại'],
        items: [
          ['Phải có vốn', 0], ['Thời gian khoảng 2 năm trở lên', 0],
          ['Lợi ích tài chính và lợi ích kinh tế', 0], ['Phạm vi nghiên cứu là đầu tư kinh doanh', 0],
          ['Đầu tư trực tiếp', 1], ['Đầu tư gián tiếp', 1], ['Đầu tư nước ngoài tại Việt Nam', 1],
          ['Đầu tư ra nước ngoài', 1], ['Đầu tư theo chiều sâu', 1], ['Đầu tư phát triển', 1]
        ] },
      { id: 's8', ref: 2, title: 'Vai trò của DADT với ai?', hint: 'Nhà đầu tư · Nhà nước · Tổ chức tài trợ vốn',
        buckets: ['Nhà đầu tư', 'Nhà nước', 'Tổ chức tài trợ vốn'],
        items: [
          ['Căn cứ quan trọng nhất để xem có nên đầu tư không', 0],
          ['Phương tiện thuyết phục các tổ chức tài chính tài trợ vốn', 0],
          ['Cơ sở xây dựng kế hoạch đầu tư, theo dõi và kiểm tra', 0],
          ['Công cụ tìm kiếm đối tác liên doanh', 0],
          ['Tài liệu để xét duyệt cấp giấy phép', 1],
          ['Xem xét tính khả thi của dự án để quyết định tài trợ', 2],
          ['Quyết định tài trợ đến mức độ nào để rủi ro ít nhất', 2]
        ] },
      { id: 's9', ref: 7, title: 'Mục đích hay Nội dung lựa chọn công nghệ?', hint: 'Câu 7 — bản tóm tắt',
        buckets: ['Mục đích', 'Nội dung'],
        items: [
          ['Làm rõ bản chất công nghệ và kỹ thuật sản xuất', 0], ['Yêu cầu về tay nghề và điều kiện tiếp nhận kỹ thuật', 0],
          ['Nhu cầu về nguyên liệu và năng lượng', 0], ['Khả năng chuyển đổi sản xuất khi cần thiết', 0],
          ['Khả năng cải tiến và nâng cấp công nghệ', 0],
          ['Lựa chọn công suất thiết kế và công suất hoạt động', 1], ['Xây dựng chương trình cung cấp NVL', 1],
          ['Đảm bảo cơ sở hạ tầng phục vụ dự án', 1], ['Lựa chọn địa điểm thực hiện dự án', 1], ['Xây dựng nhà xưởng', 1]
        ] }
    ],

    /* ---- Sắp xếp thứ tự (đáp án = đúng thứ tự trong mảng) ---- */
    order: [
      { id: 'o1', ref: 3, title: '3 giai đoạn quản trị dự án đầu tư', items: ['Tiền đầu tư', 'Thực hiện đầu tư', 'Vận hành khai thác dự án'] },
      { id: 'o2', ref: 3, title: 'Các bước của giai đoạn Tiền đầu tư', items: ['Nghiên cứu cơ hội', 'Nghiên cứu tiền khả thi', 'Nghiên cứu khả thi', 'Thẩm định và quyết định đầu tư'] },
      { id: 'o3', ref: 3, title: 'Các bước của giai đoạn Thực hiện đầu tư', items: ['Đàm phán ký kết hợp đồng', 'Thiết kế và xây dựng công trình', 'Lắp đặt và điều chỉnh MMTB', 'Vận hành thử, nghiệm thu'] },
      { id: 'o4', ref: 3, title: 'Chuỗi đặc điểm (đặc điểm thứ nhất, Câu 3)', items: ['Triển khai ý đồ đầu tư ban đầu', 'Đường lối đầu tư cụ thể', 'Đánh giá xác nhận cơ hội đầu tư'] },
      { id: 'o5', ref: 14, title: 'Công suất thực tế qua các năm (từ năm 1)', items: ['50% công suất thiết kế', '75% công suất thiết kế', '90% công suất thiết kế'] },
      { id: 'o6', ref: 14, title: 'Xếp công suất từ CAO xuống THẤP', items: ['Công suất lý thuyết (24h × 365 ngày)', 'Công suất thiết kế (8h × 300 ngày)', 'Công suất thực tế (90% CSTK)'] },
      { id: 'o7', ref: 9, title: 'Diễn biến dự án PVTex', items: ['2008 · Khởi công, tổng mức đầu tư hơn 7.000 tỷ', '2014 · Hoàn thành, vận hành — hiệu quả thấp', '2015 · Dừng hoạt động hoàn toàn, lỗ lũy kế hơn 1.000 tỷ'] },
      { id: 'o8', ref: 9, title: 'Tăng trưởng kinh tế nhờ đầu tư', items: ['Tăng vốn cố định, mở rộng SX, đổi mới CN', 'Tạo ra năng lực sản xuất mới', 'Đóng góp trực tiếp vào tăng GDP'] }
    ],

    /* ---- Lật thẻ tìm cặp (memory) ---- */
    match: [
      { id: 'm1', ref: 14, title: 'Công suất', pairs: [
        ['Công suất lý thuyết', 'MMTB chạy 24h/ngày, 365 ngày/năm'],
        ['Công suất thiết kế', 'Làm việc bình thường 8h/ngày, 300 ngày/năm'],
        ['Công suất thực tế', 'Lúc đầu thấp, sau tăng dần'],
        ['Năm 1', '50% công suất thiết kế'],
        ['Năm 2', '75% công suất thiết kế'],
        ['Năm 3', '90% công suất thiết kế']
      ] },
      { id: 'm2', ref: 15, title: 'Chỉ tiêu tài chính', pairs: [
        ['NPV', 'Giá trị hiện tại ròng'],
        ['IRR', 'Tỷ lệ lợi nhuận nội bộ'],
        ['B/C', 'Tỷ lệ lợi ích / chi phí'],
        ['Ưu điểm của IRR', 'Xác định chi phí vốn tối đa của dự án'],
        ['Ưu điểm của B/C', 'Không phụ thuộc vào lãi suất chiết khấu'],
        ['Nhược điểm của thời gian hoàn vốn', 'Không tính đến giá trị thời gian của tiền']
      ] },
      { id: 'm3', ref: 2, title: 'Dự án đầu tư', pairs: [
        ['Xét về mặt hình thức', 'Tập hồ sơ tài liệu'],
        ['Trên góc độ quản lý', 'Là công cụ'],
        ['Bản chất của đầu tư', 'Quá trình'],
        ['Bản chất của dự án đầu tư', 'Sản phẩm'],
        ['Vai trò với nhà nước', 'Xét duyệt cấp giấy phép, căn cứ pháp lý'],
        ['Vai trò với tổ chức tài trợ vốn', 'Xem tính khả thi để quyết định tài trợ']
      ] },
      { id: 'm4', ref: 13, title: 'Thị trường & nhu cầu', pairs: [
        ['Yếu tố kinh tế vĩ mô', 'GDP, lãi suất, tỷ giá hối đoái'],
        ['Yếu tố kinh tế vi mô', 'Quy mô, cơ cấu dân số, mức sống'],
        ['Yếu tố cạnh tranh', 'Đối thủ tiềm ẩn, hiện tại, sản phẩm thay thế'],
        ['Yếu tố công nghệ', 'Sự phát triển CN mới tác động nhu cầu KH'],
        ['Mục đích dự báo nhu cầu', 'SPDA có thể hay không thể thâm nhập thị trường'],
        ['Phân kỳ đầu tư thường chia', '2, 3 giai đoạn']
      ] },
      { id: 'm5', ref: 9, title: 'Dự án PVTex', pairs: [
        ['Năm đầu tư (khởi công)', '2008'],
        ['Năm bắt đầu vận hành', '2014'],
        ['Năm kết thúc', '2015'],
        ['Tổng mức đầu tư ban đầu', '3.300 tỷ đồng'],
        ['Tổng mức đầu tư sau đội vốn', 'Hơn 7.000 tỷ đồng'],
        ['Lỗ lũy kế', 'Hơn 1.000 tỷ đồng']
      ] },
      { id: 'm6', ref: 11, title: 'Nguyên vật liệu & công nghệ', pairs: [
        ['Chi phí đầu vào', 'NVL dồi dào, chất lượng tốt, giá cạnh tranh'],
        ['Hiệu suất sản xuất', 'Nguồn NVL ổn định, đáp ứng được'],
        ['Chất lượng', 'NVL tốt → chất lượng sp dự án cao'],
        ['Khả năng mở rộng sản xuất', 'NVL đáp ứng nhu cầu SX tương lai'],
        ['Phương pháp lựa chọn công nghệ', 'Trọng số, phân tích cân bằng sản lượng chi phí'],
        ['Nhược điểm mô hình dạng dự án', 'Lãng phí nhân lực']
      ] }
    ],

    /* ---- Điền khuyết: {đáp án} ; bank = đáp án của lượt + nhiễu ---- */
    fill: [
      { ref: 1, t: 'Đầu tư là hoạt động sử dụng {tiền}, tài nguyên để kinh doanh một thời gian tương đối dài nhằm thu về {lợi nhuận} và lợi ích KT-XH.' },
      { ref: 1, t: 'Đặc điểm của đầu tư: thời gian khoảng {2 năm} trở lên; phạm vi nghiên cứu là đầu tư {kinh doanh}.' },
      { ref: 2, t: 'Xét về mặt hình thức, dự án đầu tư là {tập hồ sơ tài liệu}; trên góc độ quản lý là {công cụ}.' },
      { ref: 2, t: 'Đối với nhà nước, DADT là tài liệu để {xét duyệt cấp giấy phép} và căn cứ pháp lý khi có tranh chấp.' },
      { ref: 3, t: 'Giai đoạn tiền đầu tư gồm: nghiên cứu cơ hội, nghiên cứu {tiền khả thi}, nghiên cứu khả thi, {thẩm định} và quyết định đầu tư.' },
      { ref: 6, t: 'Kỹ thuật dự báo: bình quân số học, dự báo tỷ lệ, ngoại suy theo hàm {tuyến tính}, hàm đa thức {bậc hai}, phương pháp chuyên gia.' },
      { ref: 6, t: 'Mục đích dự báo nhu cầu: thể hiện khả năng SPDA có thể hay không thể {thâm nhập} vào thị trường.' },
      { ref: 7, t: 'Phương pháp lựa chọn công nghệ: {trọng số}, phân tích {cân bằng sản lượng chi phí}.' },
      { ref: 8, t: 'Mô hình ma trận có nhược điểm vi phạm chế độ {một thủ trưởng}; mô hình dự án có nhược điểm {lãng phí nhân lực}.' },
      { ref: 9, t: 'PVTex: tổng mức đầu tư tăng từ {3.300 tỷ} lên hơn {7.000 tỷ} đồng.' },
      { ref: 12, t: 'Phân kỳ đầu tư: công suất dự án {tăng lên dần}; thiết bị mua về phải {khai thác hết công suất} khi đưa vào sử dụng.' },
      { ref: 12, t: 'Một phân kỳ đầu tư thông thường chia {2,3 giai đoạn}, không nên chia nhiều vì khó quản lý thực hiện.' },
      { ref: 14, t: 'Công suất lý thuyết: MMTB hoạt động {24h}/ngày và {365 ngày}/năm.' },
      { ref: 14, t: 'Công suất thiết kế: điều kiện làm việc bình thường {8h}/ngày và {300 ngày}/năm.' },
      { ref: 14, t: 'Công suất thực tế: năm 1 đạt {50%}, năm 2 đạt {75%}, năm 3 đạt {90%} công suất thiết kế.' },
      { ref: 15, t: 'NPV tính đến {giá trị thời gian của tiền}; còn thời gian hoàn vốn thì {không tính đến} yếu tố này.' },
      { ref: 15, t: 'Ưu điểm của B/C: {không phụ thuộc} vào lãi suất chiết khấu.' },
      { ref: 15, t: 'IRR có thể dẫn đến kết quả không chính xác khi dòng tiền dự án có {giá trị âm lớn}.' }
    ],
    fillNoise: ['1 năm', '5 năm', '12h', '250 ngày', '360 ngày', '60%', '80%', '100%', '4,5 giai đoạn', 'nhiều thủ trưởng', 'thiếu vốn', 'hàm mũ', 'bậc ba', 'lãi suất', 'phụ thuộc', 'chi phí cơ hội', 'quá trình', 'sản phẩm', 'nghiệm thu', 'đầu tư gián tiếp'],

    /* ---- Thử thách tốc độ: trắc nghiệm, a = chỉ số đáp án đúng trong opts ---- */
    quiz: [
      { ref: 1, q: 'Theo tài liệu, thời gian của hoạt động đầu tư khoảng bao lâu?', opts: ['Khoảng 2 năm trở lên', 'Dưới 6 tháng', 'Đúng 1 năm', 'Từ 1 đến 2 tháng'], a: 0 },
      { ref: 1, q: 'Đâu là một LOẠI HÌNH đầu tư (không phải đặc điểm)?', opts: ['Đầu tư theo chiều sâu', 'Phải có vốn', 'Lợi ích tài chính và lợi ích kinh tế', 'Thời gian khoảng 2 năm trở lên'], a: 0 },
      { ref: 2, q: 'Theo bảng phân biệt, BẢN CHẤT của dự án đầu tư là:', opts: ['Sản phẩm', 'Quá trình', 'Chính sách', 'Thị trường'], a: 0 },
      { ref: 2, q: 'Theo bảng phân biệt, BẢN CHẤT của đầu tư là:', opts: ['Quá trình', 'Sản phẩm', 'Tập hồ sơ tài liệu', 'Hợp đồng'], a: 0 },
      { ref: 2, q: 'Xét về mặt hình thức, dự án đầu tư là:', opts: ['Tập hồ sơ tài liệu', 'Một quá trình', 'Một khoản vay', 'Một chính sách'], a: 0 },
      { ref: 2, q: 'Trên góc độ quản lý, dự án đầu tư là:', opts: ['Công cụ', 'Tập hồ sơ tài liệu', 'Một quá trình', 'Chi phí cơ hội'], a: 0 },
      { ref: 2, q: 'Đối với NHÀ NƯỚC, dự án đầu tư là:', opts: ['Tài liệu để xét duyệt cấp giấy phép, căn cứ pháp lý', 'Phương tiện thuyết phục tổ chức tài chính tài trợ vốn', 'Công cụ tìm kiếm đối tác liên doanh', 'Cơ sở để quyết định mức tài trợ'], a: 0 },
      { ref: 2, q: 'Đối với TỔ CHỨC TÀI TRỢ VỐN, dự án đầu tư dùng để:', opts: ['Xem xét tính khả thi để quyết định tài trợ, tài trợ đến mức nào', 'Xét duyệt cấp giấy phép', 'Tìm kiếm đối tác liên doanh', 'Soạn thảo hợp đồng'], a: 0 },
      { ref: 2, q: 'Theo bảng phân biệt, THỜI GIAN của dự án đầu tư:', opts: ['Trong thời gian cố định', 'Không xác định', 'Vô thời hạn', 'Dưới 1 năm'], a: 0 },
      { ref: 3, q: '"Đàm phán ký kết hợp đồng" thuộc giai đoạn nào?', opts: ['Thực hiện đầu tư', 'Tiền đầu tư', 'Vận hành khai thác dự án'], a: 0 },
      { ref: 3, q: '"Nghiên cứu tiền khả thi" thuộc giai đoạn nào?', opts: ['Tiền đầu tư', 'Thực hiện đầu tư', 'Vận hành khai thác dự án'], a: 0 },
      { ref: 3, q: 'Đâu KHÔNG phải công việc của giai đoạn tiền đầu tư?', opts: ['Lắp đặt và điều chỉnh MMTB', 'Nghiên cứu cơ hội', 'Nghiên cứu khả thi', 'Thẩm định và quyết định đầu tư'], a: 0 },
      { ref: 3, q: 'Giai đoạn thứ 3 của quá trình quản trị dự án đầu tư là:', opts: ['Vận hành khai thác dự án', 'Thẩm định dự án', 'Thiết kế công trình', 'Nghiên cứu cơ hội'], a: 0 },
      { ref: 4, q: 'Nội dung nghiên cứu thị trường: đánh giá tình hình cung – cầu nhằm:', opts: ['Đánh giá nhu cầu về sản phẩm dự án', 'Xác định chi phí vốn tối đa', 'Lựa chọn địa điểm', 'Xét duyệt cấp giấy phép'], a: 0 },
      { ref: 5, q: 'Theo bảng Câu 5, đâu là MỤC ĐÍCH nghiên cứu cạnh tranh?', opts: ['Đưa ra các quyết định chiến lược', 'Nghiên cứu đối thủ', 'Dự đoán vị thế cạnh tranh', 'Xác định khả năng chiếm lĩnh thị trường'], a: 0 },
      { ref: 6, q: 'Kỹ thuật nào KHÔNG thuộc danh sách dự báo nhu cầu?', opts: ['Phân tích NPV', 'Bình quân số học', 'Ngoại suy theo hàm tuyến tính', 'Phương pháp chuyên gia'], a: 0 },
      { ref: 6, q: 'Mục đích của dự báo nhu cầu thị trường:', opts: ['Thể hiện khả năng SPDA có thể hay không thể thâm nhập thị trường', 'Xác định chi phí vốn tối đa', 'Xét duyệt cấp giấy phép', 'Lựa chọn địa điểm dự án'], a: 0 },
      { ref: 7, q: 'Phương pháp lựa chọn công nghệ gồm:', opts: ['Trọng số, phân tích cân bằng sản lượng chi phí', 'Bình quân số học, dự báo tỷ lệ', 'NPV, IRR', 'Ngoại suy hàm tuyến tính, chuyên gia'], a: 0 },
      { ref: 7, q: 'Đâu là NỘI DUNG lựa chọn công nghệ (không phải mục đích)?', opts: ['Lựa chọn địa điểm thực hiện dự án', 'Làm rõ bản chất công nghệ', 'Khả năng chuyển đổi sản xuất', 'Khả năng cải tiến công nghệ'], a: 0 },
      { ref: 8, q: 'Mô hình nào có nhược điểm "Vi phạm chế độ một thủ trưởng"?', opts: ['Dạng ma trận', 'Dạng chức năng', 'Dạng dự án'], a: 0 },
      { ref: 8, q: 'Nhược điểm của mô hình DẠNG DỰ ÁN là:', opts: ['Lãng phí nhân lực', 'Khó điều hành', 'Vi phạm chế độ một thủ trưởng', 'Tổ chức lỏng lẻo'], a: 0 },
      { ref: 8, q: '"Tính chuyên nghiệp cao" là ưu điểm của mô hình:', opts: ['Dạng chức năng', 'Dạng dự án', 'Dạng ma trận'], a: 0 },
      { ref: 8, q: 'Mô hình nào: nhà quản lý có đầy đủ quyền lực, có thể thuê chuyên gia giỏi bên ngoài?', opts: ['Dạng dự án', 'Dạng chức năng', 'Dạng ma trận'], a: 0 },
      { ref: 8, q: 'Mô hình nào: kết thúc DA, các nhà chuyên môn trở về các phòng chức năng?', opts: ['Dạng ma trận', 'Dạng chức năng', 'Dạng dự án'], a: 0 },
      { ref: 9, q: 'Theo tài liệu, dự án PVTex đầu tư (khởi công) năm nào?', opts: ['2008', '2011', '2014', '2015'], a: 0 },
      { ref: 9, q: 'PVTex chính thức dừng hoạt động hoàn toàn năm:', opts: ['2015', '2008', '2014', '2018'], a: 0 },
      { ref: 9, q: 'Tổng mức đầu tư PVTex tăng từ … lên …:', opts: ['3.300 tỷ → hơn 7.000 tỷ', '1.000 tỷ → 3.300 tỷ', '7.000 tỷ → 10.000 tỷ', '3.300 tỷ → 5.000 tỷ'], a: 0 },
      { ref: 9, q: 'Đâu KHÔNG phải nguyên nhân thất bại của PVTex (theo tài liệu)?', opts: ['Thiên tai làm hư hại nhà máy', 'Công nghệ và thiết bị lạc hậu', 'Đội vốn nghiêm trọng', 'Dự báo thị trường sai'], a: 0 },
      { ref: 9, q: 'Đầu tư góp phần TĂNG TRƯỞNG KINH TẾ vì:', opts: ['Tăng vốn cố định, mở rộng SX, đổi mới CN → tăng GDP', 'Giảm dân số', 'Tăng lãi suất', 'Giảm số doanh nghiệp'], a: 0 },
      { ref: 10, q: 'Yếu tố định tính ảnh hưởng đánh giá nhu cầu sản phẩm KHÔNG gồm:', opts: ['Lãi suất chiết khấu của dự án', 'Chu kỳ sống của sản phẩm', 'Sở trường của DN, tính độc đáo của sp', 'Khả năng đảm bảo các nguồn lực'], a: 0 },
      { ref: 11, q: 'Nguồn NVL ổn định, đáp ứng được thì:', opts: ['Hiệu suất sản xuất cao', 'Vi phạm chế độ một thủ trưởng', 'Lãng phí nhân lực', 'Tỷ giá hối đoái tăng'], a: 0 },
      { ref: 12, q: 'Một phân kỳ đầu tư thông thường nên chia:', opts: ['2, 3 giai đoạn', '1 giai đoạn', '5, 6 giai đoạn', 'Càng nhiều càng tốt'], a: 0 },
      { ref: 12, q: 'Đâu KHÔNG phải ý nghĩa của phân kỳ đầu tư (theo tài liệu)?', opts: ['Kéo dài thời gian hoàn vốn', 'Giảm thiểu rủi ro', 'Tăng khả năng huy động vốn', 'Tăng tính linh hoạt trong quản lý dự án'], a: 0 },
      { ref: 13, q: '"GDP, lãi suất, tỷ giá hối đoái" thuộc nhóm yếu tố:', opts: ['Kinh tế vĩ mô', 'Kinh tế vi mô', 'Cạnh tranh', 'Công nghệ'], a: 0 },
      { ref: 13, q: '"Quy mô, cơ cấu dân số, mức sống" thuộc nhóm yếu tố:', opts: ['Kinh tế vi mô', 'Kinh tế vĩ mô', 'Cạnh tranh', 'Công nghệ'], a: 0 },
      { ref: 14, q: 'Công suất LÝ THUYẾT tính với điều kiện:', opts: ['24h/ngày, 365 ngày/năm', '8h/ngày, 300 ngày/năm', '8h/ngày, 365 ngày/năm', '24h/ngày, 300 ngày/năm'], a: 0 },
      { ref: 14, q: 'Công suất THIẾT KẾ tính với điều kiện:', opts: ['8h/ngày, 300 ngày/năm', '24h/ngày, 365 ngày/năm', '12h/ngày, 300 ngày/năm', '8h/ngày, 250 ngày/năm'], a: 0 },
      { ref: 14, q: 'Công suất thực tế NĂM 2 thường bằng:', opts: ['75% CSTK', '50% CSTK', '90% CSTK', '100% CSTK'], a: 0 },
      { ref: 14, q: 'Công suất thực tế NĂM 1 thường bằng:', opts: ['50% CSTK', '75% CSTK', '90% CSTK', '60% CSTK'], a: 0 },
      { ref: 15, q: 'Nhược điểm "Không tính đến giá trị thời gian của tiền" thuộc chỉ tiêu:', opts: ['Thời gian hoàn vốn', 'NPV', 'IRR', 'B/C'], a: 0 },
      { ref: 15, q: 'Ưu điểm "Xác định chi phí vốn tối đa của dự án" thuộc chỉ tiêu:', opts: ['IRR', 'NPV', 'B/C', 'Thời gian hoàn vốn'], a: 0 },
      { ref: 15, q: '"Không phụ thuộc vào lãi suất chiết khấu" là ưu điểm của:', opts: ['B/C', 'NPV', 'IRR', 'Thời gian hoàn vốn'], a: 0 },
      { ref: 15, q: '"So sánh được hiệu quả các dự án có thời gian hoạt động khác nhau" là ưu điểm của:', opts: ['NPV', 'IRR', 'B/C', 'Thời gian hoàn vốn'], a: 0 },
      { ref: 15, q: 'IRR có thể cho kết quả không chính xác khi:', opts: ['Dòng tiền dự án có giá trị âm lớn', 'Dòng tiền ổn định', 'Dự án có thời gian ngắn', 'Lãi suất chiết khấu cố định'], a: 0 }
    ]
  }
};
