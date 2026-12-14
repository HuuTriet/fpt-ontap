/* =====================================================================
   ANH9 — Tiếng Anh 9 · THCS FPT · Ôn tập Cuối kì I (2026–2027)
   Bao gồm đầy đủ 2 hệ đào tạo trong thư mục ôn tập Khối 9 FPT:
   1. Ngoại ngữ 1 (Global Success Units 1–6): Lý thuyết + Speaking A/B + toàn bộ Bài tập A–E
   2. Oxford English (Unit Introduction + Units 1–4): Từ vựng + 11 chuyên đề Ngữ pháp + Practice Test
   ===================================================================== */
(function(){

const SIGN_RECYCLE = `<svg viewBox="0 0 180 145" width="180" height="145" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biển báo tái chế chai và lon">
  <rect width="180" height="145" rx="10" fill="#fff" stroke="#CBD5E1" stroke-width="2"/>
  <path d="M90 18 L122 58 L108 58 L90 36 L72 58 L58 58 Z" fill="#64748B"/>
  <path d="M138 92 L120 124 L106 106 L120 82 Z" fill="#64748B"/>
  <path d="M42 92 L60 124 L74 106 L60 82 Z" fill="#64748B"/>
  <rect x="64" y="54" width="18" height="62" rx="4" fill="#fff" stroke="#1E293B" stroke-width="2.5"/>
  <rect x="69" y="42" width="8" height="12" fill="#1E293B"/>
  <rect x="92" y="64" width="24" height="46" rx="5" fill="#E2E8F0" stroke="#1E293B" stroke-width="2.5"/>
  <ellipse cx="104" cy="64" rx="12" ry="3.5" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>
  <line x1="94" y1="84" x2="114" y2="78" stroke="#1E293B" stroke-width="1.8"/>
</svg>`;

const SIGN_WASH = `<svg viewBox="0 0 180 145" width="180" height="145" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biển rửa tay bằng xà phòng và nước">
  <rect width="180" height="145" rx="10" fill="#fff" stroke="#CBD5E1" stroke-width="2"/>
  <circle cx="90" cy="72" r="56" fill="#475569"/>
  <path d="M115 24 H84 Q74 24 74 36 V42 H86 V36 H115 Z" fill="#F1F5F9"/>
  <path d="M80 44 C76 58,84 62,80 72" stroke="#BAE6FD" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="72" cy="78" r="5" fill="#E0F2FE"/><circle cx="88" cy="74" r="4" fill="#E0F2FE"/><circle cx="100" cy="82" r="6" fill="#E0F2FE"/>
  <path d="M52 88 C66 80,104 82,118 92 C110 106,68 108,52 96 Z" fill="#CBD5E1"/>
  <path d="M62 96 C78 90,112 92,126 102 C116 114,76 116,62 104 Z" fill="#F8FAFC"/>
</svg>`;

const SIGN_WATER = `<svg viewBox="0 0 210 145" width="210" height="145" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Please Don't Waste Water - Protect the environment for our children">
  <rect width="210" height="145" rx="10" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2"/>
  <rect x="12" y="12" width="186" height="44" rx="6" fill="#334155"/>
  <text x="105" y="31" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">Please Don't</text>
  <text x="105" y="48" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">Waste Water</text>
  <text x="20" y="78" font-size="12" font-weight="800" fill="#1E293B">Protect the</text>
  <text x="20" y="95" font-size="12" font-weight="800" fill="#1E293B">environment</text>
  <text x="20" y="112" font-size="12" font-weight="800" fill="#1E293B">for our children</text>
  <path d="M180 76 H148 Q138 76 138 88 V94 H150 V88 H180 Z" fill="#475569"/>
  <rect x="158" y="68" width="20" height="5" fill="#475569"/>
  <path d="M144 102 Q149 112 144 116 Q139 112 144 102 Z" fill="#0284C7"/>
  <path d="M153 114 Q157 122 153 125 Q149 122 153 114 Z" fill="#0284C7"/>
</svg>`;

const SIGN_NODOG = `<svg viewBox="0 0 220 145" width="220" height="145" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NOTICE Children's play area - No dogs allowed">
  <rect width="220" height="145" rx="10" fill="#fff" stroke="#334155" stroke-width="2.5"/>
  <rect x="12" y="12" width="196" height="28" rx="4" fill="#64748B"/>
  <text x="110" y="31" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" letter-spacing="1.5">NOTICE</text>
  <circle cx="54" cy="90" r="34" fill="none" stroke="#1E293B" stroke-width="5"/>
  <line x1="30" y1="66" x2="78" y2="114" stroke="#1E293B" stroke-width="5"/>
  <path d="M36 96 L46 84 H62 L68 74 L74 78 L70 86 L68 104 H62 V94 H48 V104 H42 Z" fill="#1E293B"/>
  <text x="150" y="68" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1E293B">Children's</text>
  <text x="150" y="86" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1E293B">play area</text>
  <text x="150" y="106" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1E293B">No dogs</text>
  <text x="150" y="124" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1E293B">allowed</text>
</svg>`;

const SIGN_SPAM = `<svg viewBox="0 0 200 145" width="200" height="145" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Email SPAM warning">
  <rect width="200" height="145" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
  <polygon points="32,48 100,16 168,48 168,120 32,120" fill="#E2E8F0" stroke="#475569" stroke-width="2.5"/>
  <rect x="48" y="34" width="104" height="68" rx="4" fill="#fff" stroke="#64748B" stroke-width="2"/>
  <text x="100" y="78" text-anchor="middle" font-size="38" font-weight="900" fill="#334155">@</text>
  <polygon points="32,120 100,82 168,120" fill="#CBD5E1" stroke="#475569" stroke-width="2"/>
  <rect x="52" y="95" width="96" height="22" rx="4" fill="#334155"/>
  <text x="100" y="111" text-anchor="middle" font-size="13.5" font-weight="900" fill="#fff">SPAM!</text>
  <polygon points="154,96 178,96 166,124" fill="#FACC15" stroke="#1E293B" stroke-width="2" transform="rotate(180 166 110)"/>
  <text x="166" y="119" text-anchor="middle" font-size="15" font-weight="900" fill="#1E293B">!</text>
</svg>`;

const SIGN_CANTEEN = `<svg viewBox="0 0 230 145" width="230" height="145" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SCHOOL CANTEEN Hot meals served 12:00-1:30pm">
  <rect width="230" height="145" rx="10" fill="#fff" stroke="#1E293B" stroke-width="2.5"/>
  <text x="115" y="34" text-anchor="middle" font-size="13" font-weight="900" fill="#0F172A">SCHOOL CANTEEN</text>
  <text x="115" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#1E293B">Hot meals served</text>
  <text x="115" y="76" text-anchor="middle" font-size="13" font-weight="900" fill="#0651A0">12:00–1:30pm</text>
  <text x="115" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Sandwiches and snacks</text>
  <text x="115" y="119" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">available all day.</text>
</svg>`;

const PASS_1 = `<div class="read-box"><b>Passage I — School life in Vietnam: past and present</b><p>Many years ago, students in Vietnam went to school in ways that were very different from today. In the countryside, children often had to set off early in the morning and go a long way to reach their school. Only a few students had bicycles, so most of them just walked. Schools were small and didn’t have many materials, but students tried hard because they believed that studying could help them move up in life.</p><p>School life in the past was also very simple. Students usually wore plain uniforms and brought only a few notebooks. Teachers often wrote lessons on the board, and everyone copied them by hand. There were no projectors or computers, so students had to work out answers on their own or ask the teacher directly. Even though the learning conditions were limited, many students still enjoyed going to school because they could make friends and learn new things.</p><p>Today, students usually get to school more easily. Many families own motorbikes, and in some cities, there are school buses. Schools now have better classrooms, libraries, and computer rooms. Students can also look up information online to support their learning. However, school life is not always easier. While students in the past dealt with long journeys and few resources, students today often face more pressure to get high marks and keep up with modern expectations.</p></div>`;

const PASS_2 = `<div class="read-box"><b>Passage II — Work experience in Crete, Greece</b><p>Many years ago, I went to Greece on a short work experience program with my friend Jamie. We had both just finished university and we didn’t really know what to do with our lives. So, we jumped on a plane to the island of Crete, Greece’s largest island which rests in the Aegean Sea.</p><p>When we arrived in Heraklion, the capital of Crete, we were welcomed by Irena and Jacob Lambraiki, the owners of the school where we had been hired to teach English classes to Greek children. They showed us to our flat and then, they brought us to a good Greek restaurant. I ate ‘spanakopita’ which is a spinach and cheese pie, and we also had a Greek salad. Most of the dishes were made with natural ingredients and they were very tasty.</p><p>The next day, we started teaching our first classes to Greek students. My students were between 11 and 15 years of age. I was surprised by how funny and smart the kids were. During the course, I tried to teach them English while they taught me all about Greek culture. I learned about Greek food, music, landscape and I even learned some Greek words. At the weekends, we visited ancient sights and swam in the perfect blue sea. I was amazed by the clean, white houses and lovely beaches. By the end of the work experience, I had fallen in love with Crete but to my disappointment, I had to return home for another job. Greece will always be very special in my memory.</p></div>`;

const OX_PASS_1 = `<div class="read-box"><b>Body language (Match questions 1–5 with paragraphs A–C)</b><p><b>A.</b> Some people are good at interpreting body language, while others find the whole thing a mystery. Improving your ability to recognise how others really feel is a useful skill, and one you can quite quickly improve if you learn what signs to watch out for. Take facial expressions. One thing you should remember about facial expressions is that they are rarely to be trusted. That’s because we are all aware that other people try to read our true feelings and as a result, we are all pretty expert at hiding them. From childhood, we all learn how to fake a smile, for instance. To become expert at interpreting a smile, we should observe the eyes, not the mouth. If someone is really smiling, their eyes brighten, they raise their eyebrows and even tilt their head. If only the mouth is smiling then it is a sure sign that the person you are looking at is only pretending.</p><p><b>B.</b> As faces are dishonest, experts at reading body language look elsewhere for the best clues to how a person truly feels. The torso, comprised of our shoulders, chest and stomach, is a good indicator of how we feel. It is where we have our vital organs, so evolution has taught us to cover them up, especially when we feel threatened. Crossed arms often mean ‘leave me alone’. The way we move our hands can also be revealing. Even though we are all taught how to restrain our hand movements – we learn not to point to avoid being rude, for example – it is not as easy to fake as the look on our face. As a general rule, the higher our hands, the more positive we feel, which is why fans at a concert feel an irresistible need to lift their hands. Think about it. If we hear good news, we leap up, bad news and our shoulders drop.</p><p><b>C.</b> Surprisingly, there is another part of the body more incapable of fibbing than any other. Over millions of years, our hands, arms and faces have learned how to pretend as well as how to communicate, but in contrast, evolution has taught our legs to do one thing, and one thing only, and that’s get ready to run at the first sign of danger. Subconsciously, we position our feet in the direction we want to go. Next time you are chatting to a boy or girl you really like, glance down at your feet, and notice how they will be pointing right at your partner. If theirs are pointing at yours, that’s good news, but if one of their feet is pointing away, or if they keep moving a foot in an outward direction, then I’m afraid they probably don’t like you as much as you might have thought.</p></div>`;

const OX_PASS_2 = `<div class="read-box"><b>A unique hotel (Choose the correct answers 1–8)</b><p>Last summer, we went <b>[1]___</b> . It was a great holiday in which we travelled around, making our own decisions about where to go, and carrying all our stuff. One night, we <b>[2]___</b> a unique <b>[3]___</b> , which was a two-storey building with five large, dormitory bedrooms. At high tide, it is on an island off the south coast, but at low tide it becomes attached to the mainland. It takes <b>[4]___</b> twenty minutes to walk to the hostel from the nearby village at low tide, when the sea is out, but at high tide, the only way to get there is by boat. We decided to <b>[5]___</b> for the night, <b>[6]___</b> because the idea of staying at such a mind-blowing place appealed to us, but also because it only cost £15 to book a room for four people, which was a <b>[7]___</b> good price. The staff at the hostel were very friendly, and even made us a packed lunch when we <b>[8]___</b> on our travels after breakfast the next day!</p></div>`;

window.ANH9_FPT = {
  meta:{ code:'ANH9', title:'Tiếng Anh 9', school:'THCS FPT', grade:9, term:'CKI', year:'2026–2027' },
  topics:[
    { id:'nn1-u123', branch:'nn1', lesson:'NN1 · Units 1–3', name:'Local community · City life · Healthy living', color:'#2E59D9' },
    { id:'nn1-u456', branch:'nn1', lesson:'NN1 · Units 4–6', name:'Past · Experiences · Vietnamese lifestyle', color:'#008DDE' },
    { id:'nn1-phon', branch:'nn1', lesson:'NN1 · A. Phonetics', name:'Phát âm (10) & Trọng âm (10)', color:'#7A4FD8' },
    { id:'nn1-mcq',  branch:'nn1', lesson:'NN1 · B.I–II', name:'Trắc nghiệm (20) & Biển báo (6)', color:'#0B7285' },
    { id:'nn1-read', branch:'nn1', lesson:'NN1 · C. Reading', name:'Đọc hiểu (2 bài × 4 = 8 câu)', color:'#1E9E5A' },
    { id:'ox-all',   branch:'ox',  lesson:'Oxford · Intro & U1–4', name:'Oxford English: Từ vựng, Ngữ pháp & Practice Test', color:'#D35400' }
  ],

  notes:[
    {
      id:'n-nn1-voc1', branch:'nn1', topic:'nn1-u123', src:'tl',
      title:'NN1 · Từ vựng Units 1 – 3 (Global Success 9)',
      blocks:[
        { h:'Unit 1: Local community (Cộng đồng địa phương)' },
        { table:{
          head:['Từ vựng / Cụm từ','Nghĩa tiếng Việt','Từ vựng / Cụm từ','Nghĩa tiếng Việt'],
          rows:[
            ['[[artisan (n)]]','thợ làm nghề thủ công','[[handicraft (n)]]','sản phẩm thủ công'],
            ['[[craft village (n)]]','làng nghề thủ công','[[pottery (n)]]','đồ gốm'],
            ['[[speciality (n)]]','đặc sản','[[fragrance (n)]]','hương thơm'],
            ['[[facilities (n, pl)]]','cơ sở vật chất','[[preserve (v)]]','bảo tồn'],
            ['[[cut down on (ph.v)]]','cắt giảm','[[pass / hand down]]','truyền lại'],
            ['[[run out of (ph.v)]]','hết, cạn kiệt','[[get on with (ph.v)]]','có quan hệ tốt với'],
            ['[[remind sb of sth]]','gợi nhớ cho ai về điều gì','[[look around (ph.v)]]','ngắm nghía xung quanh']
          ]
        } },
        { h:'Unit 2: City life & Unit 3: Healthy living for teens' },
        { table:{
          head:['Unit 2 — Từ vựng & Phrasal verbs','Nghĩa','Unit 3 — Sức khỏe tuổi teen','Nghĩa'],
          rows:[
            ['[[bustling (adj)]]','hối hả, nhộn nhịp','[[accomplish (v)]]','hoàn thành, đạt được'],
            ['[[congested (adj)]]','tắc nghẽn giao thông','[[assignment (n)]]','nhiệm vụ, bài tập'],
            ['[[concrete jungle (n)]]','rừng bê tông (nhiều cao ốc)','[[anxiety (n)]]','nỗi lo, sự lo lắng'],
            ['[[public amenities (n)]]','những tiện ích công cộng','[[counsellor (n)]]','cố vấn, người tư vấn'],
            ['[[come down with (ph.v)]]','bị ốm (cảm cúm...)','[[deadline / due date]]','thời hạn cuối / hạn chót'],
            ['[[carry out / get around]]','tiến hành / di chuyển quanh','[[distraction / delay]]','điều xao lãng / trì hoãn'],
            ['[[put up with / hang out with]]','chịu đựng / đi chơi cùng','[[optimistic / well-balanced]]','lạc quan / cân bằng'],
            ['[[pricey / liveable (adj)]]','đắt đỏ / đáng sống','[[minimise / priority]]','giảm tối thiểu / ưu tiên']
          ]
        } }
      ]
    },
    {
      id:'n-nn1-voc2', branch:'nn1', topic:'nn1-u456', src:'tl',
      title:'NN1 · Từ vựng Units 4 – 6 (Past, Experiences, Lifestyle)',
      blocks:[
        { h:'Unit 4: Remembering the past · Unit 5: Our experiences · Unit 6: Vietnamese lifestyle' },
        { table:{
          head:['Unit 4 (Past)','Unit 5 (Experiences)','Unit 6 (Lifestyle)'],
          rows:[
            [['[[ancient]] (cổ đại)', '[[anniversary]] (lễ kỉ niệm)', '[[barefoot]] (chân trần)', '[[communal]] (thuộc cộng đồng)', '[[complex]] (quần thể)', '[[deep-rooted]] (lâu đời)', '[[found]] (thành lập)', '[[monument]] (tượng đài)', '[[occupied]] (có người ở / kín chỗ)', '[[preserve / promote]]'], ['[[amazing]] (đáng ngưỡng mộ)', '[[brilliant]] (rất ấn tượng)', '[[campus]] (khuôn viên)', '[[confidence]] (sự tự tin)', '[[coral reef]] (rặng san hô)', '[[eco-tour]] (du lịch sinh thái)', '[[embarrassing]] (ngượng ngùng)', '[[exhilarating / thrilling]]', '[[memorable / touching]]', '[[snorkelling / performance]]'], ['[[democratic]] (dân chủ)', '[[dependent / independent]]', '[[extended / nuclear family]]', '[[family-oriented]]', '[[generation / gap]]', '[[household]] (hộ gia đình)', '[[memorise]] (ghi nhớ)', '[[opportunity / popularity]]', '[[privacy / private]]', '[[pursue / replace / trend]]']]
          ]
        } }
      ]
    },
    {
      id:'n-nn1-gram', branch:'nn1', topic:'nn1-u123', src:'tl',
      title:'NN1 · Tổng hợp Ngữ pháp & Phát âm Units 1 – 6',
      blocks:[
        { h:'1. Ngữ pháp trọng tâm 6 Units' },
        { ul:[
          '[[Unit 1 · Wh- + to V]]: Dùng sau *ask, wonder, decide, tell, know* → [[who / what / where / when / how + to-infinitive]] (VD: *I don’t know what to do next*; *She asked how to get there*).',
          '[[Unit 1–2 · Phrasal verbs]]: *cut down on* (cắt giảm), *run out of* (cạn kiệt), *pass/hand down* (truyền lại), *get on with / get along* (hòa hợp), *come down with* (bị ốm), *carry out* (tiến hành), *put up with* (chịu đựng), *look forward to + V-ing* (mong chờ).',
          '[[Unit 2 · So sánh kép (Double comparatives)]]: [[The + comparative adj/adv + S + V, the + comparative adj/adv + S + V]] (VD: *The more developed..., the more crowded...*).',
          '[[Unit 3 · Modals in 1st Conditional]]: [[If + S + V(hiện tại đơn), S + will / can / must / should / might / may + V]].',
          '[[Unit 4 · Past continuous & Wish]]: Quá khứ tiếp diễn (*was/were + V-ing*) với *when / while / at 11.30 yesterday*; Câu ước [[S + wish(es) + S + V2/ed (hoặc were / could + V)]].',
          '[[Unit 5 · Present perfect]]: [[S + have/has + V3/ed]] (dấu hiệu: *ever, never, just, already, yet, recently, lately, since, for, so far, up to now, three times this year*).',
          '[[Unit 6 · Verb patterns]]: [[want / promise / decide / agree / learn / plan + to V]]; còn [[enjoy / fancy / finish / mind / avoid / suggest / recommend + V-ing]].'
        ] },
        { h:'2. Cặp âm trọng tâm Units 1 – 6' },
        { kv:[
          ['Unit 1: /æ/, /ɑː/, /e/','/æ/ (pack, cattle) · /ɑː/ (chart, park) · /e/ (merry, kettle)'],
          ['Unit 2: /aʊ/, /əʊ/, /eə/','/aʊ/ (crowded, council) · /əʊ/ (locate, coastal) · /eə/ (repair, airport)'],
          ['Unit 3–4–5–6','/h/ ↔ /r/ · /m/ ↔ /l/ · /j/ (yellow) ↔ /w/ (crossword) · /fl/ (flute) ↔ /fr/ (fruit)']
        ] }
      ]
    },
    {
      id:'n-ox-voc', branch:'ox', topic:'ox-all', src:'tl',
      title:'Oxford English · Vocabulary (Unit Introduction & Units 1–4)',
      blocks:[
        { h:'Từ vựng trọng tâm Oxford Grade 9' },
        { kv:[
          ['Unit Introduction','[[Verb patterns]] (accuse, afford, deny, insist on, manage, propose...); [[Stages of life]] (infant, toddler, in your teens, middle-aged, elderly, centenarian); [[Life events]] (emigrate, inherit, settle down, pass away).'],
          ['Unit 1 — Fame','[[Personality]] (cautious, eccentric, gullible, industrious, shrewd, spontaneous, stingy, vain); [[Compound adj]] (easy-going, open-minded, quick-witted, thick-skinned); [[The media]] (paparazzi, tabloid press, invade privacy, sue for libel).'],
          ['Unit 2 — Problems','[[Feelings]] (alarmed, disillusioned, exasperated, furious, stunned, upbeat); [[Idioms]] (over the moon, down in the dumps, blow your top, on edge, green with envy, in two minds); [[Prep + N]] (at fault, at stake, for good, under the impression).'],
          ['Unit 3 — Customs','[[Gestures]] (bow, fidget, frown, grimace, grin, pout, shrug shoulders, wink); [[Emotion]] (annoyance, indifference); [[Sounds]] (clear your throat, gasp, hiccup, sigh, slurp, sniff, tut).'],
          ['Unit 4 — Holidays','[[Accommodation]] (backpacking, B&B, cabin, campsite, couch-surfing, ecotourism, youth hostel); [[Places]] (breathtaking, commercialised, dingy, hospitable, inaccessible, mind-blowing, unspoilt, vibrant).']
        ] }
      ]
    },
    {
      id:'n-ox-gram', branch:'ox', topic:'ox-all', src:'tl',
      title:'Oxford English · 11 Chủ điểm Ngữ pháp (Introduction – Unit 4)',
      blocks:[
        { h:'Hệ thống 11 điểm Ngữ pháp Oxford' },
        { ul:[
          '[[1. Present & Future]]: Present simple (habits/schedules/future time clauses); Present continuous (arrangements / always annoy); Going to (intention/evidence) vs Will (instant decision/prediction).',
          '[[2–4. Past tenses & Perfect]]: Past simple ↔ Past continuous (*as / while / when*; tránh dùng continuous với stative verbs *believe, know*...); Present perfect simple ↔ continuous (*yet* không dùng continuous; không dùng continuous với số lần cụ thể *twice this week*); Past perfect simple ↔ continuous.',
          '[[5. Used to & Would]]: [[used to]] cho cả thói quen & trạng thái quá khứ; [[would]] CHỈ dùng cho hành động lặp lại (KHÔNG dùng với state verb như *be*).',
          '[[6. Comparison]]: Đuôi -er/-est vs more/most; trạng từ nhấn mạnh [[much / far / a bit / nowhere near]]; so sánh kép [[the more I exercise, the fitter I get]].',
          '[[7. Infinitives & -ing]]: *agree/fail/manage/refuse + to V* vs *admit/avoid/can’t stand/fancy/mind/put off/suggest + V-ing*; đổi nghĩa với *forget, go on, regret, remember, stop, try*.',
          '[[8–9. Modals Present & Past]]: Suy đoán hiện tại (*must / can’t / might + V*); Suy đoán quá khứ [[must / can’t / couldn’t / may not / might not + have + V3]]; trách móc quá khứ [[should have + V3]]; [[needn’t have + V3]] (đã làm nhưng không cần) vs [[didn’t need to + V]].',
          '[[10–11. Future continuous / perfect & Time clauses]]: Future continuous (đang diễn ra tại 1 mốc tương lai / hỏi lịch sự), Future perfect (*will have V3* xong trước mốc), Future perfect continuous (*will have been V-ing* bao lâu tính tới mốc). Sau *as soon as, when, until, in case* dùng [[Present simple / Present perfect / Present continuous]] (KHÔNG dùng *will*).'
        ] }
      ]
    }
  ],

  mcq:[
    /* ================= NN1 · A.I. PHONETICS (10 câu nguyên văn có gạch chân đúng PDF) ================= */
    { id:'an-p1', branch:'nn1', topic:'nn1-phon', q:'Phonetics 1. Choose the word whose underlined part is pronounced differently:', opts:['A. coa<u>ch</u>','B. <u>ch</u>ore','C. <u>ch</u>orus','D. <u>ch</u>eck'], ans:2, why:'“ch” trong chorus /ˈkɔːrəs/ đọc là /k/; trong coach, chore, check đều đọc là /tʃ/.' },
    { id:'an-p2', branch:'nn1', topic:'nn1-phon', q:'Phonetics 2. Choose the word whose underlined part is pronounced differently:', opts:['A. rec<u>o</u>gnition','B. <u>o</u>bserve','C. pr<u>o</u>mote','D. m<u>o</u>nument'], ans:3, why:'“o” đầu tiên được gạch chân trong monument /ˈmɒnjumənt/ phát âm là /ɒ/; còn trong recognition /ˌrekəɡˈnɪʃn/, observe /əbˈzɜːv/, promote /prəˈməʊt/ đều đọc là âm /ə/.' },
    { id:'an-p3', branch:'nn1', topic:'nn1-phon', q:'Phonetics 3. Choose the word whose underlined part is pronounced differently:', opts:['A. coll<u>age</u>','B. marri<u>age</u>','C. dos<u>age</u>','D. short<u>age</u>'], ans:0, why:'“age” trong collage /kəˈlɑːʒ/ phát âm là /ɑːʒ/; còn trong marriage, dosage, shortage đều phát âm là /ɪdʒ/.' },
    { id:'an-p4', branch:'nn1', topic:'nn1-phon', q:'Phonetics 4. Choose the word whose underlined part is pronounced differently:', opts:['A. sc<u>u</u>lpture','B. m<u>u</u>ltiple','C. f<u>u</u>ture','D. c<u>u</u>lture'], ans:2, why:'“u” trong future /ˈfjuːtʃə(r)/ phát âm là /juː/; trong sculpture /ˈskʌlptʃə/, multiple /ˈmʌltɪpl/, culture /ˈkʌltʃə/ đều là /ʌ/.' },
    { id:'an-p5', branch:'nn1', topic:'nn1-phon', q:'Phonetics 5. Choose the word whose underlined part is pronounced differently:', opts:['A. f<u>ou</u>nd','B. s<u>ou</u>nd','C. s<u>ou</u>rce','D. c<u>ou</u>nt'], ans:2, why:'“ou” trong source /sɔːs/ phát âm là /ɔː/; còn found, sound, count phát âm là /aʊ/.' },
    { id:'an-p6', branch:'nn1', topic:'nn1-phon', q:'Phonetics 6. Choose the word whose underlined part is pronounced differently:', opts:['A. collabor<u>a</u>tion','B. particul<u>a</u>rity','C. m<u>a</u>nage','D. <u>a</u>ctivate'], ans:0, why:'Chữ “a” gạch chân trong collabor<u>a</u>tion /kəˌlæbəˈreɪʃn/ đọc là /eɪ/; trong particul<u>a</u>rity /pəˌtɪkjəˈlærəti/, m<u>a</u>nage /ˈmænɪdʒ/, <u>a</u>ctivate /ˈæktɪveɪt/ đều đọc là /æ/.' },
    { id:'an-p7', branch:'nn1', topic:'nn1-phon', q:'Phonetics 7. Choose the word whose underlined part is pronounced differently:', opts:['A. adv<u>i</u>ce','B. dec<u>i</u>de','C. <u>i</u>mpossible','D. l<u>i</u>kelihood'], ans:2, why:'“i” trong impossible /ɪmˈpɒsəbl/ phát âm là /ɪ/; còn advice /ədˈvaɪs/, decide /dɪˈsaɪd/, likelihood /ˈlaɪklihʊd/ phát âm là /aɪ/.' },
    { id:'an-p8', branch:'nn1', topic:'nn1-phon', q:'Phonetics 8. Choose the word whose underlined part is pronounced differently:', opts:['A. wea<u>th</u>er','B. sympa<u>th</u>etic','C. wor<u>th</u>y','D. bo<u>th</u>er'], ans:1, why:'“th” trong sympathetic /ˌsɪmpəˈθetɪk/ là âm vô thanh /θ/; còn weather /ˈweðə/, worthy /ˈwɜːði/ (lưu ý: worth là /θ/ nhưng tính từ worthy là /ð/), bother /ˈbɒðə/ đều là /ð/.' },
    { id:'an-p9', branch:'nn1', topic:'nn1-phon', q:'Phonetics 9. Choose the word whose underlined part is pronounced differently:', opts:['A. extend<u>ed</u>','B. orient<u>ed</u>','C. root<u>ed</u>','D. watch<u>ed</u>'], ans:3, why:'Đuôi -ed trong watched /wɒtʃt/ phát âm là /t/ (sau /tʃ/); extended, oriented, rooted (tận cùng /t/, /d/) đều phát âm là /ɪd/.' },
    { id:'an-p10', branch:'nn1', topic:'nn1-phon', q:'Phonetics 10. Choose the word whose underlined part is pronounced differently:', opts:['A. appliance<u>s</u>','B. monk<u>s</u>','C. blanket<u>s</u>','D. book<u>s</u>'], ans:0, why:'appliances /əˈplaɪənsɪz/ có -s đọc là /ɪz/ (vì từ gốc tận cùng âm /s/); monks, blankets, books tận cùng /k, t/ nên -s đọc là /s/.' },

    /* ================= NN1 · A.II. STRESS (10 câu nguyên văn) ================= */
    { id:'an-s1', branch:'nn1', topic:'nn1-phon', q:'Stress 1. Choose the word whose main stressed syllable is placed differently:', opts:['A. illiterate','B. communicate','C. entertainment','D. traditional'], ans:2, why:'entertainment trọng âm 3 (/ˌentəˈteɪnmənt/); illiterate /ɪˈlɪtərət/, communicate /kəˈmjuːnɪkeɪt/, traditional /trəˈdɪʃənl/ đều trọng âm 2.' },
    { id:'an-s2', branch:'nn1', topic:'nn1-phon', q:'Stress 2. Choose the word whose main stressed syllable is placed differently:', opts:['A. household','B. dependent','C. memorise','D. promise'], ans:1, why:'dependent trọng âm 2 (/dɪˈpendənt/); household /ˈhaʊshəʊld/, memorise /ˈmeməraɪz/, promise /ˈprɒmɪs/ đều trọng âm 1.' },
    { id:'an-s3', branch:'nn1', topic:'nn1-phon', q:'Stress 3. Choose the word whose main stressed syllable is placed differently:', opts:['A. anniversary','B. emergency','C. cognition','D. emotion'], ans:0, why:'anniversary trọng âm 3 (/ˌænɪˈvɜːsəri/); emergency /ɪˈmɜːdʒənsi/, cognition /kɒɡˈnɪʃn/, emotion /ɪˈməʊʃn/ đều trọng âm 2.' },
    { id:'an-s4', branch:'nn1', topic:'nn1-phon', q:'Stress 4. Choose the word whose main stressed syllable is placed differently:', opts:['A. embroider','B. preserve','C. artefact','D. initial'], ans:2, why:'artefact trọng âm 1 (/ˈɑːtɪfækt/); embroider /ɪmˈbrɔɪdə/, preserve /prɪˈzɜːv/, initial /ɪˈnɪʃl/ đều trọng âm 2.' },
    { id:'an-s5', branch:'nn1', topic:'nn1-phon', q:'Stress 5. Choose the word whose main stressed syllable is placed differently:', opts:['A. tolerant','B. minority','C. equipment','D. assignment'], ans:0, why:'tolerant trọng âm 1 (/ˈtɒlərənt/); minority /maɪˈnɒrəti/, equipment /ɪˈkwɪpmənt/, assignment /əˈsaɪnmənt/ đều trọng âm 2.' },
    { id:'an-s6', branch:'nn1', topic:'nn1-phon', q:'Stress 6. Choose the word whose main stressed syllable is placed differently:', opts:['A. programme','B. museum','C. attraction','D. behaviour'], ans:0, why:'programme trọng âm 1 (/ˈprəʊɡræm/); museum /mjuˈziːəm/, attraction /əˈtrækʃn/, behaviour /bɪˈheɪvjə/ đều trọng âm 2.' },
    { id:'an-s7', branch:'nn1', topic:'nn1-phon', q:'Stress 7. Choose the word whose main stressed syllable is placed differently:', opts:['A. damage','B. event','C. behave','D. surprise'], ans:0, why:'damage trọng âm 1 (/ˈdæmɪdʒ/); event /ɪˈvent/, behave /bɪˈheɪv/, surprise /səˈpraɪz/ đều trọng âm 2.' },
    { id:'an-s8', branch:'nn1', topic:'nn1-phon', q:'Stress 8. Choose the word whose main stressed syllable is placed differently:', opts:['A. develop','B. understand','C. imagine','D. consider'], ans:1, why:'understand trọng âm 3 (/ˌʌndəˈstænd/); develop /dɪˈveləp/, imagine /ɪˈmædʒɪn/, consider /kənˈsɪdə/ đều trọng âm 2.' },
    { id:'an-s9', branch:'nn1', topic:'nn1-phon', q:'Stress 9. Choose the word whose main stressed syllable is placed differently:', opts:['A. boundary','B. concentrate','C. historical','D. comfortable'], ans:2, why:'historical trọng âm 2 (/hɪˈstɒrɪkl/); boundary /ˈbaʊndri/, concentrate /ˈkɒnsntreɪt/, comfortable /ˈkʌmftəbl/ đều trọng âm 1.' },
    { id:'an-s10', branch:'nn1', topic:'nn1-phon', q:'Stress 10. Choose the word whose main stressed syllable is placed differently:', opts:['A. flyover','B. western','C. underpass','D. misbehave'], ans:3, why:'misbehave trọng âm 3 (/ˌmɪsbɪˈheɪv/); flyover /ˈflaɪəʊvə/, western /ˈwestən/, underpass /ˈʌndəpɑːs/ đều trọng âm 1.' },

    /* ================= NN1 · B.I. MULTIPLE CHOICE (20 câu nguyên văn) ================= */
    { id:'an-m1', branch:'nn1', topic:'nn1-mcq', q:'1. We __________ in the park when it suddenly started raining.', opts:['A. were walking','B. are walking','C. walk','D. will walk'], ans:0, why:'Hành động đang diễn ra (were walking) thì có hành động khác xen vào (started raining).' },
    { id:'an-m2', branch:'nn1', topic:'nn1-mcq', q:'2. My mom __________ dinner when I came home at seven o’clock yesterday evening.', opts:['A. were cooking','B. cooks','C. is cooking','D. was cooking'], ans:3, why:'Chủ ngữ số ít My mom + thời điểm quá khứ + when came ⇒ was cooking.' },
    { id:'an-m3', branch:'nn1', topic:'nn1-mcq', q:'3. Sarah __________ a book while her brother was doing his homework.', opts:['A. was reading','B. is reading','C. reads','D. will read'], ans:0, why:'Hai hành động diễn ra song song trong quá khứ với while ⇒ was reading.' },
    { id:'an-m4', branch:'nn1', topic:'nn1-mcq', q:'4. __________ Lisa and Rose __________ for groceries at the supermarket when you met them?', opts:['A. Is – shopping','B. Are – shopping','C. Was – shopping','D. Were – shopping'], ans:3, why:'Chủ ngữ số nhiều Lisa and Rose ở thì quá khứ tiếp diễn ⇒ Were – shopping.' },
    { id:'an-m5', branch:'nn1', topic:'nn1-mcq', q:'5. While they were playing sports, it suddenly __________.', opts:['A. rained','B. rains','C. was raining','D. has rained'], ans:0, why:'Hành động bất ngờ xen vào hành động đang diễn ra ⇒ thì Quá khứ đơn: rained.' },
    { id:'an-m6', branch:'nn1', topic:'nn1-mcq', q:'6. She __________ for this company since she graduated.', opts:['A. was working','B. worked','C. has worked','D. had been working'], ans:2, why:'Dấu hiệu since + V2/ed (quá khứ đơn) ⇒ mệnh đề chính chia Hiện tại hoàn thành: has worked.' },
    { id:'an-m7', branch:'nn1', topic:'nn1-mcq', q:'7. They __________ that museum three times this year.', opts:['A. are visiting','B. have visited','C. were visiting','D. visited'], ans:1, why:'Chỉ số lần lặp lại tính đến hiện tại (three times this year) ⇒ Hiện tại hoàn thành: have visited.' },
    { id:'an-m8', branch:'nn1', topic:'nn1-mcq', q:'8. The teacher __________ any new homework recently.', opts:['A. hasn’t assigned','B. assigned','C. doesn’t assign','D. wasn’t assigning'], ans:0, why:'Dấu hiệu recently + câu phủ định (any) ⇒ Hiện tại hoàn thành: hasn’t assigned.' },
    { id:'an-m9', branch:'nn1', topic:'nn1-mcq', q:'9. They plan __________ a birthday party for their friend tomorrow.', opts:['A. organizing','B. organized','C. to organize','D. organize'], ans:2, why:'Cấu trúc plan + to V: lên kế hoạch làm gì (theo lý thuyết Unit 6).' },
    { id:'an-m10', branch:'nn1', topic:'nn1-mcq', q:'10. Selena doesn’t mind __________ for her friends to arrive at the party.', opts:['A. waiting','B. wait','C. to wait','D. waited'], ans:0, why:'Cấu trúc mind + V-ing: phiền / ngại làm gì.' },
    { id:'an-m11', branch:'nn1', topic:'nn1-mcq', q:'11. She fancies __________ old clothes to the homeless.', opts:['A. donate','B. donating','C. to donate','D. donated'], ans:1, why:'Cấu trúc fancy + V-ing: thích làm gì.' },
    { id:'an-m12', branch:'nn1', topic:'nn1-mcq', q:'12. After much thought, she decided __________ her passion for environmental science.', opts:['A. pursue','B. pursuing','C. to pursue','D. pursued'], ans:2, why:'Cấu trúc decide + to V: quyết định theo đuổi.' },
    { id:'an-m13', branch:'nn1', topic:'nn1-mcq', q:'13. My sister is shy and rarely speaks in public. She wishes she __________ more confident.', opts:['A. is','B. are','C. was','D. were'], ans:3, why:'Câu ước ở hiện tại theo chuẩn ngữ pháp SGK Tiếng Anh 9 dùng were cho mọi ngôi (S + wish + S + were; was chỉ dùng trong văn nói thân mật).' },
    { id:'an-m14', branch:'nn1', topic:'nn1-mcq', q:'14. Eden wishes she __________ more about different cultures.', opts:['A. can learn','B. can learned','C. could learned','D. could learn'], ans:3, why:'Câu ước: S + wish + S + could + V-bare (could learn).' },
    { id:'an-m15', branch:'nn1', topic:'nn1-mcq', q:'15. I wish I __________ how to make a chocolate cake.', opts:['A. am not knowing','B. know','C. knew','D. haven’t known'], ans:2, why:'Câu ước ở hiện tại: I wish I + V2/ed (knew).' },
    { id:'an-m16', branch:'nn1', topic:'nn1-mcq', q:'16. Do you __________ not showing this photo in your presentation?', opts:['A. wish','B. mind','C. decide','D. think'], ans:1, why:'Do you mind (not) + V-ing: Bạn có phiền không nếu (không) chiếu bức ảnh này?' },
    { id:'an-m17', branch:'nn1', topic:'nn1-mcq', q:'17. The _________ technology is, the __________ our lives become.', opts:['A. more modern; most convenient','B. more modern; more convenient','C. most modern; more convenient','D. moderner; most convenienter'], ans:1, why:'Cấu trúc so sánh kép với tính từ dài: The more modern ..., the more convenient ...' },
    { id:'an-m18', branch:'nn1', topic:'nn1-mcq', q:'18. I had to miss the movie because I __________ a bad flu.', opts:['A. fell for','B. got around','C. came down with','D. looked down on'], ans:2, why:'come down with (a bad flu): bị ốm / mắc bệnh cúm (từ vựng Unit 2).' },
    { id:'an-m19', branch:'nn1', topic:'nn1-mcq', q:'19. The local government plans to __________ the amount of plastic waste produced by households.', opts:['A. cut down on','B. look forward to','C. get on with','D. take care of'], ans:0, why:'cut down on: cắt giảm lượng rác thải nhựa (Unit 1).' },
    { id:'an-m20', branch:'nn1', topic:'nn1-mcq', q:'20. They __________ an eco-tour in the forest twice so far this year.', opts:['A. have taken','B. has taken','C. have took','D. took'], ans:0, why:'Dấu hiệu “so far” + “twice” + chủ ngữ “They” ⇒ have taken (V3 của take).' },

    /* ================= NN1 · B.II. PICTURE OR SIGN (6 câu có hình SVG chuẩn PDF) ================= */
    { id:'an-sg1', branch:'nn1', topic:'nn1-mcq', fig:SIGN_RECYCLE, q:'[Biển báo 1] What does the sign mean?', opts:['A. Recycle paper only','B. Recycle bottles and cans only','C. Recycle bottles only'], ans:1, why:'Biểu tượng tái chế chứa hình chai (bottle) và lon nước (can), không có giấy ⇒ Recycle bottles and cans only.' },
    { id:'an-sg2', branch:'nn1', topic:'nn1-mcq', fig:SIGN_WASH, q:'[Biển báo 2] To protect ourselves from COVID-19, we should', opts:['A. Wash our hands with soap and water regularly','B. Drink water after washing hands','C. Rub our hands carefully to kill viruses'], ans:0, why:'Hình vẽ vòi nước đang chảy cùng bọt xà phòng rửa tay ⇒ Wash our hands with soap and water regularly.' },
    { id:'an-sg3', branch:'nn1', topic:'nn1-mcq', fig:SIGN_WATER, q:'[Biển báo 3] The sign says:', opts:['A. You should use more water.','B. You should turn off the tap.','C. You should save water for our children.'], ans:2, why:'Biển ghi “Please Don’t Waste Water – Protect the environment for our children” ⇒ hãy tiết kiệm nước cho con cháu chúng ta.' },
    { id:'an-sg4', branch:'nn1', topic:'nn1-mcq', fig:SIGN_NODOG, q:'[Biển báo 4] What does the sign mean?', opts:['A. Children are not allowed to play here.','B. Dogs are not allowed in this area.','C. Only children and their pets can enter this area.'], ans:1, why:'Biển ghi “Children’s play area / No dogs allowed” với hình gạch chéo con chó ⇒ Cấm dắt chó vào khu vực này.' },
    { id:'an-sg5', branch:'nn1', topic:'nn1-mcq', fig:SIGN_SPAM, q:'[Biển báo 5] What does this sign warn you about?', opts:['A. No emails coming today','B. Don’t forget to close your envelope.','C. Be careful with virus spam in your private mail.'], ans:2, why:'Hình phong bì @ kèm chữ SPAM! và dấu chấm than cảnh báo ⇒ Cảnh giác với thư rác/virus trong hòm thư cá nhân.' },
    { id:'an-sg6', branch:'nn1', topic:'nn1-mcq', fig:SIGN_CANTEEN, q:'[Biển báo 6] When can you buy a hot lunch?', opts:['A. Only for one and a half hours.','B. Any time during the school day.','C. Before 12 o\'clock.'], ans:0, why:'Biển ghi “Hot meals served 12:00-1:30pm” (từ 12h đến 13h30 là đúng 1 tiếng rưỡi = one and a half hours).' },

    /* ================= NN1 · C. READING (2 bài × 4 = 8 câu nguyên văn) ================= */
    { id:'an-r11', branch:'nn1', topic:'nn1-read', fig:PASS_1, q:'[Reading I.1] What is the main topic of the passage?', opts:['A. Online study then and now','B. School life in Vietnam: past and present','C. Modern schools and their benefits','D. Difficulties of school in the past'], ans:1, why:'Đoạn 1–2 miêu tả việc đi học ngày xưa và đoạn 3 so sánh với trường học hiện nay ⇒ School life in Vietnam: past and present.' },
    { id:'an-r12', branch:'nn1', topic:'nn1-read', fig:PASS_1, q:'[Reading I.2] How did many children in rural areas go to school in the past?', opts:['A. They rode motorbikes.','B. They took school buses.','C. They walked long distances.','D. Their parents drove them.'], ans:2, why:'Đoạn 1: “In the countryside, children often had to... go a long way... most of them just walked.”' },
    { id:'an-r13', branch:'nn1', topic:'nn1-read', fig:PASS_1, q:'[Reading I.3] What was one feature of school life in the past?', opts:['A. Students had many digital tools.','B. Students copied lessons by hand.','C. Students used projectors for lessons.','D. Students changed uniforms often.'], ans:1, why:'Đoạn 2: “Teachers often wrote lessons on the board, and everyone copied them by hand.”' },
    { id:'an-r14', branch:'nn1', topic:'nn1-read', fig:PASS_1, q:'[Reading I.4] Which of the following is NOT mentioned in the passage?', opts:['A. Students today can look up information online.','B. Schools today have better facilities.','C. Students in the past didn’t suffer from stress.','D. Students in the past enjoyed making friends.'], ans:2, why:'Bài chỉ nói học sinh nay nhiều áp lực điểm số hơn và xưa thiếu thốn, chứ không hề nhắc học sinh xưa không bị stress (A, B, D đều có trong bài).' },

    { id:'an-r21', branch:'nn1', topic:'nn1-read', fig:PASS_2, q:'[Reading II.1] What is the main topic of the passage?', opts:['A. Greek food and culture','B. A short work experience program in Crete','C. How to teach English in Greece','D. The best Greek islands to visit'], ans:1, why:'Mở đầu và xuyên suốt bài kể về chuyến chương trình thực tập ngắn ngày tại đảo Crete, Hy Lạp.' },
    { id:'an-r22', branch:'nn1', topic:'nn1-read', fig:PASS_2, q:'[Reading II.2] Where did the writer and Jamie stay when they arrived in Crete?', opts:['A. In a hotel','B. In a friend’s house','C. In a flat arranged by the school','D. In a youth hostel'], ans:2, why:'Đoạn 2: “…the owners of the school where we had been hired... showed us to our flat…”' },
    { id:'an-r23', branch:'nn1', topic:'nn1-read', fig:PASS_2, q:'[Reading II.3] What surprised the writer about the students?', opts:['A. Their good cooking skills','B. Their funny and smart personalities','C. Their knowledge of English','D. Their interest in visiting other islands'], ans:1, why:'Đoạn 3: “I was surprised by how funny and smart the kids were.”' },
    { id:'an-r24', branch:'nn1', topic:'nn1-read', fig:PASS_2, q:'[Reading II.4] Which of the following is NOT mentioned in the passage?', opts:['A. The writer tried Greek food.','B. The students taught the writer about Greek culture.','C. The writer swam in the sea.','D. The writer stayed in Greece for more than a year.'], ans:3, why:'Bài chỉ gọi đây là “a short work experience program”, hoàn toàn không nhắc tới việc ở lại hơn 1 năm.' },

    /* ================= OXFORD · PRACTICE TEST B. READING PART 1 (5 câu) & PART 2 (8 câu) ================= */
    { id:'ox-r11', branch:'ox', topic:'ox-all', fig:OX_PASS_1, q:'[Oxford Reading I.1] In which paragraph does the writer describe: the part of the body that finds it most difficult to hide its true feelings?', opts:['A. Paragraph A','B. Paragraph B','C. Paragraph C'], ans:2, why:'Paragraph C: “Surprisingly, there is another part of the body more incapable of fibbing than any other... legs/feet.”' },
    { id:'ox-r12', branch:'ox', topic:'ox-all', fig:OX_PASS_1, q:'[Oxford Reading I.2] In which paragraph does the writer describe: a way in which a part of the body has learned to deceive people?', opts:['A. Paragraph A','B. Paragraph B','C. Paragraph C'], ans:0, why:'Paragraph A: “From childhood, we all learn how to fake a smile, for instance.”' },
    { id:'ox-r13', branch:'ox', topic:'ox-all', fig:OX_PASS_1, q:'[Oxford Reading I.3] In which paragraph does the writer describe: how the behaviour of a part of the body reveals how attracted to someone we are?', opts:['A. Paragraph A','B. Paragraph B','C. Paragraph C'], ans:2, why:'Paragraph C: “chatting to a boy or girl you really like, glance down at your feet, and notice how they will be pointing right at your partner.”' },
    { id:'ox-r14', branch:'ox', topic:'ox-all', fig:OX_PASS_1, q:'[Oxford Reading I.4] In which paragraph does the writer describe: an action that generally suggests feeling excited and unable to control that feeling?', opts:['A. Paragraph A','B. Paragraph B','C. Paragraph C'], ans:1, why:'Paragraph B: “fans at a concert feel an irresistible need to lift their hands... If we hear good news, we leap up...”' },
    { id:'ox-r15', branch:'ox', topic:'ox-all', fig:OX_PASS_1, q:'[Oxford Reading I.5] In which paragraph does the writer describe: how to notice whether someone is consciously trying to deceive you?', opts:['A. Paragraph A','B. Paragraph B','C. Paragraph C'], ans:0, why:'Paragraph A: “observe the eyes, not the mouth... If only the mouth is smiling then it is a sure sign that the person you are looking at is only pretending.”' },

    { id:'ox-r21', branch:'ox', topic:'ox-all', fig:OX_PASS_2, q:'[Oxford Cloze 1] Last summer, we went ___ . (travelled around making our own decisions, carrying all our stuff)', opts:['A. backpacking','B. on a package holiday','C. to a holiday camp'], ans:0, why:'go backpacking: du lịch bụi tự túc ba lô (Unit 4 vocab).' },
    { id:'ox-r22', branch:'ox', topic:'ox-all', fig:OX_PASS_2, q:'[Oxford Cloze 2] One night, we ___ a unique ___ , which was a two-storey building...', opts:['A. came across','B. pulled up','C. got around'], ans:0, why:'come across: tình cờ bắt gặp / tìm thấy một nơi nghỉ độc đáo.' },
    { id:'ox-r23', branch:'ox', topic:'ox-all', fig:OX_PASS_2, q:'[Oxford Cloze 3] ...we came across a unique ___, which was a two-storey building with five large, dormitory bedrooms.', opts:['A. houseboat','B. youth hostel','C. cabin'], ans:1, why:'youth hostel: nhà nghỉ thanh niên có phòng ngủ tập thể (dormitory bedrooms); câu sau cũng gọi là “the hostel”.' },
    { id:'ox-r24', branch:'ox', topic:'ox-all', fig:OX_PASS_2, q:'[Oxford Cloze 4] It takes ___ twenty minutes to walk to the hostel from the nearby village...', opts:['A. rough','B. roughly','C. in a rough way'], ans:1, why:'roughly (= approximately): xấp xỉ khoảng 20 phút.' },
    { id:'ox-r25', branch:'ox', topic:'ox-all', fig:OX_PASS_2, q:'[Oxford Cloze 5] We decided to ___ for the night...', opts:['A. take in','B. go off','C. stop over'], ans:2, why:'stop over: dừng chân nghỉ lại qua đêm trong hành trình.' },
    { id:'ox-r26', branch:'ox', topic:'ox-all', fig:OX_PASS_2, q:'[Oxford Cloze 6] ...___ because the idea of staying at such a mind-blowing place appealed to us...', opts:['A. most','B. mostly','C. in the most'], ans:1, why:'mostly because...: phần lớn / chủ yếu là bởi vì.' },
    { id:'ox-r27', branch:'ox', topic:'ox-all', fig:OX_PASS_2, q:'[Oxford Cloze 7] ...only cost £15 to book a room for four people, which was a ___ good price.', opts:['A. pretty','B. prettily','C. in a pretty way'], ans:0, why:'pretty (adv mức độ = khá): “a pretty good price” (khá hời); còn prettily nghĩa là “xinh xắn”.' },
    { id:'ox-r28', branch:'ox', topic:'ox-all', fig:OX_PASS_2, q:'[Oxford Cloze 8] ...made us a packed lunch when we ___ on our travels after breakfast the next day!', opts:['A. set off','B. got around','C. took in'], ans:0, why:'set off: khởi hành lên đường tiếp tục chuyến đi.' }
  ],

  /* ================= BÀN LUYỆN TƯƠNG TÁC (B.III · B.IV · B.V · D.I · D.II · E. LISTENING) ================= */
  practice:{
    forms:[
      { id:'bf1', q:'1. She has always been __________, managing her own finances and making decisions confidently. (depend)', ans:['independent'], why:'independent (adj): độc lập, tự chủ.' },
      { id:'bf2', q:'2. The parking lot was fully __________, so we had to park on the street. (occupy)', ans:['occupied'], why:'occupied (adj): đã kín chỗ / có người dùng.' },
      { id:'bf3', q:'3. Our community organises events to promote the __________ of local traditions. (preserve)', ans:['preservation'], why:'Sau “the” và trước “of” dùng danh từ preservation (sự bảo tồn).' },
      { id:'bf4', q:'4. I __________ dolphins swimming in the ocean before. (never / see)', ans:['have never seen',"'ve never seen"], why:'Trải nghiệm từ trước đến nay (before) ⇒ Hiện tại hoàn thành: have never seen.' },
      { id:'bf5', q:'5. Since I __________ the language club, I have studied various foreign languages, including French, Spanish, and Mandarin. (join)', ans:['joined'], why:'Sau since là mệnh đề mốc thời gian quá khứ ⇒ Quá khứ đơn: joined.' },
      { id:'bf6', q:'6. The tour guide recommends __________ the local cuisine when we travel. (try)', ans:['trying'], why:'recommend + V-ing: gợi ý/khuyên làm gì ⇒ trying.' },
      { id:'bf7', q:'7. We learn __________ cookies by following a simple recipe from a cookbook. (make)', ans:['to make'], why:'learn + to V: học cách làm gì (Unit 6) ⇒ to make.' },
      { id:'bf8', q:'8. The chef was cooking dinner while the waiter __________ the tables. (set)', ans:['was setting'], why:'Hai hành động diễn ra song song trong quá khứ (while) ⇒ was setting.' },
      { id:'bf9', q:'9. We were hiking in the mountains when we __________ a deer. (spot)', ans:['spotted'], why:'Hành động ngắn xen vào hành động đang diễn ra ⇒ QKĐ: spotted (gấp đôi chữ t).' },
      { id:'bf10', q:'10. She wishes she __________ the answer to the question. (know)', ans:['knew'], why:'Câu ước ở hiện tại: wishes she + V2/ed (knew).' }
    ],
    boxWords:['anniversary','ancient','barefoot','basic','castle','coral reefs','communal','complex','deep-rooted','founded','memorable','monument','performance','preserve','religious'],
    boxItems:[
      { id:'bx1', q:'1. The _________ city of Rome is full of historical landmarks.', ans:'ancient', why:'ancient city: thành phố cổ đại.' },
      { id:'bx2', q:'2. This year, we will celebrate the 50th _________ of the school’s founding.', ans:'anniversary', why:'50th anniversary: lễ kỉ niệm 50 năm thành lập.' },
      { id:'bx3', q:'3. Nancy decided to walk _________ along the beach, feeling the sand between her toes.', ans:'barefoot', why:'walk barefoot: đi chân trần.' },
      { id:'bx4', q:'4. Understanding the _________ principles of Math is essential for solving complex problems.', ans:'basic', why:'basic principles: những nguyên lí cơ bản.' },
      { id:'bx5', q:'5. The _________ was surrounded by a deep moat and tall walls, making it nearly impossible for enemies to invade.', ans:'castle', why:'castle: tòa lâu đài (có hào sâu và tường cao bao quanh).' },
      { id:'bx6', q:'6. In the past, people often gathered at the _________ house to celebrate festivals.', ans:'communal', why:'communal house: ngôi đình làng (Unit 4).' },
      { id:'bx7', q:'7. The ancient temple _________ attracts thousands of tourists every year.', ans:'complex', why:'temple complex: quần thể đền cổ.' },
      { id:'bx8', q:'8. The belief in superstitions is a _________ tradition in many cultures.', ans:'deep-rooted', why:'deep-rooted tradition: truyền thống ăn sâu bén rễ.' },
      { id:'bx9', q:'9. Tourists enjoy exploring the beautiful _________ when they go scuba diving in the tropical sea.', ans:'coral reefs', why:'coral reefs: các rặng san hô khi lặn biển.' },
      { id:'bx10', q:'10. The organization was _________ in 1990 to help homeless children.', ans:'founded', why:'was founded: được thành lập năm 1990 (Unit 4 found).' },
      { id:'bx11', q:'11. This _________ was built to honor the soldiers who died in the war.', ans:'monument', why:'monument: tượng đài / đài tưởng niệm chiến sĩ.' },
      { id:'bx12', q:'12. Our trip to Hoi An was a truly _________ experience that we will never forget.', ans:'memorable', why:'memorable experience: trải nghiệm đáng nhớ.' },
      { id:'bx13', q:'13. They work hard to _________ local culture and traditions.', ans:'preserve', why:'preserve: bảo tồn văn hóa và truyền thống.' },
      { id:'bx14', q:'14. Vietnam has many _________ sites that attract visitors interested in its spiritual traditions.', ans:'religious', why:'religious sites: các di tích/địa điểm tôn giáo.' },
      { id:'bx15', q:'15. The students were excited to watch a traditional music _________ at the cultural festival.', ans:'performance', why:'music performance: buổi biểu diễn âm nhạc.' }
    ],
    wordform:[
      { id:'wf1', q:'1. People didn’t pay much attention to _________ appearance a decade ago. (physic)', ans:['physical'], why:'physical appearance (ngoại hình).' },
      { id:'wf2', q:'2. Maria comes from a _________ family, so they go to the church every Sunday. (religion)', ans:['religious'], why:'religious family (gia đình sùng đạo).' },
      { id:'wf3', q:'3. It’s _________ that she actually seems to like that man. (credible)', ans:['incredible'], why:'incredible (adj): thật khó tin / không thể tin nổi.' },
      { id:'wf4', q:'4. I found the ending of the novel a bit _________. (believe)', ans:['unbelievable'], why:'a bit unbelievable: kết truyện hơi khó tin / gượng.' },
      { id:'wf5', q:'5. Wendy tried to hide her _________ after she tripped and spilled her lunch at the canteen. (embarrass)', ans:['embarrassment'], why:'Sau “her” dùng danh từ embarrassment (sự ngượng ngùng — viết đúng rr, ss).' },
      { id:'wf6', q:'6. They’ve made friends with some _________ people during the army camp. (amaze)', ans:['amazing'], why:'amazing people: những người tuyệt vời.' },
      { id:'wf7', q:'7. Some of our _________ heritage sites have been badly damaged by tourism. (nation)', ans:['national'], why:'national heritage sites: di sản quốc gia.' },
      { id:'wf8', q:'8. I can never make up stories. I have absolutely no _________. (imagine)', ans:['imagination'], why:'have no + noun ⇒ imagination (trí tưởng tượng).' },
      { id:'wf9', q:'9. Camping under the starry sky was such a(n) _________ moment that I will remember forever. (forget)', ans:['unforgettable'], why:'remember forever + a(n) ⇒ unforgettable (không thể nào quên).' },
      { id:'wf10', q:'10. I registered for this public speaking course because I lacked _________ in my skills. (confident)', ans:['confidence'], why:'lack + danh từ ⇒ confidence (sự tự tin).' },
      { id:'wf11', q:'11. All of us agreed to vote for Ann to be the class monitor. It was a _________ decision. (democracy)', ans:['democratic'], why:'democratic decision: quyết định mang tính dân chủ (Unit 6).' },
      { id:'wf12', q:'12. There are some significant _________ between American and Vietnamese education systems. (different)', ans:['differences'], why:'Sau “are some significant” bắt buộc dùng danh từ số nhiều differences.' },
      { id:'wf13', q:'13. She has a small office that is used for _________ discussions. (privacy)', ans:['private'], why:'private discussions: các cuộc thảo luận riêng tư.' },
      { id:'wf14', q:'14. She’s very _________ in her class because she always helps others with their homework. (popularity)', ans:['popular'], why:'is very + adj ⇒ popular (được yêu mến, nổi tiếng).' },
      { id:'wf15', q:'15. Roasting marshmallows over the campfire gave us a(n) _________ feeling. (please)', ans:['pleasant','pleasing'], why:'pleasant feeling (cảm giác dễ chịu, khoan khoái; a(n) để trung lập).' }
    ],
    rewrites:[
      { id:'rw1', q:'1. Please tell me how I can get to the bus station. (get)', prefix:'Please', ans:['Please tell me how to get to the bus station.'], why:'Wh- + to V: how I can get → how to get.' },
      { id:'rw2', q:'2. A good dictionary tells you how you should pronounce the words. (to)', prefix:'A good', ans:['A good dictionary tells you how to pronounce the words.'], why:'how you should pronounce → how to pronounce.' },
      { id:'rw3', q:'3. Simon told us where we could find it. (find)', prefix:'Simon', ans:['Simon told us where to find it.'], why:'where we could find → where to find.' },
      { id:'rw4', q:'4. If you want to be healthy, you should eat less sugar. (healthier)', prefix:'The', ans:['The less sugar you eat, the healthier you will be.','The less sugar you eat, the healthier you feel.','The less sugar you eat, the healthier you become.','The less sugar you eat, the healthier you are.'], why:'So sánh kép: The less sugar you eat, the healthier you will be.' },
      { id:'rw5', q:'5. I feel uncomfortable. The weather gets hot. (more)', prefix:'The hotter', ans:['The hotter the weather gets, the more uncomfortable I feel.','The hotter the weather becomes, the more uncomfortable I feel.'], why:'The hotter + S + gets, the more uncomfortable I feel.' },
      { id:'rw6', q:'6. If you practice more, you will become better at playing the piano. (better)', prefix:'The more', ans:['The more you practice, the better you will become at playing the piano.','The more you practise, the better you will become at playing the piano.','The more you practice, the better you become at playing the piano.','The more you practise, the better you become at playing the piano.'], why:'The more you practice, the better you will become...' },
      { id:'rw7', q:'7. We don’t have time. We can’t go on doing this project. (could)', prefix:'If', ans:['If we had time, we could go on doing this project.'], why:'Điều kiện loại 2 trái hiện tại với gợi ý (could): If we had time, we could...' },
      { id:'rw8', q:'8. Daisy spends more time on this project. It will be successful. (will)', prefix:'If', ans:['If Daisy spends more time on this project, it will be successful.'], why:'Điều kiện loại 1 diễn tả kết quả tương lai.' },
      { id:'rw9', q:'9. Kim should study hard; otherwise, she can’t pass the exam. (doesn’t)', prefix:'If', ans:['If Kim doesn’t study hard, she can’t pass the exam.',"If Kim doesn't study hard, she won't pass the exam."], why:'otherwise = If Kim doesn’t study hard, she can’t pass the exam.' },
      { id:'rw10', q:'10. Katie is busy doing homework, so she can’t go camping. (would)', prefix:'If', ans:["If Katie weren't busy doing homework, she would go camping.","If Katie wasn't busy doing homework, she would go camping.",'If Katie were not busy doing homework, she would go camping.'], why:'Điều kiện loại 2 trái hiện tại với gợi ý (would): If Katie weren’t busy...' },
      { id:'rw11', q:'11. It began to rain and what were you doing? (when)', prefix:'What', ans:['What were you doing when it began to rain?'], why:'Quá khứ tiếp diễn kết hợp Quá khứ đơn với when.' },
      { id:'rw12', q:'12. We were having dinner and they were listening to the radio. (listening)', prefix:'While', ans:['While we were having dinner, they were listening to the radio.','While they were listening to the radio, we were having dinner.'], why:'2 hành động song song trong quá khứ dùng While.' },
      { id:'rw13', q:'13. I don’t have enough money to buy a new car. (wish)', prefix:'I', ans:['I wish I had enough money to buy a new car.'], why:'Ước trái hiện tại: don’t have → wish I had.' },
      { id:'rw14', q:'14. They aren’t here with Danny now. (wish)', prefix:'Danny', ans:['Danny wishes they were here with him now.','Danny wishes they were here with Danny now.'], why:'aren’t → wishes they were here with him now.' },
      { id:'rw15', q:'15. She can’t speak Spanish fluently. (wish)', prefix:'She', ans:['She wishes she could speak Spanish fluently.'], why:'can’t → wishes she could speak...' },
      { id:'rw16', q:'16. Jenny started working here two years ago. (for)', prefix:'Jenny', ans:['Jenny has worked here for two years.','Jenny has been working here for two years.'], why:'started ... ago → has worked ... for two years.' },
      { id:'rw17', q:'17. This is their first visit to Singapore. (never)', prefix:'They', ans:['They have never visited Singapore before.','They have never been to Singapore before.'], why:'first visit → have never visited ... before.' },
      { id:'rw18', q:'18. Olaf arrived at the station a few minutes ago. (just)', prefix:'Olaf', ans:['Olaf has just arrived at the station.'], why:'a few minutes ago → has just arrived.' },
      { id:'rw19', q:'19. We started living in Da Nang city in 1980. (since)', prefix:'We', ans:['We have lived in Da Nang city since 1980.','We have been living in Da Nang city since 1980.'], why:'started living ... in 1980 → have lived ... since 1980.' },
      { id:'rw20', q:'20. The last time Selena saw Jerry was at her last birthday party. (since)', prefix:'Selena hasn’t', ans:["Selena hasn't seen Jerry since her last birthday party."], why:'The last time ... was at ... → hasn’t seen ... since ...' }
    ],
    rearrange:[
      { id:'ro1', tokens:['If','we','don’t','arrive','at','the','airport','early,','we','can’t','avoid','traffic','congestion.'], ans:['If we don’t arrive at the airport early, we can’t avoid traffic congestion.'], display:'If we don’t arrive at the airport early, we can’t avoid traffic congestion.' },
      { id:'ro2', tokens:['Rose','found','an','old','photo','album.','when','she','was','cleaning','her','bedroom'], ans:['Rose found an old photo album when she was cleaning her bedroom','When Rose was cleaning her bedroom Rose found an old photo album'], display:'Rose found an old photo album when she was cleaning her bedroom. (đề gốc đặt dấu chấm ở album.)' },
      { id:'ro3', tokens:['I','wish','I','knew','how','to.','make','a','chocolate','cake'], ans:['I wish I knew how to make a chocolate cake'], display:'I wish I knew how to make a chocolate cake. (đề gốc đặt dấu chấm ở to.)' },
      { id:'ro4', tokens:['My','sister','wishes','she','had','a','new phone','with','a','good','camera.'], ans:['My sister wishes she had a new phone with a good camera.'], display:'My sister wishes she had a new phone with a good camera.' },
      { id:'ro5', tokens:['Sharing','stories','and','songs','is','a','way','to','preserve','our','cultural','traditions.'], ans:['Sharing stories and songs is a way to preserve our cultural traditions.','Sharing songs and stories is a way to preserve our cultural traditions.'], display:'Sharing stories and songs is a way to preserve our cultural traditions.' },
      { id:'ro6', tokens:['The','parking','lot','was','fully','occupied,','so','we','had','to','park','on','the','street.'], ans:['The parking lot was fully occupied, so we had to park on the street.'], display:'The parking lot was fully occupied, so we had to park on the street.' },
      { id:'ro7', tokens:['They','were','watching','a','movie','when','the','power','went','out.'], ans:['They were watching a movie when the power went out.'], display:'They were watching a movie when the power went out.' },
      { id:'ro8', tokens:['Tom','can’t','go','to','school','today','because','he','has','just','broken','his','leg.'], ans:['Tom can’t go to school today because he has just broken his leg.'], display:'Tom can’t go to school today because he has just broken his leg.' },
      { id:'ro9', tokens:['She','has','cooked','us','dinner','every','evening','since','we','moved','in','together.'], ans:['She has cooked us dinner every evening since we moved in together.'], display:'She has cooked us dinner every evening since we moved in together.' },
      { id:'ro10', note:'Lưu ý đề cương gốc thiếu 1 chữ "of" (trích đúng 13 cụm gốc)', tokens:['Eden','has','been','a','member','of','the','badminton','team','since','the','beginning','season.'], ans:['Eden has been a member of the badminton team since the beginning season.','Eden has been a member of the badminton team since the beginning of the season.'], display:'Eden has been a member of the badminton team since the beginning [of] the season. (bản PDF gốc bị sót 1 từ “of”)' },
      { id:'ro11', tokens:['As','soon','as','the','exam','started,','my','mind','went','blank.'], ans:['As soon as the exam started, my mind went blank.'], display:'As soon as the exam started, my mind went blank.' },
      { id:'ro12', tokens:['Our','company','often','organizes','team','building','activities','to','strengthen','relationships','among','employees.'], ans:['Our company often organizes team building activities to strengthen relationships among employees.'], display:'Our company often organizes team building activities to strengthen relationships among employees.' },
      { id:'ro13', tokens:['Farmers','depend','on','water','to','help','their','crops','grow.'], ans:['Farmers depend on water to help their crops grow.'], display:'Farmers depend on water to help their crops grow.' },
      { id:'ro14', tokens:['I','want','to','pursue','my','dream','of','becoming','a','veterinarian','and','helping','animals.'], ans:['I want to pursue my dream of becoming a veterinarian and helping animals.'], display:'I want to pursue my dream of becoming a veterinarian and helping animals.' },
      { id:'ro15', tokens:['My','teacher','gave','me','the','opportunity','to','present','my','project','to','the','class.'], ans:['My teacher gave me the opportunity to present my project to the class.'], display:'My teacher gave me the opportunity to present my project to the class.' },
      { id:'ro16', tokens:['Do','your','parents','fancy','going','for','a','walk','in','the','park','?'], ans:['Do your parents fancy going for a walk in the park?'], display:'Do your parents fancy going for a walk in the park?' },
      { id:'ro17', tokens:['They','plan','to','organise','a','birthday','party','for','their','friend','next','week.'], ans:['They plan to organise a birthday party for their friend next week.'], display:'They plan to organise a birthday party for their friend next week.' },
      { id:'ro18', tokens:['Minh','promises','to','be','patient','while','teaching','his','sister','how','to','ride','a','bike.'], ans:['Minh promises to be patient while teaching his sister how to ride a bike.'], display:'Minh promises to be patient while teaching his sister how to ride a bike.' },
      { id:'ro19', tokens:['Do','you','mind','watering','the','plants','while',"I'm",'away','on','vacation?'], ans:["Do you mind watering the plants while I'm away on vacation?"], display:"Do you mind watering the plants while I'm away on vacation?" },
      { id:'ro20', note:'Lưu ý đề cương gốc đặt dấu phẩy sau "waste," thay vì "produce,"', tokens:['The','less','waste,','we','produce','the','cleaner','the','environment','becomes'], ans:['The less waste we produce the cleaner the environment becomes','The less waste, we produce the cleaner the environment becomes'], display:'The less waste we produce, the cleaner the environment becomes. (đề gốc gắn dấu phẩy nhầm sau waste,)' }
    ],
    listeningNote:{
      nn1:[
        { title:'Part 1: Listen to a talk about an exhibition in Ha Noi on the subsidy period (True/False)', items:[
          '1. The exhibition takes visitors back to an important period in Ha Noi\'s history through various display items.',
          '2. Books from the Soviet Union were unpopular during the subsidy period.',
          '3. Bicycles and straw hats are displayed to highlight both the difficulties of the past and the strength of local people.',
          '4. People mainly used banknotes to buy goods because coupons were difficult to obtain.'
        ] },
        { title:'Part 2: Listen to a student talking about a wonderful experience of watching a traditional gong show in Cu Lan Village (True/False)', items:[
          '1. The speaker attended the traditional gong show in Cu Lan village in the morning.',
          '2. Visitors were invited to dance and sing with the local people around the bonfire.',
          '3. The local food they tried was grilled beef cooked over hot coals.',
          '4. The speaker took many photos of the smiling faces and colorful costumes.'
        ] }
      ],
      ox:[
        { title:'Oxford Part 1: Listen to four people talking about their first day at a new school (Match 1–4 with A–D)', items:[
          'Speaker 1..4 — A. felt anxious on their first day at school.',
          'Speaker 1..4 — B. felt well-prepared for their first day.',
          'Speaker 1..4 — C. started at a new school in the middle of the year.',
          'Speaker 1..4 — D. managed to seem upbeat despite the situation.'
        ] },
        { title:'Oxford Part 2: Listen to an interview with Janice Barber (A, B or C)', items:[
          '1. Which is true about Janice Barber? (A. writes for a magazine / B. often interviewed / C. well-known celebrity)',
          '2. What does Janice say about trying to arrange an interview with a famous person? (A / B / C)',
          '3. What does Janice describe as an advantage of working for her magazine? (A / B / C)',
          '4. Which issue that inexperienced reporters might have does Janice NOT mention? (A / B / C)',
          '5. What advice does Janice give inexperienced reporters? (A / B / C)'
        ] }
      ]
    }
  },

  /* ================= SPEAKING TOOLKIT (F. SPEAKING — NN1) ================= */
  speaking:{
    questions:[
      { topic:'Topic 1: Local community', qs:['What is your favourite place in your community?','Do you enjoy going out at weekends?','What specialities are in your local community?','Can you describe a community helper that you know?','What can you do to help your local community become greener?','Do you think young people in your community are still interested in traditional culture?'] },
      { topic:'Topic 2: City life', qs:['Do you like living in a city or would you prefer the countryside? Why?','How often do you use public amenities?','What is a means of transportation that you prefer using? Advantages & disadvantages?','What do you like/dislike about city life?','What are some common problems that cities in your country face? Suggest solutions.'] },
      { topic:'Topic 3: Healthy living for teens', qs:['Do you admire any teen celebrities? Why/Why not?','How can you manage your time properly?','How can you spend time with your friends, teachers, and parents?','How can we avoid stress and anxiety?','How can we take care of our physical health?','How often do you use social media? Is it good or bad for teenagers’ health?'] },
      { topic:'Topic 4: Remembering the past', qs:['Do you enjoy learning about the past? Why/Why not?','How do you learn about life in the past?','Can you describe a historical place that you know or have visited?','What traditional festivals does your family celebrate?','What is your favourite traditional Vietnamese dish & main ingredients?','What does your family do to keep Vietnamese traditions alive?','What can young people do to preserve their country’s history and traditions?'] },
      { topic:'Topic 5: Our experiences', qs:['Have you ever taken part in a school performance or competition? How did you feel?','Have you ever attended a summer course? What did you do there?','What is the most memorable trip you have ever taken? Who did you go with?','Can you describe an enjoyable experience you have had with your friends?','Have you ever had an embarrassing experience at school? What happened?','What new activity would you like to try? Why?','Do you think taking part in new activities helps teenagers become more confident?'] },
      { topic:'Topic 6: Vietnamese lifestyle: Then and now', qs:['Do you live in a nuclear family or an extended family? What do you like about it?','How has family life in Viet Nam changed compared with the past?','How did children spend their free time in the past? What about children today?','How did people keep in touch in the past? How do they communicate now?','How is learning today different from learning in your grandparents’ time?','What changes have there been in your learning over the past five years?','Would you prefer to live in Viet Nam in the past or now? Why?'] }
    ],
    fillers:[
      { cat:'Openers (Mở đầu)', list:'Well; Actually; To be honest; You know; I mean; Let me think…' },
      { cat:'Add a point (Thêm ý)', list:'Also; Besides (that); What’s more; On top of that' },
      { cat:'Give reasons / Emphasis (Nêu lí do)', list:'Mainly because; The thing is; For example' },
      { cat:'Contrast (Tương phản)', list:'But; However; On the other hand' },
      { cat:'Approximation (Ước chừng)', list:'About; Around; Roughly; I’d say' },
      { cat:'Back-channeling (Phản hồi / Đồng tình)', list:'Right; Exactly; I see; That makes sense' }
    ],
    samples:[
      { title:'Topic 4: Remembering the past', lines:['A: Hi, B. Do you enjoy learning about the past?','B: Actually, I do. I like discovering how people lived many years ago. How about you?','A: Me too. I often learn about the past from my grandparents’ stories.','B: That’s interesting! What traditional festivals does your family celebrate?','A: We celebrate Tet. We usually decorate our house and visit relatives. What about your family?','B: We do the same. Besides that, we make banh chung together.','A: That sounds lovely! What can young people do to keep Vietnamese traditions alive?','B: Let me think… We can join traditional festivals and learn to cook traditional dishes.'] },
      { title:'Topic 5: Our experiences', lines:['A: Hi, B. Have you ever taken part in a school performance?','B: Yes, I have. I sang with my classmates on Teachers’ Day last year.','A: That sounds exciting! How did you feel?','B: To be honest, I was nervous at first, but I felt proud afterwards. How about you?','A: I’ve never sung on stage, but I’ve joined a school dance performance. It was great fun!','B: I see. What new activity would you like to try?','A: Well, I’d like to try camping because I enjoy being outdoors. And you?','B: Me too! I think trying new activities can help us become more confident and make new friends.'] },
      { title:'Topic 6: Vietnamese lifestyle: Then and now', lines:['A: Hi, B. Do you live in a nuclear family or an extended family?','B: I live in an extended family with my parents and grandparents. I enjoy listening to my grandparents’ stories. How about you?','A: I live in a nuclear family, but I visit my grandparents every weekend.','B: I see. How is learning today different from learning in our grandparents’ time?','A: Well, they mainly learnt from teachers and textbooks. Today, we can also learn from videos and websites.','B: Exactly! We can find information much more easily now.','A: By the way, would you prefer to live in Viet Nam in the past or now?','B: Let me think… I’d prefer to live here now, mainly because we have better schools and more convenient transport.'] }
    ],
    infogaps:[
      { title:'Sample: Hanoi', rows:[
        { field:'Hometown', prompt:'What is your hometown?', a:'Hanoi', b:'' },
        { field:'Famous place', prompt:'Do you know a famous place there?', a:'', b:'Hoan Kiem Lake' },
        { field:'Food', prompt:'What’s a famous food in Hanoi?', a:'Pho', b:'' },
        { field:'City problems', prompt:'What are some major city problems?', a:'', b:'Traffic jams and air pollution' },
        { field:'Solutions', prompt:'Do you have any ideas for solving them?', a:'Use more public transport', b:'' },
        { field:'Public amenities', prompt:'What public amenities can people find?', a:'', b:'Parks, hospitals, museums, and shopping malls' }
      ] },
      { title:'Set 1: Favourite transport (The metro)', rows:[
        { field:'Favourite transport', prompt:'What / be / your favourite means of transport?', a:'The metro', b:'' },
        { field:'How often', prompt:'How often / you / use it?', a:'', b:'Five days a week' },
        { field:'Where to go', prompt:'Where / you / go / by metro?', a:'Travelling to school', b:'' },
        { field:'Good points', prompt:'What / you / like / about it?', a:'', b:'Fast, convenient, and affordable' },
        { field:'Bad points', prompt:'What / you / not like / about it?', a:'Crowded during rush hour', b:'' },
        { field:'How to make it better', prompt:'How / we / make it better?', a:'', b:'Run more trains during rush hour' }
      ] },
      { title:'Set 2: Club (Healthy Teens Club)', rows:[
        { field:'Club name', prompt:'What / be / the name of the club?', a:'Healthy Teens Club', b:'' },
        { field:'When to meet', prompt:'When / the club / meet?', a:'', b:'Every Friday, from 4 p.m. to 5 p.m.' },
        { field:'Where to meet', prompt:'Where / the club / meet?', a:'The school gym', b:'' },
        { field:'Things to do', prompt:'What / members / do / in the club?', a:'', b:'Play sports and share healthy living tips' },
        { field:'How to relax', prompt:'How / members / relax?', a:'Listen to music and do breathing exercises', b:'' },
        { field:'Good points', prompt:'How / the club / help / members?', a:'', b:'Reduce stress and improve physical health' }
      ] },
      { title:'Set 3: Festival (Tet)', rows:[
        { field:'Festival name', prompt:'What / be / the name of the festival?', a:'Tet', b:'' },
        { field:'Time', prompt:'When / people / celebrate it?', a:'', b:'In the first lunar month' },
        { field:'Traditional food', prompt:'What / people / eat / during the festival?', a:'Banh chung', b:'' },
        { field:'Main ingredients', prompt:'What / be / the ingredients / in this food?', a:'', b:'Glutinous rice, mung beans, and pork' },
        { field:'Family activities', prompt:'What / families / do / during the festival?', a:'Decorate the house and visit relatives', b:'' },
        { field:'Ways to preserve', prompt:'How / we / keep / these traditions alive?', a:'', b:'Teach children to make traditional food' }
      ] },
      { title:'Set 4: Memorable experience (English summer camp)', rows:[
        { field:'Memorable experience', prompt:'What / be / your most memorable experience?', a:'An English summer camp', b:'' },
        { field:'Time', prompt:'When / it / happen?', a:'', b:'Last July' },
        { field:'Place', prompt:'Where / it / take place?', a:'A campsite near a lake', b:'' },
        { field:'Activities', prompt:'What / you / do / there?', a:'', b:'Play team games, practise English, and put up tents' },
        { field:'Feelings', prompt:'How / you / feel?', a:'Nervous at first, then excited and confident', b:'' },
        { field:'Lessons learnt', prompt:'What / you / learn / from the experience?', a:'', b:'How to work in a team and communicate in English' }
      ] }
    ]
  },

  essays:[
    {
      id:'ae-nn1-rw', branch:'nn1', topic:'nn1-u123',
      q:'[NN1 · D.I] Viết lại 4 câu trọng tâm (Wh-+to V, So sánh kép, Wish, Present perfect): 1) Please tell me how I can get to the bus station (get). 2) If you practice more, you will become better at playing the piano (better). 3) They aren’t here with Danny now (wish). 4) The last time Selena saw Jerry was at her last birthday party (since).',
      ideas:[
        { t:'1) Please tell me how to get to the bus station.', kw:['how to get'] },
        { t:'2) The more you practice/practise, the better you will become at playing the piano.', kw:['the more','the better'] },
        { t:'3) Danny wishes they were here with him now.', kw:['wishes','were here'] },
        { t:'4) Selena hasn’t seen Jerry since her last birthday party.', kw:["hasn't seen",'hasn’t seen','since her last'] }
      ],
      model:[
        { ul:[
          '1) Please tell me [[how to get]] to the bus station.',
          '2) [[The more you practice, the better]] you will become at playing the piano.',
          '3) Danny [[wishes they were here with him now]].',
          '4) Selena [[hasn’t seen Jerry since]] her last birthday party.'
        ] }
      ]
    },
    {
      id:'ae-ox-w1', branch:'ox', topic:'ox-all',
      q:'[Oxford Writing Part 1] Your school announced that all school trips are cancelled this year. Write a blog post for your school website: (1) Explain why school trips are important and should not be cancelled; (2) Describe a good experience you had on a school trip in the past.',
      ideas:[
        { t:'Nêu rõ lợi ích của chuyến dã ngoại (học thực tế ngoài lớp học, gắn kết bạn bè, giải tỏa căng thẳng)', kw:['important','learn','friends','outside','experience'] },
        { t:'Miêu tả kỉ niệm tích cực một chuyến đi cụ thể trong quá khứ (bảo tàng / di tích / cảnh đẹp)', kw:['last','visited','museum','memorable','enjoyed','fun'] },
        { t:'Lời kêu gọi nhà trường cân nhắc giữ lại hoạt động dã ngoại (blog style thân thiện)', kw:['should','cancel','hope','students'] }
      ],
      model:[
        { p:'[[Opening:]] Dear fellow students, our school has just announced that all school trips will be cancelled this year, and I strongly believe we should reconsider this decision.' },
        { p:'[[Why trips matter:]] School trips are invaluable because they bring textbook lessons to life at museums and historical monuments, help us develop teamwork skills, and reduce study stress.' },
        { p:'[[Past experience:]] Last autumn, our class visited a local heritage museum. We explored ancient artefacts together, interviewed the guides, and came back feeling much closer and more inspired to study history. Please sign our petition to keep school trips alive!' }
      ]
    },
    {
      id:'ae-ox-w2', branch:'ox', topic:'ox-all',
      q:'[Oxford Writing Part 2] You booked a helicopter tour over Wellington, New Zealand. After a 4-hour bus ride, staff told you it was cancelled due to bad weather, yet the company never contacted you, posted no website updates, and refused a refund. Write a formal letter of complaint: (1) Explain what happened and why you are unhappy; (2) Ask for a full refund.',
      ideas:[
        { t:'Mở đầu thư trang trọng (Dear Sir or Madam / Dear Customer Service Manager + I am writing to complain about...)', kw:['dear','writing to complain','helicopter'] },
        { t:'Tường thuật sự việc (4-hour bus ride, cancelled bad weather, no notification/website update)', kw:['four-hour','4-hour','cancelled','weather','website','contact'] },
        { t:'Yêu cầu hoàn tiền 100% (full refund) và kết thư trang trọng (Yours faithfully)', kw:['refund','yours faithfully','yours sincerely'] }
      ],
      model:[
        { p:'[[Salutation:]] Dear Sir or Madam, I am writing to complain about the unacceptable service I received regarding my booked helicopter tour over Wellington, New Zealand.' },
        { p:'[[Complaint details:]] Although the flight was cancelled due to bad weather, your company failed to contact me or post any updates on your website. Consequently, I spent four hours travelling by bus to the airport for nothing. Even worse, your staff refused to reimburse my ticket.' },
        { p:'[[Demand & Closing:]] Under these circumstances, I expect a [[full refund]] of the ticket price within 14 days. I look forward to your prompt reply. Yours faithfully.' }
      ]
    }
  ],

  games:{
    sort:[
      {
        id:'ansort-1', branch:'nn1', title:'Phân biệt Verb Pattern: theo sau bởi to V ↔ V-ing (Unit 6)',
        bins:[{ id:'TO', name:'Verb + to-infinitive' },{ id:'ING', name:'Verb + V-ing' }],
        items:[
          { t:'plan (dự định)', bin:'TO' },
          { t:'fancy (thích)', bin:'ING' },
          { t:'decide (quyết định)', bin:'TO' },
          { t:'doesn’t mind (không ngại)', bin:'ING' },
          { t:'learn (học cách làm)', bin:'TO' },
          { t:'recommend (gợi ý / khuyên)', bin:'ING' },
          { t:'promise (hứa)', bin:'TO' },
          { t:'avoid / suggest (tránh / đề xuất)', bin:'ING' }
        ]
      },
      {
        id:'ansort-2', branch:'nn1', title:'Phân loại Từ dễ nhầm Phát âm (A.I.1–10)',
        bins:[{ id:'K_S', name:'/k/ · /θ/ · /juː/ · /ɪ/' },{ id:'CH_D', name:'/tʃ/ · /ð/ · /ʌ/ · /aɪ/' }],
        items:[
          { t:'chorus (/k/)', bin:'K_S' },
          { t:'coach · chore · check (/tʃ/)', bin:'CH_D' },
          { t:'sympathetic (/θ/)', bin:'K_S' },
          { t:'worthy · weather · bother (/ð/)', bin:'CH_D' },
          { t:'future (/juː/)', bin:'K_S' },
          { t:'sculpture · culture (/ʌ/)', bin:'CH_D' },
          { t:'impossible (/ɪ/)', bin:'K_S' },
          { t:'advice · decide · likelihood (/aɪ/)', bin:'CH_D' }
        ]
      },
      {
        id:'ansort-3', branch:'ox', title:'Oxford Grammar: Used to ↔ Would · Stative ↔ Action verbs',
        bins:[{ id:'U', name:'Chỉ dùng used to (không dùng would)' },{ id:'W', name:'Dùng được cả used to hoặc would' }],
        items:[
          { t:'live in France (trạng thái quá khứ)', bin:'U' },
          { t:'go jogging every morning (thói quen lặp lại)', bin:'W' },
          { t:'be a nurse (động từ trạng thái be)', bin:'U' },
          { t:'visit grandparents on Sundays', bin:'W' },
          { t:'have a red bicycle (sở hữu/trạng thái)', bin:'U' },
          { t:'play football after school', bin:'W' }
        ]
      }
    ],
    order:[
      {
        id:'anord-1', branch:'nn1', title:'Sắp xếp câu D.II.1: Điều kiện loại 1 tránh kẹt xe sân bay',
        steps:['If we don’t','arrive at the airport','early,','we can’t avoid traffic congestion.']
      },
      {
        id:'anord-2', branch:'nn1', title:'Sắp xếp câu D.II.11: Quá khứ (As soon as...)',
        steps:['As soon as','the exam started,','my mind','went blank.']
      },
      {
        id:'anord-3', branch:'nn1', title:'Sắp xếp câu D.II.14: Cấu trúc to V & of V-ing',
        steps:['I want to pursue','my dream of','becoming a veterinarian','and helping animals.']
      },
      {
        id:'anord-4', branch:'ox', title:'Oxford Past Modals: Phân biệt suy đoán & trách móc',
        steps:['You must have taken a wrong turn (suy đoán chắc chắn đã rẽ nhầm)','She may not have received it yet (suy đoán có thể chưa — KHÔNG dùng couldn’t have)','You needn’t have phoned (đã gọi nhưng thực ra không cần thiết)','He shouldn’t have spoken like that (lẽ ra không nên làm thế)']
      }
    ],
    match:[
      {
        id:'anmat-1', branch:'nn1', title:'Ghép Phrasal verbs (Unit 1–2) & Nghĩa tiếng Việt',
        pairs:[
          ['cut down on', 'cắt giảm (lượng nhựa, đường...)'],
          ['come down with', 'bị ốm (cúm...)'],
          ['run out of', 'hết, cạn kiệt'],
          ['pass / hand down', 'truyền lại cho thế hệ sau'],
          ['get on with / get along', 'hòa hợp, quan hệ tốt'],
          ['put up with', 'chịu đựng (tiếng ồn...)']
        ]
      },
      {
        id:'anmat-2', branch:'nn1', title:'Ghép Từ vựng Box B.IV & Nghĩa chuẩn',
        pairs:[
          ['communal house', 'đình làng (nơi tụ họp cộng đồng)'],
          ['deep-rooted', 'lâu đời, ăn sâu bén rễ'],
          ['temple complex', 'quần thể đền đài'],
          ['monument', 'tượng đài tưởng niệm'],
          ['barefoot', 'đi chân trần'],
          ['coral reefs', 'các rặng san hô']
        ]
      },
      {
        id:'anmat-3', branch:'ox', title:'Ghép Oxford Idioms & Gestures (Units 2–3)',
        pairs:[
          ['be over the moon', 'vui sướng tột độ'],
          ['be green with envy', 'ghen tị'],
          ['blow your top', 'nổi cơn thịnh nộ'],
          ['shrug your shoulders', 'nhún vai (không biết / thờ ơ)'],
          ['give a thumbs up', 'giơ ngón cái đồng ý / khen'],
          ['be in two minds', 'do dự phân vân']
        ]
      }
    ],
    fill:[
      {
        id:'anfill-1', branch:'nn1', title:'Điền giới từ & cấu trúc trọng tâm Units 1–6',
        sents:[
          { ref:'B.I.18–19', text:'I missed the movie because I came {0} a bad flu. The city plans to cut {1} plastic waste.', ans:['down with','down on'] },
          { ref:'D.I.17–20', text:'This is their first visit to Singapore → They have {0} visited Singapore {1}.', ans:['never','before'] },
          { ref:'D.I.1', text:'Please tell me how I can get to the station → Please tell me {0} to the station.', ans:['how to get'] }
        ],
        bank:['down with','down on','never','before','how to get','up with','ever','what to get']
      }
    ],
    quiz:[]
  }
};
window.ANH9_FPT.games.quiz = window.ANH9_FPT.mcq.slice();
})();
