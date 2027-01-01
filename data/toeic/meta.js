/* =====================================================================
   FPT ÔN TẬP — TOEIC 4-SKILL STUDIO · ETS METADATA, STRATEGY & GRAMMAR
   Chuẩn cấu trúc ETS TOEIC Listening & Reading (200Q · 10–990)
   và TOEIC Speaking & Writing (19 Tasks · 0–400)
   ===================================================================== */
(function (global) {
  'use strict';
  const T = global.TOEIC_DATA = global.TOEIC_DATA || {};

  T.BLUEPRINT = {
    lr: {
      title: 'TOEIC Listening & Reading (ETS chuẩn)',
      totalQuestions: 200,
      totalMinutes: 120,
      scoreRange: '10 – 990',
      parts: [
        { p: 1, skill: 'L', name: 'Part 1 · Photographs', vi: 'Mô tả tranh ảnh', q: 6, note: 'Nghe 4 câu (A-D), chọn câu miêu tả đúng nhất bức ảnh. Chỉ xuất hiện Audio.' },
        { p: 2, skill: 'L', name: 'Part 2 · Question–Response', vi: 'Hỏi – Đáp ngắn', q: 25, note: 'Nghe 1 câu hỏi/phát biểu + 3 hồi đáp (A-C). Cẩn thận bẫy đồng âm và câu trả lời gián tiếp.' },
        { p: 3, skill: 'L', name: 'Part 3 · Conversations', vi: 'Hội thoại ngắn', q: 39, note: '13 đoạn hội thoại (2–3 người nói) × 3 câu hỏi, kèm 2–3 đoạn có biểu đồ/lịch trình.' },
        { p: 4, skill: 'L', name: 'Part 4 · Talks', vi: 'Bài nói đơn', q: 30, note: '10 bài thông báo, thư thoại, phát thanh, họp ngắn × 3 câu hỏi, có câu hỏi kết hợp bảng biểu.' },
        { p: 5, skill: 'R', name: 'Part 5 · Incomplete Sentences', vi: 'Hoàn thành câu', q: 30, note: 'Từ loại, thì động từ, giới từ, liên từ và từ vựng thương mại.' },
        { p: 6, skill: 'R', name: 'Part 6 · Text Completion', vi: 'Hoàn thành đoạn văn', q: 16, note: '4 văn bản × 4 chỗ trống (gồm điền từ/cụm từ và điền 1 câu hoàn chỉnh).' },
        { p: 7, skill: 'R', name: 'Part 7 · Reading Comprehension', vi: 'Đọc hiểu đa văn bản', q: 54, note: 'Đoạn đơn (29Q: email, thông báo, chuỗi tin nhắn) + Đoạn kép & Đoạn ba (25Q).' }
      ]
    },
    sw: {
      title: 'TOEIC Speaking & Writing',
      speakingScore: '0 – 200',
      writingScore: '0 – 200',
      speaking: [
        { q: 'Q1–2', name: 'Read a Text Aloud', vi: 'Đọc to văn bản', prep: 45, speak: 45, focus: 'Phát âm chuẩn, trọng âm từ, nối âm và ngắt nhịp cụm danh từ/giới từ.' },
        { q: 'Q3–4', name: 'Describe a Picture', vi: 'Miêu tả tranh', prep: 45, speak: 30, focus: 'Bối cảnh chung -> Chủ thể chính (thì HTTD) -> Chi tiết phụ -> Cảm nhận/Suy đoán.' },
        { q: 'Q5–7', name: 'Respond to Questions', vi: 'Trả lời 3 câu hỏi khảo sát', prep: 3, speak: '15 / 15 / 30', focus: 'Đi thẳng vào ý chính ngay 2 giây đầu + 1–2 lý do/ví dụ cụ thể (Q7 dài 30s).' },
        { q: 'Q8–10', name: 'Respond Using Info Provided', vi: 'Trả lời dựa trên lịch trình/bảng biểu', prep: 45, speak: '15 / 15 / 30', focus: 'Q10 được phát Audio 2 lần để xác nhận hoặc đính chính thông tin sai.' },
        { q: 'Q11', name: 'Express an Opinion', vi: 'Trình bày quan điểm cá nhân', prep: 45, speak: 60, focus: 'Nêu lập trường rõ ràng + 2 luận điểm PEEL + ví dụ thực tế + kết luận ngắn.' }
      ],
      writing: [
        { q: 'Q1–5', name: 'Write a Sentence Based on a Picture', vi: 'Đặt câu miêu tả ảnh với 2 từ khóa', time: '8 phút chung', focus: 'Đúng ngữ pháp, dùng đúng dạng hoặc nguyên văn 2 từ cho sẵn, đúng ngữ cảnh ảnh.' },
        { q: 'Q6–7', name: 'Respond to a Written Request', vi: 'Viết Email phản hồi yêu cầu', time: '10 phút / email', focus: 'Đáp ứng đủ 3–4 nhiệm vụ trong đề (hỏi thông tin, đề xuất, xác nhận, phàn nàn).' },
        { q: 'Q8', name: 'Write an Opinion Essay', vi: 'Viết bài luận quan điểm (~300+ từ)', time: '30 phút', focus: 'Mở bài có Thesis rõ ràng, 2–3 đoạn thân bài lập luận chặt chẽ, từ nối học thuật.' }
      ]
    }
  };

  T.CEFR = [
    { cefr: 'A1', total: 120, l: 60, r: 60, label: 'Sơ cấp nhập môn', desc: 'Hiểu từ vựng quen thuộc và câu giao tiếp văn phòng cơ bản.' },
    { cefr: 'A2', total: 225, l: 110, r: 115, label: 'Sơ trung cấp', desc: 'Nắm ý chính trong thông báo ngắn, email đặt hàng, hỏi đường.' },
    { cefr: 'B1', total: 550, l: 275, r: 275, label: 'Trung cấp (Chuẩn ra trường phổ biến)', desc: 'Làm việc độc lập trong môi trường công sở quốc tế, đọc hiểu báo cáo chuẩn.' },
    { cefr: 'B2', total: 785, l: 400, r: 385, label: 'Trung cao cấp (Ưu thế ứng tuyển)', desc: 'Đàm phán hợp đồng, chủ trì họp nhóm đa quốc gia và phân tích văn bản phức tạp.' },
    { cefr: 'C1', total: 945, l: 490, r: 455, label: 'Thành thạo chuyên nghiệp', desc: 'Làm chủ sắc thái ngôn ngữ kinh doanh, bẫy ẩn ý và bài luận cấp quản lý.' }
  ];

  // ETS-calibrated non-linear score estimator (5–495 per section)
  T.scaleScore = function (lRatio, rRatio) {
    function curve(p) {
      const x = Math.max(0, Math.min(1, p || 0));
      let raw;
      if (x <= 0.12) raw = 5 + (x / 0.12) * 35;
      else if (x <= 0.85) raw = 40 + ((x - 0.12) / 0.73) * 380;
      else raw = 420 + ((x - 0.85) / 0.15) * 75;
      return Math.min(495, Math.max(5, Math.round(raw / 5) * 5));
    }
    const L = curve(lRatio), R = curve(rRatio), total = L + R;
    let cefr = 'Pre-A1';
    for (const row of T.CEFR) if (total >= row.total) cefr = row.cefr;
    return { L, R, total, cefr };
  };

  T.TOPICS = [
    { id: 't01', num: '01', name: 'Contracts & Negotiations', vi: 'Hợp đồng & Đàm phán', ic: '📜', color: '#B91C1C', desc: 'Ký kết, điều khoản, gia hạn, hủy bỏ và thương lượng thương mại.' },
    { id: 't02', num: '02', name: 'Marketing & Advertising', vi: 'Tiếp thị & Quảng cáo', ic: '📣', color: '#EA580C', desc: 'Chiến dịch ra mắt, thị phần, định vị thương hiệu và khảo sát khách hàng.' },
    { id: 't03', num: '03', name: 'Warranties & Customer Care', vi: 'Bảo hành & Chăm sóc KH', ic: '🛡️', color: '#D97706', desc: 'Đổi trả, khiếu nại, bồi hoàn, thời hạn bảo hành và dịch vụ hậu mãi.' },
    { id: 't04', num: '04', name: 'Business Planning & Strategy', vi: 'Kế hoạch & Chiến lược', ic: '🧭', color: '#059669', desc: 'Mở rộng quy mô, dự báo doanh thu, sáp nhập và định hướng dài hạn.' },
    { id: 't05', num: '05', name: 'Conferences & Events', vi: 'Hội nghị & Sự kiện', ic: '🎤', color: '#0284C7', desc: 'Hội thảo, diễn giả, đặt phòng họp, lịch trình và đăng ký tham dự.' },
    { id: 't06', num: '06', name: 'IT & Office Technology', vi: 'Công nghệ & Hệ thống IT', ic: '💻', color: '#2563EB', desc: 'Phần mềm, bảo mật, sao lưu, khắc phục sự cố mạng và nâng cấp máy chủ.' },
    { id: 't07', num: '07', name: 'Office Procedures & Admin', vi: 'Quy trình Văn phòng', ic: '🗂️', color: '#4F46E5', desc: 'Nội quy, thẻ ra vào, văn phòng phẩm, lưu trữ hồ sơ và phê duyệt.' },
    { id: 't08', num: '08', name: 'Manufacturing & Logistics', vi: 'Sản xuất & Chuỗi cung ứng', ic: '🏭', color: '#7C3AED', desc: 'Dây chuyền, kiểm định chất lượng, tồn kho, vận chuyển và giao nhận hàng.' },
    { id: 't09', num: '09', name: 'Correspondence & Memos', vi: 'Thư tín & Thông báo', ic: '✉️', color: '#9333EA', desc: 'Email nội bộ, biên bản họp, đính kèm tài liệu và chuyển phát nhanh.' },
    { id: 't10', num: '10', name: 'Recruiting & Careers', vi: 'Tuyển dụng & Nghề nghiệp', ic: '👔', color: '#DB2777', desc: 'Hồ sơ ứng tuyển, phỏng vấn, thư mời nhận việc và thăng tiến.' },
    { id: 't11', num: '11', name: 'Training & Onboarding', vi: 'Đào tạo & Phát triển', ic: '🎓', color: '#0D9488', desc: 'Hội nhập nhân sự mới, cố vấn nghề nghiệp, chứng chỉ và đánh giá năng lực.' },
    { id: 't12', num: '12', name: 'Finance & Benefits', vi: 'Tài chính, Lương & Phúc lợi', ic: '💹', color: '#B45309', desc: 'Ngân sách, kiểm toán, hóa đơn, lương thưởng, bảo hiểm và hoàn công tác phí.' }
  ];

  T.STRATEGIES = [
    {
      part: 'Part 1 · Photographs (6Q)',
      band: '450 → 990',
      steps: [
        'Quét nhanh trong 3 giây trước khi Audio đọc: Người (tư thế, tay cầm gì, hướng nhìn) hay Vật (vị trí, trạng thái).',
        'Nghe theo cụm [Chủ ngữ + Động từ + Tân ngữ]. Chỉ cần 1 yếu tố sai là gạch ngay phương án đó.',
        'Đề phòng thì bị động tiếp diễn "is being + V3/ed": chỉ đúng khi CÓ NGƯỜI đang thực hiện hành động đó trong ảnh.'
      ],
      traps: [
        'Bẫy động từ hành động khi ảnh vắng người (vd: "The chairs are being stacked" -> sai vì ghế đã xếp sẵn).',
        'Bẫy từ đồng âm/gần âm: copy / coffee, walk / work, file / pile, ladder / letter.',
        'Bẫy ngoại suy quá mức với đồ vật không xuất hiện trong khung hình.'
      ]
    },
    {
      part: 'Part 2 · Question–Response (25Q)',
      band: 'Target 21+/25',
      steps: [
        'Bắt trọn 2 từ đầu tiên của câu hỏi: Who / When / Where / Why / How long / How often / Would you mind...',
        'Câu hỏi WH- KHÔNG BAO GIỜ trả lời bằng Yes/No thuần túy (trừ cấu trúc phủ định ngắn nhưng rất hiếm).',
        'Ưu tiên đáp án gián tiếp mang tính thực tế ("I haven’t checked yet", "Ask Ms. Park", "It’s still under review").'
      ],
      traps: [
        'Bẫy lặp lại nguyên văn 1 từ trong câu hỏi (Repeated Word Trap) -> tỷ lệ sai lên đến ~85% trong ETS.',
        'Bẫy chuyển thì thời gian: "When will the report be ready?" — sai nếu trả lời mốc quá khứ không liên quan.',
        'Bẫy Yes/No đảo ngược nghĩa với "Would you like A or B?" (Câu hỏi lựa chọn KHÔNG dùng Yes/No).'
      ]
    },
    {
      part: 'Part 3 & 4 · Conversations & Talks (69Q)',
      band: 'Pre-read 3 câu/lượt',
      steps: [
        'Tận dụng tối đa 8 giây nghỉ giữa các bài để ĐỌC TRƯỚC 3 câu hỏi của bài kế tiếp — gạch chân từ khóa Who / Topic / Action.',
        'Đáp án thường xuất hiện TUẦN TỰ từ câu 1 -> câu 3 trong mạch hội thoại/bài nói.',
        'Với câu hỏi Graphic (bảng giá, sơ đồ, lịch trình): nhìn cột KHÔNG được đọc tên trong Audio vì ETS hay hỏi cột đối chiếu còn lại.'
      ],
      traps: [
        'Bẫy đổi ý giữa chừng ("I was going to book Room A, but it’s under renovation, so let’s reserve Room C").',
        'Bẫy câu hỏi hàm ý ("What does the speaker mean when he says...?") — nghe kỹ câu ngay trước và sau câu trích dẫn.',
        'Đừng dừng lại suy nghĩ câu lỡ trượt: bỏ ngay để đọc trước bộ 3 câu tiếp theo, tránh hiệu ứng domino mất điểm.'
      ]
    },
    {
      part: 'Part 5 · Incomplete Sentences (30Q · ~12 phút)',
      band: 'Tốc độ <= 25s/câu',
      steps: [
        'Bước 1 (3s): Nhìn 4 đáp án trước! Nếu cùng gốc từ -> Câu Từ loại (POS), không cần dịch hết cả câu.',
        'Bước 2 (5s): Xác định vị trí chỗ trống đứng trước danh từ, sau mạo từ, sau be/linking verb, hay bổ nghĩa động từ.',
        'Bước 3 (15s): Nếu 4 đáp án khác nghĩa hoàn toàn -> Câu Từ vựng: xét giới từ đi kèm (collocation) và ngữ cảnh câu.'
      ],
      traps: [
        'Động từ chia sai chủ ngữ thực vì dính cụm giới từ chen giữa ("The list of approved vendors + IS...").',
        'Nhầm Liên từ (+ S + V: although, because, while) với Giới từ (+ Noun/V-ing: despite, because of, during).',
        'Bẫy đuôi tính từ/danh từ đặc biệt: proposal / arrival / approval / professional (danh từ đuôi -al) hay friendly / costly (tính từ đuôi -ly).'
      ]
    },
    {
      part: 'Part 6 · Text Completion (16Q · ~8 phút)',
      band: 'Liên kết đoạn',
      steps: [
        'Đọc lướt dòng tiêu đề (Subject/Title) để nắm ngay loại văn bản: Email xin nghỉ, Thông báo bảo trì, hay Thư quảng cáo.',
        'Với 3 câu ngữ pháp/từ vựng: xét thì và từ nối giữa câu liền trước và liền sau.',
        'Với câu Điền 1 câu hoàn chỉnh: tìm đại từ thay thế ("That software...", "This delay...") khớp với câu trước hoặc câu sau.'
      ],
      traps: [
        'Chọn thì động từ chỉ nhìn riêng câu chứa ô trống mà bỏ qua mốc thời gian ở đầu đoạn văn.',
        'Câu điền đoạn có giọng điệu lệch pha với thể loại văn bản (vd: quá suồng sã trong thông cáo báo chí).'
      ]
    },
    {
      part: 'Part 7 · Reading Comprehension (54Q · ~55 phút)',
      band: 'Paraphrase & Cross-link',
      steps: [
        'Đọc câu hỏi trước để định vị từ khóa (Tên riêng, ngày tháng, số tiền, thuật ngữ) rồi scan ngược lại đoạn văn.',
        '90% đáp án đúng là DIỄN ĐẠT LẠI (Paraphrase) từ bài đọc (vd: "free of charge" -> "complimentary"; "until Friday" -> "no later than Friday").',
        'Ở Double/Triple Passage, ít nhất 1–2 câu BẮT BUỘC ghép thông tin từ 2 văn bản (vd: tra tên mã đơn hàng ở Email rồi sang Invoice tìm ngày giao).'
      ],
      traps: [
        'Bẫy Copy-Paste: Phương án chứa đúng nguyên cụm từ trong bài nhưng làm biến đổi chủ ngữ hoặc điều kiện phủ định.',
        'Quá sa đà 1 câu NOT/TRUE khó mất >3 phút dẫn đến thiếu giờ cho 15 câu cuối dễ ăn điểm hơn.'
      ]
    }
  ];

  T.GRAMMAR_UNITS = [
    {
      id: 'g01', title: '1. Word Families (Từ loại · Hậu tố cốt lõi)',
      formula: 'a/an/the + [ADV] + ADJ + NOUN | Linking Verb (be, seem, remain, become) + ADJ | Verb + ADV',
      tips: 'Cẩn thận danh từ ghép (customer satisfaction, safety regulations, product launch) — chỗ trống trước 1 danh từ vẫn có thể là danh từ phụ tạo thành N+N!',
      watch: 'Chú ý đuôi danh từ -al (approval, renewal, proposal, arrival, referral) & tính từ đuôi -ly (costly, timely, orderly, weekly).',
      ex: [
        { q: 'All staff members must obtain written _____ from their department supervisor before booking travel.', ans: 'approval', why: 'Sau tính từ "written" và trước giới từ "from" cần Danh từ -> approval (sự phê duyệt).' },
        { q: 'The newly updated billing software runs _____ even when processing thousands of invoices.', ans: 'smoothly', why: 'Bổ nghĩa cho nội động từ "runs" cần Trạng từ -> smoothly.' }
      ]
    },
    {
      id: 'g02', title: '2. Verb Tenses & Time Markers (Thì động từ)',
      formula: 'Since / For / Recently / Over the past decade -> HTHT | By + mốc Tương lai -> Tương lai hoàn thành (will have V3)',
      tips: 'Trong mệnh đề trạng ngữ chỉ thời gian & điều kiện (when, as soon as, before, until, once, if), KHÔNG dùng will/would -> dùng Hiện tại đơn mang nghĩa tương lai!',
      watch: 'Mốc "since + quá khứ đơn", mệnh đề chính chia Hiện tại hoàn thành (has/have V3).',
      ex: [
        { q: 'As soon as the inspection team _____ its final safety audit, operations will resume.', ans: 'completes', why: 'Sau liên từ thời gian "As soon as" diễn tả tương lai dùng Hiện tại đơn.' },
        { q: 'By the end of next quarter, our subsidiary _____ three new distribution hubs in Southeast Asia.', ans: 'will have opened', why: '"By the end of next quarter" là mốc trước thời điểm tương lai -> Tương lai hoàn thành.' }
      ]
    },
    {
      id: 'g03', title: '3. Passive Voice vs Active (Bị động & Chủ động)',
      formula: 'S (vật) + be + V3/ed (+ by / to V / prep) | S + V(chủ động) + O (Danh từ ngay sau)',
      tips: 'Mẹo 3 giây: Nhìn NGAY SAU chỗ trống. Nếu thấy Tân ngữ trực tiếp (a/the/your + Noun) -> ưu tiên CHỦ ĐỘNG (trừ động từ 2 tân ngữ: give, offer, award, provide). Nếu thấy giới từ/to-V/dấu chấm -> BỊ ĐỘNG.',
      watch: 'Nhóm nội động từ KHÔNG BAO GIỜ chia bị động: happen, occur, arrive, exist, remain, appear, emerge, disappear.',
      ex: [
        { q: 'All confidential client records must _____ in the encrypted cloud archive.', ans: 'be stored', why: 'Chủ ngữ vật "records" + ngay sau là giới từ "in" (không có tân ngữ) -> Bị động.' },
        { q: 'An unexpected power outage _____ during yesterday’s keynote presentation.', ans: 'occurred', why: '"occur" là nội động từ, tuyệt đối không dùng dạng "was occurred".' }
      ]
    },
    {
      id: 'g04', title: '4. Subject–Verb Agreement (Hòa hợp Chủ – Vị)',
      formula: 'The number of + N(nhiều) + V(ít) | A number of + N(nhiều) + V(nhiều) | V-ing / To-V / Mệnh đề Danh từ + V(ít)',
      tips: 'Gạch bỏ mọi cụm giới từ (of..., in..., including..., along with...) nằm giữa Chủ ngữ và Động từ để tìm danh từ hạt nhân chính.',
      watch: 'Each / Every + N(ít) + V(ít); Either A or B / Neither A nor B chia động từ theo danh từ B gần nhất.',
      ex: [
        { q: 'A comprehensive overview of upcoming tax reforms _____ included in today’s newsletter.', ans: 'is', why: 'Chủ ngữ lõi là "overview" (số ít), không phải "reforms".' },
        { q: 'Neither the branch manager nor her assistants _____ available for tomorrow’s briefing.', ans: 'are', why: '"Neither A nor B" chia theo B ("assistants" -> số nhiều).' }
      ]
    },
    {
      id: 'g05', title: '5. Infinitives & Gerunds (To-V vs V-ing)',
      formula: 'To-V: decide, plan, expect, fail, intend, offer, promise, manage | V-ing: avoid, consider, delay, postpone, suggest, recommend, finish, enjoy',
      tips: 'Đặc sản ETS: cụm "look forward to / be committed to / be dedicated to / object to / contribute to + V-ing / Noun" (TO ở đây là GIỚI TỪ, không phải to-V nguyên mẫu!).',
      watch: 'Enable / Allow / Permit / Advise / Encourage + O + to V | Make / Let / Have + O + V(nguyên thể).',
      ex: [
        { q: 'We look forward to _____ your revised budget proposal before Friday afternoon.', ans: 'receiving', why: 'Cấu trúc cố định "look forward to + V-ing".' },
        { q: 'The newly installed automation tools enable technicians _____ diagnostics twice as fast.', ans: 'to perform', why: '"enable + Someone + to do something".' }
      ]
    },
    {
      id: 'g06', title: '6. Participles (Phân từ V-ing & V-ed)',
      formula: 'V-ing (Chủ động / Gây ra cảm giác: disappointing, surprising, existing) | V-ed (Bị động / Cảm nhận: disappointed, enclosed, attached, revised)',
      tips: 'Đứng trước danh từ: dùng V-ed nếu danh từ chịu tác động ("attached document", "updated schedule", "proposed merger"), dùng V-ing nếu danh từ tự mang bản chất hành động ("growing demand", "leading manufacturer").',
      watch: 'Rút gọn mệnh đề trạng ngữ đồng chủ ngữ: "[Having finished / Reviewed carefully], the report was submitted." — đối chiếu chủ ngữ vế chính!',
      ex: [
        { q: 'Please sign and return the _____ agreement no later than May 15.', ans: 'enclosed', why: 'Bản hợp đồng "được đính kèm" -> bị động -> enclosed.' },
        { q: '_____ in downtown Osaka, the flagship store attracts over 4,000 visitors daily.', ans: 'Located', why: 'Rút gọn bị động "The flagship store is located..." -> Located.' }
      ]
    },
    {
      id: 'g07', title: '7. Relative Clauses & Noun Clauses (Mệnh đề Quan hệ)',
      formula: 'Person: who / whom / whose (+ N) | Thing: which / that | Không dùng "that" sau dấu phẩy hoặc giới từ (in which, for whom)!',
      tips: 'Phân biệt WHAT (= the thing that, đã bao gồm tiền ngữ nên trước what KHÔNG có danh từ) với WHICH/THAT (trước phải có danh từ làm tiền ngữ).',
      watch: 'Whose + Noun(chưa xác định): "applicants whose resumes show..." luôn đi liền danh từ không có mạo từ a/the.',
      ex: [
        { q: 'Consultants _____ expertise spans renewable energy are invited to submit proposals.', ans: 'whose', why: 'Chỉ sở hữu: chuyên môn CỦA các cố vấn ("whose expertise").' },
        { q: 'The committee reached a consensus on the venue in _____ the annual gala will take place.', ans: 'which', why: 'Sau giới từ "in" dùng "which" (tuyệt đối không dùng "that" hay "where").' }
      ]
    },
    {
      id: 'g08', title: '8. Conjunctions vs Prepositions (Liên từ vs Giới từ)',
      formula: 'Liên từ (+ S + V): although/though/even though, because/since, while/whereas | Giới từ (+ Noun/V-ing): despite/in spite of, because of/due to/owing to, during',
      tips: 'Nhìn ngay sau chỗ trống đến dấu phẩy: có cụm Chủ + Vị hoàn chỉnh thì chọn LIÊN TỪ; chỉ có Danh từ/cụm V-ing thì chọn GIỚI TỪ!',
      watch: 'Trạng từ liên kết (However, Therefore, Nevertheless, Moreover, Otherwise) đứng giữa dấu chấm/chấm phẩy và DẤU PHẨY: "...; however, ...".',
      ex: [
        { q: '_____ heavy rainfall delayed construction by three days, the bridge opened on schedule.', ans: 'Although', why: 'Phía sau có mệnh đề đầy đủ S ("heavy rainfall") + V ("delayed") -> Liên từ.' },
        { q: 'Ticket sales rose 18% this month _____ the aggressive social media campaign.', ans: 'owing to', why: 'Phía sau chỉ là cụm danh từ "the aggressive social media campaign" -> Giới từ.' }
      ]
    },
    {
      id: 'g09', title: '9. Pronouns & Determiners (Đại từ & Hạn định từ)',
      formula: 'I / me / my / mine / myself | Another + N(đếm được số ít) | Other + N(nhiều/KĐĐ) | Others (đại từ thay N nhiều)',
      tips: 'Đại từ phản thân (-self/-selves) dùng khi Chủ ngữ và Tân ngữ là 1 người, hoặc nhấn mạnh ngay sau Chủ ngữ/cuối câu ("built by the founder himself").',
      watch: 'Each other (2 đối tượng) vs one another (3+); Those who... (những người mà... -> luôn chia động từ số nhiều).',
      ex: [
        { q: 'Ms. Sato insisted on inspecting the prototype factory _____ before signing the lease.', ans: 'herself', why: 'Nhấn mạnh chính cô Sato tự mình kiểm tra -> đại từ phản thân herself.' },
        { q: 'Employees seeking reimbursement must submit _____ original receipts to Accounting.', ans: 'their', why: 'Trước cụm danh từ "original receipts" cần tính từ sở hữu matching "Employees" -> their.' }
      ]
    },
    {
      id: 'g10', title: '10. Comparatives & Degree (So sánh & Trạng từ nhấn mạnh)',
      formula: 'Nhấn mạnh so sánh hơn: much / far / even / a lot / significantly + MORE/ADJ-er (CẤM dùng "very" trước so sánh hơn!)',
      tips: '"The + so sánh hơn + S + V, the + so sánh hơn + S + V" (càng... càng...). Trong so sánh bằng: as + ADJ/ADV + as.',
      watch: 'Gặp "very" với so sánh hơn -> gạch luôn; gặp "more than twice as fast as" -> đúng chuẩn ETS.',
      ex: [
        { q: 'With the upgraded fiber-optic line, downloads are _____ faster than before.', ans: 'significantly', why: 'Nhấn mạnh tính từ so sánh hơn "faster" -> significantly / far / much (không dùng very).' }
      ]
    },
    {
      id: 'g11', title: '11. Conditionals & Inversion (Câu điều kiện & Đảo ngữ)',
      formula: 'Loại 1: If S+V(HTĐ), S+will V | Loại 2: If S+V2/were, S+would V | Loại 3: If S+had V3, S+would have V3',
      tips: 'Đảo ngữ loại bỏ IF (hay ra ở band 800+): Should + S + V(nt) (Loại 1 trang trọng trong thông báo) | Were + S + to V (Loại 2) | Had + S + V3 (Loại 3).',
      watch: 'Provided (that) / As long as (= If); Unless (= If... not); In case (+ mệnh đề phòng trường hợp).',
      ex: [
        { q: '_____ you require any technical assistance during setup, contact our 24/7 help desk.', ans: 'Should', why: 'Đảo ngữ câu điều kiện loại 1 trang trọng (= If you should require...).' },
        { q: '_____ the supplier notified us earlier, we could have secured an alternate vendor.', ans: 'Had', why: 'Đảo ngữ điều kiện loại 3 (= If the supplier had notified...), vế sau "could have secured".' }
      ]
    },
    {
      id: 'g12', title: '12. Business Prepositions & Fixed Phrases (Giới từ ETS)',
      formula: 'by + phương thức / hạn chót (no later than) | within + khoảng thời gian | throughout + suốt giai đoạn | prior to = before',
      tips: 'Nhóm giới từ chỉ không gian/thời gian/vai trò cực hay ra: on behalf of (đại diện), in accordance with (tuân theo), subject to (tùy thuộc/chịu), regardless of (bất chấp).',
      watch: 'Phân biệt "by Friday" (hạn chót hoàn thành <= Thứ Sáu) với "until Friday" (hành động kéo dài liên tục tới Thứ Sáu).',
      ex: [
        { q: 'All warranty claims must be filed _____ thirty days of the original purchase date.', ans: 'within', why: 'Trong vòng khoảng thời gian 30 ngày -> within.' },
        { q: 'This promotional discount cannot be used in _____ with any other voucher.', ans: 'conjunction', why: 'Cụm cố định "in conjunction with" (kết hợp cùng với).' }
      ]
    }
  ];

  T.CONFUSABLES = [
    { pair: 'appraise vs apprise', a: 'appraise /əˈpreɪz/ = định giá, đánh giá (tài sản, năng lực)', b: 'apprise /əˈpraɪz/ = thông báo cho ai biết (apprise sb of sth)', ex: 'The bank will appraise the building, and we will apprise investors of the result.' },
    { pair: 'complimentary vs complementary', a: 'complimentary = miễn phí / khen ngợi ("complimentary breakfast")', b: 'complementary = bổ sung cho nhau ("complementary skills")', ex: 'Guests enjoy complimentary Wi-Fi alongside complementary spa-gym packages.' },
    { pair: 'economic vs economical', a: 'economic = thuộc nền kinh tế ("economic growth")', b: 'economical = tiết kiệm, hiệu quả kinh tế ("economical hybrid car")', ex: 'Economic analysts praised our economical approach to energy consumption.' },
    { pair: 'ensure vs insure vs assure', a: 'ensure + sth = đảm bảo điều gì xảy ra', b: 'insure = mua bảo hiểm | assure + sb + that = cam đoan với ai', ex: 'Quality checks ensure safety; we insure all shipments and assure clients of timely delivery.' },
    { pair: 'personnel vs personal', a: 'personnel /ˌpɜːrsəˈnel/ = nhân sự (danh từ không đếm được, chia V nhiều khi chỉ nhân viên)', b: 'personal /ˈpɜːrsənl/ = cá nhân, riêng tư (tính từ)', ex: 'All personnel are asked not to store personal items in the hallway.' },
    { pair: 'stationary vs stationery', a: 'stationary = đứng yên, bất động (a = standstill)', b: 'stationery = văn phòng phẩm (e = envelopes/paper)', ex: 'Order new stationery for the desk next to the stationary printer.' },
    { pair: 'considerable vs considerate', a: 'considerable = đáng kể, lớn lao ("considerable savings")', b: 'considerate = chu đáo, ân cần ("a considerate colleague")', ex: 'A considerate manager helped us achieve considerable cost reductions.' },
    { pair: 'principal vs principle', a: 'principal = hiệu trưởng / tiền gốc / chính yếu (tính từ)', b: 'principle = nguyên tắc, nguyên lý ("in principle")', ex: 'Our principal objective is upholding ethical business principles.' },
    { pair: 'attend vs attend to', a: 'attend + event = tham dự (KHÔNG dùng to!)', b: 'attend to + sb/task = chăm sóc, xử lý việc gì', ex: 'Please attend the morning briefing after attending to urgent client emails.' },
    { pair: 'rise vs raise vs arise', a: 'rise (rose-risen): tự tăng lên (nội ĐT) | arise: phát sinh vấn đề', b: 'raise (raised-raised) + Object: làm tăng cái gì / huy động vốn', ex: 'Demand rose sharply, prompting management to raise output before shortages arise.' },
    { pair: 'affect vs effect', a: 'affect (verb) = tác động đến | affect + O', b: 'effect (noun) = tác động, hiệu ứng (verb ít gặp = bring about)', ex: 'Tariffs will affect supply chains; the long-term effect remains under study.' },
    { pair: 'beside vs besides', a: 'beside (giới từ) = ở bên cạnh (vị trí)', b: 'besides (giới từ/trạng từ) = ngoài ra, bên cạnh đó (= in addition to)', ex: 'Besides the brochure on the table beside the lamp, bring two pens.' },
    { pair: 'lay vs lie', a: 'lay (laid-laid) + O = đặt, để cái gì xuống', b: 'lie (lay-lain) = nằm (nội ĐT) | lie (lied-lied) = nói dối', ex: 'Please lay the blueprints flat on the counter so nothing lies underneath.' },
    { pair: 'later vs latter', a: 'later = muộn hơn, sau này (thời gian)', b: 'the latter = cái/người được nhắc sau (trong 2 đối tượng: former vs latter)', ex: 'We considered both Chicago and Austin; the latter offered lower later-stage taxes.' },
    { pair: 'historic vs historical', a: 'historic = mang tính lịch sử, bước ngoặt ("a historic merger")', b: 'historical = thuộc về dữ liệu/nghiên cứu lịch sử ("historical records")', ex: 'Today’s historic milestone will enter the company’s historical archives.' },
    { pair: 'access vs excess', a: 'access (to) = quyền truy cập, lối vào', b: 'excess (of) = sự dư thừa, vượt mức ("in excess of")', ex: 'Only directors have access to reports showing budget excess over $50,000.' }
  ];

  T.SW_TEMPLATES = {
    speaking: [
      {
        part: 'Q1–2 · Read Aloud (45s prep · 45s speak)',
        frame: 'Chiến thuật 3 bước: (1) Tìm dấu phẩy/liệt kê để ngắt nhịp nhấn giọng (Rising – Rising – Falling: A↗, B↗, and C↘); (2) Đọc rõ âm cuối -s/-ed/-t/-d và trọng âm danh từ ghép; (3) Giữ tốc độ đều ~135 wpm, không nuốt chữ cuối câu.',
        sample: 'Attention, shoppers! Due to inventory maintenance, our East Wing café will close at 4:00 P.M. today, Tuesday, October 12. All other departments—including Electronics, Home Goods, and Apparel—will remain open until 9:00 P.M. We apologize for any inconvenience and appreciate your cooperation.',
        audioAccent: 'US'
      },
      {
        part: 'Q3–4 · Describe a Picture (45s prep · 30s speak)',
        frame: 'Khung 4 câu vàng 30 giây:\n1. Khái quát: "This photo shows a [outdoor/office/retail] scene of [who/where]."\n2. Tâm điểm (HTTD): "In the foreground/center, a man/woman in [attire] is [V-ing]..."\n3. Hậu cảnh: "Behind them / On the right, several colleagues/items are..."\n4. Ấn tượng chung: "Overall, the atmosphere looks busy, focused, and collaborative."',
        sample: 'This photograph shows a bright modern conference room during a team meeting. In the center, a woman wearing a navy blazer is pointing toward charts displayed on a large monitor while presenting to three colleagues seated around an oval table. Several notebooks, coffee cups, and laptops are placed neatly on the table. Overall, everyone appears attentive and engaged in the discussion.',
        audioAccent: 'US'
      },
      {
        part: 'Q5–7 · Respond to Questions (3s prep · 15s / 15s / 30s)',
        frame: 'Q5–6 (15s): [Câu trả lời trực tiếp] + [1 lý do + 1 ví dụ cụ thể].\nQ7 (30s): [Quan điểm rõ] -> [First, lý do 1 + ví dụ] -> [Second, lý do 2] -> [That is why...]. Không ngập ngừng "uh/um" khi chuyển ý!',
        sample: 'Q7 Sample: I definitely prefer working in an office that offers flexible hybrid hours. First, working from home twice a week saves over an hour of daily commuting, allowing me to start deep analytical tasks with full energy. Second, meeting teammates in person three days a week keeps communication fast and builds stronger trust. For these reasons, a hybrid schedule maximizes both productivity and collaboration.',
        audioAccent: 'UK'
      },
      {
        part: 'Q8–10 · Respond Using Information Provided (45s prep + 15/15/30s)',
        frame: 'Đọc lướt Tiêu đề, Thời gian, Địa điểm, Ghi chú chân trang (chú ý dấu * Canceled / Changed!).\nQ10 (nghe 2 lần): "Actually, I am afraid that information is outdated. According to the schedule, [thông tin đúng]..."',
        sample: 'Actually, there seems to be a slight mix-up with that information. The afternoon cybersecurity workshop is not in Room 204; instead, it has been moved to Grand Hall B from 2:00 P.M. to 3:30 P.M. Furthermore, Dr. Hannah Lin—not Mr. Carter—will lead the session, and digital handouts are included free with registration.',
        audioAccent: 'US'
      },
      {
        part: 'Q11 · Express an Opinion (45s prep · 60s speak)',
        frame: 'Mở bài (8s): "In my opinion / I strongly believe that..."\nThân bài 1 (20s): "First and foremost, [Ý 1]. For instance, [Ví dụ thực tế]..."\nThân bài 2 (22s): "In addition, [Ý 2]. This leads to [Kết quả]..."\nKết (8s): "For these two reasons, I am convinced that..."',
        sample: 'I firmly believe that companies should invest heavily in continuous employee training even during tight budgets. First and foremost, rapid changes in software and artificial intelligence quickly make old workflows obsolete; by upskilling current staff, firms boost output without expensive external recruiting. In addition, structured mentorship makes employees feel valued, which dramatically lowers turnover rates and preserves institutional knowledge. Therefore, employee training is a strategic investment rather than an optional cost.',
        audioAccent: 'US'
      }
    ],
    writing: [
      {
        part: 'Q1–5 · Sentence Based on Picture (5 câu · 8 phút)',
        frame: 'Nguyên tắc vàng ETS: (1) Dùng đúng 100% 2 từ gợi ý (được chia thì/số nhiều danh từ nếu không khóa dạng, nhưng an toàn nhất giữ nguyên từ loại); (2) Mỗi câu đúng 1 mệnh đề rõ ràng hoặc 1 liên từ (while / because / in order to); (3) Không sai chính tả hay mạo từ a/an/the.',
        samples: [
          { keywords: 'technician / inspect', sentence: 'A female technician wearing safety glasses is carefully inspecting the solar panel on the roof.' },
          { keywords: 'beside / laptop', sentence: 'Several paper documents are stacked neatly beside the open laptop on the wooden desk.' },
          { keywords: 'passenger / board', sentence: 'A line of passengers is waiting patiently at Gate 4 in order to board the morning train.' }
        ]
      },
      {
        part: 'Q6–7 · Respond to a Written Request (10 phút/email · 50–120 từ)',
        frame: 'Checklist bắt buộc đủ điểm tối đa (Score 4/4):\n• Greeting lịch sự ("Dear Mr./Ms. ...,")\n• Mở đầu cảm ơn / nêu lý do viết thư\n• Xử lý đủ 3 gạch đầu dòng yêu cầu (1 Request / 1 Suggestion / 1 Question...)\n• Câu kết thiện chí ("Please let me know if...") + Sign-off ("Sincerely, [Name]").',
        modelPrompt: 'Bạn là nhân viên phụ trách sự kiện. Khách hàng hỏi thuê phòng hội nghị cho 80 người vào thứ Sáu tuần tới, cần máy chiếu, tiệc trà và chỗ đậu xe. Hãy trả lời xác nhận phòng trống, nêu 1 lựa chọn nâng cấp và hỏi 1 thông tin cần thiết.',
        modelAnswer: 'Dear Ms. Reyes,\n\nThank you for considering Horizon Conference Center for your upcoming corporate seminar next Friday. I am pleased to confirm that our Sapphire Ballroom, which comfortably accommodates up to 100 guests, is currently available on that date.\n\nThe rental package includes dual HD projectors, wireless microphones, and complimentary underground parking for your attendees. If you would like to elevate the guest experience, we can also upgrade the standard coffee break to an organic pastry and fruit buffet for an additional $8 per person.\n\nCould you please let me know what time your team plans to arrive for audiovisual setup? I look forward to helping make your event a success.\n\nBest regards,\nMinh Tran\nEvent Coordinator'
      },
      {
        part: 'Q8 · Opinion Essay (30 phút · Khuyên >= 300 từ)',
        frame: 'Cấu trúc 4 đoạn chuẩn 200/200:\n• Intro (45–55w): Paraphrase chủ đề + nêu quan điểm dứt khoát (Thesis Statement).\n• Body 1 (95–110w): Luận điểm 1 -> Giải thích nguyên nhân -> Ví dụ doanh nghiệp thực tế -> Tác động.\n• Body 2 (95–110w): Luận điểm 2 -> Thừa nhận mặt trái nhỏ (nhượng bộ nhẹ) -> Phản biện giữ vững lập trường.\n• Conclusion (40–50w): Khẳng định lại Thesis bằng từ ngữ mới + thông điệp hướng tới tương lai.',
        modelPrompt: 'Some companies prefer to promote managers from within the organization, while others prefer to hire experienced managers from outside. Which approach do you think is more effective for a company’s long-term success? Give specific reasons and examples.',
        modelAnswer: 'Determining whether to promote internal staff or recruit external executives is a pivotal decision for any growing organization. Although bringing in outside leaders can occasionally introduce fresh perspectives, I firmly believe that promoting managers from within is far more effective for sustainable, long-term corporate success.\n\nFirst and foremost, internal managers possess invaluable institutional knowledge that cannot be learned overnight. An employee who has spent several years working across departments already understands the company’s workflows, legacy systems, client expectations, and subtle cultural norms. When such an individual steps into a leadership role, transition time is minimal and costly strategic missteps are largely avoided. For example, at major technology and logistics firms, leaders who began as frontline analysts consistently resolve operational bottlenecks faster than newcomers who must spend their first six months simply mapping internal processes.\n\nSecond, a clear policy of internal promotion powerfully boosts employee morale, loyalty, and retention. When junior staff observe that dedication and measurable achievements genuinely lead to career advancement, they become far more engaged and invested in the firm’s mission. Conversely, if high-performing employees repeatedly watch top roles go to external candidates, resentment grows and key talent often leaves for competitors, resulting in expensive recruitment and onboarding cycles.\n\nCritics sometimes argue that hiring outsiders prevents stagnation and brings competitors’ best practices in-house. While this benefit holds true in crisis turnarounds, progressive organizations can gain those same fresh insights more safely through targeted executive workshops, industry conferences, and external consultants without sacrificing internal trust.\n\nIn conclusion, prioritizing internal promotion equips companies with deeply knowledgeable leaders while cultivating a motivated, loyal workforce. Over the long run, investing in the growth of existing talent remains the surest foundation for enduring excellence.'
      }
    ]
  };
})(window);
