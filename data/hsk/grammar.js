/* =====================================================================
   HSK_GRAMMAR — Bản đồ Ngữ pháp HSK 3.0 (Cấp 1–9 chuẩn GF0025-2021)
   + 30 Bài tập Sắp xếp Câu (组句) + 32 Công thức Ghép Bộ Thủ Chiết tự
   ===================================================================== */
(function(){

const POINTS = [
  /* ---------- HSK 1 (Sơ cấp 1) ---------- */
  { id:'g1-1', lv:'1', cat:'Cấu trúc câu cơ bản', title:'Câu vị ngữ chữ 是 (shì) & Phủ định 不是',
    formula:'Chủ ngữ + 是 / 不是 + Danh từ / Cụm danh từ',
    explain:'Dùng để giới thiệu tên, nghề nghiệp, quốc tịch, mối quan hệ. Tuyệt đối KHÔNG dùng 是 trực tiếp trước tính từ kiểu "Tôi rất tốt = *我是很好" (phải dùng 我很好).',
    trap:'Sai hay gặp của người Việt: "Cô ấy rất đẹp" nói *她是很漂亮 → Đúng là 她很漂亮 (thường thêm phó từ 很).',
    ex:[
      ['我是越南学生。','Wǒ shì Yuènán xuésheng.','Tôi là học sinh Việt Nam.'],
      ['他不是老师，他是医生。','Tā bú shì lǎoshī, tā shì yīshēng.','Anh ấy không phải giáo viên, anh ấy là bác sĩ.']
    ]
  },
  { id:'g1-2', lv:'1', cat:'Câu nghi vấn', title:'3 kiểu câu hỏi căn bản: 吗 · 呢 · Đại từ nghi vấn',
    formula:'Câu trần thuật + 吗？ | Danh từ + 呢？ | S + V + 什么 / 谁 / 哪儿 / 几 / 多少？',
    explain:'• Thêm 吗 cuối câu trần thuật để hỏi Có–Không (không đảo ngữ). • A + 呢？ hỏi lại ("Còn A thì sao?") hoặc hỏi vị trí ("A đâu?"). • Đại từ nghi vấn (什么 gì, 谁 ai, 哪儿 ở đâu, 几 mấy ≤10, 多少 bao nhiêu) giữ nguyên vị trí của phần cần hỏi.',
    trap:'Không bao giờ đặt 吗 vào câu đã có đại từ nghi vấn (*你叫什么名字吗？ là SAI!).',
    ex:[
      ['你喝茶吗？— 我不喝茶，我喝水。','Nǐ hē chá ma? — Wǒ bù hē chá, wǒ hē shuǐ.','Bạn uống trà không? — Tôi không uống trà, tôi uống nước.'],
      ['你的书包在哪儿？','Nǐ de shūbāo zài nǎr?','Cặp sách của bạn ở đâu?']
    ]
  },
  { id:'g1-3', lv:'1', cat:'Trạng ngữ & Trợ từ', title:'Trạng ngữ Thời gian – Địa điểm (在) & Trợ từ sở hữu 的',
    formula:'S + (Thời gian) + 在 + Địa điểm + V + O  |  Định ngữ + 的 + Danh từ trung tâm',
    explain:'Trật tự Vàng tiếng Trung: Thời gian & Địa điểm LUÔN đứng TRƯỚC động từ! Khi chỉ quan hệ thân thích hoặc tập thể gần (我妈妈, 我学校) có thể lược bỏ 的.',
    trap:'Trái với tiếng Việt ("Tôi ăn cơm ở nhà" → tiếng Trung phải đặt Ở NHÀ trước: 我在家吃饭).',
    ex:[
      ['我明天上午九点在学校学习汉语。','Wǒ míngtiān shàngwǔ jiǔ diǎn zài xuéxiào xuéxí Hànyǔ.','9 giờ sáng mai tôi học tiếng Hán ở trường.'],
      ['这是我爸爸的新手机。','Zhè shì wǒ bàba de xīn shǒujī.','Đây là điện thoại mới của bố tôi.']
    ]
  },
  { id:'g1-4', lv:'1', cat:'Động thái & Năng nguyện', title:'Phân biệt 不 vs 没(有) & Trợ từ 了 · Động từ 会 / 能 / 想',
    formula:'S + 不 + V(hiện tại/tương lai/ý chí)  |  S + 没(有) + V(quá khứ)  |  S + V + 了',
    explain:'• Phủ định 有 luôn dùng 没有 (tuyệt đối không nói *不有). • 不 phủ định thói quen, sự thật hoặc ý muốn; 没(有) phủ định việc ĐÃ xảy ra trong quá khứ (khi dùng 没 phủ định quá khứ phải bỏ 了 cuối!). • 会 chỉ kỹ năng học được / dự đoán "sẽ"; 能 chỉ khả năng khách quan hoặc xin phép.',
    trap:'Sai kinh điển: *我昨天没去了 → Đúng phải bỏ 了: 我昨天没去。',
    ex:[
      ['你会说汉语吗？— 我会说一点儿。','Nǐ huì shuō Hànyǔ ma? — Wǒ huì shuō yìdiǎnr.','Bạn biết nói tiếng Hán không? — Tôi biết nói một chút.'],
      ['昨天我买了一本汉语书，今天没去超市。','Zuótiān wǒ mǎi le yì běn Hànyǔ shū, jīntiān méi qù chāoshì.','Hôm qua tôi đã mua một quyển sách tiếng Hán, hôm nay không đi siêu thị.']
    ]
  },
  { id:'g1-5', lv:'1', cat:'Số đếm & Lượng từ', title:'Số đếm, Giờ giấc, Ngày tháng & Lượng từ 个 · 本 · 块 · 件',
    formula:'Số từ + Lượng từ + Danh từ  |  2 + Lượng từ dùng 两 (liǎng)',
    explain:'Trong tiếng Trung hiện đại giữa Số và Danh từ BẮT BUỘC có Lượng từ (tuy nhiên 年, 天, 分钟 tự thân là đơn vị thời gian nên không cần 个). Trước lượng từ dùng 两 (两个人 hai người, 两本书 hai quyển sách), không dùng *二个.',
    trap:'Số điện thoại/số nhà số 1 thường đọc yāo; giờ 2:00 đọc 两点 (liǎng diǎn), 15 phút là 一刻, 30 phút là 半.',
    ex:[
      ['现在几点？— 现在十点半。','Xiànzài jǐ diǎn? — Xiànzài shí diǎn bàn.','Bây giờ mấy giờ? — Mười giờ rưỡi.'],
      ['我买两本杂志和三件衣服。','Wǒ mǎi liǎng běn zázhì hé sān jiàn yīfu.','Tôi mua hai quyển tạp chí và ba chiếc áo.']
    ]
  },

  /* ---------- HSK 2 (Sơ cấp 2) ---------- */
  { id:'g2-1', lv:'2', cat:'Động thái tiếp diễn & Trải nghiệm', title:'Phân biệt 正在…呢 · 着 (zhe) · 过 (guo)',
    formula:'正在 + V (+ 呢) [Đang diễn ra] | V + 着 [Trạng thái duy trì] | V + 过 [Đã từng]',
    explain:'• 正在…呢 nhấn mạnh hành động đang tiến hành tại một thời điểm. • V + 着 chỉ kết quả động tác giữ nguyên trạng thái (开着, 穿着, 站着). • V + 过 chỉ trải nghiệm từng có trong quá khứ (phủ định: 没 + V + 过, giữ nguyên 过!).',
    trap:'Không nhầm: Phủ định của 了 bỏ 了, nhưng phủ định của 过 PHẢI GIỮ 过 (我没去过中国).',
    ex:[
      ['外面正下着雨呢，门开着。','Wàimiàn zhèng xià zhe yǔ ne, mén kāi zhe.','Bên ngoài trời đang mưa, cửa đang mở.'],
      ['你去过上海吗？— 我没去过。','Nǐ qù guo Shànghǎi ma? — Wǒ méi qù guo.','Bạn đã từng đi Thượng Hải chưa? — Tôi chưa từng đi.']
    ]
  },
  { id:'g2-2', lv:'2', cat:'Câu so sánh', title:'So sánh hơn 比 (bǐ) · Phủ định 没有 · Ngang bằng 跟…一样',
    formula:'A + 比 + B + Adj + (chênh lệch)  |  A + 没有 + B + (这么) + Adj  |  A + 跟 + B + 一样 + (Adj)',
    explain:'Trong câu so sánh 比 tuyệt đối KHÔNG dùng từ mức độ 很 / 非常 trước tính từ (*他比我很高 là SAI!). Muốn nhấn mạnh dùng 多了, 一点儿, 更, 还 ở vị trí phù hợp (他比我高得多).',
    trap:'Sai kinh điển: *今天比昨天很冷 → Đúng: 今天比昨天冷得多 / 今天比昨天更冷。',
    ex:[
      ['哥哥比弟弟高五厘米。','Gēge bǐ dìdi gāo wǔ límǐ.','Anh trai cao hơn em trai 5 cm.'],
      ['我跑得没有他快，但我们跟昨天一样高兴。','Wǒ pǎo de méiyǒu tā kuài, dàn wǒmen gēn zuótiān yíyàng gāoxìng.','Tôi chạy không nhanh bằng anh ấy, nhưng chúng tôi vui như hôm qua.']
    ]
  },
  { id:'g2-3', lv:'2', cat:'Bổ ngữ Kết quả & Xu hướng đơn', title:'Bổ ngữ Kết quả (完·懂·见·好) & Xu hướng đơn (来·去)',
    formula:'V + 完/懂/见/错/好/清楚  |  V + (O nơi chốn) + 来 / 去',
    explain:'Bổ ngữ kết quả nối LIỀN sau động từ chỉ mục đích/kết quả của hành động (听懂 nghe hiểu, 看见 nhìn thấy, 做完 làm xong). Khi phủ định phải dùng 没(有), không dùng 不 (trừ câu giả thiết).',
    trap:'Khi mang tân ngữ địa điểm, tân ngữ ĐẶT TRƯỚC 来/去: 回家来, 上楼去 (hoặc với đồ vật có thể đặt trước hoặc sau: 买书来 / 买来一本书).',
    ex:[
      ['作业我都做完了，可是没听懂最后一题。','Zuòyè wǒ dōu zuò wán le, kěshì méi tīng dǒng zuìhòu yì tí.','Bài tập tôi làm xong hết rồi, nhưng chưa nghe hiểu câu cuối.'],
      ['他刚从北京回来，马上要进教室去。','Tā gāng cóng Běijīng huílái, mǎshàng yào jìn jiàoshì qù.','Anh ấy vừa từ Bắc Kinh trở về, sắp đi vào phòng học.']
    ]
  },
  { id:'g2-4', lv:'2', cat:'Thì Tương lai gần & Lặp lại', title:'Sắp xảy ra (快要…了 · 就要…了) & Lặp lại Động từ (V-一-V)',
    formula:'就要 / 快要 / 要 + V/Adj + 了  |  VV / V + 一 + V (làm thử một chút, nhẹ nhàng)',
    explain:'• Đứng một mình không có mốc thời gian chọn 要…了 / 快要…了; KHI CÓ MỐC THỜI GIAN CỤ THỂ (明天, 下个月, 五点) chỉ được dùng 就要…了! • Động từ lặp lại (看看, 听一听, 休息休息) diễn tả hành động nhẹ nhàng, thử xem.',
    trap:'Sai hay gặp: *下个月我快要回国了 → Phải dùng 就要: 下个月我就要回国了。',
    ex:[
      ['火车八点就要开了，请大家快一点儿！','Huǒchē bā diǎn jiùyào kāi le, qǐng dàjiā kuài yìdiǎnr!','8 giờ tàu sắp chạy rồi, mời mọi người nhanh một chút!'],
      ['你累了，先休息休息，再试试这件衣服。','Nǐ lèi le, xiān xiūxi xiūxi, zài shìshi zhè jiàn yīfu.','Bạn mệt rồi, nghỉ ngơi chút đi rồi thử lại chiếc áo này.']
    ]
  },

  /* ---------- HSK 3 (Sơ cấp 3) ---------- */
  { id:'g3-1', lv:'3', cat:'Câu đặc biệt', title:'Câu chữ 把 (bǎ) — Tác động & Dịch chuyển đối tượng',
    formula:'S + (Phó từ/Trợ ĐT) + 把 + Tân ngữ xác định + Động từ + Thành phần khác (了/着/kết quả/xu hướng)',
    explain:'Dùng khi chủ thể thực hiện hành động làm thay đổi vị trí, trạng thái hoặc kết quả của một đối tượng CỤ THỂ (tân ngữ phải xác định). Động từ không thể đứng trơ trụi một mình.',
    trap:'Phó từ phủ định (不/没) và động từ năng nguyện (想/要/应该) PHẢI ĐỨNG TRƯỚC 把 (请不要把手机放在这儿, KHÔNG đặt sau 把!).',
    ex:[
      ['请把那本词典拿过来。','Qǐng bǎ nà běn cídiǎn ná guòlái.','Làm ơn đưa quyển từ điển kia sang đây.'],
      ['我把所有的生词都复习了一遍。','Wǒ bǎ suǒyǒu de shēngcí dōu fùxí le yí biàn.','Tôi đã ôn lại toàn bộ từ mới một lượt rồi.']
    ]
  },
  { id:'g3-2', lv:'3', cat:'Câu Bị động', title:'Câu Bị động với 被 / 叫 / 让 (bèi / jiào / ràng)',
    formula:'Đối tượng chịu tác động + 被 (+ Tác nhân) / 叫·让 + Tác nhân + Động từ + Thành phần khác',
    explain:'• Giống 把, động từ câu bị động không đứng trơ trụi một chữ. • Sau 被 có thể lược bỏ tác nhân gây ra hành động (蛋糕被吃完了), nhưng sau 叫 và 让 BẮT BUỘC phải nêu tác nhân!',
    trap:'Trợ động từ/phủ định đặt TRƯỚC 被: 我的自行车差点儿被弟弟弄坏了。',
    ex:[
      ['我的雨伞被风吹走了。','Wǒ de yǔsǎn bèi fēng chuī zǒu le.','Ô của tôi bị gió thổi bay mất rồi.'],
      ['教室里的灯让值日生关上了。','Jiàoshì lǐ de dēng ràng zhírìshēng guān shàng le.','Đèn trong lớp được bạn trực nhật tắt đi rồi.']
    ]
  },
  { id:'g3-3', lv:'3', cat:'Hệ thống 3 Bổ ngữ lớn', title:'Bổ ngữ Khả năng (V得/不+C) · Bổ ngữ Mức độ (得) · Xu hướng kép',
    formula:'V + 得 / 不 + Bổ ngữ KQ/XH  |  V + 得 + Adj  |  V + 进来/出去/起来/下去/过来',
    explain:'• Khả năng: 看得懂 (nhìn hiểu được), 买不到 (không mua nổi/được). • Mức độ: Nếu động từ mang tân ngữ phải lặp lại động từ (他说汉语说得很好). • 起来 ngoài hướng lên còn nghĩa "bắt đầu" (笑起来 bật cười) hoặc "lấy lại/cất giữ" (记起来 nhớ ra).',
    trap:'Phân biệt 没 làm (không xảy ra thực tế: 没做完) vs 不 làm nổi (khả năng: 做不完).',
    ex:[
      ['黑板上的字太小了，我看不清楚。','Hēibǎn shàng de zì tài xiǎo le, wǒ kàn bù qīngchu.','Chữ trên bảng nhỏ quá, tôi nhìn không rõ.'],
      ['她写汉字写得又快又漂亮，大家马上鼓起掌来。','Tā xiě Hànzì xiě de yòu kuài yòu piàoliang, dàjiā mǎshàng gǔ qǐ zhǎng lái.','Cô ấy viết chữ Hán vừa nhanh vừa đẹp, mọi người liền vỗ tay vang lên.']
    ]
  },
  { id:'g3-4', lv:'3', cat:'Câu phức Điều kiện', title:'Liên từ Điều kiện & Mối liên kết: 只要…就 · 只有…才 · 如果…就',
    formula:'只要 A 就 B (chỉ cần A là đủ để B)  |  只有 A 才 B (duy nhất điều kiện cần A mới được B)  |  一边…一边…',
    explain:'• 只要…就 nhấn mạnh điều kiện ĐỦ (rất dễ đạt). • 只有…才 nhấn mạnh điều kiện DUY NHẤT BẮT BUỘC (khó, không có A thì tuyệt đối không có B).',
    trap:'Chỉ được nối: 只要…就 và 只有…才 (tránh ghép nhầm *只有…就).',
    ex:[
      ['只有多听多说，你的汉语水平才能提高。','Zhǐyǒu duō tīng duō shuō, nǐ de Hànyǔ shuǐpíng cái néng tígāo.','Chỉ có nghe nhiều nói nhiều thì trình độ tiếng Hán của bạn mới nâng cao được.'],
      ['只要天气好，我们就去爬山。','Zhǐyào tiānqì hǎo, wǒmen jiù qù páshān.','Chỉ cần thời tiết đẹp là chúng ta đi leo núi ngay.']
    ]
  },

  /* ---------- HSK 4 (Trung cấp 4) ---------- */
  { id:'g4-1', lv:'4', cat:'Câu phức Nhượng bộ & Điều kiện', title:'连…都/也 · 即使…也 · 无论…都 · 既然…就',
    formula:'连 + Yếu tố nhấn mạnh + 都/也 + V  |  即使 + Giả thiết + 也 + Kết quả  |  无论 + Nghi vấn/A还是B + 都',
    explain:'• 连…都/也 nhấn mạnh trường hợp cực đoan nhất ("Ngay cả ... cũng..."). • 既然 + sự thật đã rõ + 就 (nên/vậy thì... đưa ra suy luận). • 无论/不管 dù thế nào vẫn không đổi.',
    trap:'即使 dùng cho giả thiết chưa/không có thật ("cho dù..."); 尽管/虽然 dùng cho sự thật ĐÃ xảy ra ("mặc dù...").',
    ex:[
      ['这道题太难了，连老师也不会做。','Zhè dào tí tài nán le, lián lǎoshī yě bú huì zuò.','Bài này khó quá, ngay cả thầy giáo cũng không làm được.'],
      ['既然大家已经决定了，我们就按计划出发吧。','Jìrán dàjiā yǐjīng juédìng le, wǒmen jiù àn jìhuà chūfā ba.','Đã quyết định cả rồi thì chúng ta xuất phát theo kế hoạch đi.']
    ]
  },
  { id:'g4-2', lv:'4', cat:'Nhấn mạnh & Biện biệt từ', title:'Cấu trúc nhấn mạnh 是…的 & Phân biệt 原本/本来 · 竟然/居然 · 适合/合适',
    formula:'S + 是 + (Thời gian / Địa điểm / Cách thức / Mục đích) + V + 的',
    explain:'• 是…的 nhấn mạnh CHI TIẾT (khi nào, ở đâu, bằng cách nào, ai làm) của việc ĐÃ XẢY RA. • 适合 (động từ, mang tân ngữ được: 适合我) ↔ 合适 (tính từ, không mang trực tiếp tân ngữ: 这件衣服很合适). • 竟然 / 居然 biểu thị ngạc nhiên ngoài dự liệu ("thế mà lại...").',
    trap:'Trong 是…的 khi có tân ngữ là danh từ (không phải đại từ), 的 thường đặt giữa V và O hoặc cuối câu (我是去年学的中文 / 是坐飞机来的).',
    ex:[
      ['我们是坐高铁从北京来上海的。','Wǒmen shì zuò gāotiě cóng Běijīng lái Shànghǎi de.','Chúng tôi ngồi tàu cao tốc từ Bắc Kinh tới Thượng Hải đấy.'],
      ['平时不怎么复习的他，这次考试居然考了第一名！','Píngshí bù zěnme fùxí de tā, zhè cì kǎoshì jūrán kǎo le dì yī míng!','Cậu ta bình thường chẳng mấy khi ôn tập mà kỳ thi này thế mà lại đứng nhất!']
    ]
  },

  /* ---------- HSK 5 (Trung cấp 5) ---------- */
  { id:'g5-1', lv:'5', cat:'Văn viết & Kết cấu tu từ', title:'Phân biệt 对 / 对于 / 关于 · Nhân dịp 趁 (chèn) · Ngày càng 越来越 vs 越…越…',
    formula:'关于 + Chủ đề (thường đứng đầu câu làm đề mục)  |  (S) + 对/对于 + Đối tượng  |  趁 + Cơ hội/Thời điểm + V',
    explain:'• 关于 đứng trước danh từ thành đề mục ("Về vấn đề...") KHÔNG đặt phó từ trước nó. • 对 dùng cho cả hành động cụ thể giữa người với người (对我笑) lẫn thái độ; 对于 thiên về văn viết chỉ đối tượng nhận xét. • 趁 chỉ việc tranh thủ nắm bắt thời cơ.',
    trap:'Không dùng *关于这个问题我很感兴趣 → Phải dùng 对: 我对这个问题很感兴趣。',
    ex:[
      ['趁着周末有空，咱们去参观新开的博物馆吧。','Chèn zhe zhōumò yǒukòng, zánmen qù cānguān xīn kāi de bówùguǎn ba.','Nhân lúc cuối tuần rảnh rỗi, mình đi tham quan bảo tàng mới mở nhé.'],
      ['关于环保措施，不同国家对此有各自的看法。','Guānyú huánbǎo cuòshī, bùtóng guójiā duìcǐ yǒu gèzì de kànfǎ.','Về các biện pháp bảo vệ môi trường, mỗi quốc gia đều có quan điểm riêng đối với vấn đề này.']
    ]
  },
  { id:'g5-2', lv:'5', cat:'Thành ngữ & Kết cấu HSK 5', title:'Kết cấu 既…又… · 哪怕…也… · Từ 4 chữ trọng tâm HSK 5',
    formula:'既 + A + 又 + B (vừa... lại...)  |  宁可 A，也不 B (thà A chứ không B)',
    explain:'HSK 5 yêu cầu phân biệt sắc thái từ đồng nghĩa cấp cao và sử dụng thuần thục thành ngữ bốn chữ như: 实事求是 (thực sự cầu thị), 不可思议 (không thể tưởng tượng), 半途而废 (bỏ cuộc giữa chừng), 讨价还价 (mặc cả).',
    trap:'既…又… dùng nối hai tính chất/trạng thái song song (không dùng cho việc chưa làm trong tương lai như *既看书又看电影).',
    ex:[
      ['学语言不能半途而废，只有持之以恒才能成功。','Xué yǔyán bù néng bàntú-érfèi, zhǐyǒu chízhī-yǐhéng cái néng chénggōng.','Học ngoại ngữ không thể bỏ dở giữa chừng, chỉ có kiên trì bền bỉ mới thành công.'],
      ['宁可多花一点儿时间核实数据，也不要盲目下结论。','Nìngkě duō huā yìdiǎnr shíjiān héshí shùjù, yě búyào mángmù xià jiélùn.','Thà mất thêm chút thời gian kiểm chứng số liệu còn hơn vội vàng kết luận mù quáng.']
    ]
  },

  /* ---------- HSK 6 (Trung cấp 6) ---------- */
  { id:'g6-1', lv:'6', cat:'Sửa câu Bệnh ngữ (语病)', title:'5 Dạng Câu Bệnh ngữ (语病) cốt lõi trong đề Đọc phần 1 HSK 6',
    formula:'1. 搭配不当 (Phối hợp sai) · 2. 成分残缺 (Thiếu chủ/vị/tân ngữ) · 3. 句式杂糅 (Trộn cấu trúc) · 4. 语序不当 · 5. 否定失当',
    explain:'Phần Đọc 1 của HSK 6 kiểm tra khả năng phát hiện câu sai ngữ pháp/logic:\n1) Thiếu chủ ngữ do lạm dụng giới từ: "通过这次活动，使我学会了..." (mất S vì 通过 và 使 cùng giữ vai trò giới từ!).\n2) Trộn 2 cấu trúc (杂糅): "*原因是……造成的" (trộn "原因是…" + "是由…造成的").\n3) Hai mặt vs một mặt: "能否成功取决于是否努力" (nếu vế đầu có 能否/是否 thì vế sau phải đối ứng hai mặt!).\n4) Phủ định kép ngược nghĩa (避免不要… = lại bảo phải làm!).',
    trap:'Thấy cặp "原因……造成的", "大约……左右", "通过……使……", "防止不再……" là báo động đỏ sai ngữ pháp HSK 6!',
    ex:[
      ['[SAI] 通过阅读，使他的写作能力大大提高了。 → [ĐÚNG] 阅读使他的写作能力大大提高了。','(Bỏ 通过 hoặc bỏ 使 để khôi phục chủ ngữ rõ ràng!)','Sửa lỗi thiếu chủ ngữ kinh điển trong HSK 6.'],
      ['[SAI] 事故的原因是操作不当造成的。 → [ĐÚNG] 事故是由操作不当造成的。','(Hoặc: 事故的原因是操作不当。 Không trộn 原因 + 造成的!)','Sửa lỗi câu bị trộn cấu trúc (句式杂糅).']
    ]
  },
  { id:'g6-2', lv:'6', cat:'Hư từ & Nghị luận HSK 6', title:'Phân biệt hư từ sắc thái: 未免 · 何必 · 无非 · 归根到底 · 未必',
    formula:'未免 + Adj (khó tránh khỏi hơi...)  |  无非 + 是 (chẳng qua chỉ là)  |  未必 (chưa chắc đã)',
    explain:'• 未免 thường mang sắc thái chê/đánh giá nhẹ quá mức (未免太严厉了). • 何必 dùng câu phản vấn ("Hà tất phải...?"). • 无非 hạ nhẹ tầm quan trọng ("Chẳng qua chỉ là..."). • 未必 phủ định mềm ("Chưa chắc...").',
    trap:'Phân biệt 难道 (câu hỏi tu từ khẳng định "chẳng lẽ lại...") với 未必 ("chưa chắc đã", mang tính phán đoán khách quan).',
    ex:[
      ['仅凭一次失败就否定他的全部努力，未免太草率了。','Jǐn píng yí cì shībài jiù fǒudìng tā de quánbù nǔlì, wèimiǎn tài cǎoshuài le.','Chỉ dựa vào một lần thất bại mà phủ nhận toàn bộ nỗ lực của anh ấy thì e rằng hơi vội vàng quá rồi.'],
      ['他这么做无非是想引起大家的注意罢了。','Tā zhème zuò wúfēi shì xiǎng yǐnqǐ dàjiā de zhùyì bàle.','Anh ấy làm vậy chẳng qua chỉ là muốn thu hút sự chú ý của mọi người mà thôi.']
    ]
  },

  /* ---------- HSK 7–9 (Cao cấp 7–9) ---------- */
  { id:'g79-1', lv:'7-9', cat:'Văn ngôn lồng Hiện đại & Dịch thuật', title:'Thành tố cổ văn thường gặp (之 · 其 · 所 · 以 · 乃 · 颇为) & Biện luận',
    formula:'A 之 B (của)  |  所 + V (cái mà...)  |  与其 A，不如 B (thà B còn hơn A)  |  诚然…然而…',
    explain:'Đề thi HSK 7–9 tổng hợp đòi hỏi đọc hiểu văn bản học thuật, hợp đồng, văn bản hành chính & dịch thuật: nắm chắc 之 (của/ấy), 其 (đó/nó), 所见所闻 (điều mắt thấy tai nghe), 以…为… (lấy... làm...), 与其…不如… (so với A thì B hơn), 诚然…然而… (tuy quả thực là... nhưng mà...).',
    trap:'Trong "与其 A，不如 B", người nói chọn B (vế sau) chứ không chọn A! Dịch ngược thành chọn A là sai hoàn toàn.',
    ex:[
      ['与其坐等机会上门，不如主动出击开拓新局。','Yǔqí zuò děng jīhuì shàngmén, bùrú zhǔdòng chūjī kāituò xīnjú.','Thay vì ngồi đợi cơ hội tìm đến cửa, chi bằng chủ động tiến công mở ra cục diện mới.'],
      ['这一政策诚然有助短期增长，然而其长期生态代价不容小觑。','Zhè yí zhèngcè chéngrán yǒuzhù duǎnqī zēngzhǎng, rán’ér qí chángqī shēngtài dàijià bùróng xiǎoqù.','Chính sách này quả thực giúp ích cho tăng trưởng ngắn hạn, song cái giá sinh thái dài hạn của nó không thể xem nhẹ.']
    ]
  }
];

// Sentence Ordering Challenges (书写 Sắp xếp câu chuẩn HSK 2–6)
const SENTENCES = [
  { lv:'1', tokens:['我','每天','上午','八点','去','学校','学习','汉语。'], ans:'我每天上午八点去学校学习汉语。', py:'Wǒ měitiān shàngwǔ bā diǎn qù xuéxiào xuéxí Hànyǔ.', vi:'Mỗi ngày 8 giờ sáng tôi đến trường học tiếng Hán.', rule:'Thời gian (每天上午八点) đặt trước Động từ đi đến địa điểm (去学校).' },
  { lv:'1', tokens:['我','爸爸','明天','不','在','医院','工作。'], ans:'我爸爸明天不在医院工作。', py:'Wǒ bàba míngtiān bú zài yīyuàn gōngzuò.', vi:'Bố tôi ngày mai không làm việc ở bệnh viện.', rule:'S + Thời gian + 不 + 在 Địa điểm + Động từ.' },
  { lv:'1', tokens:['桌子上','有','三本','新','汉语','书。'], ans:'桌子上有三本新汉语书。', py:'Zhuōzi shàng yǒu sān běn xīn Hànyǔ shū.', vi:'Trên bàn có ba quyển sách tiếng Hán mới.', rule:'Nơi chốn + 有 + Số từ + Lượng từ + Định ngữ + Danh từ.' },
  { lv:'2', tokens:['他','跑得','比','我','快','得多。'], ans:'他跑得比我快得多。', py:'Tā pǎo de bǐ wǒ kuài de duō.', vi:'Anh ấy chạy nhanh hơn tôi nhiều.', rule:'Bổ ngữ mức độ 比 kết hợp mức chênh lệch: V得 + 比 B + Adj + 得多.' },
  { lv:'2', tokens:['你','以前','去过','中国','北京','吗？'], ans:'你以前去过中国北京吗？', py:'Nǐ yǐqián qù guo Zhōngguó Běijīng ma?', vi:'Trước đây bạn đã từng đi Bắc Kinh, Trung Quốc chưa?', rule:'Trạng ngữ thời gian 以前 + V + 过 + Địa danh + 吗？' },
  { lv:'2', tokens:['天气','太','冷了，','请','多','穿','点儿','衣服。'], ans:'天气太冷了，请多穿点儿衣服。', py:'Tiānqì tài lěng le, qǐng duō chuān diǎnr yīfu.', vi:'Thời tiết lạnh quá rồi, làm ơn mặc thêm chút quần áo.', rule:'Phó từ 多/少 đặt trước động từ chỉ làm nhiều/ít đi: 多穿点儿.' },
  { lv:'3', tokens:['请','把','桌子上','的','词典','递','给','我。'], ans:'请把桌子上的词典递给我。', py:'Qǐng bǎ zhuōzi shàng de cídiǎn dì gěi wǒ.', vi:'Làm ơn đưa quyển từ điển trên bàn cho tôi.', rule:'Câu chữ 把: 请 + 把 + [Định ngữ 的 Danh từ] + Động từ + Bổ ngữ.' },
  { lv:'3', tokens:['我','的','照相机','昨天','被','妹妹','摔坏','了。'], ans:'我的照相机昨天被妹妹摔坏了。', py:'Wǒ de zhàoxiàngjī zuótiān bèi mèimei shuāi huài le.', vi:'Máy ảnh của tôi hôm qua bị em gái làm rơi hỏng mất rồi.', rule:'Câu bị động 被: Thời gian đứng trước 被 + Tác nhân + V + Kết quả + 了.' },
  { lv:'3', tokens:['因为','下','大雨，','所以','比赛','推迟','到','明天','了。'], ans:'因为下大雨，所以比赛推迟到明天了。', py:'Yīnwèi xià dàyǔ, suǒyǐ bǐsài tuīchí dào míngtiān le.', vi:'Vì mưa to nên trận đấu hoãn đến ngày mai rồi.', rule:'Cặp liên từ nguyên nhân – kết quả: 因为……，所以……' },
  { lv:'3', tokens:['只要','坚持','锻炼，','身体','就','会','越来越','好。'], ans:'只要坚持锻炼，身体就会越来越好。', py:'Zhǐyào jiānchí duànliàn, shēntǐ jiù huì yuèláiyuè hǎo.', vi:'Chỉ cần kiên trì rèn luyện thì sức khỏe sẽ ngày càng tốt lên.', rule:'只要……就…… đi với 越来越 + Adj.' },
  { lv:'4', tokens:['那次','活动','不仅','丰富了','生活，','而且','增进了','友谊。'], ans:'那次活动不仅丰富了生活，而且增进了友谊。', py:'Nà cì huódòng bùjǐn fēngfù le shēnghuó, érqiě zēngjìn le yǒuyì.', vi:'Hoạt động lần đó không những làm phong phú đời sống mà còn tăng thêm tình hữu nghị.', rule:'Cùng một chủ ngữ đứng ĐẦU trước 不仅……而且……' },
  { lv:'4', tokens:['无论','遇到','什么','困难，','我们','都','不能','放弃。'], ans:'无论遇到什么困难，我们都不能放弃。', py:'Wúlùn yùdào shénme kùnnan, wǒmen dōu bù néng fàngqì.', vi:'Dù gặp khó khăn gì đi nữa chúng ta cũng đều không được bỏ cuộc.', rule:'无论…… + từ nghi vấn ……，都……' },
  { lv:'5', tokens:['实事求是','是','做好','科学','研究','的','基本','态度。'], ans:'实事求是是做好科学研究的基本态度。', py:'Shíshì-qiúshì shì zuòhǎo kēxué yánjiū de jīběn tàidù.', vi:'Thực sự cầu thị là thái độ cơ bản để làm tốt nghiên cứu khoa học.', rule:'Chủ ngữ thành ngữ + 是 + Cụm định ngữ + 的 + Danh từ.' },
  { lv:'6', tokens:['与其','空谈','理想，','不如','脚踏实地','行动','起来。'], ans:'与其空谈理想，不如脚踏实地行动起来。', py:'Yǔqí kōngtán lǐxiǎng, bùrú jiǎotà-shídì xíngdòng qǐlái.', vi:'Thà bắt tay hành động thiết thực còn hơn nói suông về lý tưởng.', rule:'与其 A，不如 B — cấu trúc lựa chọn trình độ cao.' }
];

// Radical Alchemy (Chiết tự: ghép Bộ thủ + Thành phần thành chữ Hán — luyện nhớ nhanh cực hay!)
const ALCHEMY = [
  { p1:'女', n1:'Nữ (phụ nữ)', p2:'子', n2:'Tử (con cái)', out:'好', py:'hǎo', hv:'Hảo', vi:'tốt, khỏe (có mẹ có con là tốt lành)' },
  { p1:'日', n1:'Nhật (mặt trời)', p2:'月', n2:'Nguyệt (mặt trăng)', out:'明', py:'míng', hv:'Minh', vi:'sáng sủa, ngày mai (trời trăng cùng soi)' },
  { p1:'女', n1:'Nữ (phụ nữ)', p2:'马', n2:'Mã (âm mǎ)', out:'妈', py:'mā', hv:'Mā', vi:'mẹ (ý Nữ + thanh Mã — hình thanh)' },
  { p1:'亻', n1:'Nhân (người)', p2:'木', n2:'Mộc (cây)', out:'休', py:'xiū', hv:'Hưu', vi:'nghỉ ngơi (người tựa gốc cây nghỉ)' },
  { p1:'木', n1:'Mộc (cây)', p2:'木', n2:'Mộc (cây)', out:'林', py:'lín', hv:'Lâm', vi:'rừng cây (hai cây đứng cạnh = rừng)' },
  { p1:'讠', n1:'Ngôn (lời nói)', p2:'舌', n2:'Thiệt (lưỡi)', out:'话', py:'huà', hv:'Thoại', vi:'lời nói, câu chuyện' },
  { p1:'氵', n1:'Thủy (nước)', p2:'青', n2:'Thanh (xanh)', out:'清', py:'qīng', hv:'Thanh', vi:'trong xanh, sạch sẽ, rõ ràng' },
  { p1:'手', n1:'Thủ (tay)', p2:'目', n2:'Mục (mắt)', out:'看', py:'kàn', hv:'Khán', vi:'nhìn, xem (đưa tay che trán nhìn xa)' },
  { p1:'门', n1:'Môn (cửa)', p2:'口', n2:'Khẩu (miệng)', out:'问', py:'wèn', hv:'Vấn', vi:'hỏi thăm (ghé miệng vào cửa hỏi)' },
  { p1:'门', n1:'Môn (cửa)', p2:'耳', n2:'Nhĩ (tai)', out:'闻', py:'wén', hv:'Văn', vi:'nghe, ngửi (ghé tai vào cửa nghe)' },
  { p1:'小', n1:'Tiểu (nhỏ)', p2:'大', n2:'Đại (to)', out:'尖', py:'jiān', hv:'Tiêm', vi:'nhọn, mũi nhọn (trên nhỏ dưới to)' },
  { p1:'不', n1:'Bất (không)', p2:'正', n2:'Chính (ngay ngắn)', out:'歪', py:'wāi', hv:'Oai', vi:'xiêu vẹo, nghiêng ngả (không thẳng)' },
  { p1:'田', n1:'Điền (ruộng)', p2:'力', n2:'Lực (sức lực)', out:'男', py:'nán', hv:'Nam', vi:'nam giới (dùng sức cày ruộng)' },
  { p1:'氵', n1:'Thủy (nước)', p2:'目', n2:'Mục (mắt)', out:'泪', py:'lèi', hv:'Lệ', vi:'nước mắt' },
  { p1:'鱼', n1:'Ngư (cá)', p2:'羊', n2:'Dương (cừu)', out:'鲜', py:'xiān', hv:'Tiên', vi:'tươi ngon (cá + thịt dê đều tươi)' },
  { p1:'人', n1:'Nhân (người)', p2:'言', n2:'Ngôn (lời nói)', out:'信', py:'xìn', hv:'Tín', vi:'tin tưởng, bức thư (lời nói của người phải giữ chữ tín)' },
  { p1:'口', n1:'Khẩu (miệng)', p2:'马', n2:'Mã (âm)', out:'吗', py:'ma', hv:'Ma', vi:'trợ từ hỏi (miệng mở ra hỏi)' },
  { p1:'言', n1:'Ngôn (lời)', p2:'午', n2:'Ngọ (âm)', out:'许', py:'xǔ', hv:'Hứa', vi:'cho phép, có lẽ' }
];

window.HSK_GRAMMAR = { points: POINTS, sentences: SENTENCES, alchemy: ALCHEMY };
})();
