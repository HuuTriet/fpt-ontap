/* =====================================================================
   HSK_CURRICULUM — Giáo trình Hội thoại & Đọc hiểu (HSK 1 -> HSK 7–9)
   + Bộ Đề Thi Thử chuẩn cấu trúc HSK 3.0 theo từng cấp 1–9
   ===================================================================== */
(function(){

const LESSONS = [
  /* ----- HSK 1 ----- */
  { id:'l1-1', lv:'1', unit:'Bài 1 · Chào hỏi & Làm quen', title:'你好！你叫什么名字？',
    vocab:['你好','请问','贵姓','叫','名字','认识','高兴','越南','学生'],
    lines:[
      { spk:'A (Linh)', zh:'你好！请问你叫什么名字？', py:'Nǐ hǎo! Qǐngwèn nǐ jiào shénme míngzi?', vi:'Chào bạn! Xin hỏi bạn tên là gì?' },
      { spk:'B (Minh)', zh:'你好！我姓王，叫王明。你呢？', py:'Nǐ hǎo! Wǒ xìng Wáng, jiào Wáng Míng. Nǐ ne?', vi:'Chào bạn! Tôi họ Vương, tên là Vương Minh. Còn bạn?' },
      { spk:'A (Linh)', zh:'我叫小灵，我是越南大学生。很高兴认识你！', py:'Wǒ jiào Xiǎolíng, wǒ shì Yuènán dàxuéshēng. Hěn gāoxìng rènshi nǐ!', vi:'Tôi tên Tiểu Linh, tôi là sinh viên đại học Việt Nam. Rất vui được quen biết bạn!' },
      { spk:'B (Minh)', zh:'认识你我也很高兴！你会说汉语吗？', py:'Rènshi nǐ wǒ yě hěn gāoxìng! Nǐ huì shuō Hànyǔ ma?', vi:'Quen biết bạn tôi cũng rất vui! Bạn biết nói tiếng Hán không?' },
      { spk:'A (Linh)', zh:'我会说一点儿。谢谢你的帮助！', py:'Wǒ huì shuō yìdiǎnr. Xièxie nǐ de bāngzhù!', vi:'Tôi biết nói một chút. Cảm ơn sự giúp đỡ của bạn!' }
    ]
  },
  { id:'l1-2', lv:'1', unit:'Bài 2 · Thời gian & Mua đồ ăn', title:'今天下午你想买什么？',
    vocab:['今天','下午','点','超市','买','包子','茶','多少','块'],
    lines:[
      { spk:'A', zh:'现在几点了？', py:'Xiànzài jǐ diǎn le?', vi:'Bây giờ mấy giờ rồi?' },
      { spk:'B', zh:'现在下午三点半。你想去超市吗？', py:'Xiànzài xiàwǔ sān diǎn bàn. Nǐ xiǎng qù chāoshì ma?', vi:'Bây giờ là 3 giờ rưỡi chiều. Bạn muốn đi siêu thị không?' },
      { spk:'A', zh:'想！我想买一些包子和两杯热茶。这些一共多少钱？', py:'Xiǎng! Wǒ xiǎng mǎi yìxiē bāozi hé liǎng bēi rè chá. Zhèxiē yígòng duōshao qián?', vi:'Muốn chứ! Tôi muốn mua ít bánh bao và hai cốc trà nóng. Chỗ này tổng cộng bao nhiêu tiền?' },
      { spk:'B', zh:'一共二十五块钱。不客气，慢走！', py:'Yígòng èrshíwǔ kuài qián. Bú kèqi, màn zǒu!', vi:'Tổng cộng 25 tệ. Không có gì, đi cẩn thận nhé!' }
    ]
  },

  /* ----- HSK 2 ----- */
  { id:'l2-1', lv:'2', unit:'Bài 3 · Thời tiết & Giao thông', title:'坐地铁去机场快还是打车快？',
    vocab:['阴天','天气预报','比','机场','地铁','小时','快要','穿'],
    lines:[
      { spk:'A', zh:'天气预报说今天是阴天，比昨天冷得多，你多穿一件衣服吧。', py:'Tiānqì yùbào shuō jīntiān shì yīntiān, bǐ zuótiān lěng de duō, nǐ duō chuān yí jiàn yīfu ba.', vi:'Dự báo thời tiết nói hôm nay trời âm u, lạnh hơn hôm qua nhiều, bạn mặc thêm một chiếc áo đi.' },
      { spk:'B', zh:'好的，谢谢提醒！飞机十点就要起飞了，我们坐地铁去机场还是坐出租车？', py:'Hǎo de, xièxie tíxǐng! Fēijī shí diǎn jiùyào qǐfēi le, wǒmen zuò dìtiě qù jīchǎng háishi zuò chūzūchē?', vi:'Vâng, cảm ơn đã nhắc! 10 giờ máy bay sắp cất cánh rồi, chúng ta đi tàu điện ngầm ra sân bay hay đi taxi?' },
      { spk:'A', zh:'早上路上车太多，坐地铁比坐出租车快多了，半个小时就能到。', py:'Zǎoshang lùshang chē tài duō, zuò dìtiě bǐ zuò chūzūchē kuài duō le, bàn ge xiǎoshí jiù néng dào.', vi:'Buổi sáng trên đường nhiều xe quá, đi tàu điện nhanh hơn taxi nhiều, nửa tiếng là tới rồi.' }
    ]
  },
  { id:'l2-2', lv:'2', unit:'Bài 4 · Khám bệnh & Trải nghiệm', title:'你去过那家医院看病吗？',
    vocab:['过','发烧','休息','药','虽然','但是','已经','好'],
    lines:[
      { spk:'A', zh:'昨天晚上你头疼得厉害，现在好点儿了吗？', py:'Zuótiān wǎnshang nǐ tóuténg de lìhai, xiànzài hǎo diǎnr le ma?', vi:'Tối qua bạn đau đầu dữ dội, bây giờ đỡ chút nào chưa?' },
      { spk:'B', zh:'好多了。虽然没发烧，但是医生让我吃了药，在家休息两天。', py:'Hǎo duō le. Suīrán méi fāshāo, dànshì yīshēng ràng wǒ chī le yào, zài jiā xiūxi liǎng tiān.', vi:'Đỡ nhiều rồi. Tuy không sốt nhưng bác sĩ dặn tôi uống thuốc và nghỉ ở nhà hai ngày.' },
      { spk:'A', zh:'你以前去过那家新医院吗？服务怎么样？', py:'Nǐ yǐqián qù guo nà jiā xīn yīyuàn ma? Fúwù zěnmeyàng?', vi:'Trước đây bạn đã từng đến bệnh viện mới đó chưa? Dịch vụ thế nào?' },
      { spk:'B', zh:'去过一次，那儿的医生既耐心又认真，我觉得很不错。', py:'Qù guo yí cì, nàr de yīshēng jì nàixīn yòu rènzhēn, wǒ juéde hěn búcuò.', vi:'Đi một lần rồi, bác sĩ ở đó vừa kiên nhẫn vừa tận tâm, mình thấy rất ổn.' }
    ]
  },

  /* ----- HSK 3 ----- */
  { id:'l3-1', lv:'3', unit:'Bài 5 · Câu chữ 把 & 被 (Thói quen)', title:'我把护照忘在行李箱里了！',
    vocab:['把','被','护照','行李箱','拿出来','着急','终于','检票'],
    lines:[
      { spk:'A', zh:'快进站了！你把火车票和护照都准备好了吗？', py:'Kuài jìn zhàn le! Nǐ bǎ huǒchēpiào hé hùzhào dōu zhǔnbèi hǎo le ma?', vi:'Sắp vào ga rồi! Cậu đã chuẩn bị sẵn vé tàu và hộ chiếu hết chưa?' },
      { spk:'B', zh:'哎呀，刚才太着急，我把护照忘在客厅的桌子上，包还差点儿被小狗咬坏了！', py:'Āiya, gāngcái tài zháojí, wǒ bǎ hùzhào wàng zài kètīng de zhuōzi shàng, bāo hái chàdiǎnr bèi xiǎogǒu yǎo huài le!', vi:'Ái chà, lúc nãy vội quá, tớ để quên hộ chiếu trên bàn phòng khách rồi, túi suýt nữa còn bị cún con cắn rách!' },
      { spk:'A', zh:'别担心，我刚才检查桌子的时候看见了，已经帮你放进你的书包里了！我们快去检票口吧。', py:'Bié dānxīn, wǒ gāngcái jiǎnchá zhuōzi de shíhou kànjiàn le, yǐjīng bāng nǐ fàng jìn nǐ de shūbāo lǐ le! Wǒmen kuài qù jiǎnpiàokǒu ba.', vi:'Đừng lo, lúc nãy kiểm tra bàn tớ thấy rồi, đã bỏ giúp vào balo của cậu rồi đấy! Mau ra cửa soát vé thôi.' }
    ]
  },
  { id:'l3-2', lv:'3', unit:'Bài 6 · Phương pháp học ngoại ngữ', title:'只有多说，口语才能提高',
    vocab:['只有','水平','提高','习惯','复习','坚持','只要','参加'],
    lines:[
      { spk:'A', zh:'你的中文越来越流利了，听力和阅读进步特别快，有什么好方法吗？', py:'Nǐ de Zhōngwén yuèláiyuè liúlì le, tīnglì hé yuèdú jìnbù tèbié kuài, yǒu shénme hǎo fāngfǎ ma?', vi:'Tiếng Trung của cậu ngày càng lưu loát, nghe và đọc tiến bộ nhanh ghê, có bí quyết gì hay thế?' },
      { spk:'B', zh:'其实没有什么秘密，只有每天坚持多听、多说、多写汉字，汉语水平才能真正提高。', py:'Qíshí méiyǒu shénme mìmì, zhǐyǒu měitiān jiānchí duō tīng, duō shuō, duō xiě Hànzì, Hànyǔ shuǐpíng cái néng zhēnzhèng tígāo.', vi:'Thật ra chẳng có bí mật gì cả, chỉ có mỗi ngày kiên trì nghe nhiều, nói nhiều, viết nhiều chữ Hán thì trình độ tiếng Hán mới thực sự nâng cao được.' },
      { spk:'A', zh:'对，只要养成每天复习生词的好习惯，参加下个月的HSK三级考试一定没问题！', py:'Duì, zhǐyào yǎngchéng měitiān fùxí shēngcí de hǎo xíguàn, cānjiā xià ge yuè de HSK sānjí kǎoshì yídìng méi wèntí!', vi:'Đúng thế, chỉ cần rèn thói quen ôn từ mới mỗi ngày, thi HSK cấp 3 tháng sau chắc chắn không thành vấn đề!' }
    ]
  },

  /* ----- HSK 4 ----- */
  { id:'l4-1', lv:'4', unit:'Bài 7 · Công việc & Kỹ năng sống', title:'无论遇到什么困难，都要冷静面对',
    vocab:['无论','经验','责任','交流','适合','竟然','既然','发展'],
    lines:[
      { spk:'Bài đọc', zh:'很多年轻人刚走上工作岗位时，往往会觉得压力很大。其实，工作不仅是赚钱的手段，更是积累经验、锻炼能力的重要过程。', py:'Hěn duō niánqīngrén gāng zǒu shàng gōngzuò gǎngwèi shí, wǎngwǎng huì juéde yālì hěn dà. Qíshí, gōngzuò bùjǐn shì zhuànqián de shǒuduàn, gèng shì jīlěi jīngyàn, duànliàn nénglì de zhòngyào guòchéng.', vi:'Nhiều bạn trẻ mới bước vào vị trí công việc thường cảm thấy áp lực rất lớn. Thực ra, công việc không chỉ là phương tiện kiếm tiền mà còn là quá trình quan trọng để tích lũy kinh nghiệm và rèn giũa năng lực.' },
      { spk:'Đoạn 2', zh:'既然选择了自己适合的行业，无论在工作中遇到什么困难，我们都应该主动和同事交流，勇于承担责任，一步一个脚印地向前发展。', py:'Jìrán xuǎnzé le zìjǐ shìhé de hángyè, wúlùn zài gōngzuò zhōng yùdào shénme kùnnan, wǒmen dōu yīnggāi zhǔdòng hé tóngshì jiāoliú, yǒngyú chéngdān zérèn, yí bù yí ge jiǎoyìn de xiàng qián fāzhǎn.', vi:'Một khi đã chọn được ngành nghề phù hợp với bản thân, dù gặp khó khăn gì trong công việc, chúng ta cũng nên chủ động giao tiếp với đồng nghiệp, dám gánh vác trách nhiệm, từng bước vững chắc phát triển về phía trước.' }
    ]
  },
  { id:'l4-2', lv:'4', unit:'Bài 8 · Sống xanh & Tiết kiệm', title:'保护环境，从身边的电动车与垃圾分类做起',
    vocab:['环保','电动车','塑料袋','节省','能源','养成','共同','作用'],
    lines:[
      { spk:'Bài đọc', zh:'近年来，越来越多的人开始关注环境保护。为了减少空气污染，许多人选择骑电动车或乘坐地铁上下班；去超市买东西时，大家也习惯自己带购物袋，尽量少用塑料袋。', py:'Jìnniánlái, yuèláiyuè duō de rén kāishǐ guānzhù huánjìng bǎohù. Wèile jiǎnshǎo kōngqì wūrǎn, xǔduō rén xuǎnzé qí diàndòngchē huò chéngzuò dìtiě shàngxiàbān; qù chāoshì mǎi dōngxi shí, dàjiā yě xíguàn zìjǐ dài gòuwùdài, jǐnliàng shǎo yòng sùliàodài.', vi:'Những năm gần đây ngày càng nhiều người quan tâm bảo vệ môi trường. Để giảm ô nhiễm không khí, nhiều người chọn đi xe điện hoặc tàu điện đi làm; khi đi siêu thị cũng tự mang túi mua sắm, hạn chế tối đa túi nilon.' },
      { spk:'Đoạn 2', zh:'节省每一度电、每一滴水，虽然看起来微不足道，却能在日常生活中起到非常重要的作用。', py:'Jiéshěng měi yí dù diàn, měi yì dī shuǐ, suīrán kàn qǐlái wēibùzúdào, què néng zài rìcháng shēnghuó zhōng qǐdào fēicháng zhòngyào de zuòyòng.', vi:'Tiết kiệm từng số điện, từng giọt nước tuy nhìn có vẻ nhỏ bé nhưng lại đóng vai trò vô cùng quan trọng trong đời sống hằng ngày.' }
    ]
  },

  /* ----- HSK 5 ----- */
  { id:'l5-1', lv:'5', unit:'Bài 9 · Kinh tế số & Tiêu dùng mới', title:'电商与移动支付改变现代生活方式',
    vocab:['电商','支付','效率','趋势','趁着','实事求是','理性'],
    lines:[
      { spk:'Bài đọc', zh:'随着移动互联网的普及，电商平台和电子支付已经成为人们日常生活不可或缺的一部分。从清晨的一份早餐到远途的高铁车票，只需轻轻一扫，交易便在几秒钟内完成。', py:'Suízhe yídòng hùliánwǎng de pǔjí, diànshāng píngtái hé diànzǐ zhīfù yǐjīng chéngwéi rénmen rìcháng shēnghuó bùkě-huòquē de yí bùfen. Cóng qīngchén de yí fèn zǎocān dào yuǎntú de gāotiě chēpiào, zhǐxū qīngqīng yì sǎo, jiāoyì biàn zài jǐ miǎozhōng nèi wánchéng.', vi:'Cùng với sự phổ cập của Internet di động, nền tảng thương mại điện tử và thanh toán điện tử đã trở thành một phần không thể thiếu của đời sống hằng ngày. Từ bữa sáng ban mai đến vé tàu cao tốc đường dài, chỉ cần quét nhẹ một cái là giao dịch hoàn tất trong vài giây.' },
      { spk:'Đoạn 2', zh:'然而，专家也提醒消费者：在享受便利的同时，应当保持理性消费的态度，做到实事求是、量入为出，切忌盲目跟风。', py:'Rán’ér, zhuānjiā yě tíxǐng xiāofèizhě: zài xiǎngshòu biànlì de tóngshí, yīngdāng bǎochí lǐxìng xiāofèi de tàidù, zuòdào shíshì-qiúshì, liàngrù-wéichū, qièjì mángmù gēnfēng.', vi:'Tuy nhiên, chuyên gia cũng nhắc nhở người tiêu dùng: bên cạnh việc tận hưởng tiện ích, cần giữ thái độ tiêu dùng lý trí, thực tế và cân đối thu chi, tránh chạy theo phong trào mù quáng.' }
    ]
  },

  /* ----- HSK 6 ----- */
  { id:'l6-1', lv:'6', unit:'Bài 10 · Văn hóa & Tư duy phản biện', title:'新能源转型与低碳社会的长远图景',
    vocab:['新能源','低碳','新媒体','归根到底','突破','可贵'],
    lines:[
      { spk:'Bài đọc', zh:'在全球气候变化日益严峻的背景下，推动新能源开发与低碳生活方式已不再是遥远的概念，而是关乎人类可持续发展的紧迫课题。新媒体凭借强大的传播力，将绿色环保理念精准地送达受众面前。', py:'Zài quánqiú qìhòu biànhuà rìyì yánjùn de bèijǐng xià, tuīdòng xīnnéngyuán kāifā yǔ dītàn shēnghuó fāngshì yǐ búzài shì yáoyuǎn de gàiniàn, ér shì guānhū rénlèi kěchíxù fāzhǎn de jǐnpò kètí. Xīnméitǐ píngjiè qiángdà de chuánbōlì, jiāng lǜsè huánbǎo lǐniàn jīngzhǔn de sòngdá shòuzhòng miànqián.', vi:'Trong bối cảnh biến đổi khí hậu toàn cầu ngày càng gay gắt, thúc đẩy phát triển năng lượng tái tạo và lối sống ít carbon không còn là khái niệm xa vời, mà là bài toán cấp bách gắn với phát triển bền vững của nhân loại. Truyền thông mới nhờ sức lan tỏa mạnh mẽ đã đưa tư duy xanh đến chính xác trước công chúng.' },
      { spk:'Đoạn 2', zh:'任何一项技术变革归根到底都要服务于人的福祉；唯有科技创新与制度保障两翼齐飞，生态文明建设才能实现真正意义上的突破。', py:'Rènhé yí xiàng jìshù biàngé guīgēn-dàodǐ dōu yào fúwù yú rén de fúzhǐ; wéiyǒu kējì chuàngxīn yǔ zhìdù bǎozhàng liǎngyì qífēi, shēngtài wénmíng jiànshè cái néng shíxiàn zhēnzhèng yìyì shàng de tūpò.', vi:'Bất kỳ cải cách công nghệ nào suy cho cùng đều phải phục vụ hạnh phúc con người; chỉ khi đổi mới khoa học kỹ thuật và bảo đảm thể chế cùng sải cánh song hành thì xây dựng văn minh sinh thái mới đạt được đột phá thực sự.' }
    ]
  },

  /* ----- HSK 7–9 ----- */
  { id:'l79-1', lv:'7-9', unit:'Bài 11 · Cao cấp Học thuật & Dịch thuật', title:'大数据时代的人文关怀与语言魅力',
    vocab:['大数据','致力于','精彩纷呈','来之不易','与其','诚然'],
    lines:[
      { spk:'Bài đọc', zh:'人工智能与大数据算法诚然极大提升了信息检索与跨语种翻译的效率，然而机器所生成的文本往往缺乏文化积淀与情感温度。精彩纷呈的文学作品之所以历久弥新，正是因为作者将生命体验融入字里行间。', py:'Réngōng zhìnéng yǔ dàshùjù suànfǎ chéngrán jídà tíshēng le xìnxī jiǎnsuǒ yǔ kuàyǔzhǒng fānyì de xiàolǜ, rán’ér jīqì suǒ shēngchéng de wénběn wǎngwǎng quēfá wénhuà jīdiàn yǔ qínggǎn wēndù. Jīngcǎi-fēnchéng de wénxué zuòpǐn zhī suǒyǐ lìjiǔ-míxīn, zhèng shì yīnwèi zuòzhě jiāng shēngmìng tǐyàn róngrù zìlǐ-hángjiān.', vi:'Trí tuệ nhân tạo và thuật toán dữ liệu lớn quả thực nâng cao vượt bậc hiệu suất tra cứu thông tin và dịch thuật đa ngôn ngữ, song văn bản do máy tạo ra thường thiếu chiều sâu văn hóa và hơi ấm cảm xúc. Tác phẩm văn học đặc sắc muôn màu sở dĩ bền vững cùng năm tháng chính bởi tác giả đã gửi gắm trải nghiệm nhân sinh vào từng con chữ.' },
      { spk:'Đoạn 2', zh:'当代跨文化学者致力于搭建文明互鉴的桥梁：与其担心工具取代人类思考，不如借数字技术之力激活来之不易的典籍遗产，使其在新时代焕发生机。', py:'Dāngdài kuàwénhuà xuézhě zhìlì yú dājiàn wénmíng hùjiàn de qiáoliáng: yǔqí dānxīn gōngjù qǔdài rénlèi sīkǎo, bùrú jiè shùzì jìshù zhī lì jīhuó láizhī-búyì de diǎnjí yíchǎn, shǐ qí zài xīn shídài huànfā shēngjī.', vi:'Các học giả liên văn hóa đương đại dốc sức dựng nên nhịp cầu giao lưu giữa các nền văn minh: thay vì lo ngại công cụ thay thế tư duy con người, chi bằng mượn sức công nghệ số đánh thức kho tàng kinh điển quý giá không dễ gì có được, giúp chúng bừng sáng sức sống trong thời đại mới.' }
    ]
  }
];

/* Curated Realistic Mock Exam Tasks by Band (HSK 1 .. 7-9) */
const EXAMS = {
  '1': {
    title:'Đề thi mẫu HSK 1 (Chuẩn HSK 3.0 — Có Nghe Audio & Đọc hiểu kèm Pinyin)',
    timeMin: 15,
    qs:[
      { type:'listen', audio:'我现在想去超市买一些水果和两杯热茶。', q:'[Nghe] Người nói muốn đi đâu mua gì?', opts:['A. Đi bệnh viện khám bệnh','B. Đi siêu thị mua hoa quả và hai cốc trà nóng','C. Đi trường học mượn hai quyển sách','D. Về nhà nấu cơm'], ans:1, why:'Audio: "我现在想去超市买一些水果和两杯热茶" = Đi siêu thị mua ít hoa quả và 2 cốc trà nóng.' },
      { type:'listen', audio:'我爸爸今年四十五岁，他在一家大医院工作。', q:'[Nghe] Bố của người nói năm nay bao nhiêu tuổi và làm ở đâu?', opts:['A. 54 tuổi · trường học','B. 45 tuổi · bệnh viện','C. 40 tuổi · siêu thị','D. 35 tuổi · ngân hàng'], ans:1, why:'四十五岁 (45 tuổi) và 大医院 (bệnh viện lớn).' },
      { type:'read', q:'[Đọc · Chọn câu đúng ngữ pháp] Câu nào diễn đạt đúng “Tôi có hai quyển sách tiếng Hán”?', opts:['A. 我有二本汉语书。','B. 我有两本汉语书。','C. 我是两本汉语书。','D. 我有两汉语书。'], ans:1, why:'Trước lượng từ 本 dùng 两 (liǎng), không dùng 二 (*二本) và không thiếu lượng từ!' },
      { type:'read', q:'[Đọc · Trạng ngữ] Chọn thứ tự đúng cho câu “9 giờ sáng mai tôi ăn sáng ở nhà”:', opts:['A. 我吃早饭在家里明天上午九点。','B. 明天上午九点我在家吃早饭。','C. 我在家吃早饭明天上午九点。','D. 在家明天上午九点我吃早饭。'], ans:1, why:'Thời gian (明天上午九点) + Chủ ngữ + 在 Địa điểm (在家) + Động từ (吃早饭).' },
      { type:'read', q:'[Đọc · Phủ định quá khứ] A: 昨天你去看电影了吗？ — B: 没，我昨天 ____。', opts:['A. 不去了','B. 没去了','C. 没去','D. 没去过不了'], ans:2, why:'Phủ định động tác trong quá khứ dùng 没(有) + V và BỎ 了 cuối câu ⇒ 没去!' },
      { type:'read', q:'[Đọc · Hội thoại] A: 请问，你的杯子在哪儿？ — B: ____', opts:['A. 五十块钱。','B. 在桌子上。','C. 我不喝茶。','D. 认识你很高兴。'], ans:1, why:'Hỏi 在哪儿 (ở đâu?) → trả lời vị trí 在桌子上 (ở trên bàn).' }
    ]
  },
  '2': {
    title:'Đề thi mẫu HSK 2 (Nghe hiểu · Phán đoán · So sánh · Lịch sử trải nghiệm)',
    timeMin: 20,
    qs:[
      { type:'listen', audio:'虽然外面下着大雨，但是弟弟还是穿着雨衣骑自行车去上课了。', q:'[Nghe] Câu nào đúng với đoạn nghe?', opts:['A. Trời nắng to nên em trai đi bộ đi học','B. Tuy trời đang mưa to nhưng em trai vẫn mặc áo mưa đạp xe đi học','C. Em trai bị ốm nên nghỉ học ở nhà','D. Hôm nay cả nhà không ra ngoài'], ans:1, why:'虽然…下着大雨，但是…还是穿着雨衣骑自行车去上课了.' },
      { type:'listen', audio:'坐火车去北京要五个小时，坐飞机只要两个小时，虽然飞机票比火车票贵一点儿，但是方便得多。', q:'[Nghe] Người nói nhận xét thế nào về đi máy bay so với tàu hỏa?', opts:['A. Rẻ hơn và chậm hơn','B. Đắt hơn chút nhưng tiện và nhanh hơn nhiều','C. Mất 5 tiếng mới tới Bắc Kinh','D. Giống hệt nhau'], ans:1, why:'飞机票比火车票贵一点儿，但是方便得多 (2 giờ so với 5 giờ).' },
      { type:'read', q:'[Đọc · So sánh] Chọn câu ĐÚNG với quy tắc chữ 比:', opts:['A. 今天比昨天很热。','B. 这件红衣服比那件绿衣服漂亮得多。','C. 妹妹比姐姐有高。','D. 汉语比英语非常难。'], ans:1, why:'Tuyệt đối không dùng 很/非常 trong câu 比; muốn nhấn mạnh mức độ nhiều dùng 得多/多了 ở cuối câu!' },
      { type:'read', q:'[Đọc · Kinh nghiệm] A: 你去 ____ 长城吗？ — B: 我还没有去 ____ 呢，下个月才去。', opts:['A. 了 / 了','B. 着 / 着','C. 过 / 过','D. 的 / 了'], ans:2, why:'Hỏi trải nghiệm “từng đi bao giờ chưa” dùng 过; phủ định quá khứ 还没有 V 过 giữ nguyên 过!' },
      { type:'read', q:'[Đọc · Tương lai gần] 下个星期我们 ____ 放假了，大家准备去哪儿旅游？', opts:['A. 正在','B. 快要','C. 就要','D. 已经'], ans:2, why:'Khi có mốc thời gian cụ thể đứng trước (下个星期 tuần sau) bắt buộc chọn 就要……了!' },
      { type:'read', q:'[Đọc · Trợ từ] 他中文说 ____ 真好，大家都听得懂。', opts:['A. 地','B. 的','C. 得','D. 了'], ans:2, why:'Sau động từ/tính từ dẫn bổ ngữ mức độ đánh giá bắt buộc dùng 得 (说得真好).' }
    ]
  },
  '3': {
    title:'Đề thi mẫu HSK 3 (Đọc KHÔNG Pinyin · Chữ 把/被 · Bổ ngữ · Khẩu ngữ)',
    timeMin: 25,
    qs:[
      { type:'listen', audio:'男的问：请问，我刚买的照相机你帮我放哪儿了？女的说：刚才怕被小猫碰坏，我把它放进你卧室的柜子里了。', q:'[Nghe] Cuối cùng chiếc máy ảnh đang ở đâu?', opts:['A. Trên bàn phòng khách','B. Trong tủ phòng ngủ','C. Bị mèo làm hỏng rồi','D. Cửa hàng sửa chữa'], ans:1, why:'“我把它放进你卧室的柜子里了” = bỏ vào trong tủ phòng ngủ của bạn rồi.' },
      { type:'read', q:'[Đọc · Chữ 把] Chọn vị trí thích hợp để đặt từ “把” trong câu: 请你 [A] 明天之前 [B] 这份 [C] 作业 [D] 做完。', opts:['A. Vị trí [A]','B. Vị trí [B]','C. Vị trí [C]','D. Vị trí [D]'], ans:1, why:'Thời gian (明天之前 trước ngày mai) đứng TRƯỚC 把 → 请你明天之前[把]这份作业做完。' },
      { type:'read', q:'[Đọc · Bổ ngữ khả năng] 今天的汉字练习太多了，我半个小时实在 ____ 。', opts:['A. 没写完','B. 写得完','C. 写不完','D. 不写完'], ans:2, why:'Không đủ năng lực/thời gian hoàn thành việc gì dùng bổ ngữ khả năng phủ định: 写不完 (không thể viết xong nổi).' },
      { type:'read', q:'[Đọc · Bị động] 这扇窗户是谁关上的？ — ____ 吹关上的。', opts:['A. 被风','B. 把风','C. 叫','D. 让'], ans:0, why:'Trong câu bị động, 叫/让 không được lược tác nhân và không đi câu bị động rút gọn kiểu này — 被风吹关上的 đúng tự nhiên nhất; hơn nữa hỏi 被谁关上的 → 被风...' },
      { type:'read', q:'[Đọc · Liên từ] ____ 你平时坚持复习，考试 ____ 一定能取得好成绩。', opts:['A. 只有 / 就','B. 只要 / 就','C. 既然 / 才','D. 因为 / 才'], ans:1, why:'Cặp cố định chỉ điều kiện đủ: 只要……就…… (Chỉ cần... thì sẽ...).' },
      { type:'read', q:'[Viết · Sắp xếp] Ghép câu đúng từ: `被 / 雨伞 / 我的 / 刮跑了 / 大风`', opts:['A. 我的雨伞被大风刮跑了。','B. 大风被我的雨伞刮跑了。','C. 我的被大风雨伞刮跑了。','D. 雨伞我的被刮跑了大风。'], ans:0, why:'Chủ ngữ chịu tác động (我的雨伞) + 被 + Tác nhân (大风) + Động từ kết quả (刮跑了).' }
    ]
  },
  '4': {
    title:'Đề thi mẫu HSK 4 (Sắp xếp đoạn văn · Nhấn mạnh · Điền từ Trung cấp)',
    timeMin: 30,
    qs:[
      { type:'listen', audio:'很多人认为成功全靠运气，但实际上，运气只青睐那些平时做好充分准备的人。即使机会真的出现了，没有积累的人也很难抓住它。', q:'[Nghe] Đoạn văn muốn nhấn mạnh điều gì?', opts:['A. Thành công hoàn toàn do may mắn','B. Cơ hội chỉ mỉm cười với người đã chuẩn bị sẵn sàng','C. Không cần tích lũy kiến thức vẫn nắm được cơ hội','D. Ai cũng gặp may mắn như nhau'], ans:1, why:'“运气只青睐那些平时做好充分准备的人” — may mắn chỉ ưu ái người đã chuẩn bị kỹ lưỡng.' },
      { type:'read', q:'[Sắp xếp đoạn văn] A. 从而提高整体工作效率  B. 因此制定合理的时间表非常重要  C. 学会分清事情的轻重缓急。Thứ tự đúng là:', opts:['A. A–B–C','B. C–B–A','C. B–C–A','D. C–A–B'], ans:1, why:'C (biết phân biệt việc nặng nhẹ cấp bách) → B (vì vậy lập lịch hợp lý rất quan trọng) → A (qua đó nâng cao hiệu suất tổng thể).' },
      { type:'read', q:'[Chọn từ HSK 4] 这双运动鞋的样式虽然简单，但是穿起来大小非常 ____ 。', opts:['A. 适合','B. 合适','C. 适应','D. 符合'], ans:1, why:'合适 là tính từ dùng làm vị ngữ đứng một mình ("rất vừa vặn/hợp"); còn 适合 thường là động từ phải có tân ngữ (适合我).' },
      { type:'read', q:'[Nhấn mạnh] 我们不是昨天才来，而是去年冬天 ____ 搬到这座城市生活 ____ 。', opts:['A. 就 / 了','B. 是 / 的','C. 把 / 的','D. 才 / 了'], ans:1, why:'Cấu trúc nhấn mạnh thời gian quá khứ đã hoàn thành: 是 + 去年冬天 + 搬…的.' },
      { type:'read', q:'[Liên từ HSK 4] ____ 这次实验遇到再大的困难，研究团队 ____ 决不轻言放弃。', opts:['A. 既然 / 就','B. 无论 / 都','C. 只要 / 才','D. 因为 / 所以'], ans:1, why:'无论……都…… kết hợp với từ nghi vấn / từ chỉ mức độ cao 再大 ("Cho dù khó khăn lớn đến mấy thì... cũng đều...").' },
      { type:'read', q:'[Đọc · Liên từ] ____ 你提前说明情况，大家当然能够理解你。', opts:['A. 既然','B. 即使','C. 不过','D. 然而'], ans:0, why:'既然 (một khi đã / vì thực tế đã như vậy thì...) kéo theo suy luận hợp lý ở vế sau.' }
    ]
  },
  '5': {
    title:'Đề thi mẫu HSK 5 (Thành ngữ · Sắc thái từ · Đọc hiểu sâu)',
    timeMin: 30,
    qs:[
      { type:'listen', audio:'在面对跨文化交流中的误解时，与其急于辩解，不如静下心来倾听对方的真正诉求，往往能起到事半功倍的效果。', q:'[Nghe] Khi gặp hiểu lầm giao tiếp liên văn hóa, người nói khuyên nên làm gì?', opts:['A. Lập tức tranh luận phân trần đúng sai','B. Bình tĩnh lắng nghe nhu cầu thực sự của đối phương','C. Tránh không giao tiếp nữa','D. Phê bình quan điểm của đối phương'], ans:1, why:'“静下心来倾听对方的真正诉求，往往能起到事半功倍的效果” — tĩnh tâm lắng nghe giúp đạt hiệu quả gấp đôi.' },
      { type:'read', q:'[Điền từ HSK 5] 学习任何一门技能都要持之以恒，如果遇到一点儿挫折就 ____ ，永远也不可能真正掌握它。', opts:['A. 实事求是','B. 半途而废','C. 不可思议','D. 讨价还价'], ans:1, why:'半途而废 (bàntú-érfèi): bỏ dở giữa chừng — khớp hoàn toàn ngữ cảnh "gặp chút trắc trở đã..." đối lập với 持之以恒 (kiên trì bền bỉ).' },
      { type:'read', q:'[Giới từ HSK 5] ____ 近期人工智能在教育领域的应用，不少专家提出了建设性的意见。', opts:['A. 关于','B. 对于','C. 对','D. 趁着'], ans:0, why:'关于 đứng đầu câu nêu phạm vi/chủ đề ("Về vấn đề ứng dụng AI gần đây...").' },
      { type:'read', q:'[Từ vựng 3.0] 随着人们出行观念的转变，绿色低碳的 ____ 越来越受到年轻上班族的青睐。', opts:['A. 电动车','B. 电子版','C. 电商','D. 占比'], ans:0, why:'Phương tiện di chuyển xanh ít carbon là 电动车 (xe điện / xe đạp điện).' },
      { type:'read', q:'[Đọc hiểu đoạn ngắn] “很多时候，打败我们的并不是问题本身，而是面对问题时先入为主的恐惧心理。” Đoạn văn muốn nói điều gì?', opts:['A. Mọi vấn đề thực tế đều quá khó giải quyết','B. Nỗi sợ hãi định kiến thường cản trở ta nhiều hơn chính bản thân vấn đề','C. Không nên suy nghĩ trước khi làm việc','D. Vấn đề nào cũng tự biến mất theo thời gian'], ans:1, why:'Tác giả chỉ ra tâm lý sợ hãi có sẵn trước (先入为主的恐惧心理) mới là thứ đánh bại chúng ta.' },
      { type:'read', q:'[Từ vựng 3.0 · HSK 5] 我正在 ____ 笔记本电脑整理明天的会议发言稿。', opts:['A. 对着','B. 趁着','C. 沿着','D. 至于'], ans:0, why:'对着 (đối diện / ngồi trước thiết bị như màn hình máy tính, gương, micro) + 笔记本电脑 rất tự nhiên.' }
    ]
  },
  '6': {
    title:'Đề thi mẫu HSK 6 (Phát hiện Câu Bệnh ngữ 语病 · Điền hư từ · Nghị luận)',
    timeMin: 35,
    qs:[
      { type:'read', q:'[HSK 6 Bệnh ngữ 1] Tìm CÂU MẮC LỖI NGỮ PHÁP (语病):', opts:['A. 阅读经典著作能够极大地丰富我们的精神世界。','B. 通过开展这次公益活动，使社区居民的环保意识明显增强了。','C. 无论时代如何变迁，诚实守信始终是做人的根本准则。','D. 他在科研道路上脚踏实地，终于取得了一系列重要成果。'], ans:1, why:'Câu B mắc lỗi THIẾU CHỦ NGỮ (成分残缺) kinh điển do dùng song song giới từ “通过……” và từ sai khiến “使……”! (Chỉ cần bỏ 通过 hoặc bỏ 使 mới có chủ ngữ).' },
      { type:'read', q:'[HSK 6 Bệnh ngữ 2 — Tìm câu SAI ngữ pháp]:', opts:['A. 这次比赛我们学校代表队取得了优异的成绩。','B. 他之所以成功，是因为他付出了常人难以想象的努力。','C. 造成本次交通拥堵的原因，主要是由于部分路段正在施工造成的。','D. 我对这位学者在演讲中提出的观点深表赞同。'], ans:2, why:'Câu C mắc lỗi TRỘN CẤU TRÚC (句式杂糅): trộn lẫn “原因……是……” và “是由……造成的” (cũng thừa 由于).' },
      { type:'read', q:'[Điền hư từ] 仅凭几条未经核实的网络传言就草率下结论，这种做法 ____ 太不负责任了。', opts:['A. 无非','B. 未免','C. 哪怕','D. 归根结底'], ans:1, why:'未免 + 太 + Adj + 了: "e rằng hơi ... quá rồi" (đánh giá nhẹ chê trách sự vội vàng thiếu trách nhiệm).' },
      { type:'read', q:'[Hư từ] 面对复杂的市场环境，企业 ____ 盲目扩张规模，____ 集中精力提升核心产品的竞争力。', opts:['A. 既然 / 就','B. 与其 / 不如','C. 只有 / 就','D. 宁可 / 只要'], ans:1, why:'与其 A，不如 B: Thay vì A (mở rộng quy mô mù quáng), chi bằng B (tập trung nâng cao năng lực cạnh tranh).' },
      { type:'read', q:'[Từ vựng 3.0] 据权威机构统计，今年第三季度新能源产业在工业总产值中的 ____ 同比增长了五个百分点。', opts:['A. 占比','B. 环比','C. 市值','D. 压轴'], ans:0, why:'占比 (zhànbǐ): tỉ trọng / phần trăm chiếm giữ trong tổng giá trị sản lượng công nghiệp.' },
      { type:'read', q:'[Thành ngữ HSK 6] 经过多年的辛勤耕耘，他所创立的品牌终于在国内外市场 ____ 。', opts:['A. 崭露头角','B. 无可奈何','C. 莫名其妙','D. 敷衍了事'], ans:0, why:'崭露头角 (zhǎnlù-tóujiǎo): bộc lộ tài năng, nổi bật vươn lên trong lĩnh vực cạnh tranh.' }
    ]
  },
  '7-9': {
    title:'Đề thi mẫu HSK 7–9 Cao cấp (Học thuật · Cổ văn · Thành ngữ · Biên-phiên dịch)',
    timeMin: 40,
    qs:[
      { type:'listen', audio:'在大数据时代，尽管海量信息触手可及，但真正稀缺的并非数据本身，而是去伪存真、独立思辨的能力。', q:'[Nghe 7–9] Theo đoạn nghe, điều gì mới thực sự khan hiếm trong kỷ nguyên Dữ liệu lớn?', opts:['A. Dữ liệu số lượng lớn','B. Năng lực gạn đục khơi trong và tư duy phản biện độc lập','C. Công cụ tìm kiếm trực tuyến','D. Thiết bị lưu trữ'], ans:1, why:'“真正稀缺的并非数据本身，而是去伪存真、独立思辨的能力。” (去伪存真 = loại bỏ cái giả giữ lấy cái thật).' },
      { type:'read', q:'[Cổ văn lồng Hiện đại] Câu “这种研究方案诚然新颖，然而其样本覆盖面窄、代表性不足，若以此推论全局，恐有失偏颇。” nên hiểu ý chính là:', opts:['A. Phương án hoàn hảo đủ điều kiện suy rộng toàn cục','B. Tuy ý tưởng mới mẻ, nhưng mẫu quá hẹp và thiếu tính đại diện nên suy rộng e sẽ phiến diện','C. Không thể công bố nghiên cứu nào có mẫu nhỏ','D. Phương án này cũ kỹ nhưng đại diện đầy đủ'], ans:1, why:'诚然…然而… (tuy quả thực… nhưng mà…), 恐有失偏颇 (e rằng thiếu khách quan, phiến diện).' },
      { type:'read', q:'[Thành ngữ 7–9] 在全校师生的共同努力下，这座现代化图书馆可谓 ____ ，很快在周边地区赢得了良好声誉。', opts:['A. 半途而废','B. 心急如焚','C. 远近闻名','D. 有的放矢'], ans:2, why:'Ngữ cảnh “很快在周边地区赢得了良好声誉” (nhanh chóng có danh tiếng tốt ở vùng lân cận) khớp chính xác nhất với 远近闻名 (nổi tiếng xa gần).' },
      { type:'read', q:'[Dịch thuật Trung → Việt] Dịch chính xác nhất câu: “这批珍贵的古籍文献来之不易，馆方将致力于数字化保存工作。”', opts:['A. Lô sách cổ quý giá này không dễ tìm mua nên thư viện sẽ từ chối lưu trữ.','B. Lô tư liệu cổ tịch quý giá này có được không hề dễ dàng; phía thư viện sẽ dốc sức thực hiện công tác bảo tồn số hóa.','C. Lô sách cổ này giá rất rẻ nhưng thư viện không muốn chuyển sang bản điện tử.','D. Những tài liệu mới này dễ kiếm nhưng rất khó bảo quản bằng máy tính.'], ans:1, why:'古籍文献 (tư liệu cổ tịch), 来之不易 (có được không dễ dàng), 致力于 (dốc sức / cam kết vào).' },
      { type:'read', q:'[Dịch thuật Việt → Trung] Câu văn nghị luận chuẩn nhất cho ý: “Thay vì ngồi đợi cơ hội, chúng ta nên chủ động hành động để kiến tạo tương lai.”', opts:['A. 与其坐等机会，不如主动出击开拓未来。','B. 因为坐等机会，所以不主动开拓未来。','C. 尽管坐等机会，但是不要主动开拓未来。','D. 只要坐等机会，就一定能开拓未来。'], ans:0, why:'与其……不如…… biểu đạt chính xác sắc thái “Thay vì……, chi bằng / nên……” trong văn phong HSK 7–9.' },
      { type:'read', q:'[Thành ngữ & Văn hóa 7–9] Bức tranh bất hủ thời Bắc Tống 《清明上河图》 được nhắc đến trong danh mục Tên riêng HSK 3.0 dùng để miêu tả điều gì?', opts:['A. Truyền thuyết Tôn Ngộ Không đại náo thiên cung','B. Phồn hoa sinh hoạt đô thị kinh thành Biện Kinh dịp Thanh Minh','C. Chiến tranh Tam Quốc thời Ngụy–Thục–Ngô','D. Phong thủy núi Ngũ Nhạc phương Bắc'], ans:1, why:'Thanh Minh Thượng Hà Đồ (Trương Trạch Đoan) tái hiện sinh động phố xá tấp nập kinh thành Biện Kinh (Khai Phong) bên sông Biện.' }
    ]
  }
};

window.HSK_CURRICULUM = { lessons: LESSONS, exams: EXAMS };
})();
