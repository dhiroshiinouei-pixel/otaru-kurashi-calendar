// Official organizer HTML and the rendered December Hello Work schedule checked 2026-11-28 (JST).
// Employers are grouped by explanation-session day, not individual job listings.
const langs = ['en', 'zh-Hant', 'zh-Hans', 'ko'];
const l = values => Object.fromEntries(['ja', ...langs].map((lang, i) => [lang, values[i]]));
const tr = (names, summaries, venues) => Object.fromEntries(langs.map((lang, i) => [lang, {
  name: names[i], summary: summaries[i], description: summaries[i], venueName: venues[i],
}]));
const free = l(['無料', 'Free', '免費', '免费', '무료']);
const noBooking = l(['予約不要', 'No reservation required', '無需預約', '无需预约', '예약 불필요']);
const event = item => ({end: item.start, sourceCheckedAt: '2026-11-28', updatedAt: '2026-11-28', ...item});
const hwUrl = 'https://jsite.mhlw.go.jp/hokkaido-hellowork/list/otaru/kyushokusha/setsumeikai.html';
const hwVenue = ['Hello Work Otaru, 2F meeting room', 'Hello Work小樽2樓會議室', 'Hello Work小樽2楼会议室', '헬로워크 오타루 2층 회의실'];
const hwPlace = {place:'ハローワーク小樽2階 会議室', address:'北海道小樽市色内1丁目10-15', mapQuery:'ハローワーク小樽 北海道小樽市色内1丁目10-15'};
const rinriUrl = 'https://hokkaido-rinri.jp/tankai/otaru/';
const rinriVenue = ['Art Hills Nozomi (アートヒルズ望海)', 'Art Hills Nozomi（アートヒルズ望海）', 'Art Hills Nozomi（アートヒルズ望海）', '아트힐스 노조미(アートヒルズ望海)'];
const topicNames = {
  '生き切る': ['Living Life to the Full', '活出完整人生', '活出完整人生', '충실하게 삶을 살아가기'],
  '事業承継と倫理': ['Business Succession and Ethics', '事業傳承與倫理', '企业传承与伦理', '사업 승계와 윤리'],
};
const rinriEvents = [
  ['2026-12-05',1187,'池上喜重子','生き切る','12月5日土小樽市倫理法人会経営者モーニングセミ'],
  ['2026-12-12',1188,'三品弘一','事業承継と倫理','12月12日土小樽市倫理法人会経営者モーニングセミ'],
  ['2026-12-19',1189,'伊藤俊郎',null,'12月19日土小樽市倫理法人会経営者モーニングセミ'],
  ['2026-12-26',1190,'石井秀幸',null,'12月26日土小樽市倫理法人会経営者モーニングセミ'],
];
export default [
  ...[
    ['2026-12-14','こだま交通・小樽育成院'],
    ['2026-12-15','後志報恩会 銀山学園・グループホーム花'],
    ['2026-12-16','昭和製器・ニチイケアセンター小樽'],
    ['2026-12-17','けあビジョンホーム小樽・北海道中央バス'],
    ['2026-12-18','マーチ・朝里中央病院ほか'],
  ].map(([start, employers]) => event({
    id: `hellowork-otaru-employer-session-${start.replaceAll('-','')}`, category:'job', start,
    title: `ハローワーク小樽 会社説明会（${employers}）`,
    time:'9:30〜11:30', startTime:'09:30', endTime:'11:30', ...hwPlace,
    summary:`${employers}の担当者に、求人内容や仕事内容を個別に質問・相談できます。予約不要、普段着で参加でき、子ども同伴も歓迎。求人は変更・取下げとなる場合があります。`,
    source:'北海道労働局 ハローワーク小樽', organizer:'ハローワーク小樽', url:hwUrl,
    reservationRequired:false, reservation:noBooking,
    translations:tr(
      [`Hello Work Otaru Employer Session (${employers})`,`Hello Work小樽企業說明會（${employers}）`,`Hello Work小樽企业说明会（${employers}）`,`헬로워크 오타루 기업 설명회 (${employers})`],
      ['Speak individually with the listed employers about vacancies and duties. No booking; casual clothes and children welcome. Vacancies may change or be withdrawn.','可與所列企業負責人個別洽談職缺與工作內容。無須預約、可穿便服，歡迎攜子參加。職缺可能變更或撤回。','可与所列企业负责人单独咨询职位和工作内容。无需预约、可穿便服，欢迎带孩子参加。职位可能变更或撤回。','표시된 기업 담당자에게 채용과 업무에 관해 개별 상담할 수 있습니다. 예약 없이 평상복으로 자녀와 함께 참가 가능. 채용 내용은 변경되거나 취소될 수 있습니다.'],hwVenue),
  })),
  event({
    id:'hellowork-toyoko-inn-20261203', category:'job', start:'2026-12-03',
    title:'東横INN小樽駅前 会社説明会', time:'9:30〜11:30頃', startTime:'09:30', ...hwPlace,
    timeTranslations:l(['9:30〜11:30頃','9:30 AM–about 11:30 AM JST','9:30–約11:30（日本時間）','9:30–约11:30（日本时间）','9:30~11:30경 (일본 시간)']),
    summary:'2027年3月開業予定の東横INN小樽駅前のオープニングスタッフ説明会。9:30から会社と求人の共通事項を説明し、10:30頃から希望者へ職種別に対応、11:30頃終了予定。面接会ではありません。無料・予約不要・服装自由。雇用保険受給中の方は求職活動実績になります。',
    source:'北海道労働局 ハローワーク小樽', organizer:'ハローワーク小樽',
    url:'https://jsite.mhlw.go.jp/hokkaido-hellowork/list/otaru/kyushokusha/toyokoinn.html',
    price:free, reservationRequired:false, reservation:noBooking,
    translations:tr(
      ['Toyoko INN Otaru Station Opening-Staff Information Session','東橫INN小樽站前開業員工說明會','东横INN小樽站前开业员工说明会','토요코인 오타루역 앞 오픈 직원 설명회'],
      ['Learn about opening-staff roles at the hotel planned for March 2027. General information starts at 9:30 AM, optional role-specific discussions around 10:30 AM, ending around 11:30 AM JST. Not an interview. Free, no booking, casual dress. Counts as job-search activity for unemployment-benefit recipients.','介紹預定2027年3月開業飯店的職缺。9:30起說明公司與共同事項，約10:30起為有意者按職種解答，約11:30結束（日本時間）。非面試會。免費、無須預約、服裝自由；領取失業給付者可列為求職活動紀錄。','介绍预定2027年3月开业酒店的职位。9:30起说明公司与共同事项，约10:30起为有意者按岗位解答，约11:30结束（日本时间）。非面试会。免费、无需预约、着装自由；领取失业补助者可计入求职活动记录。','2027년 3월 개업 예정 호텔의 오픈 직원 채용 설명회. 9:30 회사·채용 공통 안내, 10:30경 희망자 대상 직종별 상담, 11:30경 종료 예정(일본 시간). 면접이 아닙니다. 무료·예약 불필요·복장 자유. 실업급여 수급자는 구직활동 실적으로 인정됩니다.'],hwVenue),
  }),
  event({
    id:'otaru-business-succession-consultation-20261218', category:'business', start:'2026-12-18',
    title:'事業承継・事業引継ぎ支援に係る個別相談会',
    time:'10:00〜11:00／13:30〜14:30／15:30〜16:30',
    timeTranslations:l(['10:00〜11:00／13:30〜14:30／15:30〜16:30（各回予約制）','Appointment slots: 10–11 AM / 1:30–2:30 PM / 3:30–4:30 PM JST','預約時段：10:00–11:00／13:30–14:30／15:30–16:30（日本時間）','预约时段：10:00–11:00／13:30–14:30／15:30–16:30（日本时间）','예약 시간: 10:00~11:00 / 13:30~14:30 / 15:30~16:30 (일본 시간)']),
    place:'小樽商工会議所（小樽経済センター）', address:'北海道小樽市稲穂2丁目22-1', mapQuery:'小樽商工会議所 小樽経済センター',
    summary:'事業承継・事業引継ぎについて相談できる無料の個別相談会。予約枠は10:00〜11:00、13:30〜14:30、15:30〜16:30。各回約1時間、完全予約制。申込締切は12月11日です。',
    source:'小樽商工会議所', organizer:'小樽商工会議所',
    url:'https://otarucci.jp/%e4%ba%8b%e6%a5%ad%e6%89%bf%e7%b6%99%e3%83%bb%e4%ba%8b%e6%a5%ad%e5%bc%95%e7%b6%99%e3%81%8e%e6%94%af%e6%8f%b4%e3%81%ab%e4%bf%82%e3%82%8b%e5%80%8b%e5%88%a5%e7%9b%b8%e8%ab%87%e4%bc%9a%ef%bc%88-15/',
    price:free, reservationRequired:true, reservationStatus:'required',
    reservation:l(['12月11日までに申込。完全予約制。小樽商工会議所0134-22-1177へ確認。','Apply by December 11. Appointment required; contact the Chamber on 0134-22-1177.','12月11日前報名，完全預約制。請洽小樽商工會議所0134-22-1177。','12月11日前报名，须预约。请咨询小樽商工会议所0134-22-1177。','12월 11일까지 신청. 완전 예약제. 상공회의소 0134-22-1177에 문의하세요.']),
    translations:tr(
      ['Business Succession and Transfer Consultation','事業承接與移轉個別諮詢','企业传承与转让个别咨询','사업 승계·양도 개별 상담'],
      ['Free individual advice on business succession and transfer. Appointment slots: 10–11 AM, 1:30–2:30 PM and 3:30–4:30 PM JST, about one hour each. Apply by December 11.','事業承接與移轉免費個別諮詢。預約時段為10:00–11:00、13:30–14:30、15:30–16:30（日本時間），每次約1小時。12月11日報名截止。','企业传承与转让免费个别咨询。预约时段为10:00–11:00、13:30–14:30、15:30–16:30（日本时间），每次约1小时。12月11日报名截止。','사업 승계·양도 무료 개별 상담. 예약 시간은 10:00~11:00, 13:30~14:30, 15:30~16:30(일본 시간)이며 회당 약 1시간입니다. 12월 11일 신청 마감.'],
      ['Otaru Chamber of Commerce, Otaru Economic Center','小樽商工會議所（小樽經濟中心）','小樽商工会议所（小樽经济中心）','오타루 상공회의소(오타루 경제센터)']),
  }),
  ...rinriEvents.map(([start,number,speaker,topic,slug])=>event({
    id:`otaru-rinri-morning-seminar-${start.replaceAll('-','')}`, category:'business', start,
    title:`小樽市倫理法人会 第${number}回経営者モーニングセミナー（${speaker}氏）`,
    time:'6:30〜7:30', startTime:'06:30', endTime:'07:30',
    place:'アートヒルズ望海（のぞみ）', address:'北海道小樽市桜3丁目20-2', mapQuery:'アートヒルズ望海 北海道小樽市桜3丁目20-2',
    summary:`第${number}回。講師は${speaker}氏。${topic ? `テーマは「${topic}」。` : 'テーマは公式発表をご確認ください。'}経営者の学びと交流の場です。会員以外も無料で参加できます。参加希望の方は会員または事務局（080-1870-5102）へご連絡ください。`,
    source:'北海道倫理法人会・小樽市倫理法人会', organizer:'小樽市倫理法人会',
    url:`https://hokkaido-rinri.jp/event/morningseminar/${encodeURIComponent(slug)}/`,
    price:free, reservationRequired:true, reservationStatus:'required',
    reservation:l(['参加希望の方は会員または事務局（080-1870-5102）へご連絡ください。','Contact a member or the office on 080-1870-5102 before attending.','參加前請聯絡會員或事務局080-1870-5102。','参加前请联系会员或事务局080-1870-5102。','참가 전 회원 또는 사무국 080-1870-5102에 연락하세요.']),
    audience:l(['経営者等・会員および非会員','Businesspeople, members and non-members','經營者等、會員及非會員','经营者等、会员及非会员','경영자 등 회원 및 비회원']),
    translations:tr(
      [`Otaru Business Ethics Morning Seminar No. ${number} (${speaker})`,`小樽市倫理法人會第${number}次經營者晨間講座（${speaker}）`,`小樽市伦理法人会第${number}次经营者晨间讲座（${speaker}）`,`오타루시 윤리법인회 제${number}회 경영자 모닝 세미나 (${speaker})`],
      [`Session ${number}, with speaker ${speaker}. ${topic ? `Topic: “${topicNames[topic][0]}”. ` : 'Check the organizer for the talk topic. '}A learning and networking session for businesspeople. Non-members are welcome free of charge. Contact a member or the office on 080-1870-5102 before attending.`,`第${number}次講座，講師為${speaker}。${topic ? `主題：「${topicNames[topic][1]}」。` : '主題請見官方公布。'}為經營者等提供學習與交流。非會員亦可免費參加，請先聯絡會員或事務局080-1870-5102。`,`第${number}次讲座，讲师为${speaker}。${topic ? `主题：“${topicNames[topic][2]}”。` : '主题请见官方公布。'}为经营者等提供学习与交流。非会员也可免费参加，请先联系会员或事务局080-1870-5102。`,`제${number}회, 강사 ${speaker}.${topic ? ` 주제: 「${topicNames[topic][3]}」.` : ' 주제는 공식 안내를 확인하세요.'} 경영자 등의 학습·교류 모임입니다. 비회원도 무료로 참가 가능. 참가 전 회원 또는 사무국 080-1870-5102에 연락하세요.`],rinriVenue),
  })),
  event({
    id:'otaru-doyu-newyear-20270119', category:'business', start:'2027-01-19',
    title:'しりべし・小樽支部 2027新年交礼会・新春講演会',
    time:'18:00〜20:45', startTime:'18:00', endTime:'20:45', place:'ニュー三幸', mapQuery:'ニュー三幸 小樽',
    summary:'北海道中小企業家同友会しりべし・小樽支部の新年交礼会。立石克昭氏（タテイシ広美社会長）が「ピンチこそ最大のチャンス」をテーマに講演し、その後に懇親会を行います。新春講演会3,000円、懇親会6,000円。会員向けMyDoyu、FAXまたはメールで申込。非会員の参加条件は主催者へご確認ください。',
    source:'北海道中小企業家同友会 しりべし・小樽支部', organizer:'北海道中小企業家同友会 しりべし・小樽支部',
    url:'https://doyuotaru.jp/2026/11/26/%e3%81%97%e3%82%8a%e3%81%b9%e3%81%97%e3%83%bb%e5%b0%8f%e6%a8%bd%e6%94%af%e9%83%a8%e3%80%802027%e6%96%b0%e5%b9%b4%e4%ba%a4%e7%a4%bc%e4%bc%9a%e3%81%ae%e3%81%94%e6%a1%88%e5%86%85/',
    price:l(['新春講演会3,000円／懇親会6,000円','Lecture ¥3,000 / social gathering ¥6,000','新春講座3,000日圓／交流餐會6,000日圓','新春讲座3,000日元／交流餐会6,000日元','신춘 강연 3,000엔 / 교류회 6,000엔']),
    reservationRequired:true, reservationStatus:'required',
    reservation:l(['MyDoyu、FAX0134-25-0765、メールotaru@hokkaido.doyu.jpで申込。非会員の参加条件は主催者へ確認。','Apply via MyDoyu, fax 0134-25-0765 or email otaru@hokkaido.doyu.jp. Non-members should confirm eligibility with the organizer.','透過MyDoyu、傳真0134-25-0765或電郵otaru@hokkaido.doyu.jp報名。非會員請先確認參加條件。','通过MyDoyu、传真0134-25-0765或电邮otaru@hokkaido.doyu.jp报名。非会员请先确认参加条件。','MyDoyu, 팩스 0134-25-0765 또는 이메일 otaru@hokkaido.doyu.jp로 신청. 비회원은 주최 측에 참가 조건을 확인하세요.']),
    audience:l(['同友会会員等（非会員の参加条件は主催者へ確認）','Doyu members; non-members should check eligibility','同友會會員等；非會員請確認參加條件','同友会会员等；非会员请确认参加条件','동우회 회원 등, 비회원은 참가 조건 확인']),
    translations:tr(
      ['Shiribeshi–Otaru Doyu 2027 New Year Lecture and Gathering','後志・小樽同友會2027新年講座與交流會','后志・小樽同友会2027新年讲座与交流会','시리베시·오타루 동우회 2027 신년 강연·교류회'],
      ['The business association’s New Year event features a talk by Tateishi Koubi chairman 立石克昭 on turning crises into opportunities, followed by a social gathering. Lecture ¥3,000; social gathering ¥6,000. Apply via MyDoyu, fax or email. Non-members should confirm eligibility with the organizer.','企業家同友會的新年活動。タテイシ広美社會長立石克昭分享如何將危機化為機會，之後舉行交流餐會。講座3,000日圓、餐會6,000日圓。透過MyDoyu、傳真或電郵報名，非會員請先確認資格。','企业家同友会的新年活动。タテイシ広美社会长立石克昭分享如何将危机化为机遇，之后举行交流餐会。讲座3,000日元、餐会6,000日元。通过MyDoyu、传真或电邮报名，非会员请先确认资格。','기업가 동우회 신년 행사. 타테이시 코비샤 회장 立石克昭가 위기를 기회로 바꾸는 경영에 관해 강연한 후 교류회를 엽니다. 강연 3,000엔, 교류회 6,000엔. MyDoyu·팩스·이메일로 신청하며 비회원은 참가 조건을 확인하세요.'],
      ['New Sankou, Otaru','小樽ニュー三幸','小樽ニュー三幸','오타루 뉴 산코']),
  }),
];
