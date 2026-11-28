// Official December council timetable, visually verified 2026-11-28. Recess days are excluded.
const langs = ['ja', 'en', 'zh-Hant', 'zh-Hans', 'ko'];
const local = values => Object.fromEntries(langs.map((lang, i) => [lang, values[i]]));
const sessions = [
  ['02', '10:00', ['本会議・提案説明等', 'Plenary: presentation of proposals', '全體會議：議案說明等', '全体会议：议案说明等', '본회의: 의안 설명 등']],
  ['07', '13:00', ['本会議・会派代表質問', 'Plenary: questions from political groups', '全體會議：會派代表質詢', '全体会议：会派代表质询', '본회의: 회파 대표 질문']],
  ['08', '13:00', ['本会議・会派代表質問', 'Plenary: questions from political groups', '全體會議：會派代表質詢', '全体会议：会派代表质询', '본회의: 회파 대표 질문']],
  ['09', '13:00', ['本会議・一般質問', 'Plenary: general questions', '全體會議：一般質詢', '全体会议：一般质询', '본회의: 일반 질문']],
  ['10', '13:00', ['予算特別委員会・総括質疑', 'Special Budget Committee: general questions', '預算特別委員會：綜合質詢', '预算特别委员会：综合质询', '예산특별위원회: 총괄 질의']],
  ['11', '13:00', ['予算特別委員会・総括質疑', 'Special Budget Committee: general questions', '預算特別委員會：綜合質詢', '预算特别委员会：综合质询', '예산특별위원회: 총괄 질의']],
  ['14', '13:00', ['予算特別委員会・総括質疑', 'Special Budget Committee: general questions', '預算特別委員會：綜合質詢', '预算特别委员会：综合质询', '예산특별위원회: 총괄 질의']],
  ['15', '13:00', ['総務・経済常任委員会', 'General Affairs and Economic Affairs standing committees', '總務、經濟常設委員會', '总务、经济常设委员会', '총무·경제 상임위원회']],
  ['16', '13:00', ['厚生・建設常任委員会', 'Welfare and Construction standing committees', '厚生、建設常設委員會', '厚生、建设常设委员会', '후생·건설 상임위원회']],
  ['21', '13:00', ['本会議・討論・採決等', 'Plenary: debate and voting', '全體會議：討論、表決等', '全体会议：讨论、表决等', '본회의: 토론·표결 등']],
];
export default sessions.map(([day, startTime, subjects]) => {
  const start = `2026-12-${day}`;
  const names = [`小樽市議会 第4回定例会（${subjects[0]}）`, `Otaru City Council Fourth Regular Session: ${subjects[1]}`, `小樽市議會第4次定期會議：${subjects[2]}`, `小樽市议会第4次定期会议：${subjects[3]}`, `오타루시의회 제4회 정례회: ${subjects[4]}`];
  const summaries = [
    `令和8年第4回定例会の${subjects[0]}。${day === '02' ? '開会日は10:00から' : '原則13:00から'}。本会議・予算特別委員会・常任委員会はインターネット中継予定です。傍聴席に限りがあり、日程は変更される場合があります。`,
    `${subjects[1]} in the council’s fourth regular session of 2026. ${day === '02' ? 'Opening day starts at 10 AM' : 'Normally starts at 1 PM'} JST. Plenary, budget and standing committee meetings are scheduled for online broadcast. Public gallery capacity is limited; the timetable may change.`,
    `2026年第4次定期會議的${subjects[2]}。${day === '02' ? '開會日10:00開始' : '原則13:00開始'}（日本時間）。全體會議、預算及常設委員會預定網路直播。旁聽席有限，日程可能調整。`,
    `2026年第4次定期会议的${subjects[3]}。${day === '02' ? '开会日10:00开始' : '原则13:00开始'}（日本时间）。全体会议、预算及常设委员会预定网络直播。旁听席有限，日程可能调整。`,
    `2026년 제4회 정례회의 ${subjects[4]}입니다. ${day === '02' ? '개회일은 10:00 시작' : '원칙적으로 13:00 시작'}(일본 시간). 본회의·예산특별위원회·상임위원회는 인터넷 중계 예정입니다. 방청석이 제한되어 있으며 일정은 변경될 수 있습니다.`,
  ];
  const venues = ['小樽市議会（市役所・インターネット中継）', 'Otaru City Council, City Hall / online broadcast', '小樽市議會（市役所／網路直播）', '小樽市议会（市役所／网络直播）', '오타루시의회(시청·인터넷 중계)'];
  return {
    id:`otaru-council-${start.replaceAll('-', '')}`, title:names[0], category:'civic', start, end:start,
    startTime, time:day === '02' ? '10:00開議' : '原則13:00開議',
    timeTranslations:local(day === '02' ? ['10:00開議', 'Starts 10:00 AM JST', '10:00開始（日本時間）', '10:00开始（日本时间）', '10:00 시작(일본 시간)'] : ['原則13:00開議', 'Normally starts 1:00 PM JST', '原則13:00開始（日本時間）', '原则13:00开始（日本时间）', '원칙적으로 13:00 시작(일본 시간)']),
    place:venues[0], address:'北海道小樽市花園2丁目12番1号', mapQuery:'小樽市役所', summary:summaries[0],
    source:'小樽市議会', organizer:'小樽市議会', url:'https://www.city.otaru.lg.jp/docs/2020112500241/',
    reservation:local(['傍聴は入口で住所・氏名等を記入。席数による制限あり', 'Register your name and address at the public gallery entrance; capacity limits apply', '旁聽須於入口填寫姓名、地址等；席數有限', '旁听须在入口填写姓名、地址等；席数有限', '방청 입구에서 주소·성명 등을 기입. 좌석 제한 있음']),
    sourceCheckedAt:'2026-11-28', updatedAt:'2026-11-28',
    translations:Object.fromEntries(langs.slice(1).map((lang, i) => [lang, {name:names[i+1], summary:summaries[i+1], description:summaries[i+1], venueName:venues[i+1]}])),
  };
});
