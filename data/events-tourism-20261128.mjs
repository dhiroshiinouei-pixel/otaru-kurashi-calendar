// Official sources checked 2026-11-28. Dates inclusive, times JST; unknown details are not inferred.
const langs = ['en', 'zh-Hant', 'zh-Hans', 'ko'];
const loc = (...values) => Object.fromEntries(['ja', ...langs].map((lang, i) => [lang, values[i]]));
const free = loc('無料', 'Free', '免費', '免费', '무료');
const admission = loc('入館料のみ', 'Museum admission only', '僅需入館費', '仅需入馆费', '입관료만 필요');
function event({ names, summaries, venues, times, ...item }) {
  return { category: 'event', end: item.start, sourceCheckedAt: '2026-11-28', updatedAt: '2026-11-28', ...item,
    timeTranslations: loc(item.time, ...times),
    translations: Object.fromEntries(langs.map((lang, i) => [lang, { name: names[i], summary: summaries[i], description: summaries[i], venueName: venues[i], time: times[i] }])),
  };
}
const yusen = {
  place: '旧日本郵船株式会社小樽支店', address: '北海道小樽市色内3丁目7-8', mapQuery: '旧日本郵船株式会社小樽支店', source: '旧日本郵船株式会社小樽支店',
  venues: ['Former Nippon Yusen Otaru Branch', '舊日本郵船小樽支店', '旧日本邮船小樽支店', '구 일본유센 오타루 지점'],
};
const marine = {
  place: '小樽市民センター マリンホール', address: '北海道小樽市色内2丁目13-5', mapQuery: '小樽市民センター マリンホール', source: '小樽市民センター', url: 'https://www.otarushiminkaikan.jp/center/event/',
  venues: ['Otaru Civic Center, Marine Hall', '小樽市民中心 Marine Hall', '小樽市民中心 Marine Hall', '오타루 시민센터 마린홀'],
};
const mont = {
  place: '裏小樽モンパルナス レンタルアートスペース', address: '北海道小樽市稲穂4丁目3-9', mapQuery: '裏小樽モンパルナス', source: '裏小樽モンパルナス',
  venues: ['Ura-Otaru Montparnasse, rental art space', '裏小樽 Montparnasse 藝術空間', '裏小樽 Montparnasse 艺术空间', '우라오타루 몽파르나스 대여 미술공간'],
};
export default [
  event({
    id: 'otaru-bine-wine-carnival-20261203', title: '小樽バイン・ワインカーニバル', start: '2026-12-03', startTime: '15:00', endTime: '21:00', time: '15:00〜21:00（ラストオーダー20:30）',
    place: 'ワイン＆カフェレストラン 小樽バイン本店', address: '北海道小樽市色内1丁目8-6', mapQuery: '小樽バイン', source: '小樽バイン', url: 'https://www.otarubine.chuo-bus.co.jp/event/3380/',
    summary: '11種類のワイン90分飲み放題とおつまみを楽しむ立食イベント。開催日は12月3日に変更済み。当日3,000円、前売2,500円、15:00〜16:30入店のアーリータイム券2,000円。前売券は本店のみで販売。通常メニューの提供はありません。',
    price: loc('当日3,000円・前売2,500円・アーリータイム2,000円', 'Same-day ¥3,000 / advance ¥2,500 / early entry ¥2,000', '當日3,000日圓／預售2,500日圓／提早入場2,000日圓', '当天3,000日元／预售2,500日元／提前入场2,000日元', '당일 3,000엔 / 예매 2,500엔 / 얼리타임 2,000엔'),
    names: ['Otaru Bine Wine Carnival', '小樽 Bine 葡萄酒嘉年華', '小樽 Bine 葡萄酒嘉年华', '오타루 바인 와인 카니발'],
    venues: ['Otaru Bine main restaurant', '小樽 Bine 本店', '小樽 Bine 本店', '오타루 바인 본점'],
    summaries: ['A standing wine event with 90-minute free-flow wine and snacks. Rescheduled to December 3. Same-day ¥3,000, advance ¥2,500; ¥2,000 early entry is for arrival 15:00–16:30. Advance tickets sold only at the restaurant. Regular menu unavailable.', '立食葡萄酒活動，含90分鐘暢飲及小食。日期已改為12月3日。當日3,000、預售2,500日圓；15:00–16:30入店的提早票2,000日圓。預售僅在本店；不供應一般菜單。', '立食葡萄酒活动，含90分钟畅饮及小食。日期已改为12月3日。当天3,000、预售2,500日元；15:00–16:30入店的提前票2,000日元。预售仅在本店；不供应常规菜单。', '와인 90분 무제한과 간식이 포함된 입식 행사. 12월 3일로 일정 변경. 당일 3,000엔·예매 2,500엔, 15:00~16:30 입장 얼리타임 2,000엔. 예매권은 본점에서만 판매하며 일반 메뉴는 제공하지 않습니다.'],
    times: ['15:00–21:00 JST; last order 20:30', '15:00–21:00；最後點餐20:30', '15:00–21:00；最后点餐20:30', '15:00~21:00, 주문 마감 20:30'],
  }),
  event({
    id: 'otaru-wingbay-christmas-concert-20261205', title: '小樽クリスマスコンサート in ウイングベイ小樽', start: '2026-12-05', startTime: '13:00', endTime: '14:00', time: '13:00〜14:00', price: free,
    place: 'ウイングベイ小樽 5番街1階ネイチャーチャンバー', mapQuery: 'ウイングベイ小樽 ネイチャーチャンバー', source: 'ウイングベイ小樽', url: 'https://wingbay-otaru.co.jp/wingbay-ishikawa-4-2/',
    summary: '陸上自衛隊第11音楽隊と北翔大学教育学科音楽コースによるクリスマスコンサート。入場無料です。',
    names: ['Otaru Christmas Concert at Wing Bay Otaru', 'Wing Bay Otaru 小樽聖誕音樂會', 'Wing Bay Otaru 小樽圣诞音乐会', '윙베이 오타루 크리스마스 콘서트'],
    venues: ['Wing Bay Otaru, Building 5, 1F Nature Chamber', 'Wing Bay Otaru 5號館1樓 Nature Chamber', 'Wing Bay Otaru 5号馆1楼 Nature Chamber', '윙베이 오타루 5번관 1층 네이처 챔버'],
    summaries: ['Free Christmas concert by the JGSDF 11th Band and Hokushō University’s music course.', '陸上自衛隊第11音樂隊與北翔大學音樂課程的免費聖誕音樂會。', '陆上自卫队第11音乐队与北翔大学音乐课程的免费圣诞音乐会。', '육상자위대 제11음악대와 호쿠쇼대학 음악코스의 무료 크리스마스 음악회.'],
    times: ['13:00–14:00 JST', '13:00–14:00', '13:00–14:00', '13:00~14:00'],
  }),
  event({
    ...mont, id: 'otaru-letsgo-art-music-20261205', title: 'LET’S GO! 音楽とアート祭', start: '2026-12-05', startTime: '11:00', endTime: '21:00', time: '11:00〜21:00', price: free,
    url: 'https://www.uraotarumontparnasse.com/events#calendar-25f785df-33c1-48a0-b98f-6d3b1edd27be-event-9dfa3847-5dc4-4c4c-b155-bf399b241470',
    summary: 'アート展とエントリー制の音楽ライブを組み合わせたリリィプロデュースのイベント。入場無料。出演参加の希望や問い合わせは公式案内のInstagramへ。',
    names: ['LET’S GO! Music and Art Festival', 'LET’S GO! 音樂與藝術祭', 'LET’S GO! 音乐与艺术节', 'LET’S GO! 음악과 예술 축제'],
    summaries: ['Lily-produced art exhibition and music live event. Admission free; performers enter in advance. Contact the Instagram listed in the official notice for participation.', 'Lily策劃的藝術展與報名制音樂演出。免費入場；希望參演者請聯絡官方公告的Instagram。', 'Lily策划的艺术展与报名制音乐演出。免费入场；希望参演者请联系官方公告的Instagram。', '릴리 기획의 미술전과 사전 참가 신청형 라이브. 입장 무료이며 출연 문의는 공식 안내의 Instagram으로 연락하세요.'],
    times: ['11:00–21:00 JST', '11:00–21:00', '11:00–21:00', '11:00~21:00'],
  }),
  event({
    ...mont, id: 'otaru-happy-marche-20261212', title: '冬のHAPPY MARCHE', start: '2026-12-12', startTime: '11:00', endTime: '16:00', time: 'マルシェ11:00〜16:00／ランチ出店12:00〜15:00',
    url: 'https://www.uraotarumontparnasse.com/events#calendar-25f785df-33c1-48a0-b98f-6d3b1edd27be-event-bc09c29e-2882-47a8-957a-09dcdef0582c',
    summary: 'パン・焼き菓子、ハンドメイド服・革小物、昆布、自然栽培野菜などの出店が集まる冬のマルシェ。レンタルカフェGCGBではBarilottoが12:00〜15:00にランチ出店します。',
    names: ['Winter HAPPY MARCHE', '冬季 HAPPY MARCHE 市集', '冬季 HAPPY MARCHE 市集', '겨울 HAPPY MARCHE'],
    summaries: ['Winter market with bread, sweets, handmade clothing and leather goods, kelp and naturally grown vegetables. Barilotto serves lunch at rental café GCGB from 12:00 to 15:00.', '販售麵包、甜點、手作服飾、皮件、昆布與自然栽培蔬菜的冬季市集。GCGB咖啡空間由Barilotto於12:00–15:00供應午餐。', '销售面包、甜点、手作服饰、皮具、昆布与自然种植蔬菜的冬季市集。GCGB咖啡空间由Barilotto于12:00–15:00供应午餐。', '빵·과자·수제 의류·가죽 소품·다시마·자연재배 채소 등을 판매하는 겨울 마켓. GCGB에서 Barilotto가 12:00~15:00 점심을 제공합니다.'],
    times: ['Market 11:00–16:00; lunch 12:00–15:00 JST', '市集11:00–16:00／午餐12:00–15:00', '市集11:00–16:00／午餐12:00–15:00', '마켓 11:00~16:00, 점심 12:00~15:00'],
  }),
  event({
    ...yusen, id: 'otaru-yusen-curator-tour-20261213', title: '旧日本郵船小樽支店 岩佐香菜子氏による解説会', start: '2026-12-13', startTime: '13:00', endTime: '13:45', time: '13:00〜13:45', price: admission,
    url: 'https://kyu-nippon-yusen-otaru.jp/archives/event/%e3%80%9012%e6%9c%8813%e6%97%a5%ef%bc%88%e6%97%a5%ef%bc%89%e9%96%8b%e5%82%ac%e3%80%91%e5%b0%8f%e6%a8%bd%e5%b8%82%e7%b7%8f%e5%90%88%e5%8d%9a%e7%89%a9%e9%a4%a8-%e5%ad%a6%e8%8a%b8%e5%93%a1%ef%bc%88',
    summary: '建築史の学芸員・岩佐香菜子氏が建物の歴史や見どころを紹介。定員20人、予約不要、参加費は入館料のみです。',
    names: ['Former Nippon Yusen Branch: curator’s architecture tour', '舊日本郵船小樽支店 建築導覽', '旧日本邮船小樽支店 建筑导览', '구 일본유센 오타루 지점 학예사 건축 해설'],
    summaries: ['Architectural historian and curator 岩佐香菜子 introduces the building’s history and highlights. Capacity 20; no reservation. Museum admission only.', '建築史學藝員岩佐香菜子介紹建築歷史與看點。限20人、無需預約，僅需入館費。', '建筑史学艺员岩佐香菜子介绍建筑历史与看点。限20人、无需预约，仅需入馆费。', '건축사 학예사 岩佐香菜子가 건물의 역사와 볼거리를 소개합니다. 정원 20명, 예약 불필요, 입관료만 필요.'],
    times: ['13:00–13:45 JST', '13:00–13:45', '13:00–13:45', '13:00~13:45'],
  }),
  event({
    ...yusen, id: 'otaru-yusen-foil-workshop-20261213', title: '旧日本郵船小樽支店 金唐革紙箔押し体験会', start: '2026-12-13', startTime: '14:00', endTime: '15:30', time: '14:00〜15:30', price: admission,
    url: 'https://kyu-nippon-yusen-otaru.jp/archives/event/%e3%80%9012%e6%9c%8813%e6%97%a5%ef%bc%88%e6%97%a5%ef%bc%89%e9%96%8b%e5%82%ac%e3%80%91%e9%87%91%e5%94%90%e9%9d%a9%e7%b4%99%e7%ae%94%e6%8a%bc%e3%81%97%e4%bd%93%e9%a8%93%e4%bc%9a',
    summary: '金唐革紙の版木を使った箔押し体験。どなたでも参加でき、予約不要。参加費は入館料のみです。',
    names: ['Kinkarakami foil-stamping workshop — December', '金唐革紙箔押體驗（12月）', '金唐革纸箔押体验（12月）', '금당혁지 금박 체험 — 12월'],
    summaries: ['Try foil stamping with a kinkarakami printing block. Open to everyone; no reservation. Museum admission only.', '使用金唐革紙版木體驗箔押。任何人皆可參加，無需預約，僅需入館費。', '使用金唐革纸版木体验金箔压印。任何人均可参加，无需预约，仅需入馆费。', '금당혁지 판목을 이용한 금박 체험. 누구나 참가 가능하며 예약 불필요, 입관료만 필요합니다.'],
    times: ['14:00–15:30 JST', '14:00–15:30', '14:00–15:30', '14:00~15:30'],
  }),
  event({
    ...yusen, id: 'otaru-yusen-dimple-workshop-20261220', title: '旧日本郵船小樽支店 ディンプルアート ワークショップ', start: '2026-12-20', startTime: '13:00', endTime: '15:00', time: '13:00〜15:00', place: '旧日本郵船株式会社小樽支店 2階食堂',
    url: 'https://kyu-nippon-yusen-otaru.jp/archives/event/%e3%80%9012%e6%9c%8820%e6%97%a5%ef%bc%88%e6%97%a5%ef%bc%89-%e9%96%8b%e5%82%ac%e3%80%91%e3%83%87%e3%82%a3%e3%83%b3%e3%83%97%e3%83%ab%e3%82%a2%e3%83%bc%e3%83%88-%e3%83%af%e3%83%bc%e3%82%af%e3%82%b7',
    summary: '「ねこ」または「シマエナガ」のランタンを、100色以上のリサイクルインクで彩る体験。1作品2,700円＋入館料。完全予約制で8組、1組1〜2人。問い合わせはInstagram @mocomoco_keyへ。',
    reservationRequired: true, reservationStatus: 'required',
    reservation: loc('完全予約制・8組（1組1〜2人）。Instagram @mocomoco_keyへ問い合わせ', 'Reservation required; 8 groups, 1–2 people each. Contact Instagram @mocomoco_key', '須預約；8組，每組1–2人。洽Instagram @mocomoco_key', '须预约；8组，每组1–2人。联系Instagram @mocomoco_key', '완전 예약제, 8팀(팀당 1~2명). Instagram @mocomoco_key 문의'),
    price: loc('1作品2,700円＋入館料', '¥2,700 per work plus museum admission', '每件2,700日圓，另付入館費', '每件2,700日元，另付入馆费', '작품당 2,700엔 + 입관료'),
    names: ['Dimple Art Lantern Workshop', 'Dimple Art 燈籠工作坊', 'Dimple Art 灯笼工作坊', '딤플아트 랜턴 워크숍'],
    summaries: ['Colour a cat or long-tailed tit lantern with recycled inks. ¥2,700 per work plus museum admission. Reservation required: 8 groups of 1–2 people. Enquiries: Instagram @mocomoco_key.', '以再生墨水彩繪貓咪或銀喉長尾山雀燈籠。每件2,700日圓另付入館費。完全預約制，8組、每組1–2人。洽Instagram @mocomoco_key。', '以再生墨水彩绘猫咪或银喉长尾山雀灯笼。每件2,700日元另付入馆费。完全预约制，8组、每组1–2人。联系Instagram @mocomoco_key。', '재활용 잉크로 고양이 또는 흰머리오목눈이 랜턴을 꾸밉니다. 작품당 2,700엔과 입관료 별도. 완전 예약제, 8팀·팀당 1~2명. Instagram @mocomoco_key 문의.'],
    times: ['13:00–15:00 JST', '13:00–15:00', '13:00–15:00', '13:00~15:00'],
  }),
  event({
    id: 'otaru-art-base-aizu-20261212', title: '会津秋冬 ― 斎藤清のまなざし ―', start: '2026-12-12', end: '2027-01-17', startTime: '10:00', endTime: '17:00', time: '10:00〜17:00（最終入館16:30）',
    excludedDates: ['2026-12-16', '2026-12-23', '2026-12-31', '2027-01-01', '2027-01-06', '2027-01-13'],
    place: '小樽芸術村 浮世絵美術館', address: '北海道小樽市港町5-4', mapQuery: '小樽芸術村 浮世絵美術館', source: '小樽芸術村',
    url: 'https://www.nitorihd.co.jp/otaru-art-base/information/%e3%80%90%e9%96%8b%e5%82%ac%e5%91%8a%e7%9f%a5%e3%80%91%e4%bc%81%e7%94%bb%e5%b1%95%e3%80%8c%e4%bc%9a%e6%b4%a5%e7%a7%8b%e5%86%ac-%e2%80%95-%e6%96%8e%e8%97%a4%e6%b8%85%e3%81%ae%e3%81%be%e3%81%aa%e3%81%96/',
    summary: '斎藤清の会津の版画や全長8.5mの墨画を紹介。12/16・23・31、1/1・6・13休館、12/30開館。1階常設展示を含みます。大学生・高校生・中学生は学生証が必要。障がい者手帳所持者と介護者1人は無料です。',
    price: loc('一般1,400円・大学生1,000円・高校生800円・中学生600円・小学生400円', 'Adults ¥1,400; university ¥1,000; high school ¥800; junior high ¥600; elementary ¥400', '一般1,400／大學1,000／高中800／國中600／小學400日圓', '一般1,400／大学1,000／高中800／初中600／小学400日元', '일반 1,400엔 / 대학생 1,000엔 / 고교생 800엔 / 중학생 600엔 / 초등학생 400엔'),
    names: ['Aizu in Autumn and Winter — Kiyoshi Saitō’s Gaze', '會津秋冬 ― 齋藤清的目光', '会津秋冬 ― 斋藤清的目光', '아이즈의 가을과 겨울 — 사이토 기요시의 시선'],
    venues: ['Otaru Art Base, Ukiyo-e Museum', '小樽藝術村 浮世繪美術館', '小樽艺术村 浮世绘美术馆', '오타루 예술촌 우키요에 미술관'],
    summaries: ['Kiyoshi Saitō’s Aizu prints and an 8.5-metre ink painting. Closed Dec 16/23/31 and Jan 1/6/13; open Dec 30. Includes the first-floor permanent exhibition. University, high-school and junior-high students must show student ID; disability certificate holders and one carer admitted free.', '展出齋藤清的會津版畫與8.5公尺水墨畫。12/16、23、31及1/1、6、13休館；12/30開館。含1樓常設展。大學生、高中生及國中生須出示學生證；持身障證者及1位陪同免費。', '展出斋藤清的会津版画与8.5米水墨画。12/16、23、31及1/1、6、13闭馆；12/30开放。含1楼常设展。大学生、高中生及初中生须出示学生证；持残疾证者及1位陪同免费。', '사이토 기요시의 아이즈 판화와 8.5m 수묵화 전시. 12/16·23·31, 1/1·6·13 휴관, 12/30 개관. 1층 상설전 포함. 대학생·고교생·중학생은 학생증 필요, 장애인증 소지자와 동반 1명 무료.'],
    times: ['10:00–17:00 JST; last admission 16:30; see closed dates', '10:00–17:00，最後入館16:30；請留意休館日', '10:00–17:00，最后入馆16:30；请留意闭馆日', '10:00~17:00, 입장 마감 16:30, 휴관일 확인'],
  }),
  event({
    ...marine, id: 'otaru-justice-film-20261203', title: '映画上映会「揺さぶられる正義」', start: '2026-12-03', startTime: '18:00', time: '18:00開演（終演時刻未公表）', price: free, organizer: '札幌弁護士会',
    summary: '札幌弁護士会による映画「揺さぶられる正義」の無料上映会。問い合わせは柴田・古宮法律事務所（0134-23-4632）へ。',
    names: ['Film Screening: 揺さぶられる正義', '電影放映「揺さぶられる正義」', '电影放映《揺さぶられる正義》', '영화 「揺さぶられる正義」 상영회'],
    summaries: ['Free film screening organized by the Sapporo Bar Association. Enquiries: Shibata–Komiya law office, 0134-23-4632.', '札幌律師公會主辦的免費電影放映。洽柴田・古宮法律事務所0134-23-4632。', '札幌律师协会主办的免费电影放映。联系柴田・古宫法律事务所0134-23-4632。', '삿포로 변호사회 주최 무료 영화 상영. 문의: 시바타·고미야 법률사무소 0134-23-4632.'],
    times: ['Starts 18:00 JST; finish unpublished', '18:00開始，結束未公布', '18:00开始，结束未公布', '18:00 시작, 종료 미발표'],
  }),
  event({
    ...marine, id: 'otaru-circulation-concert-20270131', title: 'Circulationコンサート', start: '2027-01-31', startTime: '14:00', time: '14:00開演（終演時刻未公表）',
    summary: '小樽市民センター公式行事案内に掲載されたコンサート。前売2,500円・当日3,000円。内容・チケットの問い合わせは平川氏（080-3292-9709）へ。',
    price: loc('前売2,500円・当日3,000円', 'Advance ¥2,500 / same-day ¥3,000', '預售2,500日圓／當日3,000日圓', '预售2,500日元／当天3,000日元', '예매 2,500엔 / 당일 3,000엔'),
    names: ['Circulation Concert', 'Circulation 音樂會', 'Circulation 音乐会', 'Circulation 콘서트'],
    summaries: ['Concert listed by Otaru Civic Center. Advance ¥2,500, same-day ¥3,000. Programme and ticket enquiries: Hirakawa, 080-3292-9709.', '小樽市民中心官方列出的音樂會。預售2,500、當日3,000日圓。節目與票務洽平川080-3292-9709。', '小樽市民中心官方列出的音乐会。预售2,500、当天3,000日元。节目与票务联系平川080-3292-9709。', '오타루 시민센터 공식 안내에 게재된 음악회. 예매 2,500엔·당일 3,000엔. 프로그램·티켓 문의: 히라카와 080-3292-9709.'],
    times: ['Starts 14:00 JST; finish unpublished', '14:00開演，結束未公布', '14:00开演，结束未公布', '14:00 공연 시작, 종료 미발표'],
  }),
  event({
    id: 'otaru-nodojiman-contest-20261212', title: 'のど自慢大会', start: '2026-12-12', startTime: '13:00', time: '13:00開演（終演時刻未公表）', price: free,
    place: '小樽市民会館', address: '北海道小樽市花園5丁目3-1', mapQuery: '小樽市民会館', source: '小樽市民会館', organizer: '小樽のど自慢実行委員会', url: 'https://www.otarushiminkaikan.jp/shimin/event/',
    summary: '小樽のど自慢実行委員会が開催する大会。市民会館公式案内では入場無料。出演条件などの問い合わせは実行委員会（090-8427-0474）へ。',
    names: ['Amateur Singing Contest (のど自慢大会)', '歌唱大賽（のど自慢大会）', '歌唱大赛（のど自慢大会）', '노래자랑 대회'],
    venues: ['Otaru Civic Hall', '小樽市民會館', '小樽市民会馆', '오타루 시민회관'],
    summaries: ['Amateur singing contest organized by the Otaru Nodojiman committee. The venue lists admission as free. Ask 090-8427-0474 about performer eligibility.', '小樽のど自慢執行委員會舉辦的歌唱大賽。會場列明免費入場。參演條件洽090-8427-0474。', '小樽のど自慢执行委员会举办的歌唱大赛。场馆注明免费入场。参演条件联系090-8427-0474。', '오타루 노래자랑 실행위원회 주최 대회. 공연장 공식 안내에 입장 무료로 기재. 출연 조건 문의 090-8427-0474.'],
    times: ['Starts 13:00 JST; finish unpublished', '13:00開演，結束未公布', '13:00开演，结束未公布', '13:00 공연 시작, 종료 미발표'],
  }),
  event({
    id: 'otaru-sso-newyear-concert-20270116', title: '札響ニューイヤーコンサート in 小樽', start: '2027-01-16', startTime: '14:00', time: '14:00開演（終演時刻未公表）',
    place: '小樽市民会館', address: '北海道小樽市花園5丁目3-1', mapQuery: '小樽市民会館', source: '札幌交響楽団', organizer: '札幌交響楽団・北海道新聞社', url: 'https://www.sso.or.jp/concerts/2027/01/-in-17/', registrationUrl: 'https://doshin-playguide.jp/ticket/detail/4505',
    summary: '松本宗利音指揮の札幌交響楽団。ベートーヴェン交響曲第7番などを演奏。前売S4,500円・A3,500円・B2,500円、当日各500円増。U25割は2001年以降生まれのA/B席1,000円（生年確認要）。未就学児は入場できません。',
    price: loc('前売S4,500円・A3,500円・B2,500円／当日各500円増／U25割A・B1,000円', 'Advance S ¥4,500 / A ¥3,500 / B ¥2,500; same-day +¥500; U25 A/B ¥1,000', '預售S4,500／A3,500／B2,500日圓；當日加500；U25 A/B1,000', '预售S4,500／A3,500／B2,500日元；当天加500；U25 A/B1,000', '예매 S 4,500엔 / A 3,500엔 / B 2,500엔, 당일 +500엔, U25 A/B 1,000엔'),
    names: ['Sapporo Symphony New Year Concert in Otaru', '札幌交響樂團 小樽新年音樂會', '札幌交响乐团 小樽新年音乐会', '삿포로 교향악단 오타루 신년 음악회'],
    venues: ['Otaru Civic Hall', '小樽市民會館', '小樽市民会馆', '오타루 시민회관'],
    summaries: ['Sapporo Symphony conducted by 松本宗利音, including Beethoven’s Symphony No. 7. Advance S ¥4,500 / A ¥3,500 / B ¥2,500; same-day +¥500. U25 A/B ¥1,000 for those born in 2001 or later, proof required. No preschool children.', '松本宗利音指揮札幌交響樂團，演出貝多芬第7交響曲等。預售S4,500／A3,500／B2,500日圓，當日各加500。U25 A/B1,000日圓限2001年起出生、須證明。學齡前兒童不得入場。', '松本宗利音指挥札幌交响乐团，演出贝多芬第7交响曲等。预售S4,500／A3,500／B2,500日元，当天各加500。U25 A/B1,000日元限2001年起出生、须证明。学龄前儿童不得入场。', '松本宗利音 지휘 삿포로 교향악단이 베토벤 교향곡 제7번 등을 연주. 예매 S 4,500엔·A 3,500엔·B 2,500엔, 당일 각 500엔 추가. U25 A/B 1,000엔은 2001년 이후 출생자, 증빙 필요. 미취학 아동 입장 불가.'],
    times: ['Starts 14:00 JST; finish unpublished', '14:00開演，結束未公布', '14:00开演，结束未公布', '14:00 공연 시작, 종료 미발표'],
  }),
];
