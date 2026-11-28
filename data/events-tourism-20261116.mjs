// Official facility/organizer information checked on 2026-11-16. Dates are inclusive; all times are JST.
const langs = ['en', 'zh-Hant', 'zh-Hans', 'ko'];
const loc = (...values) => Object.fromEntries(['ja', ...langs].map((lang, i) => [lang, values[i]]));
const free = loc('無料', 'Free', '免費', '免费', '무료');
function event({ names, summaries, venues, times, ...item }) {
  return {
    category: 'event', end: item.start, sourceCheckedAt: '2026-11-16', updatedAt: '2026-11-16', ...item,
    ...(times ? { timeTranslations: loc(item.time, ...times) } : {}),
    translations: Object.fromEntries(langs.map((lang, i) => [lang, {
      name: names[i], summary: summaries[i], description: summaries[i], venueName: venues[i], time: times?.[i] || `${item.time} JST`,
    }])),
  };
}
const wing = {
  place: 'ウイングベイ小樽 1番街2階', mapQuery: 'ウイングベイ小樽 1番街', source: 'ウイングベイ小樽',
  venues: ['Wing Bay Otaru, Building 1, 2F', 'Wing Bay Otaru 1號館2樓', 'Wing Bay Otaru 1号馆2楼', '윙베이 오타루 1번관 2층'],
};
const yusen = {
  place: '旧日本郵船株式会社小樽支店', address: '北海道小樽市色内3丁目7-8', mapQuery: '旧日本郵船株式会社小樽支店', source: '旧日本郵船株式会社小樽支店',
  venues: ['Former Nippon Yusen Otaru Branch', '舊日本郵船株式會社小樽支店', '旧日本邮船株式会社小樽支店', '구 일본유센 주식회사 오타루 지점'],
};
const hall = {
  place: '小樽市民センター マリンホール', address: '北海道小樽市色内2丁目13-5', mapQuery: '小樽市民センター マリンホール', source: '小樽市民センター', url: 'https://www.otarushiminkaikan.jp/center/event/',
  venues: ['Otaru Civic Center, Marine Hall', '小樽市民中心 Marine Hall', '小樽市民中心 Marine Hall', '오타루 시민센터 마린홀'],
};

