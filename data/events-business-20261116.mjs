// Official organizer pages checked on 2026-11-16 (Asia/Tokyo).
// The URL slugs retain older dates; the current page body and organizer's
// November listing explicitly give November 21 and November 28 respectively.
const languages = ['ja', 'en', 'zh-Hant', 'zh-Hans', 'ko'];
const localized = values => Object.fromEntries(languages.map((lang, i) => [lang, values[i]]));
const free = localized(['無料', 'Free', '免費', '免费', '무료']);
const reservation = localized([
  '参加希望の方は会員または事務局（080-1870-5102）へご連絡ください。',
  'Contact a member or the office on 080-1870-5102 if you would like to attend.',
  '有意參加者請聯絡會員或事務局（080-1870-5102）。',
  '有意参加者请联系会员或事务局（080-1870-5102）。',
  '참가를 희망하면 회원 또는 사무국(080-1870-5102)에 연락하세요.',
]);
const venueNames = ['Art Hills Nozomi (アートヒルズ望海)', 'Art Hills Nozomi（アートヒルズ望海）', 'Art Hills Nozomi（アートヒルズ望海）', '아트힐스 노조미(アートヒルズ望海)'];
const data = [
  {
    start: '2026-11-21', number: 1185, speaker: '三浦哲哉',
    url: 'https://hokkaido-rinri.jp/event/morningseminar/11%e6%9c%8814%e6%97%a5%e5%9c%9f%e5%b0%8f%e6%a8%bd%e5%b8%82%e5%80%ab%e7%90%86%e6%b3%95%e4%ba%ba%e4%bc%9a%e7%b5%8c%e5%96%b6%e8%80%85%e3%83%a2%e3%83%bc%e3%83%8b%e3%83%b3%e3%82%b0%e3%82%bb%e3%83%9f/',
    summary: '第1185回。札幌西倫理法人会の医師・三浦哲哉氏が「男性を元気にするプロジェクト」をテーマに講話します。会員以外も無料で参加できます。参加希望の方は会員または事務局へご連絡ください。',
    summaries: [
      'Session 1185 features a talk by physician 三浦哲哉 of the Sapporo Nishi association on a project supporting men’s vitality. Non-members are welcome, free of charge. Contact a member or the office before attending.',
      '第1185次講座邀請札幌西倫理法人會的醫師三浦哲哉，以「讓男性充滿活力的計畫」為題分享。非會員亦可免費參加，請先聯絡會員或事務局。',
      '第1185次讲座邀请札幌西伦理法人会的医师三浦哲哉，以“让男性充满活力的计划”为题分享。非会员也可免费参加，请先联系会员或事务局。',
      '제1185회는 삿포로니시 윤리법인회 소속 의사 三浦哲哉가 남성의 활력을 주제로 강연합니다. 비회원도 무료로 참가할 수 있습니다. 참가 전 회원 또는 사무국에 연락하세요.',
    ],
  },
  {
    start: '2026-11-28', number: 1186, speaker: '塩澤孝',
    sourceCheckedAt: '2026-11-28',
    url: 'https://hokkaido-rinri.jp/event/morningseminar/11%e6%9c%8821%e6%97%a5%e5%9c%9f%e5%b0%8f%e6%a8%bd%e5%b8%82%e5%80%ab%e7%90%86%e6%b3%95%e4%ba%ba%e4%bc%9a%e7%b5%8c%e5%96%b6%e8%80%85%e3%83%a2%e3%83%bc%e3%83%8b%e3%83%b3%e3%82%b0%e3%82%bb%e3%83%9f/',
    summary: '第1186回。福島県倫理法人会副会長の塩澤孝氏が「朝起きは自分磨きのゴールデンタイム」をテーマに講話します。会員以外も無料で参加できます。参加希望の方は会員または事務局へご連絡ください。',
    summaries: [
      'Session 1186 features 塩澤孝, vice chair of the Fukushima association, discussing early mornings as a time for personal growth. Non-members are welcome, free of charge. Contact a member or the office before attending.',
      '第1186次講座邀請福島縣倫理法人會副會長塩澤孝，分享如何利用早晨提升自我。非會員亦可免費參加，請先聯絡會員或事務局。',
      '第1186次讲座邀请福岛县伦理法人会副会长塩澤孝，分享如何利用早晨提升自我。非会员也可免费参加，请先联系会员或事务局。',
      '제1186회는 후쿠시마현 윤리법인회 부회장 塩澤孝가 이른 아침을 자기 성장의 시간으로 활용하는 주제로 강연합니다. 비회원도 무료로 참가할 수 있습니다. 참가 전 회원 또는 사무국에 연락하세요.',
    ],
  },
];

export default data.map(item => ({
  id: `otaru-rinri-morning-seminar-${item.start.replaceAll('-', '')}`,
  title: `小樽市倫理法人会 第${item.number}回経営者モーニングセミナー（${item.speaker}氏）`,
  category: 'business', start: item.start, end: item.start,
  time: '6:30〜7:30', startTime: '06:30', endTime: '07:30',
  place: 'アートヒルズ望海（のぞみ）', address: '北海道小樽市桜3丁目20-2',
  mapQuery: 'アートヒルズ望海 北海道小樽市桜3丁目20-2',
  summary: item.summary, source: '北海道倫理法人会・小樽市倫理法人会', organizer: '小樽市倫理法人会',
  url: item.url, price: free, reservationRequired: true, reservationStatus: 'required', reservation,
  audience: localized(['会員・非会員', 'Members and non-members', '會員及非會員', '会员及非会员', '회원 및 비회원']),
  sourceCheckedAt: item.sourceCheckedAt || '2026-11-16', updatedAt: '2026-11-16',
  translations: Object.fromEntries(languages.slice(1).map((lang, i) => [lang, {
    name: [
      `Otaru Business Ethics Morning Seminar No. ${item.number} (${item.speaker})`,
      `小樽市倫理法人會第${item.number}次經營者晨間講座（${item.speaker}）`,
      `小樽市伦理法人会第${item.number}次经营者晨间讲座（${item.speaker}）`,
      `오타루시 윤리법인회 제${item.number}회 경영자 모닝 세미나 (${item.speaker})`,
    ][i],
    summary: item.summaries[i], description: item.summaries[i], venueName: venueNames[i],
  }])),
}));
