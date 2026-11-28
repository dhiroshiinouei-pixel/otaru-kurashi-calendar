// Upcoming local employment and business information rechecked on 2026-11-16 (JST).
// Dates are inclusive. Each separate appointment day is a separate event.
const langs = ['en', 'zh-Hant', 'zh-Hans', 'ko'];
const localized = values => Object.fromEntries(['ja', ...langs].map((lang, i) => [lang, values[i]]));
const tr = (names, summaries, venues) => Object.fromEntries(langs.map((lang, i) => [lang, {
  name: names[i], summary: summaries[i], description: summaries[i], venueName: venues[i],
}]));
const free = localized(['無料', 'Free', '免費', '免费', '무료']);
const noBooking = localized(['予約不要', 'No reservation required', '無需預約', '无需预约', '예약 불필요']);
const required = localized(['要事前申込', 'Advance booking required', '須事先報名', '须提前报名', '사전 신청 필수']);
const event = item => ({ end: item.start, sourceCheckedAt: '2026-11-16', updatedAt: '2026-11-08', ...item });
const hwUrl = 'https://jsite.mhlw.go.jp/hokkaido-hellowork/content/contents/002856770.pdf';
const hwVenue = ['Hello Work Otaru, 2F meeting room (ハローワーク小樽)', 'Hello Work小樽2樓會議室（ハローワーク小樽）', 'Hello Work小樽2楼会议室（ハローワーク小樽）', '헬로워크 오타루 2층 회의실(ハローワーク小樽)'];
const expoUrl = 'https://otaru-jobnavi.jp/%E4%BB%A4%E5%92%8C%EF%BC%99%E5%B9%B4%EF%BC%91%E6%9C%88%EF%BC%92%EF%BC%92%E9%87%91%E3%83%BB%EF%BC%92%EF%BC%93%E5%9C%9F-%E5%90%88%E5%90%8C%E4%BC%81%E6%A5%AD%E8%AA%AC%E6%98%8E%E4%BC%9A-%E5%87%BA/';

