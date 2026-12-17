/* =====================================================================
   HSK_PHONETICS — Thanh mẫu, Vận mẫu, 405 Âm tiết chuẩn, 4 Thanh điệu & Biến điệu
   Có hướng dẫn khẩu hình chi tiết cho người Việt + Ngân hàng luyện tai Audio
   ===================================================================== */
(function(){

const INITIALS = [
  { group:'Âm hai môi & Răng môi', color:'#0F766E', items:[
    { py:'b', ipa:'/p/', asp:false, tip:'Khép hai môi rồi mở nhẹ, KHÔNG bật hơi (gần giống âm p không bật / b nhẹ tiếng Việt, không rung thanh quản).', ex:'爸爸 (bàba)' },
    { py:'p', ipa:'/pʰ/', asp:true,  tip:'Khép chặt hai môi rồi BẬT MẠNH luồng hơi ra (thử đặt tờ giấy trước miệng: giấy bay mạnh!).', ex:'朋友 (péngyou)' },
    { py:'m', ipa:'/m/', asp:false, tip:'Khép hai môi, hơi đi qua mũi giống hệt chữ m tiếng Việt.', ex:'妈妈 (māma)' },
    { py:'f', ipa:'/f/', asp:false, tip:'Răng cửa trên chạm nhẹ môi dưới thổi nhẹ như chữ ph tiếng Việt.', ex:'飞机 (fēijī)' }
  ]},
  { group:'Âm đầu lưỡi trước (Đầu lưỡi chạm chân răng trên)', color:'#0369A1', items:[
    { py:'d', ipa:'/t/',  asp:false, tip:'Đầu lưỡi chạm lợi răng trên rồi bật ra KHÔNG bật hơi (giống âm t không bật hơi / đ nhẹ tiếng Việt).', ex:'大 (dà)' },
    { py:'t', ipa:'/tʰ/', asp:true,  tip:'Giống vị trí d nhưng BẬT MẠNH luồng hơi như thờ nhưng dứt khoát.', ex:'他 (tā)' },
    { py:'n', ipa:'/n/',  asp:false, tip:'Đầu lưỡi chạm lợi trên, luồng hơi đi qua mũi giống chữ n.', ex:'你 (nǐ)' },
    { py:'l', ipa:'/l/',  asp:false, tip:'Đầu lưỡi chạm lợi trên, hơi thoát hai bên cạnh lưỡi giống chữ l.', ex:'来 (lái)' }
  ]},
  { group:'Âm cuống lưỡi (Gốc lưỡi nâng lên vòm mềm)', color:'#1D4ED8', items:[
    { py:'g', ipa:'/k/',  asp:false, tip:'Cuống lưỡi chạm vòm mềm bật nhẹ KHÔNG bật hơi (gần âm c / k không bật tiếng Việt).', ex:'哥哥 (gēge)' },
    { py:'k', ipa:'/kʰ/', asp:true,  tip:'Cuống lưỡi chạm vòm mềm rồi BẬT MẠNH hơi từ cổ ra (khác kh tiếng Việt!).', ex:'看 (kàn)' },
    { py:'h', ipa:'/x/',  asp:false, tip:'Nâng gốc lưỡi xát nhẹ gần vòm mềm tạo tiếng ma sát nhẹ (giữa h và kh tiếng Việt).', ex:'好 (hǎo)' }
  ]},
  { group:'Âm mặt lưỡi (Đầu lưỡi tì răng dưới, mặt lưỡi ép ngạc cứng)', color:'#B45309', items:[
    { py:'j', ipa:'/tɕ/',  asp:false, tip:'KHÔNG đọc là d hay gi tiếng Việt! Mặt lưỡi ép vòm trên bật nhẹ KHÔNG bật hơi; chỉ đi với i và ü (viết là u).', ex:'家 (jiā)' },
    { py:'q', ipa:'/tɕʰ/', asp:true,  tip:'Vị trí lưỡi giống j nhưng BẬT MẠNH hơi ra trước (không cong lưỡi); đi với i và ü (viết u).', ex:'去 (qù)' },
    { py:'x', ipa:'/ɕ/',   asp:false, tip:'Mặt lưỡi nâng sát vòm cứng tạo âm xì mảnh nhẹ (miệng hơi dẹt cười, không cong lưỡi như sh).', ex:'谢谢 (xièxie)' }
  ]},
  { group:'Âm đầu lưỡi sau (CONG LƯỠI lên ngạc cứng)', color:'#B91C1C', items:[
    { py:'zh', ipa:'/ʈʂ/',  asp:false, tip:'Cong đầu lưỡi chạm ngạc cứng rồi bật nhẹ KHÔNG bật hơi (gần tr miền Nam nhưng chắc). Khi ghép i đọc thành ư/ơ ngắn [zhī].', ex:'中国 (Zhōngguó)' },
    { py:'ch', ipa:'/ʈʂʰ/', asp:true,  tip:'Cong đầu lưỡi giống zh nhưng BẬT MẠNH luồng hơi ra! (吃 chī đọc gần chư + bật hơi).', ex:'吃 (chī)' },
    { py:'sh', ipa:'/ʂ/',   asp:false, tip:'Cong đầu lưỡi gần ngạc cứng thổi nhẹ (giống s cong lưỡi tiếng Việt).', ex:'水 (shuǐ)' },
    { py:'r',  ipa:'/ʐ/',   asp:false, tip:'Cong đầu lưỡi giống sh nhưng RUNG dây thanh quản (không rung bần bật đầu lưỡi như r Việt!).', ex:'人 (rén)' }
  ]},
  { group:'Âm đầu lưỡi thẳng (Đầu lưỡi tì sát mặt sau răng trên, KHÔNG cong)', color:'#6D28D9', items:[
    { py:'z', ipa:'/ts/',  asp:false, tip:'Đầu lưỡi chạm chân răng bật xì nhẹ thành “ts” KHÔNG bật hơi. Ghép i đọc gần “tsư”.', ex:'再见 (zàijiàn)' },
    { py:'c', ipa:'/tsʰ/', asp:true,  tip:'Vị trí giống z nhưng BẬT MẠNH hơi (“ts + h” bật ra). Không đọc như s hay x!', ex:'菜 (cài)' },
    { py:'s', ipa:'/s/',   asp:false, tip:'Đầu lưỡi gần răng cửa trên thổi xì mảnh giống chữ x/s nhẹ tiếng Việt.', ex:'三 (sān)' }
  ]}
];

const FINALS = [
  { group:'6 Nguyên âm đơn (单韵母)', items:[
    { py:'a', tip:'Mở rộng miệng hết cỡ: /a/' },
    { py:'o', tip:'Tròn môi trung bình: gần “ua/ô” nhẹ (/wo/ khi đi sau b,p,m,f)' },
    { py:'e', tip:'Môi hơi dẹt sang ngang, lưỡi lùi sau: nghe giữa “ơ” và “ưa” (/ɤ/).' },
    { py:'i', tip:'Miệng dẹt như cười: /i/. (Sau zh,ch,sh,r,z,c,s biến âm gần “ư”).' },
    { py:'u', tip:'Chu tròn môi đẩy hơi ra: /u/.' },
    { py:'ü', tip:'Miệng giữ khẩu hình CHU TRÒN của u nhưng đọc âm i (/y/)! Luôn bỏ hai chấm sau j, q, x, y (ju, qu, xu, yu).' }
  ]},
  { group:'13 Vận mẫu kép (复韵母)', items:[
    { py:'ai', tip:'Đọc /a/ chuyển nhanh sang /i/ (như ai)' },
    { py:'ei', tip:'Đọc /e/ chuyển lên /i/ (như ây)' },
    { py:'ao', tip:'Miệng mở /a/ thu tròn nhanh về /u/ (gần ao)' },
    { py:'ou', tip:'Âm /o/ lướt về /u/ (như âu ngắn)' },
    { py:'ia', tip:'Lướt i rất ngắn sang a (i-a)' },
    { py:'ie', tip:'i rất ngắn + ê dẹt miệng (i-ê, viết y + e)' },
    { py:'ua', tip:'u ngắn + a (u-a)' },
    { py:'uo', tip:'u ngắn + o tròn (u-ô)' },
    { py:'üe', tip:'ü + ê nhẹ (sau j,q,x,y bỏ hai chấm: jue, que, xue, yue; riêng nüe, lüe giữ hai chấm!)' },
    { py:'iao', tip:'i + a + o đọc liền 1 hơi' },
    { py:'iou (iu)', tip:'Đứng riêng viết you; khi đi với phụ âm bỏ o viết thành -iu (niú, liù) nhưng vẫn nghe thoảng âm ơ/ô giữa!' },
    { py:'uai', tip:'u ngắn + ai (u-ai)' },
    { py:'uei (ui)', tip:'Đứng riêng viết wei; ghép phụ âm bỏ e thành -ui (shuǐ, duì) — đọc gần u-ây chứ không phải ui Việt!' }
  ]},
  { group:'16 Vận mẫu mũi (-n mũi trước · -ng mũi sau) & uốn lưỡi er', items:[
    { py:'an · en', tip:'Kết thúc đầu lưỡi chạm lợi trên (-n): an (an), en (ân)' },
    { py:'ang · eng', tip:'Kết thúc cuống lưỡi nâng mở (-ng vang mũi sâu): ang, eng (âng)' },
    { py:'in · ing', tip:'in (in gọn) ↔ ing (ing vang mũi sau); đứng riêng thêm y: yin, ying' },
    { py:'ian · iang', tip:'CHÚ Ý: ian đọc là i-en (như Thiên 天 tiān), KHÔNG đọc i-an! Còn iang đọc vang i-ang.' },
    { py:'uan · uang · üan', tip:'uan đọc u-an (sau j,q,x,y là ü-en: juan/quan/xuan/yuan!). uang vang mũi.' },
    { py:'un (uen) · ün', tip:'Đi phụ âm viết -un (lùn, chūn); sau j,q,x,y là -un tức ün (jūn, qún, yún). Đứng riêng viết wen.' },
    { py:'ong · iong', tip:'ong đọc gần ung (Zhōngguó); iong đọc như i-ung (xióng).' },
    { py:'er', tip:'Đọc chữ ơ đồng thời cuộn đầu lưỡi lên (二 èr, 儿子 érzi). Thêm -r cuối từ gọi là 儿化 (érhuà).' }
  ]}
];

const WHOLE_SYLLABLES = ['zhi','chi','shi','ri','zi','ci','si','yi','wu','yu','ye','yue','yuan','yin','yun','ying'];

const TONES = [
  { t:1, mark:'ˉ', pitch:'55', label:'Thanh 1 (Âm bình)', color:'#0F766E', desc:'Đọc cao và giữ phẳng ngang suốt âm tiết (không lên, không xuống).', ex:[['mā','妈','mẹ'],['tā','他','anh ấy'],['gāo','高','cao']], pts:'10,18 110,18' },
  { t:2, mark:'ˊ', pitch:'35', label:'Thanh 2 (Dương bình)', color:'#0369A1', desc:'Đi lên dứt khoát từ mức trung bình lên cao (gần dấu sắc tiếng Việt khi hỏi ngạc nhiên “hả?”).', ex:[['má','麻','cây gai / tê'],['lái','来','đến'],['xué','学','học']], pts:'10,58 110,16' },
  { t:3, mark:'ˇ', pitch:'214', label:'Thanh 3 (Thượng thanh)', color:'#B45309', desc:'Hạ xuống thấp rồi vút nhẹ lên (khi nói nhanh giữa câu thường chỉ giữ nửa thanh 3 trầm thấp).', ex:[['mǎ','马','ngựa'],['nǐ','你','bạn'],['hǎo','好','tốt, khỏe']], pts:'10,50 48,74 110,34' },
  { t:4, mark:'ˋ', pitch:'51', label:'Thanh 4 (Khứ thanh)', color:'#B91C1C', desc:'Rơi thẳng từ đỉnh cao xuống đáy nhanh, mạnh, dứt khoát.', ex:[['mà','骂','mắng'],['shì','是','là'],['dà','大','to, lớn']], pts:'10,16 110,74' },
  { t:5, mark:'·', pitch:'Nhẹ', label:'Thanh nhẹ (Khinh thanh)', color:'#64748B', desc:'Không mang dấu thanh, đọc rất ngắn và nhẹ tùy theo cao độ âm tiết trước.', ex:[['ma','吗','không?'],['de','的','của'],['māma','妈妈','mẹ']], pts:'10,48 110,48' }
];

const SANDHI_RULES = [
  { title:'1. Biến điệu hai Thanh 3 (3 + 3 → 2 + 3)', desc:'Khi 2 âm tiết mang thanh 3 đứng liền nhau, âm tiết đầu đọc thành thanh 2 (ˊ). Ba âm tiết thanh 3 liền nhau đọc 2 + 2 + 3 hoặc 3→2+3 tùy cụm từ.',
    examples:[['你好','nǐ hǎo → ní hǎo','Xin chào'],['可以','kěyǐ → kéyǐ','Có thể'],['我很好','wǒ hěn hǎo → wó hén hǎo','Tôi rất khỏe']] },
  { title:'2. Biến điệu của “不” (gốc thanh 4: bù)', desc:'Đứng một mình, cuối câu hoặc trước thanh 1, 2, 3 giữ nguyên bù; KHI ĐỨNG TRƯỚC THANH 4 phải đọc thành bú!',
    examples:[['不去 / 不是','bù qù → bú qù · bú shì','Không đi / Không phải (trước thanh 4)'],['不好 / 不喝','bù hǎo · bù hē (giữ nguyên bù)','Không tốt / Không uống'],['去不去','qù bu qù (giữa V/Adj đọc nhẹ bu)','Đi không?']] },
  { title:'3. Biến điệu của “一” (gốc thanh 1: yī)', desc:'Đếm số, thứ tự (第一) giữ yī; trước thanh 4 đọc yí (ˊ); trước thanh 1, 2, 3 đọc yì (ˋ)!',
    examples:[['一个 / 一定','yī gè → yí gè · yídìng','Một cái / Nhất định (trước thanh 4)'],['一天 / 一起','yìtiān · yìqǐ','Một ngày / Cùng nhau (trước thanh 1,2,3)'],['看一看','kàn yi kàn','Xem một chút (giữa động từ đọc nhẹ)']] },
  { title:'4. Mẹo quy tắc viết chữ ü · iou · uei · uen', desc:'Giúp tránh đọc sai chính tả Pinyin trong sách giáo khoa HSK 3.0:',
    examples:[['j/q/x/y + ü','ju, qu, xu, yu (bỏ 2 chấm nhưng vẫn đọc ü!)','去 qù · 鱼 yú · 学院 xuéyuàn'],['l/n + ü','Giữ nguyên hai chấm ü để phân biệt lu/nu','女 nǚ · 旅游 lǚyóu'],['iu / ui / un','Giữa âm vẫn phát thoảng i-ơ-u / u-ơ-i / u-ơ-n','六 liù · 水 shuǐ · 春 chūn']] }
];

// Authentic Mandarin Pinyin matrix columns & rows (verified valid Standard Mandarin chart)
const CHART_COLS = ['a','o','e','i','u','ü','ai','ei','ao','ou','an','en','ang','eng','ong','er','ia','ie','iao','iu','ian','in','iang','ing','iong','ua','uo','uai','ui','uan','un','uang','üe','üan','ün'];
const CHART_ROWS = [
  ['Ø',  { a:1,o:1,e:1,i:0,u:0,ü:0,ai:1,ei:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:0,er:1 }],
  ['b',  { a:1,o:1,e:0,i:1,u:1,ü:0,ai:1,ei:1,ao:1,ou:0,an:1,en:1,ang:1,eng:1,ong:0,ia:0,ie:1,iao:1,iu:0,ian:1,in:1,iang:0,ing:1 }],
  ['p',  { a:1,o:1,e:0,i:1,u:1,ü:0,ai:1,ei:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:0,ia:0,ie:1,iao:1,iu:0,ian:1,in:1,iang:0,ing:1 }],
  ['m',  { a:1,o:1,e:1,i:1,u:1,ü:0,ai:1,ei:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:0,ia:0,ie:1,iao:1,iu:1,ian:1,in:1,iang:0,ing:1 }],
  ['f',  { a:1,o:1,e:0,i:0,u:1,ü:0,ai:0,ei:1,ao:0,ou:1,an:1,en:1,ang:1,eng:1,ong:0 }],
  ['d',  { a:1,o:0,e:1,i:1,u:1,ü:0,ai:1,ei:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:1,ia:1,ie:1,iao:1,iu:1,ian:1,in:0,iang:0,ing:1,ua:0,uo:1,uai:0,ui:1,uan:1,un:1 }],
  ['t',  { a:1,o:0,e:1,i:1,u:1,ü:0,ai:1,ei:1,ao:1,ou:1,an:1,en:0,ang:1,eng:1,ong:1,ia:0,ie:1,iao:1,iu:0,ian:1,in:0,iang:0,ing:1,ua:0,uo:1,uai:0,ui:1,uan:1,un:1 }],
  ['n',  { a:1,o:0,e:1,i:1,u:1,ü:1,ai:1,ei:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:1,ia:0,ie:1,iao:1,iu:1,ian:1,in:1,iang:1,ing:1,ua:0,uo:1,uai:0,ui:0,uan:1,un:0,uang:0,üe:1 }],
  ['l',  { a:1,o:1,e:1,i:1,u:1,ü:1,ai:1,ei:1,ao:1,ou:1,an:1,en:0,ang:1,eng:1,ong:1,ia:1,ie:1,iao:1,iu:1,ian:1,in:1,iang:1,ing:1,ua:0,uo:1,uai:0,ui:0,uan:1,un:1,uang:0,üe:1 }],
  ['g',  { a:1,o:0,e:1,i:0,u:1,ü:0,ai:1,ei:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:1,ua:1,uo:1,uai:1,ui:1,uan:1,un:1,uang:1 }],
  ['k',  { a:1,o:0,e:1,i:0,u:1,ü:0,ai:1,ei:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:1,ua:1,uo:1,uai:1,ui:1,uan:1,un:1,uang:1 }],
  ['h',  { a:1,o:0,e:1,i:0,u:1,ü:0,ai:1,ei:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:1,ua:1,uo:1,uai:1,ui:1,uan:1,un:1,uang:1 }],
  ['j',  { i:1,ü:1,ia:1,ie:1,iao:1,iu:1,ian:1,in:1,iang:1,ing:1,iong:1,üe:1,üan:1,ün:1 }],
  ['q',  { i:1,ü:1,ia:1,ie:1,iao:1,iu:1,ian:1,in:1,iang:1,ing:1,iong:1,üe:1,üan:1,ün:1 }],
  ['x',  { i:1,ü:1,ia:1,ie:1,iao:1,iu:1,ian:1,in:1,iang:1,ing:1,iong:1,üe:1,üan:1,ün:1 }],
  ['zh', { a:1,e:1,i:1,u:1,ai:1,ei:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:1,ua:1,uo:1,uai:1,ui:1,uan:1,un:1,uang:1 }],
  ['ch', { a:1,e:1,i:1,u:1,ai:1,ei:0,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:1,ua:1,uo:1,uai:1,ui:1,uan:1,un:1,uang:1 }],
  ['sh', { a:1,e:1,i:1,u:1,ai:1,ei:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:0,ua:1,uo:1,uai:1,ui:1,uan:1,un:1,uang:1 }],
  ['r',  { e:1,i:1,u:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:1,uo:1,ui:1,uan:1,un:1 }],
  ['z',  { a:1,e:1,i:1,u:1,ai:1,ei:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:1,uo:1,ui:1,uan:1,un:1 }],
  ['c',  { a:1,e:1,i:1,u:1,ai:1,ei:0,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:1,uo:1,ui:1,uan:1,un:1 }],
  ['s',  { a:1,e:1,i:1,u:1,ai:1,ei:0,ao:1,ou:1,an:1,en:1,ang:1,eng:1,ong:1,uo:1,ui:1,uan:1,un:1 }],
  ['y',  { a:1,o:1,e:1,i:1,u:1,ao:1,ou:1,an:1,ang:1,ong:1,in:1,ing:1,üe:1,üan:1,ün:1 }],
  ['w',  { a:1,o:1,u:1,ai:1,ei:1,an:1,en:1,ang:1,eng:1 }]
];

const TONE_PAIRS = [
  { group:'Bộ thanh điệu kinh điển ma · ba · shi · mai', items:[
    { hanzi:'妈', py:'mā', t:1, vi:'mẹ' },
    { hanzi:'麻', py:'má', t:2, vi:'tê / cây gai' },
    { hanzi:'马', py:'mǎ', t:3, vi:'con ngựa' },
    { hanzi:'骂', py:'mà', t:4, vi:'mắng' },
    { hanzi:'买', py:'mǎi', t:3, vi:'mua' },
    { hanzi:'卖', py:'mài', t:4, vi:'bán' },
    { hanzi:'书', py:'shū', t:1, vi:'sách' },
    { hanzi:'熟', py:'shú', t:2, vi:'chín / quen' },
    { hanzi:'数', py:'shǔ', t:3, vi:'đếm' },
    { hanzi:'树', py:'shù', t:4, vi:'cái cây' },
    { hanzi:'汤', py:'tāng', t:1, vi:'canh / súp' },
    { hanzi:'糖', py:'táng', t:2, vi:'đường / kẹo' },
    { hanzi:'躺', py:'tǎng', t:3, vi:'nằm' },
    { hanzi:'烫', py:'tàng', t:4, vi:'nóng bỏng' },
    { hanzi:'十', py:'shí', t:2, vi:'số mười' },
    { hanzi:'四', py:'sì', t:4, vi:'số bốn' }
  ]}
];

const MINIMAL_PAIRS = [
  { group:'1. Cặp Bật hơi ↔ Không bật hơi (Lỗi phổ biến nhất của người Việt)', items:[
    { pair:['爸 bà','怕 pà'], a:['爸','bà','bố (không bật hơi)'], b:['怕','pà','sợ (bật mạnh hơi!)'], note:'Đặt tờ giấy trước miệng: đọc pà tờ giấy phải bay mạnh, bà thì đứng yên.' },
    { pair:['大 dà','他 tā'], a:['大','dà','to, lớn'], b:['他','tā','anh ấy (bật hơi!)'], note:'Đừng đọc d/t giống âm đ/t Việt nhẹ: d nhẹ không bật hơi, t bật dứt khoát.' },
    { pair:['哥 gē','科 kē'], a:['哥','gē','anh trai (không bật hơi)'], b:['科','kē','khoa, môn (bật hơi từ gốc lưỡi!)'], note:'k khác hoàn toàn kh tiếng Việt — không xát cổ kéo dài mà bật gọn luồng hơi.' },
    { pair:['鸡 jī','七 qī'], a:['鸡','jī','con gà'], b:['七','qī','số bảy (bật hơi mảnh!)'], note:'j/q đều tì đầu lưỡi sau răng dưới, mặt lưỡi ép vòm cứng.' },
    { pair:['知 zhī','吃 chī'], a:['知','zhī','biết (cong lưỡi, không bật)'], b:['吃','chī','ăn (cong lưỡi, bật mạnh!)'], note:'Cả hai đều uốn đầu lưỡi lên ngạc cứng.' },
    { pair:['资 zī','次 cì'], a:['资','zī','tư bản, tư cách'], b:['次','cì','lần, thứ (bật xì mạnh!)'], note:'Đầu lưỡi thẳng tì mặt sau răng trên, KHÔNG cong lưỡi.' }
  ]},
  { group:'2. Phân biệt 3 hàng âm: Mặt lưỡi (j/q/x) · Cong lưỡi (zh/ch/sh) · Thẳng lưỡi (z/c/s)', items:[
    { pair:['七 qī','吃 chī','次 cì'], a:['七','qī','7 (mặt lưỡi)'], b:['吃','chī','ăn (cong lưỡi)'], c:['次','cì','lần (thẳng lưỡi)'], note:'Người Việt rất hay đọc q thành ch Việt: q đi với i/ü phẳng, ch cong lưỡi âm đục "ư", c thẳng lưỡi xì sắc.' },
    { pair:['西 xī','师 shī','四 sì'], a:['西','xī','phương Tây'], b:['师','shī','thầy, sư phụ'], c:['四','sì','số bốn'], note:'x miệng hơi cười mảnh âm /i/, sh cong lưỡi s nặng, s thẳng lưỡi xì qua khe răng.' }
  ]},
  { group:'3. Mũi trước (-n) ↔ Mũi sau (-ng) (Đừng nuốt âm cuối!)', items:[
    { pair:['蓝 lán','狼 láng'], a:['蓝','lán','màu lam (-n chạm lợi trên)'], b:['狼','láng','con sói (-ng vang gốc mũi)'], note:'-n khép đầu lưỡi gọn; -ng mở hàm vang sâu.' },
    { pair:['今 jīn','京 jīng'], a:['今','jīn','nay (今天 hôm nay)'], b:['京','jīng','kinh đô (北京 Bắc Kinh)'], note:'Chữ 金/今 đọc gọn, chữ 京/精 vang mũi sau rõ.' },
    { pair:['身 shēn','声 shēng'], a:['身','shēn','thân thể (身体)'], b:['声','shēng','âm thanh (声音)'], note:'Đặc biệt hay nhầm trong HSK 1–3 khi nghe ghi âm!' }
  ]}
];

const TONE_COMBOS = [
  { p:'1+1', hz:'今天', py:'jīntiān', vi:'hôm nay', t:[1,1] },
  { p:'1+2', hz:'中国', py:'Zhōngguó', vi:'Trung Quốc', t:[1,2] },
  { p:'1+3', hz:'开始', py:'kāishǐ', vi:'bắt đầu', t:[1,3] },
  { p:'1+4', hz:'高兴', py:'gāoxìng', vi:'vui vẻ', t:[1,4] },
  { p:'1+5', hz:'妈妈', py:'māma', vi:'mẹ', t:[1,5] },
  { p:'2+1', hz:'明天', py:'míngtiān', vi:'ngày mai', t:[2,1] },
  { p:'2+2', hz:'同学', py:'tóngxué', vi:'bạn học', t:[2,2] },
  { p:'2+3', hz:'啤酒', py:'píjiǔ', vi:'bia', t:[2,3] },
  { p:'2+4', hz:'学校', py:'xuéxiào', vi:'trường học', t:[2,4] },
  { p:'2+5', hz:'朋友', py:'péngyou', vi:'bạn bè', t:[2,5] },
  { p:'3+1', hz:'老师', py:'lǎoshī', vi:'thầy/cô giáo', t:[3,1] },
  { p:'3+2', hz:'语言', py:'yǔyán', vi:'ngôn ngữ', t:[3,2] },
  { p:'3+3→2+3', hz:'你好', py:'nǐ hǎo (ní hǎo)', vi:'xin chào', t:[2,3] },
  { p:'3+4', hz:'米饭', py:'mǐfàn', vi:'cơm', t:[3,4] },
  { p:'3+5', hz:'喜欢', py:'xǐhuan', vi:'thích', t:[3,5] },
  { p:'4+1', hz:'电脑', py:'diànnǎo', vi:'máy tính (4+3)', t:[4,3] },
  { p:'4+1*', hz:'面包', py:'miànbāo', vi:'bánh mì (4+1)', t:[4,1] },
  { p:'4+2', hz:'问题', py:'wèntí', vi:'vấn đề, câu hỏi', t:[4,2] },
  { p:'4+4', hz:'再见', py:'zàijiàn', vi:'tạm biệt', t:[4,4] },
  { p:'4+5', hz:'认识', py:'rènshi', vi:'quen biết', t:[4,5] }
];

window.HSK_PHONETICS = {
  initials: INITIALS,
  finals: FINALS,
  wholeSyllables: WHOLE_SYLLABLES,
  tones: TONES,
  sandhi: SANDHI_RULES,
  chartCols: CHART_COLS,
  chartRows: CHART_ROWS,
  tonePairs: TONE_PAIRS,
  minimalPairs: MINIMAL_PAIRS,
  toneCombos: TONE_COMBOS
};
})();
