// Official organizer/facility information checked on 2026-11-08. End dates are inclusive; times are JST.
const langs = ['en', 'zh-Hant', 'zh-Hans', 'ko'];
const loc = (...values) => Object.fromEntries(['ja', ...langs].map((lang, i) => [lang, values[i]]));
const free = loc('無料', 'Free', '免費', '免费', '무료');
function event({ names, summaries, venues, times, ...item }) {
  return {
    category: 'event', end: item.start, sourceCheckedAt: '2026-11-08', updatedAt: '2026-11-08', ...item,
    ...(times ? { timeTranslations: loc(item.time, ...times) } : {}),
    translations: Object.fromEntries(langs.map((lang, i) => [lang, {
      name: names[i], summary: summaries[i], description: summaries[i], venueName: venues[i],
      time: times?.[i] || `${item.time} JST`,
    }])),
  };
}
const aquarium = {
  source: 'おたる水族館', address: '北海道小樽市祝津3丁目303', mapQuery: 'おたる水族館 小樽市祝津3丁目303',
  venues: ['Otaru Aquarium', '小樽水族館', '小樽水族馆', '오타루 수족관'],
};
const museum = {
  place: '森ヒロコ・スタシス記念 小樽バザールヴィタ美術館', mapQuery: '小樽バザールヴィタ美術館', source: '小樽バザールヴィタ美術館',
  venues: ['Otaru Bazaar Vita Museum (小樽バザールヴィタ美術館)', '小樽 Bazaar Vita 美術館', '小樽 Bazaar Vita 美术馆', '오타루 바자르 비타 미술관'],
};
const museumClosed = [];
for (let d = new Date('2026-10-10T00:00:00+09:00'); d <= new Date('2026-12-26T00:00:00+09:00'); d = new Date(d.getTime() + 86400000)) {
  const local = new Date(d.getTime() + 9 * 3600000);
  if ([0, 1, 2].includes(local.getUTCDay())) museumClosed.push(local.toISOString().slice(0, 10));
}

