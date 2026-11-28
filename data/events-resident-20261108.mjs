// Otaru City notices checked on 2026-11-08. All dates are inclusive, in JST.
const langs = ['ja', 'en', 'zh-Hant', 'zh-Hans', 'ko'];
const localized = values => Object.fromEntries(langs.map((lang, i) => [lang, values[i]]));
const tr = (names, summaries, venues) => Object.fromEntries(langs.slice(1).map((lang, i) => [lang, { name: names[i], summary: summaries[i], description: summaries[i], venueName: venues[i] }]));
const event = item => ({ end: item.start, sourceCheckedAt: '2026-11-08', updatedAt: '2026-11-08', category: 'civic', ...item });
const japaneseUrl = 'https://www.city.otaru.lg.jp/docs/2020121300290/';
const smartphoneUrl = 'https://www.city.otaru.lg.jp/docs/2023042100024/';
const plaza = ['Shogai Gakushu Plaza (生涯学習プラザ)', '生涯學習廣場（生涯学習プラザ）', '生涯学习广场（生涯学習プラザ）', '평생학습 플라자(生涯学習プラザ)'];
const japaneseSessions = [
  ...['2026-11-11', '2026-11-18', '2026-11-25', '2026-12-02', '2026-12-09', '2026-12-16'].map(start => ({ start, saturday: false })),
  ...['2026-11-14', '2026-11-28', '2026-12-12'].map(start => ({ start, saturday: true })),
];
const smartphones = [
  { start:'2026-11-13', closed:true, place:'コープさっぽろ小樽南店', venues:['Co-op Sapporo Otaru Minami (コープさっぽろ小樽南店)', 'Co-op Sapporo小樽南店', 'Co-op Sapporo小樽南店', '코프 삿포로 오타루 미나미점'], topics:['QRコード、インターネット、アプリの追加', 'QR codes, internet browsing and adding apps', 'QR碼、網路瀏覽與安裝應用程式', '二维码、网络浏览与安装应用', 'QR 코드·인터넷·앱 추가'] },
  { start:'2026-11-19', closed:true, place:'第1ビルえきまえギャラリー', venues:['Dai-ichi Building Ekimae Gallery (第1ビルえきまえギャラリー)', '第1大樓站前藝廊（第1ビルえきまえギャラリー）', '第1大楼站前画廊（第1ビルえきまえギャラリー）', '제1빌딩 에키마에 갤러리'], topics:['防犯知識、カメラ、地図アプリ', 'fraud prevention, the camera and map apps', '防詐知識、相機與地圖應用程式', '防诈骗知识、相机与地图应用', '범죄 예방·카메라·지도 앱'] },
  { start:'2026-11-25', closed:true, place:'いなきたコミュニティセンター', venues:['Inakita Community Center (いなきたコミュニティセンター)', '稻北社區中心（いなきたコミュニティセンター）', '稻北社区中心（いなきたコミュニティセンター）', '이나키타 커뮤니티센터'], topics:['QRコード、インターネット、カメラ', 'QR codes, internet browsing and the camera', 'QR碼、網路瀏覽與相機', '二维码、网络浏览与相机', 'QR 코드·인터넷·카메라'] },
  { start:'2026-12-11', closed:true, place:'銭函市民センター', venues:['Zenibako Civic Center (銭函市民センター)', '錢函市民中心（銭函市民センター）', '钱函市民中心（銭函市民センター）', '제니바코 시민센터'], topics:['防犯知識、カメラ、QRコード', 'fraud prevention, the camera and QR codes', '防詐知識、相機與QR碼', '防诈骗知识、相机与二维码', '범죄 예방·카메라·QR 코드'] },
];
export default [
  ...japaneseSessions.map(({start, saturday}) => {
    const registrationClosed = start === '2026-11-28';
    const closedNotes = [' この回の申込は11月26日に終了しています。', ' Registration for this session closed on November 26.', ' 本場報名已於11月26日截止。', ' 本场报名已于11月26日截止。', ' 이 회차의 신청은 11월 26일 마감되었습니다.'];
    const subjects = saturday ? ['初級・おはなしクラス', 'beginner Japanese and conversation practice', '初級日語與會話練習', '初级日语与会话练习', '초급 일본어·회화 연습'] : ['初級〜中級', 'beginner to intermediate Japanese', '初級至中級日語', '初级至中级日语', '초급~중급 일본어'];
    const summaries = [
      `小樽市在住の外国人向けに${subjects[0]}の日本語を学ぶ教室。途中からの参加も可能。参加2日前までに申込が必要です。${saturday ? 'ノートとペンを持参。' : 'テキスト購入は初回に講師へ相談してください。'}`,
      `For foreign residents of Otaru: ${subjects[1]}. You may join during the term. Apply at least two days before attending. ${saturday ? 'Bring a notebook and pen.' : 'Ask the teacher about buying a textbook at your first class.'}`,
      `供小樽市外籍居民學習${subjects[2]}，可中途加入。須至少提前兩天報名。${saturday ? '請攜帶筆記本與筆。' : '首次上課時請先向老師詢問教材購買事宜。'}`,
      `供小樽市外籍居民学习${subjects[3]}，可中途加入。须至少提前两天报名。${saturday ? '请携带笔记本和笔。' : '首次上课时请先向老师询问教材购买事宜。'}`,
      `오타루 거주 외국인을 위한 ${subjects[4]} 수업입니다. 학기 중에도 참여할 수 있으며 참가 이틀 전까지 신청해야 합니다. ${saturday ? '공책과 펜을 가져오세요.' : '교재 구매는 첫 수업 때 강사와 상담하세요.'}`,
    ].map((text, i) => text + (registrationClosed ? closedNotes[i] : ''));
    return event({
      id:`otaru-japanese-class-${start.replaceAll('-', '')}`, start,
      ...(registrationClosed ? {sourceCheckedAt:'2026-11-28', updatedAt:'2026-11-28'} : {}),
      title:`にほんご教室（${saturday ? '土曜日' : '水曜日'}クラス）`,
      time:saturday ? '14:00〜15:30' : '10:00〜11:30', startTime:saturday ? '14:00':'10:00', endTime:saturday ? '15:30':'11:30',
      place:'生涯学習プラザ（レピオ）', address:'北海道小樽市富岡1丁目5番1号', mapQuery:'生涯学習プラザ レピオ 小樽市富岡1丁目5番1号',
      summary:summaries[0], source:'小樽市 国際交流担当', organizer:'小樽市', url:japaneseUrl,
      price:localized(saturday ? ['無料', 'Free', '免費', '免费', '무료'] : ['受講無料。推奨テキスト2,750円（購入前に講師へ相談）', 'Tuition free; recommended textbook ¥2,750 (consult the teacher first)', '免學費；建議教材2,750日圓（購買前請洽老師）', '免学费；推荐教材2,750日元（购买前请咨询老师）', '수강 무료. 권장 교재 2,750엔(구매 전 강사 상담)']),
      audience:localized(['小樽市在住の外国人', 'Foreign residents living in Otaru', '居住於小樽市的外籍人士', '居住在小樽市的外籍人士', '오타루시에 거주하는 외국인']),
      reservationRequired:true, reservationStatus:registrationClosed ? 'closed' : 'required',
      reservation:localized(registrationClosed ? ['申込期限終了（11月26日）', 'Registration closed on November 26', '報名已於11月26日截止', '报名已于11月26日截止', '11월 26일 신청 마감'] : ['参加2日前までに市の公式ページから申込', 'Apply through the city’s official page at least two days before attending', '至少提前兩天透過市官方頁面報名', '至少提前两天通过市官方页面报名', '참가 이틀 전까지 시 공식 페이지에서 신청']),
      translations:tr([`Japanese Class (${saturday ? 'Saturday' : 'Wednesday'})`, `日語教室（${saturday ? '週六' : '週三'}班）`, `日语教室（${saturday ? '周六' : '周三'}班）`, `일본어 교실(${saturday ? '토요일' : '수요일'}반)`], summaries.slice(1), plaza),
    });
  }),
  event({
    id:'otaru-senior-cosmetics-lecture-20261111', start:'2026-11-11',
    title:'高齢者向け市民講座「化粧品と上手に付き合うために」', time:'14:00〜15:30', startTime:'14:00', endTime:'15:30',
    place:'小樽市役所別館3階 第1委員会室', address:'北海道小樽市花園2丁目12番1号', mapQuery:'小樽市役所 別館',
    summary:'北海道消費者協会の小林周平氏による、高齢者向けの化粧品に関する講座。先着30人で、生活安全課への電話またはFAXによる申込が必要です。',
    source:'小樽市 生活安全課', organizer:'小樽市', url:'https://www.city.otaru.lg.jp/docs/2025020600021/',
    audience:localized(['高齢者', 'Older residents', '高齡居民', '老年居民', '고령 주민']),
    reservationRequired:true, reservationStatus:'required',
    reservation:localized(['先着30人。電話0134-32-4111（内線389）またはFAX0134-22-1345で申込', 'First 30 applicants. Call 0134-32-4111 ext. 389 or fax 0134-22-1345', '限先報名30人；電話0134-32-4111轉389或傳真0134-22-1345', '限先报名30人；电话0134-32-4111转389或传真0134-22-1345', '선착순 30명. 전화 0134-32-4111 내선 389 또는 팩스 0134-22-1345로 신청']),
    translations:tr(['Cosmetics Awareness Lecture for Older Residents', '高齡者化妝品知識講座', '老年人化妆品知识讲座', '고령자를 위한 화장품 이해 강좌'], ['A lecture on cosmetics by 小林周平 of the Hokkaido Consumers Association, for older residents. Limited to 30; apply to the city by telephone or fax.', '北海道消費者協會小林周平主講，為高齡居民介紹化妝品相關知識。限30人，須向市府電話或傳真報名。', '北海道消费者协会小林周平主讲，为老年居民介绍化妆品相关知识。限30人，须向市政府电话或传真报名。', '홋카이도 소비자협회의 小林周平이 고령자를 대상으로 화장품 관련 지식을 설명합니다. 정원 30명, 시에 전화 또는 팩스로 신청해야 합니다.'], ['Otaru City Hall Annex, 3F Committee Room 1', '小樽市役所別館3樓第1委員會室', '小樽市役所别馆3楼第1委员会室', '오타루 시청 별관 3층 제1위원회실']),
  }),
  ...smartphones.map(item => event({
    id:`otaru-senior-smartphone-${item.start.replaceAll('-', '')}`, start:item.start,
    sourceCheckedAt:'2026-11-28', updatedAt:item.start === '2026-12-11' ? '2026-11-28' : item.start === '2026-11-25' ? '2026-11-16' : '2026-11-08',
    title:'小樽市シニアスマホ教室・相談室',
    time:'講座10:00 / 11:00 / 13:00（各1時間）、相談室14:00から',
    timeTranslations:localized(['講座10:00 / 11:00 / 13:00（各1時間）、相談室14:00から', 'Classes at 10:00 AM, 11:00 AM and 1:00 PM (one hour each); advice desk from 2:00 PM JST', '課程10:00、11:00、13:00（各1小時）；14:00起個別諮詢（日本時間）', '课程10:00、11:00、13:00（各1小时）；14:00起个别咨询（日本时间）', '강좌 10:00·11:00·13:00(각 1시간), 개별 상담 14:00부터(일본 시간)']),
    place:item.place, address:'', mapQuery:`${item.place} 小樽`,
    summary:`市内在住の60歳以上の方向け。${item.topics[0]}を各1時間で学び、14時からは個別相談を実施。講座は各10人、相談は1人30分・8人。申込は開催2週間前まで、応募多数時は抽選です。${item.closed ? 'この回の申込期限は終了しています。' : ''}`,
    source:'小樽市 福祉総合相談室', organizer:'小樽市', url:smartphoneUrl,
    reservationRequired:true, reservationStatus:item.closed ? 'closed':'required',
    reservation:localized(item.closed ? ['申込期限終了（開催2週間前まで）', 'Registration deadline passed (two weeks before the session)', '報名期限已過（須於活動兩週前報名）', '报名期限已过（须于活动两周前报名）', '신청 기한 종료(행사 2주 전까지)'] : ['開催2週間前までに電話等で申込。応募多数時は抽選', 'Apply by phone or via the official notice two weeks before the session; lottery if oversubscribed', '須於活動兩週前以電話等方式報名，超額抽籤', '须于活动两周前以电话等方式报名，超额抽签', '행사 2주 전까지 전화 등으로 신청. 신청자가 많으면 추첨']),
    audience:localized(['小樽市内在住の60歳以上の方', 'Otaru residents aged 60 or older', '居住於小樽市且年滿60歲者', '居住在小樽市且年满60岁者', '오타루시 거주 만 60세 이상']),
    translations:tr(['Smartphone Classes and Advice for Older Residents', '高齡者智慧型手機教室與諮詢', '老年人智能手机课堂与咨询', '고령자를 위한 스마트폰 교실·상담'], [
      `For Otaru residents aged 60+: ${item.topics[1]}. Ten places per one-hour class. Individual advice starts at 2 PM, with eight 30-minute appointments. Apply two weeks in advance; lottery if oversubscribed.${item.closed ? ' Registration for this date has closed.' : ''}`,
      `供小樽市60歲以上居民學習${item.topics[2]}。每堂1小時、10人；14時起提供每人30分鐘的諮詢，共8人。須提前兩週報名，超額抽籤。${item.closed ? '本場報名已截止。' : ''}`,
      `供小樽市60岁以上居民学习${item.topics[3]}。每堂1小时、10人；14时起提供每人30分钟的咨询，共8人。须提前两周报名，超额抽签。${item.closed ? '本场报名已截止。' : ''}`,
      `오타루시 거주 60세 이상을 위한 ${item.topics[4]} 수업입니다. 강좌당 1시간·10명, 14시부터 개별 상담(1인 30분·8명)을 진행합니다. 2주 전까지 신청하며 초과 시 추첨합니다.${item.closed ? ' 이 날짜의 신청은 마감되었습니다.' : ''}`,
    ], item.venues),
  })),
];
