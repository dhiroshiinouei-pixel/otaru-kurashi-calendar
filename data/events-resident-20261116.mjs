// Official municipal/public-health notices checked on 2026-11-16. Dates are inclusive in JST.
const languages = ['ja', 'en', 'zh-Hant', 'zh-Hans', 'ko'];
const local = values => Object.fromEntries(languages.map((lang, i) => [lang, values[i]]));
const translations = (names, summaries, venues) => Object.fromEntries(languages.slice(1).map((lang, i) => [lang, { name:names[i], summary:summaries[i], description:summaries[i], venueName:venues[i] }]));
const free = local(['無料', 'Free', '免費', '免费', '무료']);
const healthHall = ['Otaru Public Health Center auditorium, Wing Bay Otaru, Building No. 1, 4F', '小樽市保健所講堂，Wing Bay Otaru 1號館4樓', '小樽市保健所讲堂，Wing Bay Otaru 1号馆4楼', '오타루시 보건소 강당, 윙베이 오타루 1번관 4층'];
const event = value => ({end:value.start, category:'event', sourceCheckedAt:'2026-11-16', updatedAt:'2026-11-16', ...value});
const firstAidSessions = [
  {start:'2026-12-09', place:'小樽市役所（消防庁舎）6階 講堂', address:'北海道小樽市花園2丁目12-1', venues:['Otaru City Hall Fire Department building, 6F auditorium', '小樽市役所消防廳舍6樓講堂', '小樽市役所消防厅舍6楼讲堂', '오타루 시청 소방청사 6층 강당']},
  {start:'2027-01-09', place:'小樽市消防署 会議室', address:'北海道小樽市勝納町10-1', venues:['Otaru Fire Station meeting room', '小樽市消防署會議室', '小樽市消防署会议室', '오타루시 소방서 회의실']},
  {start:'2027-02-09', place:'小樽市役所（消防庁舎）6階 講堂', address:'北海道小樽市花園2丁目12-1', venues:['Otaru City Hall Fire Department building, 6F auditorium', '小樽市役所消防廳舍6樓講堂', '小樽市役所消防厅舍6楼讲堂', '오타루 시청 소방청사 6층 강당']},
  {start:'2027-03-09', place:'小樽市民会館 11号室', address:'北海道小樽市花園5丁目3-1', venues:['Otaru Civic Hall, Room 11', '小樽市民會館11號室', '小樽市民会馆11号室', '오타루 시민회관 11호실']},
];
export default [
  event({
    id:'otaru-lung-cancer-lecture-20261119', start:'2026-11-19',
    title:'がん予防啓発のための市民講演会「がん検診に行こう～肺がんについて～」',
    time:'13:30〜15:00', startTime:'13:30', endTime:'15:00',
    place:'市立小樽図書館 2階視聴覚室', address:'北海道小樽市花園5丁目1番1号', mapQuery:'市立小樽図書館',
    summary:'保健師と医師が肺がんの予防、検診や早期発見について解説し、図書館が関連図書を紹介する市民講演会。定員30人、無料、事前申込が必要です。',
    source:'小樽市立病院', organizer:'小樽市立病院・市立小樽図書館・小樽市保健所',
    url:'https://www.otaru-general-hospital.jp/blog/r81119kouenkaiinfo/', price:free, reservationRequired:true, reservationStatus:'required',
    reservation:local(['定員30人。公式ページのフォームから申込', '30 places; apply using the form on the official page', '限30人；請透過官方頁面表單報名', '限30人；请通过官方页面表单报名', '정원 30명. 공식 페이지의 양식으로 신청']),
    translations:translations(['Public Lecture on Lung Cancer Prevention and Screening', '肺癌預防與篩檢市民講座', '肺癌预防与筛查市民讲座', '폐암 예방·검진 시민 강연'], ['Health professionals discuss prevention, screening and early detection of lung cancer, with a related-book introduction by the library. Free; 30 places; advance registration required.', '醫療專業人員介紹肺癌預防、篩檢與早期發現，圖書館推薦相關書籍。免費，限30人，須事先報名。', '医疗专业人员介绍肺癌预防、筛查与早期发现，图书馆推荐相关书籍。免费，限30人，须提前报名。', '의료 전문가가 폐암 예방·검진·조기 발견을 설명하고 도서관이 관련 도서를 소개합니다. 무료, 정원 30명, 사전 신청 필요.'], ['Otaru City Library, 2F audiovisual room', '市立小樽圖書館2樓視聽室', '市立小樽图书馆2楼视听室', '시립 오타루 도서관 2층 시청각실']),
  }),
  event({
    id:'otaru-dog-training-class-20261121', start:'2026-11-21', title:'令和8年度 犬のしつけ教室',
    time:'10:30〜12:30', startTime:'10:30', endTime:'12:30',
    place:'小樽市保健所 講堂（ウイングベイ小樽1番街4階）', address:'北海道小樽市築港11番1号', mapQuery:'小樽市保健所 ウイングベイ小樽',
    summary:'訓練士の奥野弘多氏による実演で、犬との接し方やしつけを学ぶ講座。無料、先着20人、事前申込制。飼い犬の同伴はできません。',
    source:'小樽市 生活衛生課', organizer:'小樽市保健所', url:'https://www.city.otaru.lg.jp/docs/2026100600047/', price:free,
    reservationRequired:true, reservationStatus:'required',
    reservation:local(['先着20人。電話0134-22-3118または公式申込フォーム', 'First 20 applicants; call 0134-22-3118 or use the official form', '限先報名20人；電話0134-22-3118或官方表單', '限先报名20人；电话0134-22-3118或官方表单', '선착순 20명. 전화 0134-22-3118 또는 공식 양식으로 신청']),
    translations:translations(['Dog Training Demonstration Class', '犬隻訓練示範講座', '犬只训练示范讲座', '반려견 훈련 시범 강좌'], ['Learn dog handling and training through a demonstration by trainer 奥野弘多. Free; first 20 applicants; advance registration required. Do not bring your own dog.', '由訓練師奥野弘多示範與犬隻相處及訓練的方法。免費、先報名20人、須事先報名。不可攜帶自家犬隻。', '由训练师奥野弘多示范与犬只相处及训练的方法。免费、先报名20人、须提前报名。不可携带自家犬只。', '훈련사 奥野弘多의 시범을 통해 반려견과의 소통·훈련 방법을 배웁니다. 무료, 선착순 20명, 사전 신청 필요. 반려견 동반은 불가합니다.'], healthHall),
  }),
  event({
    id:'otaru-healthy-cooking-20261211', start:'2026-12-11', title:'ヘルシークッキング～成人編～',
    time:'10:30〜13:30', startTime:'10:30', endTime:'13:30',
    place:'小樽市勤労女性センター 調理室', address:'北海道小樽市築港11番1号 ウイングベイ小樽1番街4階', mapQuery:'小樽市勤労女性センター',
    summary:'調理実習を通して健康的な食生活を学ぶ講座。20歳以上の小樽市民が対象、24人、申込6人以上で開催。申込は11月27日まで。エプロン・三角巾・手拭きタオル・筆記用具を持参してください。',
    source:'小樽市 健康増進課', organizer:'小樽市保健所', url:'https://www.city.otaru.lg.jp/docs/2021021700067/', price:free,
    audience:local(['20歳以上の小樽市民', 'Otaru residents aged 20 or older', '20歲以上小樽市民', '20岁以上小樽市民', '20세 이상 오타루 시민']),
    reservationRequired:true, reservationStatus:'required',
    reservation:local(['11月27日までに公式フォームまたは電話0134-22-3110で申込', 'Apply by November 27 via the official form or 0134-22-3110', '11月27日前透過官方表單或電話0134-22-3110報名', '11月27日前通过官方表单或电话0134-22-3110报名', '11월 27일까지 공식 양식 또는 전화 0134-22-3110으로 신청']),
    translations:translations(['Healthy Cooking Class for Adults', '成人健康烹飪課程', '成人健康烹饪课程', '성인 건강 요리 교실'], ['Hands-on cooking for Otaru residents aged 20+. Capacity 24; at least six applicants needed. Apply by November 27. Bring an apron, head covering, hand towel and writing materials.', '透過實作學習健康飲食，限20歲以上小樽市民。24人，至少6人報名才開課。11月27日截止；請帶圍裙、頭巾、擦手巾及文具。', '通过实作学习健康饮食，限20岁以上小樽市民。24人，至少6人报名才开课。11月27日截止；请带围裙、头巾、擦手巾及文具。', '20세 이상 오타루 시민을 위한 건강 요리 실습입니다. 정원 24명, 신청 6명 이상 시 진행. 11월 27일 마감. 앞치마·머릿수건·손수건·필기도구 지참.'], ['Otaru Working Women’s Center, cooking room', '小樽市勤勞女性中心調理室', '小樽市勤劳女性中心烹饪室', '오타루시 근로여성센터 조리실']),
  }),
  ...[
    {start:'2026-12-09', endTime:'15:30', label:'スキルアップ編', names:['Gatekeeper Training: Skills Development', '心理危機守門人培訓：進階篇', '心理危机守门人培训：进阶篇', '자살예방 게이트키퍼 교육: 심화 과정'], deadline:'12月2日', deadlines:['December 2', '12月2日', '12月2日', '12월 2일'], audience:['従来のゲートキーパー養成講座を受講した相談援助者', 'Counselling/support workers who previously completed gatekeeper training', '曾完成守門人培訓的諮詢支援人員', '曾完成守门人培训的咨询支持人员', '기존 게이트키퍼 교육을 이수한 상담·지원 종사자'], summaries:['自殺の危険がある人の支援について、心理士の西原大樹氏から学ぶスキルアップ研修。', 'Skills training with psychologist 西原大樹 on supporting people at risk of suicide.', '由心理師西原大樹講授如何支援有自殺風險的人士。', '由心理师西原大樹讲授如何支持有自杀风险的人士。', '심리사 西原大樹와 함께 자살 위험이 있는 사람을 지원하는 방법을 배우는 심화 교육입니다.']},
    {start:'2026-12-14', endTime:'15:40', label:'基礎編', names:['Gatekeeper Training: Foundations', '心理危機守門人培訓：基礎篇', '心理危机守门人培训：基础篇', '자살예방 게이트키퍼 교육: 기초 과정'], deadline:'12月7日', deadlines:['December 7', '12月7日', '12月7日', '12월 7일'], audience:['相談援助に従事する方', 'People working in counselling or support services', '從事諮詢與支援工作的人員', '从事咨询与支持工作的人员', '상담·지원 업무 종사자'], summaries:['医師の古俣皓涼氏から自殺予防と相談支援の基礎を学ぶ研修。', 'A foundation course with physician 古俣皓涼 on suicide prevention and support.', '由醫師古俣皓涼講授自殺預防與諮詢支援基礎。', '由医生古俣皓涼讲授自杀预防与咨询支持基础。', '의사 古俣皓涼에게 자살예방과 상담 지원의 기초를 배우는 교육입니다.']},
  ].map(item => event({
    id:`otaru-gatekeeper-${item.start.replaceAll('-', '')}`, start:item.start, title:`ゲートキーパー養成講座（${item.label}）`,
    time:`13:30〜${item.endTime}`, startTime:'13:30', endTime:item.endTime,
    place:'小樽市保健所 講堂（ウイングベイ小樽1番街4階）', address:'北海道小樽市築港11番1号', mapQuery:'小樽市保健所 ウイングベイ小樽',
    summary:`${item.summaries[0]}対象は${item.audience[0]}。申込は${item.deadline}まで。`, audience:local(item.audience),
    source:'小樽市 健康増進課', organizer:'小樽市保健所', url:'https://www.city.otaru.lg.jp/docs/2024052100042/',
    reservationRequired:true, reservationStatus:'required', reservation:local([`${item.deadline}までに公式申込フォームから申込`, `Apply through the official form by ${item.deadlines[0]}`, `請於${item.deadlines[1]}前透過官方表單報名`, `请于${item.deadlines[2]}前通过官方表单报名`, `${item.deadlines[3]}까지 공식 양식으로 신청`]),
    translations:translations(item.names, [`${item.summaries[1]} For ${item.audience[1].toLowerCase()}. Apply by ${item.deadlines[0]}.`, `${item.summaries[2]}對象：${item.audience[2]}。${item.deadlines[1]}報名截止。`, `${item.summaries[3]}对象：${item.audience[3]}。${item.deadlines[2]}报名截止。`, `${item.summaries[4]} 대상: ${item.audience[4]}. ${item.deadlines[3]} 신청 마감.`], healthHall),
  })),
  ...firstAidSessions.map(item => event({
    id:`otaru-first-aid-${item.start.replaceAll('-', '')}`, start:item.start, title:'普通救命講習',
    time:'13:00〜17:00（応急手当WEB講習修了者は14:00から）', startTime:'13:00', endTime:'17:00',
    timeTranslations:local(['13:00〜17:00（応急手当WEB講習修了者は14:00から）', '1:00–5:00 PM JST; start at 2:00 PM after completing the online preparatory course', '13:00–17:00；已完成線上預備課程者14:00開始（日本時間）', '13:00–17:00；已完成线上预备课程者14:00开始（日本时间）', '13:00~17:00, 온라인 사전교육 이수자는 14:00 시작(일본 시간)']),
    place:item.place, address:item.address, mapQuery:`${item.place} ${item.address}`,
    summary:'心肺蘇生やAEDなど、主に成人向けの一次救命処置を学ぶ実技講習。市内在住・在勤・在学の概ね10歳以上が対象。開催3日前までに申込が必要です。応急手当WEB講習修了者は14時から受講できます。',
    source:'小樽市消防本部', organizer:'小樽市消防本部', url:'https://www.city.otaru.lg.jp/docs/2020101200039/',
    audience:local(['市内在住・在勤・在学の概ね10歳以上', 'People approximately 10 or older who live, work or study in Otaru', '約10歲以上、在小樽居住、工作或就學者', '约10岁以上、在小樽居住、工作或就学者', '오타루 거주·근무·재학 중인 약 10세 이상']),
    reservationRequired:true, reservationStatus:'required', reservation:local(['開催3日前までにWEBまたは申請書で申込', 'Apply online or submit the application form at least three days before the course', '至少提前3天線上報名或提交申請表', '至少提前3天在线报名或提交申请表', '교육 3일 전까지 온라인 또는 신청서로 접수']),
    translations:translations(['Basic First Aid and CPR Course', '基礎急救與心肺復甦講習', '基础急救与心肺复苏培训', '기초 응급처치·심폐소생술 교육'], ['Practical adult CPR and AED training for people approximately 10+ who live, work or study in Otaru. Apply at least three days ahead. Those completing the online preparatory course may start at 2 PM.', '學習成人心肺復甦、AED等急救技術。對象為約10歲以上、在小樽居住、工作或就學者。至少提前3天報名；完成線上預備課程者14時開始。', '学习成人心肺复苏、AED等急救技术。对象为约10岁以上、在小樽居住、工作或就学者。至少提前3天报名；完成线上预备课程者14时开始。', '성인 심폐소생술·AED 등 응급처치를 배우는 실습입니다. 오타루 거주·근무·재학 중인 약 10세 이상 대상. 3일 전까지 신청. 온라인 사전교육 이수자는 14시부터 참가.'], item.venues),
  })),
  event({
    id:'otaru-coming-of-age-20270110', start:'2027-01-10', title:'令和9年 小樽市二十歳を祝う会',
    time:'13:30開場／14:30開式（16:00頃終了予定）', startTime:'14:30', endTime:'16:00',
    timeTranslations:local(['13:30開場／14:30開式（16:00頃終了予定）', 'Doors 1:30 PM; ceremony 2:30 PM; expected finish around 4:00 PM JST', '13:30開場、14:30開始，預計16:00左右結束（日本時間）', '13:30入场、14:30开始，预计16:00左右结束（日本时间）', '13:30 입장, 14:30 시작, 16:00경 종료 예정(일본 시간)']),
    place:'小樽市民会館', address:'北海道小樽市花園5丁目3番1号', mapQuery:'小樽市民会館',
    summary:'20歳の節目を祝う市の式典。対象は2006年4月2日〜2007年4月1日生まれの方。市内住民は案内はがき、市外住民は公式ページの受付票を持参してください。受付票は当日会場でも記入できます。',
    source:'小樽市 生涯学習課', organizer:'小樽市', url:'https://www.city.otaru.lg.jp/docs/2026110500023/',
    audience:local(['2006年4月2日〜2007年4月1日生まれの方', 'People born April 2, 2006–April 1, 2007', '2006年4月2日至2007年4月1日出生者', '2006年4月2日至2007年4月1日出生者', '2006년 4월 2일~2007년 4월 1일 출생자']),
    reservation:local(['案内はがきまたは受付票を持参。市外在住者も参加可', 'Bring the invitation postcard or reception form; residents outside Otaru may also attend', '攜帶邀請明信片或報到表；市外居民亦可參加', '携带邀请明信片或报到表；市外居民也可参加', '안내 엽서 또는 접수표 지참. 시외 거주자도 참가 가능']),
    translations:translations(['Otaru Celebration for People Turning 20', '小樽市20歲祝賀典禮', '小樽市20岁祝贺典礼', '오타루시 스무 살 축하 행사'], ['A city ceremony marking age 20 for people born April 2, 2006–April 1, 2007. Otaru residents should bring their invitation postcard; others may bring the official reception form or complete it at the venue.', '為2006年4月2日至2007年4月1日出生者舉行的20歲祝賀典禮。小樽居民請帶邀請明信片；市外居民可攜帶官方報到表，亦可當天填寫。', '为2006年4月2日至2007年4月1日出生者举行的20岁祝贺典礼。小樽居民请带邀请明信片；市外居民可携带官方报到表，也可当天填写。', '2006년 4월 2일~2007년 4월 1일 출생자의 스무 살을 축하하는 시 행사입니다. 오타루 주민은 안내 엽서, 시외 주민은 공식 접수표를 지참하세요. 당일 작성도 가능합니다.'], ['Otaru Civic Hall', '小樽市民會館', '小樽市民会馆', '오타루 시민회관']),
  }),
];