const events = [
  ...['2026-11-08', '2026-11-21', '2026-11-22', '2026-11-23'].map(start => event({
    ...aquarium, id: `otaru-aquarium-autumn-seal-guide-${start.replaceAll('-', '')}`, title: '秋のアザラシちょこっとガイド', start,
    startTime: '12:20', endTime: '12:50', time: '12:20〜12:50', place: 'おたる水族館 海獣公園アザラシ越冬プール（集合：海獣公園職員事務所前）',
    summary: '越冬プールのアザラシに餌をあげながら、生態や移動の理由を飼育員から学びます。小学5年生以上で自力歩行できる方が対象、先着15人。参加費1,000円。当日9:30から海獣公園餌売場で受付。動物の体調・天候で変更や中止の場合があります。',
    url: 'https://otaru-aq.jp/choineta/news/news-36958',
    price: loc('参加費1,000円（入館条件は公式案内をご確認ください）', 'Activity fee ¥1,000; check aquarium admission requirements', '活動費1,000日圓；入館條件請查看官方公告', '活动费1,000日元；入馆条件请查看官方公告', '참가비 1,000엔, 수족관 입장 조건은 공식 안내 확인'),
    audience: loc('小学5年生以上・自力歩行できる方', 'Grade 5 and older; must be able to walk independently', '小學5年級以上且能自行步行者', '小学5年级以上且能独立步行者', '초등학교 5학년 이상, 스스로 걸을 수 있는 분'),
    reservationRequired: true, reservationStatus: 'required',
    reservation: loc('当日9:30から海獣公園餌売場で先着15人受付', 'Register at the Marine Mammal Park feed counter from 09:30 on the day; first 15 people', '當日09:30起於海獸公園飼料販售處報名，限前15人', '当天09:30起在海兽公园饲料售卖处报名，限前15人', '당일 09:30부터 해양포유류 공원 먹이 판매소에서 선착순 15명 접수'),
    names: ['Autumn Seal Feeding and Keeper Talk', '秋季海豹餵食與飼育員導覽', '秋季海豹喂食与饲养员导览', '가을 물범 먹이 주기와 사육사 해설'],
    summaries: ['Feed seals and learn why they move to winter pools. Grade 5 and older; independent walking required. First 15 people, ¥1,000. Register at the feed counter from 09:30 that day. Weather or animal health may affect the event.', '餵食海豹並了解牠們移往越冬池的原因。限能自行步行的小學5年級以上人士，15人，費用1,000日圓。當日09:30起於飼料販售處報名；可能因天氣或動物健康調整。', '喂食海豹并了解它们迁往越冬池的原因。限能独立步行的小学5年级以上人士，15人，费用1,000日元。当天09:30起在饲料售卖处报名；可能因天气或动物健康调整。', '물범에게 먹이를 주며 겨울 수조로 이동하는 이유를 배웁니다. 스스로 걸을 수 있는 초등학교 5학년 이상, 선착순 15명, 1,000엔. 당일 09:30부터 먹이 판매소 접수. 날씨·동물 건강에 따라 변경될 수 있습니다.'],
  })),
  ...['2026-11-21', '2026-11-22'].map(start => event({
    ...aquarium, id: `otaru-aquarium-otaria-tour-${start.replaceAll('-', '')}`, title: 'オタリア満喫（まんき）ツアー！！ 第二弾', start,
    startTime: '13:30', endTime: '14:30', time: '13:30〜14:30', place: 'おたる水族館 イルカスタジアム（入口受付）',
    summary: 'オタリアの健康管理トレーニングの見学やトレーナー体験などを行います。小学4年生以上、各回10人。参加費1,000円は当日現地払い。公式フォームで事前申込が必要です。動物の状態により内容を変更する場合があります。',
    url: 'https://otaru-aq.jp/choineta/news/news-36934', registrationUrl: 'https://forms.gle/ENFsvfeSFLbrwYHf8',
    price: loc('参加費1,000円（当日現地払い。入館条件は公式案内をご確認ください）', 'Activity fee ¥1,000, paid on site; check aquarium admission requirements', '活動費1,000日圓，現場付款；入館條件請查看官方公告', '活动费1,000日元，现场付款；入馆条件请查看官方公告', '참가비 1,000엔 현장 결제, 수족관 입장 조건은 공식 안내 확인'),
    audience: loc('小学4年生以上', 'Grade 4 and older', '小學4年級以上', '小学4年级以上', '초등학교 4학년 이상'),
    reservationRequired: true, reservationStatus: 'required',
    reservation: loc('公式フォームで事前申込・各回10人（定員になり次第締切）', 'Book using the official form; 10 places per session, registration closes at capacity', '官方表單預約，每場10人，額滿為止', '官方表单预约，每场10人，额满为止', '공식 양식으로 사전 신청, 회차별 10명, 정원 도달 시 마감'),
    names: ['South American Sea Lion Experience Tour', '南美海獅深度體驗', '南美海狮深度体验', '남아메리카바다사자 체험 투어'],
    summaries: ['Watch health-care training and try a trainer activity with South American sea lions. Grade 4 and older, 10 people per session. ¥1,000 paid on site; advance booking via the official form. Activities may change for animal welfare.', '觀摩南美海獅健康管理訓練並體驗訓練員工作。小學4年級以上，每場10人，現場支付1,000日圓，須透過官方表單預約。內容可能因動物狀況調整。', '观摩南美海狮健康管理训练并体验训练员工作。小学4年级以上，每场10人，现场支付1,000日元，须通过官方表单预约。内容可能因动物状况调整。', '남아메리카바다사자의 건강관리 훈련을 보고 트레이너 활동을 체험합니다. 초등학교 4학년 이상, 회차별 10명, 현장 결제 1,000엔. 공식 양식 사전 예약 필수. 동물 상태에 따라 변경될 수 있습니다.'],
  })),
  event({
    id: 'otaru-sweets-festa-20261120', title: 'otaruスイーツフェスタ2026', start: '2026-11-20', end: '2026-11-23', startTime: '10:00', endTime: '17:00', time: '各日10:00〜17:00',
    place: 'ウイングベイ小樽5番街1階 ネイチャーチャンバー', address: '北海道小樽市築港11', mapQuery: 'ウイングベイ小樽 ネイチャーチャンバー',
    summary: '小樽・後志から50店舗の菓子店が集まる4日間のお菓子の催し。出店日が限られる店舗もあるため、公式の出店一覧をご確認ください。',
    source: 'otaruスイーツフェスタ実行委員会', url: 'https://otaru-sweetsfesta.jp/',
    names: ['Otaru Sweets Festa 2026', '小樽甜點節2026', '小樽甜点节2026', '오타루 스위츠 페스타 2026'],
    venues: ['Nature Chamber, Building 5, 1F, Wing Bay Otaru', 'Wing Bay Otaru 5號館1樓 Nature Chamber', 'Wing Bay Otaru 5号馆1楼 Nature Chamber', '윙베이 오타루 5번관 1층 네이처 챔버'],
    summaries: ['A four-day sweets fair with 50 shops from Otaru and Shiribeshi. Some shops attend only selected dates; check the official exhibitor list.', '來自小樽與後志的50家甜點店參與四天活動。部分店家僅於指定日期出店，請查看官方名單。', '来自小樽与后志的50家甜点店参与四天活动。部分店家仅在指定日期出店，请查看官方名单。', '오타루·시리베시의 과자점 50곳이 참여하는 4일간의 행사입니다. 일부 매장은 특정 날짜에만 참여하므로 공식 출점 목록을 확인하세요.'],
    times: ['Daily 10:00–17:00 JST', '每天10:00–17:00', '每天10:00–17:00', '매일 10:00~17:00'],
  }),
  event({
    id: 'otaru-wine-glass-tower-20261107', title: '2026年度ワイングラスタワー', start: '2026-11-07', end: '2027-01-31', startTime: '10:00', endTime: '22:00', time: '10:00〜22:00',
    place: 'ルタオ運河プラザ店 一番庫フリースペース（旧小樽倉庫）', address: '北海道小樽市色内2丁目1-20', mapQuery: 'ルタオ運河プラザ店 小樽市色内2丁目1-20',
    summary: '地元高校生らが制作した、高さ約3メートル・約2,000個のワイングラスによる光の展示。旧小樽倉庫のフリースペースで無料で鑑賞できます。',
    source: '小樽観光協会', url: 'https://otaru.gr.jp/event/wine-glass-tower2026', price: free,
    names: ['Otaru Wine Glass Tower 2026–2027', '小樽葡萄酒杯塔2026–2027', '小樽葡萄酒杯塔2026–2027', '오타루 와인글라스 타워 2026–2027'],
    venues: ['LeTAO Canal Plaza, Warehouse 1 free space', 'LeTAO運河廣場店一番庫公共空間', 'LeTAO运河广场店一番库公共空间', '르타오 운하 플라자점 1번 창고 자유 공간'],
    summaries: ['An illuminated tower of around 2,000 wine glasses, about three metres tall, made with local high-school volunteers. Free viewing in the former Otaru Warehouse.', '由在地高中生等製作約3公尺高、使用約2,000個葡萄酒杯的光影展示，可於舊小樽倉庫免費觀賞。', '由当地高中生等制作约3米高、使用约2,000个葡萄酒杯的灯光展示，可在旧小樽仓库免费参观。', '지역 고등학생 등이 약 2,000개의 와인잔으로 만든 높이 약 3m의 조명 전시입니다. 구 오타루 창고에서 무료로 관람할 수 있습니다.'],
  }),
  event({
    id: 'otaru-yanagawa-now-and-then-20261110', title: '裏小樽モンパルナス築百年記念展示 梁川「NOW」and「THEN」', start: '2026-11-10', end: '2026-11-16', startTime: '11:00', endTime: '18:00', time: '11:00〜18:00',
    place: 'レンタルアートスペース裏小樽モンパルナス', address: '北海道小樽市稲穂4丁目3-9', mapQuery: '裏小樽モンパルナス 小樽市稲穂4丁目3-9',
    summary: '建物の築100年を記念し、梁川通りの歴史を振り返る資料と須田守政さんのポートレート「梁川のひとびと」を紹介する展示。入場無料です。',
    source: '小樽観光協会（裏小樽モンパルナスの告知）', url: 'https://otaru.gr.jp/event/yanagawa-now-and-then', price: free,
    names: ['Yanagawa “NOW” and “THEN”: Ura-Otaru Montparnasse Centenary', '梁川「NOW」and「THEN」：裏小樽蒙帕納斯百年展', '梁川「NOW」and「THEN」：里小樽蒙帕纳斯百年展', '야나가와 “NOW” and “THEN”: 우라오타루 몽파르나스 100주년전'],
    venues: ['Ura-Otaru Montparnasse (裏小樽モンパルナス)', '裏小樽モンパルナス', '裏小樽モンパルナス', '우라오타루 몽파르나스 (裏小樽モンパルナス)'],
    summaries: ['A free centenary exhibition tracing Yanagawa Street’s history, with portraits of local people by 須田守政.', '以梁川通歷史資料與須田守政拍攝的居民肖像慶祝建築百年，免費入場。', '以梁川通历史资料和須田守政拍摄的居民肖像庆祝建筑百年，免费入场。', '야나가와 거리의 역사 자료와 須田守政의 주민 인물사진으로 건물 100주년을 기념합니다. 무료 입장.'],
  }),
  event({
    id: 'otaru-oasobi-project-20261129', title: 'オアソビプロジェクト', start: '2026-11-29', startTime: '10:30', endTime: '16:30', time: '10:30〜16:30',
    place: 'ウイングベイ小樽 館内', address: '北海道小樽市築港11', mapQuery: 'ウイングベイ小樽',
    summary: '遊びや体験を通じて、まちや社会の課題を身近に考えるプロジェクト。館内で開催されます。個別の体験内容・参加条件は公式チラシをご確認ください。',
    source: 'ウイングベイ小樽', url: 'https://wingbay-otaru.co.jp/wingbay-ishikawa-4/',
    names: ['Oasobi Project: Explore Local Issues Through Activities', 'Oasobi Project：透過體驗認識地方議題', 'Oasobi Project：通过体验认识地方议题', '오아소비 프로젝트: 체험으로 만나는 지역 과제'],
    venues: ['Inside Wing Bay Otaru', 'Wing Bay Otaru館內', 'Wing Bay Otaru馆内', '윙베이 오타루 관내'],
    summaries: ['Activities inside Wing Bay Otaru encourage participants to explore local and social issues. See the official flyer for individual activities and participation requirements.', '透過Wing Bay Otaru館內的遊戲與體驗認識地方及社會議題。各項活動內容與參加條件請查看官方傳單。', '通过Wing Bay Otaru馆内的游戏及体验认识地方与社会议题。各项活动内容及参加条件请查看官方传单。', '윙베이 오타루 관내에서 놀이와 체험으로 지역·사회 과제를 생각하는 행사입니다. 프로그램별 내용과 참가 조건은 공식 전단을 확인하세요.'],
  }),
  event({
    ...museum, id: 'otaru-bazaar-vita-design-history-20261010', title: 'デザインでたどる 明治から昭和の小樽の素顔', start: '2026-10-10', end: '2026-12-26', excludedDates: museumClosed,
    startTime: '12:00', endTime: '16:30', time: '12:00〜16:30（最終入館16:00、日・月・火曜休館）',
    summary: '包装紙や広告、観光案内、オタモイ遊園地の資料などから、明治から昭和の小樽の暮らしをたどる展示。日・月・火曜休館。臨時休業の場合があるため来館前に公式案内をご確認ください。',
    url: 'https://bazaarvitashop.jimdofree.com/%E5%B1%95%E7%A4%BA%E3%81%AE%E4%BA%88%E5%AE%9A/',
    names: ['Otaru from Meiji to Showa Through Everyday Design', '從日常設計看明治至昭和的小樽', '从日常设计看明治至昭和的小樽', '일상 디자인으로 보는 메이지~쇼와 시대의 오타루'],
    summaries: ['Packaging, advertisements, visitor guides and Otamoi amusement-park materials explore Otaru’s past. Closed Sundays, Mondays and Tuesdays; check for temporary closures before visiting.', '透過包裝紙、廣告、觀光指南及Otamoi遊園地資料認識小樽往昔。週日、一、二休館，來館前請確認有無臨時休館。', '通过包装纸、广告、旅游指南及Otamoi游乐园资料认识小樽往昔。周日、一、二闭馆，来馆前请确认有无临时闭馆。', '포장지·광고·관광 안내서·오타모이 유원지 자료로 오타루의 과거를 살펴봅니다. 일·월·화요일 휴관이며 방문 전 임시 휴관 여부를 확인하세요.'],
    times: ['12:00–16:30 JST, last entry 16:00; closed Sun–Tue', '12:00–16:30，最後入館16:00；週日至週二休館', '12:00–16:30，最后入馆16:00；周日至周二闭馆', '12:00~16:30, 입장 마감 16:00, 일~화 휴관'],
  }),
  event({
    ...museum, id: 'otaru-bazaar-vita-copperplate-20261205', title: '第2回 銅版画ワークショップ', start: '2026-12-05', startTime: '13:30', endTime: '16:30', time: '13:30〜16:30',
    summary: '小樽バザールヴィタ美術館で行う銅版画の制作体験。講師は中森碧さん。定員6人、参加費3,000円、要予約。汚れてもよいエプロンをお持ちください。',
    url: 'https://bazaarvitashop.jimdofree.com/', price: loc('3,000円（税込）', '¥3,000 including tax', '3,000日圓（含稅）', '3,000日元（含税）', '3,000엔(세금 포함)'),
    reservationRequired: true, reservationStatus: 'required', reservation: loc('電話0134-22-3772で要予約・定員6人', 'Book by phone: 0134-22-3772; capacity 6', '電話0134-22-3772預約，限6人', '电话0134-22-3772预约，限6人', '전화 0134-22-3772 예약, 정원 6명'),
    names: ['Copperplate Printmaking Workshop, Session 2', '第2回銅版畫工作坊', '第2回铜版画工作坊', '제2회 동판화 워크숍'],
    summaries: ['Make a copperplate print with artist 中森碧. Six places, ¥3,000 including tax; phone booking required. Bring an apron that can get dirty.', '由中森碧指導製作銅版畫。限6人，費用含稅3,000日圓，須電話預約，請帶可弄髒的圍裙。', '由中森碧指导制作铜版画。限6人，费用含税3,000日元，须电话预约，请带可弄脏的围裙。', '中森碧와 동판화를 제작합니다. 정원 6명, 세금 포함 3,000엔, 전화 예약 필수. 더러워져도 되는 앞치마를 가져오세요.'],
  }),
  event({
    id: 'otaru-canal-candle-night-20261218', title: '小樽運河キャンドルナイト', start: '2026-12-18', end: '2026-12-27',
    time: '点灯16:00〜20:00予定／マルシェ平日14:00・土日11:00〜20:00予定',
    place: 'おたるポートスクエア', mapQuery: 'おたるポートスクエア 小樽市港町',
    summary: '運河のそばでランタンの灯りやマルシェ、ステージなどを楽しむ10日間。点灯は毎日16:00〜20:00予定。ワークショップは平日14:00〜18:00、土日11:00〜18:00予定。各企画は準備中で、天候等により時間・内容を変更する場合があります。',
    source: 'Otaru Next 100実行委員会', organizer: '一般社団法人小樽観光協会', url: 'https://otaru-canal.jp/100th/candle-night/',
    names: ['Otaru Canal Candle Night', '小樽運河燭光之夜', '小樽运河烛光之夜', '오타루 운하 캔들 나이트'],
    venues: ['Otaru Port Square', '小樽港口廣場（おたるポートスクエア）', '小樽港口广场（おたるポートスクエア）', '오타루 포트 스퀘어'],
    summaries: ['Ten days of lantern lights, a market and stage programmes by the canal. Lighting is planned for 16:00–20:00 daily. Workshops: weekdays 14:00–18:00, weekends 11:00–18:00. Programmes are being prepared; weather may change the schedule.', '運河旁為期十天的燈光、市集與表演活動。預定每日16:00–20:00點燈；工作坊平日14:00–18:00、週末11:00–18:00。企畫籌備中，可能因天氣調整。', '运河旁为期十天的灯光、市集与表演活动。预计每日16:00–20:00亮灯；工作坊工作日14:00–18:00、周末11:00–18:00。项目筹备中，可能因天气调整。', '운하 옆에서 10일간 랜턴 조명·마켓·무대를 즐기는 행사입니다. 매일 16:00~20:00 점등 예정. 워크숍은 평일 14:00~18:00, 주말 11:00~18:00 예정입니다. 준비 중인 프로그램과 시간은 날씨 등에 따라 바뀔 수 있습니다.'],
    times: ['Planned: lighting 16:00–20:00; market weekdays 14:00–20:00, weekends 11:00–20:00 JST', '預定：點燈16:00–20:00；市集平日14:00–20:00、週末11:00–20:00', '预计：亮灯16:00–20:00；市集工作日14:00–20:00、周末11:00–20:00', '예정: 점등 16:00~20:00, 마켓 평일 14:00~20:00·주말 11:00~20:00'],
  }),
];

export default events;