export default [
  ...[
    ['2026-11-16', '大同食品・日本ライフデザイン小樽事務所'],
    ['2026-11-17', '和光学園・北海道トータル警備'],
    ['2026-11-18', 'ニヤクコーポレーション・もっと健康'],
    ['2026-11-19', '金星小樽ハイヤー・第一ゴム・第一化工'],
    ['2026-11-20', '朝里ファミリア・大和水産'],
  ].map(([start, employers]) => event({
    id: `hellowork-otaru-employer-session-${start.replaceAll('-', '')}`,
    title: `ハローワーク小樽 会社説明会（${employers}）`, category: 'job', start,
    time: '9:30〜11:30', startTime: '09:30', endTime: '11:30',
    place: 'ハローワーク小樽2階 会議室', address: '北海道小樽市色内1丁目10-15', mapQuery: 'ハローワーク小樽 北海道小樽市色内1丁目10-15',
    summary: `${employers}の担当者に、求人内容や仕事内容を個別に質問・相談できます。予約不要、普段着で参加でき、子ども同伴も歓迎。求人は変更・取下げとなる場合があります。`,
    source: '北海道労働局 ハローワーク小樽', organizer: 'ハローワーク小樽', url: hwUrl,
    reservationRequired: false, reservation: noBooking,
    translations: tr(
      [`Hello Work Otaru Employer Session (${employers})`, `Hello Work小樽企業說明會（${employers}）`, `Hello Work小樽企业说明会（${employers}）`, `헬로워크 오타루 기업 설명회 (${employers})`],
      ['Speak individually with the listed employers about vacancies and duties. No booking; casual clothes and children welcome. Vacancies may change or be withdrawn.', '可與所列企業的負責人個別洽談職缺與工作內容。無須預約、可穿便服，歡迎攜子參加。職缺可能變更或撤回。', '可与所列企业负责人单独咨询职位和工作内容。无需预约、可穿便服，欢迎带孩子参加。职位可能变更或撤回。', '표시된 기업 담당자에게 채용과 업무에 대해 개별 상담할 수 있습니다. 예약 없이 평상복으로 자녀와 함께 참가 가능. 채용 내용은 변경되거나 취소될 수 있습니다.'], hwVenue),
  })),
  event({
    id: 'otaru-loopbound-seminar-20261117', category: 'business', start: '2026-11-17',
    title: 'おもてなし認証セミナー「小樽から始める、ループバウンド戦略」',
    time: '13:30開場／14:00〜16:30', doorsOpenTime: '13:30', startTime: '14:00', endTime: '16:30',
    place: '小樽経済センタービル4階 ホール', address: '北海道小樽市稲穂2丁目22-1', mapQuery: '小樽経済センター',
    summary: '中村好明氏の講演や認証取得施設との対話を通じ、おもてなしで地域の価値を循環させる方法を考えます。事業者や関心のある方が対象。無料、要申込。終了後に名刺・情報交換の時間があります。',
    source: '小樽おもてなし認証推進協議会', organizer: '小樽おもてなし認証推進協議会（事務局：小樽観光協会）',
    url: 'https://www.otaru-omotenashi-project.com/post/seminar20261117',
    price: free, reservationRequired: true, reservationStatus: 'required',
    reservation: localized(['公式ページの申込案内をご確認ください。電話0134-33-2510でも申込できます。', 'Use the registration information on the official page, or call 0134-33-2510.', '請依官方頁面指引報名，亦可致電0134-33-2510。', '请按官方页面指引报名，也可致电0134-33-2510。', '공식 페이지의 신청 안내를 확인하거나 0134-33-2510으로 전화하세요.']),
    audience: localized(['観光・飲食・宿泊・小売・交通・サービス等の事業者、関心のある方', 'Tourism, hospitality, retail, transport and service businesses, and anyone interested', '觀光、餐飲、住宿、零售、交通及服務業者與有興趣者', '旅游、餐饮、住宿、零售、交通及服务企业和感兴趣者', '관광·음식·숙박·소매·교통·서비스 사업자 및 관심 있는 누구나']),
    translations: tr(
      ['Otaru Hospitality Seminar: A Loopbound Strategy', '小樽款待認證講座：Loopbound策略', '小樽待客认证讲座：Loopbound策略', '오타루 환대 인증 세미나: 루프바운드 전략'],
      ['A talk by 中村好明 and discussion with certified businesses explore how hospitality can circulate value through a community. Free, booking required; open to businesses and anyone interested. Networking follows.', '透過中村好明演講及認證業者對談，思考如何以款待服務讓地方價值持續循環。業者與有興趣者皆可參加。免費、須報名；會後可交換名片與資訊。', '通过中村好明的讲座与认证企业对谈，探讨如何以待客服务推动地方价值循环。企业与感兴趣者均可参加。免费、须报名；会后可交换名片和信息。', '中村好明의 강연과 인증 사업자 대담을 통해 환대 서비스로 지역의 가치를 순환시키는 방법을 생각합니다. 사업자와 관심 있는 누구나 참가 가능. 무료, 신청 필수. 종료 후 교류 시간이 있습니다.'],
      ['Otaru Economic Center, 4F hall (小樽経済センター)', '小樽經濟中心4樓大廳', '小樽经济中心4楼大厅', '오타루 경제센터 4층 홀']),
  }),
  event({
    id: 'otaru-business-succession-consultation-20261120', category: 'business', start: '2026-11-20',
    updatedAt: '2026-11-16',
    title: '事業承継・事業引継ぎ支援に係る個別相談会',
    time: '10:00〜11:00／13:30〜14:30／15:30〜16:30',
    timeTranslations: localized(['10:00〜11:00／13:30〜14:30／15:30〜16:30（各回予約制）', 'Appointment slots: 10–11 AM / 1:30–2:30 PM / 3:30–4:30 PM JST', '預約時段：10:00–11:00／13:30–14:30／15:30–16:30（日本時間）', '预约时段：10:00–11:00／13:30–14:30／15:30–16:30（日本时间）', '예약 시간: 10:00~11:00 / 13:30~14:30 / 15:30~16:30 (일본 시간)']),
    place: '小樽商工会議所（小樽経済センター）', address: '北海道小樽市稲穂2丁目22-1', mapQuery: '小樽商工会議所 小樽経済センター',
    summary: '事業承継・事業引継ぎについて相談できる無料の個別相談会。予約枠は10:00〜11:00、13:30〜14:30、15:30〜16:30。各回約1時間、完全予約制。11月13日に申込受付を終了しました。',
    source: '小樽商工会議所', organizer: '小樽商工会議所',
    url: 'https://otarucci.jp/%E4%BA%8B%E6%A5%AD%E6%89%BF%E7%B6%99%E3%83%BB%E4%BA%8B%E6%A5%AD%E5%BC%95%E7%B6%99%E3%81%8E%E6%94%AF%E6%8F%B4%E3%81%AB%E4%BF%82%E3%82%8B%E5%80%8B%E5%88%A5%E7%9B%B8%E8%AB%87%E4%BC%9A%EF%BC%88-14/',
    price: free, reservationRequired: true, reservationStatus: 'closed',
    reservation: localized(['11月13日申込締切・受付終了。開催は11月20日です。', 'Registration closed November 13. The consultation is scheduled for November 20.', '報名已於11月13日截止。諮詢日期為11月20日。', '报名已于11月13日截止。咨询日期为11月20日。', '11월 13일 신청 마감. 상담은 11월 20일 예정입니다.']),
    translations: tr(
      ['Business Succession and Transfer Consultation', '事業承接與移轉個別諮詢', '企业传承与转让个别咨询', '사업 승계·양도 개별 상담'],
      ['Free individual advice on business succession and transfer. Appointment slots: 10–11 AM, 1:30–2:30 PM and 3:30–4:30 PM JST, about one hour each. Registration closed November 13.', '提供事業承接與移轉的免費個別諮詢。預約時段為10:00–11:00、13:30–14:30、15:30–16:30（日本時間），每次約1小時。完全預約制，報名已於11月13日截止。', '提供企业传承与转让的免费个别咨询。预约时段为10:00–11:00、13:30–14:30、15:30–16:30（日本时间），每次约1小时。须预约，报名已于11月13日截止。', '사업 승계·양도에 관한 무료 개별 상담입니다. 예약 시간은 10:00~11:00, 13:30~14:30, 15:30~16:30(일본 시간)이며 회당 약 1시간입니다. 11월 13일 신청이 마감되었습니다.'],
      ['Otaru Chamber of Commerce, Otaru Economic Center', '小樽商工會議所（小樽經濟中心）', '小樽商工会议所（小樽经济中心）', '오타루 상공회의소(오타루 경제센터)']),
  }),
  event({
    id: 'otaru-design-management-seminar-20261123', category: 'business', start: '2026-11-23',
    title: 'デザイン経営導入促進セミナー「好きな小樽、残したい小樽」',
    time: '14:00〜16:15', startTime: '14:00', endTime: '16:15',
    place: '小樽市民センター マリンホール', address: '北海道小樽市色内2丁目13-5', mapQuery: '小樽市民センター マリンホール',
    summary: '小樽の歩みと長崎の地域づくりを手がかりに、地域らしさや未来に残したい価値を考えます。市民、学生、観光事業者などが対象。無料、先着100人。11月20日12:00までに申込が必要です。',
    source: '小樽観光協会・北海道経済産業局', organizer: '経済産業省北海道経済産業局（共催：小樽観光協会）',
    url: 'https://otaru.gr.jp/citizen/seminar20261123', registrationUrl: 'https://forms.cloud.microsoft/r/0RKBBiefFm',
    price: free, reservationRequired: true, reservationStatus: 'required',
    reservation: localized(['11月20日12:00まで。先着100人。公式フォームまたはメールbrand@htri.co.jpで申込。', 'Apply by noon JST on November 20; first 100 applicants. Use the official form or email brand@htri.co.jp.', '11月20日日本時間12:00截止，先到先得100人。透過官方表單或brand@htri.co.jp報名。', '11月20日日本时间12:00截止，先到先得100人。通过官方表单或brand@htri.co.jp报名。', '11월 20일 12:00(일본 시간) 마감, 선착순 100명. 공식 양식 또는 brand@htri.co.jp로 신청.']),
    audience: localized(['小樽市民、学生、観光関連事業者、地域づくり・教育に関わる団体など', 'Otaru residents, students, tourism businesses and community or education groups', '小樽居民、學生、觀光業者、地方營造與教育團體等', '小樽居民、学生、旅游企业、社区建设和教育团体等', '오타루 시민·학생·관광 사업자·지역 만들기 및 교육 관련 단체 등']),
    translations: tr(
      ['Design Management: The Otaru We Love and Want to Preserve', '設計經營講座：喜愛的小樽、想留下的小樽', '设计经营讲座：热爱的小樽、希望保留的小樽', '디자인 경영 세미나: 사랑하는 오타루, 지키고 싶은 오타루'],
      ['Reflect on Otaru’s identity and future through its history and community-building in Nagasaki. For residents, students and tourism businesses. Free; first 100 applicants. Apply by noon JST November 20.', '從小樽歷史與長崎地方營造經驗，思考地方特色及希望傳承的價值。居民、學生、觀光業者等皆可參加。免費、100人；11月20日12:00日本時間截止。', '结合小樽历史和长崎社区建设经验，思考地方特色与希望传承的价值。居民、学生、旅游企业等均可参加。免费、100人；11月20日12:00日本时间截止。', '오타루의 역사와 나가사키의 지역 만들기를 바탕으로 지역다움과 미래에 남길 가치를 생각합니다. 시민·학생·관광 사업자 등 대상. 무료, 선착순 100명. 11월 20일 12:00 신청 마감.'],
      ['Otaru Civic Center, Marine Hall', '小樽市民中心Marine Hall', '小樽市民中心Marine Hall', '오타루 시민센터 마린홀']),
  }),
  event({
    id: 'otaru-workplace-harassment-seminar-20261125', category: 'business', start: '2026-11-25',
    title: '心理的安全性がカギ！風通しの良い職場をつくるハラスメント防止セミナー',
    time: '14:00〜16:00', startTime: '14:00', endTime: '16:00',
    place: '小樽経済センター7階 Bホール', address: '北海道小樽市稲穂2丁目22-1', mapQuery: '小樽経済センター',
    summary: 'ハラスメントの予防と具体的な事例に基づく対応を学び、安心して働ける職場づくりを考える講座。参加無料、定員20人で申込順です。公式フォームまたはFAXで申込できます。',
    source: '小樽商工会議所', organizer: '小樽商工会議所',
    url: 'https://otarucci.jp/%E3%80%8C%E5%BF%83%E7%90%86%E7%9A%84%E5%AE%89%E5%85%A8%E6%80%A7%E3%81%8C%E3%82%AB%E3%82%AE%EF%BC%81%E3%80%80%E9%A2%A8%E9%80%9A%E3%81%97%E3%81%AE%E8%89%AF%E3%81%84%E8%81%B7%E5%A0%B4%E3%82%92%E3%81%A4/',
    registrationUrl: 'https://forms.gle/9VVHVgt7roTQurUG7',
    price: free, reservationRequired: true, reservationStatus: 'required', reservation: required,
    translations: tr(
      ['Workplace Harassment Prevention and Psychological Safety', '職場騷擾預防與心理安全感講座', '职场骚扰预防与心理安全感讲座', '직장 내 괴롭힘 예방과 심리적 안전감 세미나'],
      ['Learn harassment prevention and practical responses through case studies to build a safer workplace. Free; first 20 applicants. Apply using the official form or by fax.', '透過案例學習騷擾預防與應對，打造安心工作的職場。免費、先到先得20人。可透過官方表單或傳真報名。', '通过案例学习骚扰预防和应对，营造安心工作的职场。免费、先到先得20人。可通过官方表单或传真报名。', '사례를 통해 괴롭힘 예방과 대응 방법을 배우며 안심하고 일할 수 있는 직장을 생각합니다. 무료, 선착순 20명. 공식 양식 또는 팩스로 신청하세요.'],
      ['Otaru Economic Center, 7F Hall B', '小樽經濟中心7樓B廳', '小樽经济中心7楼B厅', '오타루 경제센터 7층 B홀']),
  }),
  event({
    id: 'otaru-business-support-market-20261208', category: 'business', start: '2026-12-08',
    sourceCheckedAt: '2026-11-28', updatedAt: '2026-11-28',
    title: '第2回 応援販売会', time: '10:30〜16:00', startTime: '10:30', endTime: '16:00',
    place: '長崎屋小樽店2階', address: '北海道小樽市稲穂2丁目20-1', mapQuery: '長崎屋小樽店',
    summary: '創業から5年以内の地域で頑張るお店や商品を紹介する販売会。長崎屋小樽店2階イベントスペースで10:30〜16:00に開催します。出店者と販売商品は来場者向けの公式案内をご確認ください。商品の購入は有料です。',
    source: '小樽商工会議所', organizer: '小樽商工会議所',
    url: 'https://otarucci.jp/%e4%bc%b4%e8%b5%b0%e5%9e%8b%e5%b0%8f%e8%a6%8f%e6%a8%a1%e4%ba%8b%e6%a5%ad%e8%80%85%e6%94%af%e6%8f%b4%e6%8e%a8%e9%80%b2%e4%ba%8b%e6%a5%ad%e3%83%bb%e5%89%b5%e6%a5%ad%e6%94%af%e6%8f%b4%e3%82%b5%e3%83%9d-3/',
    price: localized(['商品の購入は有料', 'Purchases charged separately', '購買商品須付費', '购买商品须付费', '상품 구매 유료']),
    reservation: localized(['来場者向け案内に予約についての記載はありません。問い合わせ：小樽商工会議所0134-22-1177。', 'The visitor notice does not specify booking requirements. Enquiries: Chamber of Commerce, 0134-22-1177.', '訪客公告未註明預約規定。洽詢：小樽商工會議所0134-22-1177。', '访客公告未注明预约要求。咨询：小樽商工会议所0134-22-1177。', '방문객 안내에는 예약 조건이 명시되어 있지 않습니다. 문의: 상공회의소 0134-22-1177.']),
    translations: tr(
      ['Second Otaru Local Business Support Market', '第2屆小樽在地商家應援市集', '第2届小樽本地商家支持市集', '제2회 오타루 지역 사업자 응원 판매회'],
      ['Discover shops and products from local businesses within five years of startup. Held 10:30 AM–4 PM JST at Nagasakiya Otaru, 2F event space. See the official visitor notice for vendors and products. Purchases are charged.', '介紹創業5年內在地商店與商品的市集，於長崎屋小樽店2樓活動區10:30–16:00（日本時間）舉行。攤商與商品請見官方訪客公告。購買商品須付費。', '介绍创业5年内本地商店与商品的市集，于长崎屋小樽店2楼活动区10:30–16:00（日本时间）举行。参展商与商品请见官方访客公告。购买商品须付费。', '창업 5년 이내 지역 상점과 상품을 소개하는 판매회. 나가사키야 오타루점 2층 행사 공간에서 10:30~16:00(일본 시간) 개최. 출점자·상품은 공식 방문객 안내를 확인하세요. 상품 구매는 유료입니다.'],
      ['Nagasakiya Otaru, 2F', '長崎屋小樽店2樓', '长崎屋小樽店2楼', '나가사키야 오타루점 2층']),
  }),
  event({
    id: 'otaru-jobnavi-expo-20270122', category: 'job', start: '2027-01-22', end: '2027-01-23',
    sourceCheckedAt: '2026-11-28', updatedAt: '2026-11-28',
    title: '合同企業説明会 小樽ジョブナビEXPO2027',
    time: '各日13:00〜16:00', startTime: '13:00', endTime: '16:00',
    timeTranslations: localized(['各日13:00〜16:00', '1–4 PM JST each day', '每日13:00–16:00（日本時間）', '每天13:00–16:00（日本时间）', '매일 13:00~16:00 (일본 시간)']),
    place: 'ウイングベイ小樽3番街2階', address: '北海道小樽市築港11-3', mapQuery: 'ウイングベイ小樽3番街',
    summary: '小樽市内での就職・転職を希望する方に向けた合同企業説明会。移住を伴う就職や2027年3月卒業予定の大学生も対象。求職者は参加無料、予約・履歴書不要、服装・入退場自由です。出展企業は追加募集中で、申込は2026年11月30日までです。',
    source: '小樽地域雇用創造協議会', organizer: '小樽地域雇用創造協議会', url: expoUrl,
    price: free, reservationRequired: false,
    reservation: localized(['求職者は事前申込不要。企業出展は追加募集中、2026年11月30日締切。', 'No advance registration for jobseekers. Additional exhibitor applications close November 30, 2026.', '求職者免預約；企業追加出展申請於2026年11月30日截止。', '求职者无需预约；企业追加参展申请于2026年11月30日截止。', '구직자는 사전 신청 불필요. 기업 추가 출전 신청은 2026년 11월 30일 마감.']),
    translations: tr(
      ['Otaru Job Navi EXPO 2027: Joint Employer Information Fair', '小樽Job Navi EXPO2027聯合企業說明會', '小樽Job Navi EXPO2027联合企业说明会', '오타루 Job Navi EXPO 2027 합동 기업 설명회'],
      ['Meet employers recruiting in Otaru, including opportunities for people moving to the area and students graduating in March 2027. Free for jobseekers; no booking or résumé needed, casual dress and flexible entry. Additional exhibitor applications close November 30, 2026.', '面向希望在小樽就業或轉職者，亦歡迎移居求職者及2027年3月畢業的大學生。求職者免費、免預約及履歷、服裝與進出自由。企業追加出展申請於2026年11月30日截止。', '面向希望在小樽就业或换工作的人，也欢迎移居求职者和2027年3月毕业的大学生。求职者免费、无需预约或简历、着装与进出自由。企业追加参展申请于2026年11月30日截止。', '오타루 취업·이직 희망자와 이주 취업 희망자, 2027년 3월 졸업 예정 대학생 등을 위한 기업 설명회. 구직자는 무료, 예약·이력서 불필요, 복장·출입 자유. 기업 추가 출전 신청은 2026년 11월 30일 마감.'],
      ['Wing Bay Otaru, Building 3, 2F', 'Wing Bay Otaru 3號館2樓', 'Wing Bay Otaru 3号馆2楼', '윙베이 오타루 3번관 2층']),
  }),
];