export default [
  event({
    ...wing, id: 'otaru-wakuwaku-market-20261102', title: '小樽わくわくマーケット（11月）', start: '2026-11-02', end: '2026-11-30',
    excludedDates: ['2026-11-07', '2026-11-08', '2026-11-13', '2026-11-14', '2026-11-15', '2026-11-21', '2026-11-22', '2026-11-23', '2026-11-28', '2026-11-29'],
    startTime: '10:00', endTime: '17:00', time: '10:00〜17:00（土日・11/13・11/23休み）',
    place: 'ウイングベイ小樽 1番街2階（ヴィレッジヴァンガード向かい）', organizer: '株式会社ベルコ小樽支社 ビーライフ代理店', price: free,
    summary: 'フリーマーケットと観葉植物の販売会。参加無料。土日、11月13日・23日は休みです。最終日は出店者の都合で早めに終了する場合があります。',
    url: 'https://wingbay-otaru.co.jp/wingbay-kawamura-1-2/',
    names: ['Otaru Wakuwaku Market — November', '小樽 Wakuwaku 市集（11月）', '小樽 Wakuwaku 市集（11月）', '오타루 와쿠와쿠 마켓 — 11월'],
    summaries: ['A flea market and houseplant sale opposite Village Vanguard. Free entry. Closed weekends, November 13 and 23. The final day may finish early.', '跳蚤市集與觀葉植物販售，位於 Village Vanguard 對面。免費入場；週末、11月13日及23日休息。最後一天可能提早結束。', '跳蚤市场与观叶植物销售，位于 Village Vanguard 对面。免费入场；周末、11月13日及23日休息。最后一天可能提前结束。', '빌리지 뱅가드 맞은편의 벼룩시장과 관엽식물 판매 행사. 입장 무료. 주말과 11월 13·23일은 휴무이며 마지막 날은 일찍 끝날 수 있습니다.'],
    times: ['10:00–17:00 JST; closed weekends and November 13/23', '10:00–17:00；週末及11月13、23日休息', '10:00–17:00；周末及11月13、23日休息', '10:00~17:00, 주말 및 11월 13·23일 휴무'],
  }),
  event({
    ...wing, id: 'otaru-simmons-sale-20261127', title: 'シモンズ 特別販売会', start: '2026-11-27', end: '2026-11-29', startTime: '10:00', endTime: '18:00', time: '10:00〜18:00',
    summary: 'ベッド、マットレス、枕などを紹介・販売する3日間の催し。購入時の支払いはクレジットカードのみで、現金は利用できません。',
    url: 'https://wingbay-otaru.co.jp/wingbay-tanaporn-1-2/', organizer: 'シモンズスリープショップ サッポロファクトリー店',
    names: ['Simmons Special Bedding Sale', 'Simmons 寢具特別展售會', 'Simmons 寝具特别展销会', '시몬스 침구 특별 판매회'],
    summaries: ['A three-day sale of beds, mattresses and pillows. Purchases are payable by credit card only; cash is not accepted.', '為期3天的床具、床墊與枕頭展售會。購物僅接受信用卡付款，不收現金。', '为期3天的床具、床垫与枕头展销会。购物仅接受信用卡付款，不收现金。', '침대·매트리스·베개 등을 판매하는 3일간의 행사입니다. 구매 시 신용카드만 사용할 수 있으며 현금은 받지 않습니다.'],
  }),
  event({
    ...yusen, id: 'otaru-yusen-santa-message-20261118', title: 'サンタクロースにメッセージを', start: '2026-11-18', end: '2026-12-25',
    excludedDates: ['2026-11-24', '2026-12-01', '2026-12-08', '2026-12-15', '2026-12-22'], time: '開館時間9:30〜17:00（火曜休館）',
    summary: '館内のクリスマスツリーに願いや感謝のメッセージを飾る企画。集まったメッセージは北海道広尾町のサンタランドへ届けられます。入館条件は公式案内をご確認ください。',
    url: 'https://kyu-nippon-yusen-otaru.jp/archives/event/%E3%80%9011%E6%9C%8818%E6%97%A5%EF%BC%88%E6%B0%B4%EF%BC%89%EF%BD%9E12%E6%9C%8825%E6%97%A5%EF%BC%88%E9%87%91%EF%BC%89-%E9%96%8B%E5%82%AC%E3%80%91%E3%82%B5%E3%83%B3%E3%82%BF%E3%82%AF%E3%83%AD%E3%83%BC',
    names: ['Messages to Santa Claus', '給聖誕老人的留言', '给圣诞老人的留言', '산타클로스에게 보내는 메시지'],
    summaries: ['Hang wishes or messages of thanks on the Christmas tree. The messages will be delivered to Santa Land in Hiroo, Hokkaido. Check official museum admission conditions.', '在聖誕樹掛上願望或感謝的留言，之後將送往北海道廣尾町 Santa Land。入館條件請查看官方公告。', '在圣诞树挂上愿望或感谢留言，之后将送往北海道广尾町 Santa Land。入馆条件请查看官方公告。', '크리스마스트리에 소원이나 감사의 메시지를 걸면 홋카이도 히로오초 산타랜드로 전달됩니다. 입장 조건은 공식 안내를 확인하세요.'],
    times: ['Museum hours 09:30–17:00 JST; closed Tuesdays', '開館09:30–17:00；週二休館', '开馆09:30–17:00；周二闭馆', '개관 09:30~17:00, 화요일 휴관'],
  }),
  event({
    ...yusen, id: 'otaru-yusen-christmas-jazz-20261220', title: 'Christmas JAZZ night in 旧日本郵船株式会社小樽支店', start: '2026-12-20', startTime: '19:00', doorsOpenTime: '18:00', time: '18:00開場／19:00開演（終演時刻未公表）',
    place: '旧日本郵船株式会社小樽支店 営業室', summary: '奥野義典氏らによるクリスマスのジャズ公演。定員80人、税込3,800円で1ドリンク付き。申込は12月19日12:00まで、当日払い。開演10分前までに受付が必要です。',
    url: 'https://kyu-nippon-yusen-otaru.jp/archives/event/%E3%80%9012%E6%9C%8820%E6%97%A5%EF%BC%88%E6%97%A5%EF%BC%89-%E9%96%8B%E5%82%AC%E3%80%91christmas-jazz-night', registrationUrl: 'https://form.run/@hibiya-ccBOn94FZ6UfwhmDa3LI',
    reservationRequired: true, reservationStatus: 'required',
    reservation: loc('12月19日12:00まで公式フォームで申込。定員80人', 'Book via the official form by December 19, noon JST; capacity 80', '12月19日12:00前透過官方表單報名，限80人', '12月19日12:00前通过官方表单报名，限80人', '12월 19일 정오까지 공식 양식으로 신청, 정원 80명'),
    price: loc('3,800円（税込・1ドリンク付き）', '¥3,800 including tax and one drink', '3,800日圓，含稅及1杯飲料', '3,800日元，含税及1杯饮料', '3,800엔, 세금·음료 1잔 포함'),
    names: ['Christmas JAZZ night at the Former Nippon Yusen Otaru Branch', '舊日本郵船小樽支店 Christmas JAZZ night', '旧日本邮船小樽支店 Christmas JAZZ night', '구 일본유센 오타루 지점 Christmas JAZZ night'],
    summaries: ['Christmas jazz featuring 奥野義典 and fellow musicians. Capacity 80. ¥3,800 including one drink; pay on arrival. Book by December 19, noon JST, and check in at least 10 minutes before the show.', '奥野義典等音樂人演出的聖誕爵士樂會。限80人，3,800日圓含1杯飲料，當日付款。12月19日12:00前報名，開演前10分鐘完成報到。', '奥野義典等音乐人演出的圣诞爵士音乐会。限80人，3,800日元含1杯饮料，当天付款。12月19日12:00前报名，开演前10分钟完成签到。', '奥野義典 등 음악가들의 크리스마스 재즈 공연. 정원 80명, 음료 1잔 포함 3,800엔, 당일 결제. 12월 19일 정오까지 신청하고 공연 10분 전까지 접수하세요.'],
    times: ['Doors 18:00; show 19:00 JST; finish time not announced', '18:00開場／19:00開演；結束時間未公布', '18:00入场／19:00开演；结束时间未公布', '18:00 입장, 19:00 공연 시작, 종료 시각 미발표'],
  }),
  event({
    id: 'otaru-mannaka-handmade-market-20261128', title: 'まんなか雑貨店', start: '2026-11-28', end: '2026-11-29', startTime: '11:00', endTime: '16:00', time: '11:00〜16:00',
    place: '裏小樽モンパルナス レンタルアートスペース', address: '北海道小樽市稲穂4丁目3-9', mapQuery: '裏小樽モンパルナス 小樽市稲穂4丁目3-9', price: free,
    source: '小樽観光協会（主催者チラシ）', organizer: 'まんなか雑貨店', url: 'https://www.uraotarumontparnasse.com/events#calendar-25f785df-33c1-48a0-b98f-6d3b1edd27be-event-556d60af-05b9-4302-a1bd-453f741bce23',
    summary: '小樽のハンドメイド作家が集まる2日間の雑貨市。暮らしに取り入れたい手作りの品々を紹介・販売します。入場無料です。',
    names: ['Mannaka Zakkaten Handmade Market', 'まんなか雑貨店 手作市集', 'まんなか雑貨店 手作市集', '만나카 잡화점 수공예 마켓'],
    venues: ['Ura-Otaru Montparnasse, rental art space', '裏小樽 Montparnasse 藝術空間', '裏小樽 Montparnasse 艺术空间', '우라오타루 몽파르나스 대여 미술공간'],
    summaries: ['A two-day market featuring handmade goods by Otaru makers. Browse and buy crafts for everyday life. Free entry.', '小樽手作創作者聚集的兩日市集，展示販售適合日常生活的手作雜貨。免費入場。', '小樽手作创作者聚集的两日市集，展示销售适合日常生活的手工杂货。免费入场。', '오타루 수공예 작가들의 생활 잡화를 만나고 구매할 수 있는 이틀간의 시장입니다. 입장 무료.'],
  }),
  event({
    id: 'otaru-school-culture-festival-20261206', title: '第2回 小樽スクール文化フェスティバル', start: '2026-12-06', startTime: '10:40', time: '10:40開会式（ネイチャーチャンバー）／12:00開始（ヲタル座）。終演時刻未公表',
    sourceCheckedAt: '2026-11-28', updatedAt: '2026-11-28',
    place: 'ウイングベイ小樽 5番街1階ネイチャーチャンバー・5番街3階ヲタル座', mapQuery: 'ウイングベイ小樽 ネイチャーチャンバー', source: 'ウイングベイ小樽（11月28日掲載の出演スケジュール）', organizer: '小樽みなとライオンズクラブ', url: 'https://wingbay-otaru.co.jp/wingbay-ishikawa-5/', price: free,
    sourceDocumentUrl: 'https://wingbay-otaru.co.jp/wp-content/uploads/2026/11/doc17440020261128110405.pdf',
    summary: '子どもたちの文化活動を紹介する無料の発表イベント。11月28日掲載の最新出演表では、1階は10:40開会式、3階ヲタル座は12:00開始。最終出演は16:50ですが、終演時刻は未公表です。出演者募集は終了しています。',
    names: ['2nd Otaru School Culture Festival', '第2屆小樽學校文化節', '第2届小樽学校文化节', '제2회 오타루 스쿨 문화 페스티벌'],
    venues: ['Wing Bay Otaru, 1F Nature Chamber and 3F Otaruza', 'Wing Bay Otaru 1樓 Nature Chamber、3樓ヲタル座', 'Wing Bay Otaru 1楼 Nature Chamber、3楼ヲタル座', '윙베이 오타루 1층 네이처 챔버·3층 오타루자'],
    summaries: ['A free showcase of children’s cultural activities. The latest timetable published November 28 lists the opening ceremony at 10:40 on 1F and the Otaruza programme from 12:00. The final act starts at 16:50; no finish time is published. Performer applications have closed.', '免費的兒童文化活動發表會。11月28日最新節目表列明1樓10:40開幕、3樓ヲタル座12:00開始。最後一組16:50登場，結束時間未公布。演出者報名已截止。', '免费的儿童文化活动发表会。11月28日最新节目表注明1楼10:40开幕、3楼ヲタル座12:00开始。最后一组16:50登场，结束时间未公布。演出者报名已截止。', '무료 어린이 문화활동 발표회. 11월 28일 최신 시간표에 따르면 1층 개회식은 10:40, 3층 오타루자 프로그램은 12:00 시작입니다. 마지막 출연은 16:50이며 종료 시각은 미발표. 출연 신청은 마감되었습니다.'],
    times: ['10:40 opening ceremony (Nature Chamber); Otaruza starts 12:00 JST; finish unpublished', '10:40開幕（Nature Chamber）／ヲタル座12:00開始；結束未公布', '10:40开幕（Nature Chamber）／ヲタル座12:00开始；结束未公布', '10:40 개회식(네이처 챔버), 오타루자 12:00 시작, 종료 미발표'],
  }),
  event({
    ...hall, id: 'otaru-the-quartet-showa-20261118', title: 'THEカルテット 懐かしの昭和歌謡コンサート', start: '2026-11-18', startTime: '13:00', time: '13:00開演（終演時刻未公表）',
    summary: 'THEカルテットとスペシャルゲスト沢田亜矢子による昭和歌謡コンサート。全席指定、前売3,000円・当日3,500円。チケットの最新販売状況は公式案内をご確認ください。',
    organizer: 'マイソングエンタテイメント', url: 'https://www.otarushiminkaikan.jp/center/news/detail/?id=3726',
    price: loc('前売3,000円・当日3,500円（全席指定）', 'Advance ¥3,000 / on the day ¥3,500; reserved seating', '預售3,000日圓／當日3,500日圓；對號座', '预售3,000日元／当天3,500日元；指定座位', '예매 3,000엔 / 당일 3,500엔, 전석 지정석'),
    names: ['THEカルテット: Nostalgic Showa Songs', 'THEカルテット 昭和懷舊歌謠音樂會', 'THEカルテット 昭和怀旧歌谣音乐会', 'THEカルテット 추억의 쇼와 가요 콘서트'],
    summaries: ['A concert of nostalgic Japanese Showa-era songs by THEカルテット, with guest 沢田亜矢子. Reserved seats: advance ¥3,000, on the day ¥3,500. Check current ticket availability.', 'THEカルテット與嘉賓沢田亜矢子演出日本昭和年代懷舊歌曲。全席對號，預售3,000日圓、當日3,500日圓。請確認最新售票狀況。', 'THEカルテット与嘉宾沢田亜矢子演出日本昭和年代怀旧歌曲。全席指定，预售3,000日元、当天3,500日元。请确认最新售票情况。', 'THEカルテット와 게스트 沢田亜矢子가 일본 쇼와 시대의 가요를 선보입니다. 전석 지정석, 예매 3,000엔·당일 3,500엔. 최신 판매 상황을 확인하세요.'],
    times: ['Starts 13:00 JST; finish time not announced', '13:00開演，結束時間未公布', '13:00开演，结束时间未公布', '13:00 공연 시작, 종료 시각 미발표'],
  }),
  event({
    ...hall, id: 'otaru-ouc-chamber-orchestra-20261121', title: '小樽商科大学室内管弦楽団 第54回定期演奏会', start: '2026-11-21', startTime: '17:00', endTime: '19:00', doorsOpenTime: '16:30', time: '16:30開場／17:00〜19:00',
    summary: '小樽商科大学室内管弦楽団による定期演奏会。前売・当日とも800円、未就学児無料です。', organizer: '小樽商科大学室内管弦楽団',
    price: loc('800円・未就学児無料', '¥800; preschool children free', '800日圓，學齡前兒童免費', '800日元，学龄前儿童免费', '800엔, 미취학 아동 무료'),
    names: ['Otaru University of Commerce Chamber Orchestra: 54th Concert', '小樽商科大學室內管弦樂團 第54屆定期演奏會', '小樽商科大学室内管弦乐团 第54届定期音乐会', '오타루 상과대학 실내관현악단 제54회 정기연주회'],
    summaries: ['The university chamber orchestra presents its 54th regular concert. Advance and same-day tickets are ¥800; preschool children enter free.', '小樽商科大學室內管弦樂團的第54屆定期演奏會。預售與當日票均為800日圓，學齡前兒童免費。', '小樽商科大学室内管弦乐团的第54届定期音乐会。预售与当日票均为800日元，学龄前儿童免费。', '오타루 상과대학 실내관현악단의 제54회 정기연주회. 예매·당일 모두 800엔이며 미취학 아동은 무료입니다.'],
    times: ['Doors 16:30; concert 17:00–19:00 JST', '16:30開場／17:00–19:00', '16:30入场／17:00–19:00', '16:30 입장, 17:00~19:00 공연'],
  }),
  event({
    ...hall, id: 'otaru-tiny-concert-20261122', title: 'タイニーコンサート', start: '2026-11-22', startTime: '13:30', time: '13:30開演（終演時刻未公表）', organizer: 'メゾメゾフォルテおんがく教室', price: free,
    summary: 'メゾメゾフォルテおんがく教室が開催するコンサート。小樽市民センターの公式案内では入場無料と案内されています。',
    names: ['Tiny Concert (タイニーコンサート)', 'Tiny Concert 音樂會', 'Tiny Concert 音乐会', '타이니 콘서트'],
    summaries: ['A concert organized by メゾメゾフォルテおんがく教室. The venue lists admission as free.', '由メゾメゾフォルテおんがく教室舉辦的音樂會。會場官方公告列明免費入場。', '由メゾメゾフォルテおんがく教室举办的音乐会。场馆官方公告注明免费入场。', 'メゾメゾフォルテおんがく教室가 주최하는 음악회. 공연장 공식 안내에 입장 무료로 기재되어 있습니다.'],
    times: ['Starts 13:30 JST; finish time not announced', '13:30開演，結束時間未公布', '13:30开演，结束时间未公布', '13:30 공연 시작, 종료 시각 미발표'],
  }),
  event({
    ...hall, id: 'otaru-year-thanks-concert-20261128', title: '今年も一年ありがとうコンサート2026', start: '2026-11-28', startTime: '13:30', time: '13:30開演（終演時刻未公表）', organizer: '今年も一年ありがとうコンサート2026実行委員会',
    summary: '小樽市民センターで開催する年末のコンサート。一般2,000円、当日2,500円、高校生以下無料。公演内容やチケットは実行委員会（090-8709-0647）へお問い合わせください。',
    price: loc('一般2,000円・当日2,500円／高校生以下無料', 'General ¥2,000 / on the day ¥2,500; high-school students and younger free', '一般2,000日圓／當日2,500日圓；高中生以下免費', '一般2,000日元／当天2,500日元；高中生及以下免费', '일반 2,000엔 / 당일 2,500엔, 고등학생 이하 무료'),
    names: ['Year-End Thank-You Concert 2026 (今年も一年ありがとう)', '今年も一年ありがとう 2026年末音樂會', '今年も一年ありがとう 2026年末音乐会', '올해도 고맙습니다 콘서트 2026'],
    summaries: ['A year-end concert at Marine Hall. General tickets ¥2,000; on the day ¥2,500. High-school students and younger free. Ask the organizer at 090-8709-0647 about programme and tickets.', 'Marine Hall 年末音樂會。一般票2,000日圓、當日2,500日圓，高中生以下免費。節目與門票請洽主辦方090-8709-0647。', 'Marine Hall 年末音乐会。一般票2,000日元、当天2,500日元，高中生及以下免费。节目与门票请咨询主办方090-8709-0647。', '마린홀의 연말 음악회. 일반 2,000엔, 당일 2,500엔이며 고등학생 이하는 무료입니다. 프로그램·티켓 문의: 090-8709-0647.'],
    times: ['Starts 13:30 JST; finish time not announced', '13:30開演，結束時間未公布', '13:30开演，结束时间未公布', '13:30 공연 시작, 종료 시각 미발표'],
  }),
  event({
    ...hall, id: 'otaru-ouc-plectrum-concert-20261213', title: '小樽商科大学プレクトラムアンサンブル 第57回定期演奏会', start: '2026-12-13', startTime: '14:00', time: '14:00開演（終演時刻未公表）', organizer: '小樽商科大学プレクトラムアンサンブル',
    summary: '小樽商科大学プレクトラムアンサンブルの定期演奏会。前売600円・当日700円。小学生以下および65歳以上は無料です。',
    price: loc('前売600円・当日700円／小学生以下・65歳以上無料', 'Advance ¥600 / on the day ¥700; elementary-school children and younger, and ages 65+, free', '預售600日圓／當日700日圓；小學生以下及65歲以上免費', '预售600日元／当天700日元；小学生及以下、65岁及以上免费', '예매 600엔 / 당일 700엔, 초등학생 이하·65세 이상 무료'),
    names: ['Otaru University of Commerce Plectrum Ensemble: 57th Concert', '小樽商科大學 Plectrum Ensemble 第57屆定期演奏會', '小樽商科大学 Plectrum Ensemble 第57届定期音乐会', '오타루 상과대학 플렉트럼 앙상블 제57회 정기연주회'],
    summaries: ['The university plectrum ensemble presents its 57th regular concert. Advance ¥600, on the day ¥700. Free for elementary-school children and younger, and people aged 65 or over.', '小樽商科大學 Plectrum Ensemble 的第57屆定期演奏會。預售600日圓、當日700日圓，小學生以下及65歲以上免費。', '小樽商科大学 Plectrum Ensemble 的第57届定期音乐会。预售600日元、当天700日元，小学生及以下、65岁及以上免费。', '오타루 상과대학 플렉트럼 앙상블의 제57회 정기연주회. 예매 600엔·당일 700엔이며 초등학생 이하와 65세 이상은 무료입니다.'],
    times: ['Starts 14:00 JST; finish time not announced', '14:00開演，結束時間未公布', '14:00开演，结束时间未公布', '14:00 공연 시작, 종료 시각 미발표'],
  }),
  event({
    id: 'otaru-patron-cocktail-tour-20261122', title: 'PATRON Cocktail Tour 2026', start: '2026-11-22', startTime: '17:30', endTime: '21:00', time: '17:30〜21:00（入退場自由）',
    place: 'オーセントホテル小樽 メインバー キャプテンズバー', address: '北海道小樽市稲穂2丁目15-1', mapQuery: 'オーセントホテル小樽', source: 'オーセントホテル小樽', organizer: 'オーセントホテル小樽', url: 'https://www.authent.co.jp/special-offers/post-6086/',
    summary: '7人のバーテンダーによるPATRONの特別カクテルとDJ TAMAの音楽を楽しむ催し。6,000円（税込・サービス料込み）でドリンク券4枚とフード券1枚付き。20歳未満は参加できません。予約は公式案内へ。',
    price: loc('6,000円（税込・サービス料込、ドリンク券4枚＋フード券1枚）', '¥6,000 incl. tax/service, four drink vouchers and one food ticket', '6,000日圓，含稅、服務費、4張飲料券與1張餐券', '6,000日元，含税、服务费、4张饮料券与1张餐券', '6,000엔, 세금·서비스료·음료권 4장·식사권 1장 포함'),
    audience: loc('20歳以上', 'Ages 20 and over', '20歲以上', '20岁及以上', '20세 이상'),
    names: ['PATRON Cocktail Tour 2026', 'PATRON Cocktail Tour 2026 雞尾酒之夜', 'PATRON Cocktail Tour 2026 鸡尾酒之夜', 'PATRON Cocktail Tour 2026 칵테일 행사'],
    venues: ["Authent Hotel Otaru, Captain’s Bar", '小樽 Authent Hotel Captain’s Bar', '小樽 Authent Hotel Captain’s Bar', '오센트 호텔 오타루 캡틴스 바'],
    summaries: ['Seven bartenders present PATRON cocktails with music by DJ TAMA. ¥6,000 includes tax, service, four drink vouchers and one food ticket. Ages 20 and over only. See the official booking details.', '7位調酒師呈獻PATRON雞尾酒，搭配DJ TAMA音樂。6,000日圓含稅、服務費、4張飲料券及1張餐券。限20歲以上；預約請看官方公告。', '7位调酒师呈献PATRON鸡尾酒，搭配DJ TAMA音乐。6,000日元含税、服务费、4张饮料券及1张餐券。限20岁及以上；预约请看官方公告。', '바텐더 7명의 PATRON 칵테일과 DJ TAMA의 음악을 즐기는 행사. 세금·서비스료·음료권 4장·식사권 1장 포함 6,000엔. 20세 이상만 참가 가능하며 예약은 공식 안내를 확인하세요.'],
    times: ['17:30–21:00 JST; come and go during the event', '17:30–21:00，活動期間可自由進出', '17:30–21:00，活动期间可自由进出', '17:30~21:00, 행사 중 자유롭게 입퇴장'],
  }),
];
