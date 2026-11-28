// Official municipal and library notices checked 2026-11-08 JST.
// Inclusive dates; non-consecutive sessions have individual records.
const langs = ['en', 'zh-Hant', 'zh-Hans', 'ko'];
const l = (ja, en, hant, hans, ko) => ({ja, en, 'zh-Hant':hant, 'zh-Hans':hans, ko});
const free = l('無料','Free','免費','免费','무료');
const noBooking = l('申込不要','No reservation required','無需預約','无需预约','예약 불필요');
const all = l('どなたでも','Everyone','所有人','所有人','누구나');
const preschoolFamilies = l('未就学児と保護者','Preschool children and guardians','未就學兒童與家長','学龄前儿童与家长','미취학 아동과 보호자');
const venue = (names, address, mapQuery) => ({names, address, mapQuery:mapQuery || `${names.ja} ${address}`});
const museumUrl = 'https://www.city.otaru.lg.jp/docs/2023031900017/otarumuseum.html';
const museumOutdoor = venue(l('小樽市総合博物館 本館・屋外展示場','Otaru Museum Main Building, outdoor exhibits','小樽市綜合博物館本館戶外展示場','小樽市综合博物馆本馆室外展示区','오타루시 종합박물관 본관 야외 전시장'),'北海道小樽市手宮1丁目3-6');
const literature = venue(l('市立小樽文学館','Otaru Literary Museum','小樽市立文學館','小樽市立文学馆','오타루 시립문학관'),'北海道小樽市色内1丁目9-5');
const literatureSeminar = venue(l('市立小樽文学館 研修室','Otaru Literary Museum, seminar room','小樽市立文學館研習室','小樽市立文学馆研修室','오타루 시립문학관 연수실'),literature.address);
const library = venue(l('市立小樽図書館 1階児童室えほんコーナー','Otaru City Library, 1F children’s picture-book corner','小樽市立圖書館1樓兒童繪本區','小樽市立图书馆1楼儿童绘本区','오타루 시립도서관 1층 어린이 그림책 코너'),'北海道小樽市花園5丁目1-1');
const events = [];
function add(item, v, names, summaries) {
  const result = {category:'event', end:item.start, sourceCheckedAt:'2026-11-08', updatedAt:'2026-11-08',
    audience:all, source:'小樽市', organizer:'小樽市', place:v.names.ja, address:v.address, mapQuery:v.mapQuery,
    time:`${item.startTime}〜${item.endTime}`, ...item};
  result.translations = Object.fromEntries(langs.map((lang,i) => [lang, {
    name:names[i], summary:summaries[i], description:summaries[i], venueName:v.names[lang], address:v.address,
    ...(result.audience?.[lang] ? {audience:result.audience[lang]} : {}),
    ...(result.price?.[lang] ? {price:result.price[lang]} : {}),
    ...(result.reservation?.[lang] ? {reservation:result.reservation[lang]} : {}),
  }]));
  events.push(result);
}

for (const day of ['14','15','21','22','23','28','29']) add({
  id:`otaru-museum-vehicle-covers-202611${day}`,title:'展示車両シートかけ体験',start:`2026-11-${day}`,startTime:'09:30',endTime:'12:00',
  summary:'屋外展示車両を雪や風から守るシートかけを体験します。無料。博物館本館への事前申込が必要です。強風・雨天時には実施しません。',
  source:'小樽市総合博物館',organizer:'小樽市総合博物館',url:museumUrl,price:free,reservationRequired:true,reservationStatus:'required',
  reservation:l('11月1日から電話0134-33-2523で受付。','Book by phone at 0134-33-2523 from November 1.','11月1日起致電0134-33-2523報名。','11月1日起致电0134-33-2523报名。','11월 1일부터 전화 0134-33-2523으로 신청.')
},museumOutdoor,['Help Protect the Museum’s Railway Vehicles','博物館鐵路車輛防雪罩體驗','博物馆铁路车辆防雪罩体验','박물관 철도 차량 겨울 덮개 씌우기'],[
  'Help cover outdoor railway exhibits for winter. Free; advance booking with Otaru Museum required. Cancelled in strong winds or rain.',
  '體驗為戶外鐵路車輛蓋上保護罩，防止冬季風雪侵蝕。免費，須向博物館預約；強風或下雨取消。',
  '体验为室外铁路车辆盖上保护罩，防止冬季风雪侵蚀。免费，须向博物馆预约；强风或下雨取消。',
  '야외 철도 차량을 겨울 눈바람으로부터 보호하는 덮개 씌우기 체험입니다. 무료, 박물관 사전 신청 필수. 강풍·우천 시 취소됩니다.'
]);
add({id:'otaru-historic-building-fossils-20261123',title:'【野外】歴史的建造物の化石巡り',category:'child',start:'2026-11-23',startTime:'10:00',endTime:'12:00',
  summary:'色内銀行街の歴史的建造物に使われた石の化石を探す散策。小学生以上対象、小学生は保護者同伴。先着10人、11月16日までに電話で申込。',
  source:'小樽市総合博物館',organizer:'小樽市総合博物館',url:museumUrl,reservationRequired:true,reservationStatus:'required',
  audience:l('小学生以上（小学生は保護者同伴）','Elementary-school age and older; elementary pupils need a guardian','小學生以上，小學生須家長陪同','小学生及以上，小学生须家长陪同','초등학생 이상, 초등학생은 보호자 동반'),
  price:l('保険料200円＋施設入館料（一般500円、小学生200円）','Insurance JPY 200 plus venue admission: general JPY 500, elementary pupils JPY 200','保險費200日圓，另加設施門票：一般500日圓、小學生200日圓','保险费200日元，另加设施门票：一般500日元、小学生200日元','보험료 200엔 및 시설 입장료(일반 500엔, 초등학생 200엔)'),
  reservation:l('11月1〜16日、0134-33-2523へ電話。先着10人。集合場所は申込時に確認。','Call 0134-33-2523 November 1–16; first 10 applicants. Confirm the meeting point when booking.','11月1至16日致電0134-33-2523，限前10人。集合地點請於報名時確認。','11月1至16日致电0134-33-2523，限前10人。集合地点请在报名时确认。','11월 1~16일 전화 0134-33-2523, 선착순 10명. 집합 장소는 신청 시 확인하세요.')
},venue(l('色内銀行街（集合場所は申込時に確認）','Iro-uchi historic banking district; confirm meeting point when booking','色內銀行街（集合地點報名時確認）','色内银行街（集合地点报名时确认）','이로나이 은행가(집합 장소는 신청 시 확인)'),'北海道小樽市色内','小樽 色内銀行街'),['Fossil Walk among Historic Buildings','歷史建築化石散步','历史建筑化石漫步','역사 건축물 화석 탐방'],[
  'Look for fossils in the stonework of historic buildings in Iro-uchi. For elementary-school age and older; younger pupils need a guardian. First 10 applicants; book by November 16.',
  '尋找色內銀行街歷史建築石材中的化石。小學生以上可參加，小學生須家長陪同。限前10人，11月16日前電話報名。',
  '寻找色内银行街历史建筑石材中的化石。小学生及以上可参加，小学生须家长陪同。限前10人，11月16日前电话报名。',
  '이로나이 은행가 역사 건물의 석재 속 화석을 찾습니다. 초등학생 이상, 초등학생은 보호자 동반. 선착순 10명, 11월 16일까지 전화 신청.'
]);

add({id:'otaru-parent-aroma-care-20261117',title:'子育て講座「アロマでセルフハンドケア」',category:'child',start:'2026-11-17',startTime:'10:00',endTime:'11:00',
  summary:'未就学児の保護者向けに、アロマオイルを使った手のセルフケアを体験します。保護者7人・託児7人まで。11月10日申込締切、応募多数は抽選です。',
  source:'小樽市 子育て支援課',organizer:'子育て支援センター「げんき」',url:'https://www.city.otaru.lg.jp/docs/2021081300023/',reservationRequired:true,reservationStatus:'required',
  audience:l('未就学児の保護者7人','7 parents or guardians of preschool children','未就學兒童的家長7人','学龄前儿童的家长7人','미취학 아동 보호자 7명'),
  reservation:l('11月10日までに公式ページのフォームで申込。託児は「げんき」で7人まで。','Apply through the form on the official page by November 10. Childcare at Genki for up to 7 children.','11月10日前由官方頁面表單報名。「げんき」提供最多7名兒童托育。','11月10日前通过官方页面表单报名。“げんき”提供最多7名儿童托育。','11월 10일까지 공식 페이지 양식으로 신청. 겐키에서 최대 7명 돌봄 제공.')
},venue(l('奥沢中央町会会館（奥沢保育所隣）','Okusawa Chuo Community Hall, next to Okusawa Nursery','奧澤中央町會會館（奧澤保育所旁）','奥泽中央町会会馆（奥泽保育所旁）','오쿠사와 중앙 마을회관(오쿠사와 보육소 옆)'),'北海道小樽市奥沢','奥沢中央町会会館 小樽'),['Aromatherapy Hand Care for Parents','家長芳香手部自我護理','家长芳香手部自我护理','부모를 위한 아로마 손 관리'],[
  'A hand-care workshop using aromatic oils for parents of preschool children. Seven adults; childcare for up to seven children. Apply by November 10; lottery if oversubscribed.',
  '為未就學兒童家長舉辦的芳香精油手部護理體驗。家長7人，托育最多7人。11月10日截止，超額抽籤。',
  '为学龄前儿童家长举办的芳香精油手部护理体验。家长7人，托育最多7人。11月10日截止，超额抽签。',
  '미취학 아동 보호자가 아로마 오일로 손을 관리하는 체험입니다. 보호자 7명, 돌봄 최대 7명. 11월 10일 마감, 신청자가 많으면 추첨.'
]);
add({id:'otaru-wakuwaku-wreath-20261125',title:'わくわく講座「リースを作ろう！」',category:'child',start:'2026-11-25',startTime:'10:00',endTime:'11:00',
  summary:'未就学児と保護者が一緒にリースを作る講座。7組、1組300円。11月16日までに申込、応募多数は抽選です。',source:'小樽市 子育て支援課',organizer:'わくわく広場',url:'https://www.city.otaru.lg.jp/docs/2021081300030/',audience:preschoolFamilies,price:l('1組300円','JPY 300 per parent–child group','每組300日圓','每组300日元','가족 1팀당 300엔'),reservationRequired:true,reservationStatus:'required',
  reservation:l('11月16日までに公式ページのフォームで申込。7組、抽選。','Apply using the official-page form by November 16; 7 groups, lottery if oversubscribed.','11月16日前由官方表單報名，7組，超額抽籤。','11月16日前通过官方表单报名，7组，超额抽签。','11월 16일까지 공식 양식으로 신청. 7팀, 초과 시 추첨.')
},venue(l('わくわく広場 ログハウス（朝里幼稚園内）','Wakuwaku Hiroba log house at Asari Kindergarten','Wakuwaku廣場木屋（朝里幼稚園內）','Wakuwaku广场木屋（朝里幼儿园内）','와쿠와쿠 광장 통나무집(아사리 유치원 내)'),'北海道小樽市新光1丁目3-10'),['Parent–Child Wreath Making','親子花環手作','亲子花环手工','부모와 아이의 리스 만들기'],[
  'Make a wreath with your preschool child. Seven groups; JPY 300 per group. Apply by November 16; a lottery applies if oversubscribed.','與未就學兒童一起製作花環。7組，每組300日圓。11月16日前報名，超額抽籤。','与学龄前儿童一起制作花环。7组，每组300日元。11月16日前报名，超额抽签。','미취학 아동과 보호자가 함께 리스를 만듭니다. 7팀, 팀당 300엔. 11월 16일까지 신청, 초과 시 추첨.'
]);
add({id:'otaru-child-oral-care-20261127',title:'子育て講座「健やかなお口を育てよう」',category:'child',start:'2026-11-27',startTime:'10:00',endTime:'11:00',
  summary:'歯科衛生士から乳幼児の口の健康と歯みがきのコツを学びます。未就学児と保護者10組。11月10日までに申込、応募多数は抽選です。',source:'小樽市 子育て支援課',organizer:'子育て支援センター「あそぼ」',url:'https://www.city.otaru.lg.jp/docs/2021081300016/',audience:preschoolFamilies,reservationRequired:true,reservationStatus:'required',
  reservation:l('11月10日までに公式ページのフォームで申込。10組、抽選。','Apply using the official-page form by November 10; 10 groups, lottery if oversubscribed.','11月10日前由官方表單報名，10組，超額抽籤。','11月10日前通过官方表单报名，10组，超额抽签。','11월 10일까지 공식 양식으로 신청. 10팀, 초과 시 추첨.')
},venue(l('子育て支援センター「あそぼ」（銭函保育所併設）','Asobo parenting support center at Zenibako Nursery','Asobo育兒支援中心（錢函保育所附設）','Asobo育儿支援中心（钱函保育所附设）','육아지원센터 아소보(제니바코 보육소 부설)'),'北海道小樽市銭函2丁目23-13'),['Oral Care for Babies and Young Children','嬰幼兒口腔護理講座','婴幼儿口腔护理讲座','영유아 구강 관리 강좌'],[
  'Learn about children’s oral health and brushing from a dental hygienist. For preschool children with guardians; 10 groups. Apply by November 10; lottery if oversubscribed.','由牙科衛生士介紹嬰幼兒口腔健康與刷牙方法。未就學兒童與家長共10組，11月10日前報名，超額抽籤。','由牙科卫生士介绍婴幼儿口腔健康与刷牙方法。学龄前儿童与家长共10组，11月10日前报名，超额抽签。','치과위생사에게 영유아 구강 건강과 양치 방법을 배웁니다. 미취학 아동과 보호자 10팀. 11월 10일까지 신청, 초과 시 추첨.'
]);

for (const [index,day] of ['01','08','15','22'].entries()) add({id:`sukusuku-hiyoko-202612${day}`,title:`すくすくひよこくらぶ 第${index+1}回`,category:'child',start:`2026-12-${day}`,startTime:'10:30',endTime:'12:00',
  summary:'生後6〜9か月の赤ちゃんと保護者向けの全4回講座。ふれあい遊びや育児のヒントを学び、2回目は栄養士のお話があります。無料、10組、11月25日申込締切。',source:'小樽市 子育て支援課',organizer:'子育て支援センター「風の子」',url:'https://www.city.otaru.lg.jp/docs/2020111100053/',price:free,reservationRequired:true,reservationStatus:'required',
  audience:l('生後6〜9か月の子どもと保護者','Babies aged 6–9 months with guardians','6至9個月嬰兒與家長','6至9个月婴儿与家长','생후 6~9개월 영아와 보호자'),
  reservation:l('全4回。11月25日までに公式フォームで申込、10組、応募多数は抽選。','Four-session course. Apply by November 25 via the official form; 10 groups, lottery if oversubscribed.','全4場，11月25日前官方表單報名，10組，超額抽籤。','共4场，11月25日前官方表单报名，10组，超额抽签。','총 4회. 11월 25일까지 공식 양식으로 신청, 10팀, 초과 시 추첨.')
},venue(l('とみおか児童館','Tomioka Children’s Center','Tomioka兒童館','Tomioka儿童馆','도미오카 아동관'),'北海道小樽市花園2丁目10-18'),[`Sukusuku Hiyoko Baby Club: Session ${index+1}`,`Sukusuku Hiyoko育兒班 第${index+1}場`,`Sukusuku Hiyoko育儿班 第${index+1}场`,`스쿠스쿠 히요코 육아 교실 ${index+1}회`],[
  'A four-session course for babies aged 6–9 months and guardians, with play and parenting guidance. Session 2 includes a nutritionist’s talk. Free; 10 groups. Apply by November 25.',
  '為6至9個月嬰兒與家長舉辦的全4場育兒班，以親子遊戲學習照護；第2場由營養師分享。免費，10組，11月25日報名截止。',
  '为6至9个月婴儿与家长举办的4场育儿班，通过亲子游戏学习照护；第2场由营养师分享。免费，10组，11月25日报名截止。',
  '생후 6~9개월 아기와 보호자를 위한 4회 육아 강좌입니다. 놀이와 육아 안내, 2회차 영양사 강연을 진행합니다. 무료, 10팀, 11월 25일 신청 마감.'
]);
add({id:'otaru-parent-child-christmas-play-20261211',title:'おやこであそぼう',category:'child',start:'2026-12-11',startTime:'10:30',endTime:'11:30',
  summary:'未就学児と保護者で季節のプログラムを楽しむ親子交流。無料、先着50組。11月1〜30日に公式フォームから申込。駐車場は4階のみ利用できます。',source:'小樽市 子育て支援課',organizer:'小樽市 子育て支援課',url:'https://www.city.otaru.lg.jp/docs/2020111100107/',audience:preschoolFamilies,price:free,reservationRequired:true,reservationStatus:'required',
  reservation:l('11月1〜30日、公式フォームで申込。先着50組。','Apply November 1–30 via the official form; first 50 groups.','11月1至30日官方表單報名，先到先得50組。','11月1至30日官方表单报名，先到先得50组。','11월 1~30일 공식 양식 신청, 선착순 50팀.')
},venue(l('いなきたコミュニティセンター 体育室（いなきたビル4階）','Inakita Community Center gym, Inakita Building 4F','Inakita社區中心體育室（Inakita大樓4樓）','Inakita社区中心体育室（Inakita大楼4层）','이나키타 커뮤니티센터 체육실(이나키타 빌딩 4층)'),'北海道小樽市稲穂5丁目10-1'),['Seasonal Play for Preschoolers and Parents','幼兒親子季節遊戲','幼儿亲子季节游戏','미취학 아동과 부모의 계절 놀이'],[
  'Seasonal activities for preschool children and guardians. Free; first 50 groups. Apply online November 1–30. Use only the fourth-floor parking area.','未就學兒童與家長一起參加季節活動。免費，先到先得50組；11月1至30日線上報名。僅可使用4樓停車場。','学龄前儿童与家长一起参加季节活动。免费，先到先得50组；11月1至30日网上报名。仅可使用4层停车场。','미취학 아동과 보호자가 계절 놀이를 함께 즐깁니다. 무료, 선착순 50팀. 11월 1~30일 온라인 신청. 주차장은 4층만 이용 가능합니다.'
]);
add({id:'otaru-shinkansen-construction-tour-20261212',title:'北海道新幹線建設現場見学会',category:'child',start:'2026-12-12',startTime:'10:00',endTime:'12:30',time:'9:50集合／10:00〜12:30',
  timeTranslations:l('9:50集合／10:00〜12:30','Meet 9:50 AM; tour 10:00 AM–12:30 PM JST','9:50集合／10:00–12:30（日本時間）','9:50集合／10:00–12:30（日本时间）','9:50 집합 / 10:00~12:30 (일본 표준시)'),
  summary:'市内在住・通学の中学生が新幹線のトンネルなど建設現場を見学します。保護者同伴可、無料、約20人。11月27日申込締切。長袖・長靴で参加してください。',
  source:'小樽市 新幹線・まちづくり推進室',organizer:'小樽市',url:'https://www.city.otaru.lg.jp/docs/2026100900024/',registrationUrl:'https://logoform.jp/form/fqKj/1806016',price:free,reservationRequired:true,reservationStatus:'required',
  audience:l('小樽市在住・通学の中学生（保護者同伴可）','Junior-high students living or studying in Otaru; guardians may accompany them','在小樽居住或就學的中學生，可家長陪同','在小樽居住或就学的初中生，可家长陪同','오타루 거주·재학 중학생, 보호자 동반 가능'),
  reservation:l('11月27日までに公式フォームで申込。約20人、応募多数は抽選の場合あり。','Apply by November 27 via the official form. About 20 places; a lottery may apply.','11月27日前官方表單報名，約20人，超額可能抽籤。','11月27日前官方表单报名，约20人，超额可能抽签。','11월 27일까지 공식 양식 신청, 약 20명. 초과 시 추첨 가능.')
},venue(l('小樽市勤労女性センター（ウイングベイ小樽1番街4階）集合','Meet at Otaru Working Women’s Center, Wing Bay Otaru Building 1, 4F','小樽市勤勞女性中心集合（Wing Bay Otaru 1號館4樓）','小樽市劳动女性中心集合（Wing Bay Otaru 1号馆4层）','오타루시 근로여성센터 집합(윙베이 오타루 1번관 4층)'),'北海道小樽市築港11-1'),['Hokkaido Shinkansen Construction Site Tour','北海道新幹線施工現場參觀','北海道新干线施工现场参观','홋카이도 신칸센 공사 현장 견학'],[
  'A construction-site tour for junior-high students living or studying in Otaru; guardians may accompany them. Free, about 20 places. Apply by November 27. Wear long sleeves and rubber boots.','供在小樽居住或就學的中學生參觀新幹線隧道等施工現場，可家長陪同。免費，約20人，11月27日截止。請穿長袖及雨靴。','供在小樽居住或就学的初中生参观新干线隧道等施工现场，可家长陪同。免费，约20人，11月27日截止。请穿长袖及雨靴。','오타루 거주·재학 중학생 대상 신칸센 터널 등 공사 현장 견학입니다. 보호자 동반 가능. 무료, 약 20명, 11월 27일 신청 마감. 긴소매와 장화를 착용하세요.'
]);

for(const day of ['11','18']) add({id:`library-tarupiyo-202612${day}`,title:'たるぴよタイム',category:'child',start:`2026-12-${day}`,startTime:'11:00',endTime:'11:30',summary:'乳幼児と保護者が一緒に楽しむ読み聞かせや手遊びの時間。参加無料、申込不要です。',source:'市立小樽図書館',organizer:'市立小樽図書館',url:'https://www.otaru-lib.jp/kids_news/56.html',audience:preschoolFamilies,price:free,reservation:noBooking,reservationRequired:false},library,
  ['Tarupiyo Story Time (たるぴよタイム)','Tarupiyo親子故事時間','Tarupiyo亲子故事时间','타루피요 이야기 시간'],
  ['Stories and hand-play activities for babies, young children and guardians. Free; no reservation required.','嬰幼兒與家長一起聽故事、玩手指遊戲。免費，無需預約。','婴幼儿与家长一起听故事、玩手指游戏。免费，无需预约。','영유아와 보호자가 함께 즐기는 그림책과 손놀이 시간입니다. 무료, 예약 불필요.']);
add({id:'library-gu-choki-pa-20261209',title:'ぐぅちょきぱぁのおはなし会',category:'child',start:'2026-12-09',startTime:'15:30',endTime:'16:00',summary:'「ぐぅちょきぱぁ」による絵本や紙芝居のおはなし会。無料、申込不要です。',source:'市立小樽図書館',organizer:'市立小樽図書館',url:'https://www.otaru-lib.jp/kids_news/56_1.html',price:free,reservation:noBooking,reservationRequired:false},library,
  ['Gu Choki Pa Storytelling','Gu Choki Pa故事會','Gu Choki Pa故事会','구초키파 이야기 모임'],
  ['Picture-book and kamishibai storytelling by Gu Choki Pa. Free; no reservation required.','由Gu Choki Pa帶來繪本與紙芝居故事。免費，無需預約。','由Gu Choki Pa带来绘本与纸芝居故事。免费，无需预约。','구초키파의 그림책·그림 연극 이야기 시간입니다. 무료, 예약 불필요.']);

const radioUrl = 'https://www.city.otaru.lg.jp/docs/2026102800025/';
add({id:'otaru-radio-drama-exhibition-20261114',title:'石山透・山中恒 少年少女ラジオドラマの世界',start:'2026-11-14',end:'2027-02-28',startTime:'09:30',endTime:'17:00',
  excludedDates:['2026-11-16','2026-11-24','2026-11-25','2026-11-30','2026-12-07','2026-12-14','2026-12-21','2026-12-28','2026-12-29','2026-12-30','2026-12-31','2027-01-01','2027-01-02','2027-01-03','2027-01-04','2027-01-12','2027-01-13','2027-01-18','2027-01-25','2027-02-01','2027-02-08','2027-02-12','2027-02-15','2027-02-22','2027-02-24'],
  summary:'小樽出身の石山透と山中恒が残した台本から、少年少女向けラジオドラマの世界を紹介します。一般300円。休館日は公式ページをご確認ください。',source:'市立小樽文学館',organizer:'市立小樽文学館',url:radioUrl,reservation:noBooking,reservationRequired:false,
  price:l('一般300円、高校生・市内70歳以上150円、中学生以下・障がい者と介護者は無料','Adults JPY 300; high-school students and Otaru residents aged 70+ JPY 150; junior-high age and younger, eligible disabled visitors and carers free','成人300日圓；高中生及小樽70歲以上居民150日圓；中學生以下、符合資格的身心障礙者及陪同照護者免費','成人300日元；高中生及小樽70岁以上居民150日元；初中生以下、符合资格的残障人士及陪同护理人员免费','일반 300엔, 고등학생·오타루 거주 70세 이상 150엔, 중학생 이하·해당 장애인과 보호자 무료')
},literature,['石山透 and 山中恒: Radio Drama for Young Listeners','石山透・山中恒：少年少女廣播劇的世界','石山透・山中恒：少年少女广播剧的世界','石山透·山中恒: 어린이 라디오 드라마의 세계'],[
  'Scripts by Otaru-born writers 石山透 and 山中恒 introduce radio drama for young listeners. Adult admission JPY 300. Check the official page for closure dates.','透過小樽出身作家石山透與山中恒的劇本認識少年少女廣播劇。成人門票300日圓，休館日請查官方頁面。','通过小樽出身作家石山透与山中恒的剧本认识少年少女广播剧。成人门票300日元，闭馆日请查官方页面。','오타루 출신 작가 石山透·山中恒의 대본으로 어린이 라디오 드라마를 소개합니다. 일반 입장료 300엔. 휴관일은 공식 안내를 확인하세요.'
]);
for(const [date,title,names,summaries] of [
  ['2026-12-06','講演会「『模範的軍国少年・山中恒』について」',['Lecture: 山中恒’s Wartime Childhood','講座：山中恒的戰時少年歲月','讲座：山中恒的战时少年岁月','강연: 山中恒의 전시 소년 시절'],['FM Otaru presenter 渡辺大助 discusses 山中恒’s wartime childhood. Free; 40 places, advance booking.','FM小樽主持人渡辺大助談山中恒的戰時少年歲月。免費，40人，須預約。','FM小樽主持人渡辺大助谈山中恒的战时少年岁月。免费，40人，须预约。','FM 오타루 진행자 渡辺大助가 山中恒의 전시 소년 시절을 이야기합니다. 무료, 40명, 사전 예약.']],
  ['2026-12-13','講演会「戦後ラジオで大活躍！石山透と山中恒」',['Lecture: 石山透 and 山中恒 on Postwar Radio','講座：戰後廣播中的石山透與山中恒','讲座：战后广播中的石山透与山中恒','강연: 전후 라디오의 石山透와 山中恒'],['Museum director 亀井志乃 discusses the writers’ work in postwar radio. Free; 40 places, advance booking.','文學館館長亀井志乃介紹兩位作家在戰後廣播中的活動。免費，40人，須預約。','文学馆馆长亀井志乃介绍两位作家在战后广播中的活动。免费，40人，须预约。','문학관장 亀井志乃가 두 작가의 전후 라디오 활동을 소개합니다. 무료, 40명, 사전 예약.']]
]) add({id:`otaru-radio-drama-lecture-${date.replaceAll('-','')}`,title,start:date,startTime:'14:00',endTime:'15:30',summary:date==='2026-12-06'?'FMおたるパーソナリティ渡辺大助氏による、山中恒の戦時下の少年時代についての講演。無料、先着40人、事前申込制。':'文学館館長の亀井志乃氏が、石山透と山中恒の戦後ラジオでの活動を紹介します。無料、先着40人、事前申込制。',source:'市立小樽文学館',organizer:'市立小樽文学館',url:radioUrl,price:free,reservationRequired:true,reservationStatus:'required',reservation:l('0134-32-2388へ電話、または文学館1階チケットカウンターで申込。先着40人。','Book at 0134-32-2388 or the museum’s 1F ticket counter; first 40 applicants.','致電0134-32-2388或至文學館1樓售票處預約，先到先得40人。','致电0134-32-2388或到文学馆1层售票处预约，先到先得40人。','0134-32-2388 전화 또는 문학관 1층 매표소 예약, 선착순 40명.')},literatureSeminar,names,summaries);
add({id:'otaru-student-tanka-exhibition-20261115',title:'令和8年度市立小樽文学館学生短歌コンクール作品展',start:'2026-11-15',end:'2026-11-29',startTime:'09:30',endTime:'17:00',excludedDates:['2026-11-16','2026-11-24','2026-11-25'],summary:'学生短歌コンクールに寄せられた作品を展示する無料展。11月16日・24日・25日は休館。企画展や常設展は別途入館料が必要です。',source:'市立小樽文学館',organizer:'市立小樽文学館',url:'https://www.city.otaru.lg.jp/docs/2025111600015/',price:free,reservation:noBooking,reservationRequired:false},venue(l('市立小樽文学館 無料展示スペース','Otaru Literary Museum, free exhibition area','小樽市立文學館免費展區','小樽市立文学馆免费展区','오타루 시립문학관 무료 전시 공간'),literature.address),['Student Tanka Poetry Exhibition 2026','2026年度學生短歌作品展','2026年度学生短歌作品展','2026 학생 단카 시 작품전'],[
  'Student entries in a tanka contest, a traditional short Japanese poetic form. Free; closed November 16, 24 and 25. Other museum exhibitions require admission.','展示學生創作的日本傳統短詩「短歌」。免費；11月16、24、25日休館，其他企劃與常設展另收費。','展示学生创作的日本传统短诗“短歌”。免费；11月16、24、25日闭馆，其他专题与常设展另收费。','일본 전통 단시인 단카 공모전의 학생 작품을 전시합니다. 무료. 11월 16·24·25일 휴관, 다른 전시는 별도 입장료 필요.'
]);
const stoneUrl = 'https://otaru.gr.jp/fall?cond=441953';
add({id:'otaru-stone-circles-exhibition-20261112',title:'環状列石 ―それは小樽・忍路から始まった―',start:'2026-11-12',end:'2026-12-06',startTime:'09:30',endTime:'17:00',excludedDates:['2026-11-17','2026-11-24','2026-12-01'],summary:'忍路環状列石や縄文遺跡の環状列石を紹介するパネル展。エントランスホールのため入館料も不要です。火曜休館。',source:'小樽観光協会',organizer:'おたる縄文人の会',url:stoneUrl,price:free,reservation:noBooking,reservationRequired:false},venue(l('小樽市総合博物館 本館エントランスホール','Otaru Museum Main Building, entrance hall','小樽市綜合博物館本館入口大廳','小樽市综合博物馆本馆入口大厅','오타루시 종합박물관 본관 입구 홀'),museumOutdoor.address),['Stone Circles: Otaru and Oshoro','環狀列石：從小樽忍路出發','环状列石：从小樽忍路出发','환상열석: 오타루 오쇼로에서 시작하다'],[
  'A panel exhibition about Oshoro’s stone circle and other Jomon-period sites. Free entry to the entrance-hall exhibition; closed Tuesdays.','以展板介紹忍路環狀列石與其他繩文遺跡。位於入口大廳，無需入館費；週二休館。','以展板介绍忍路环状列石与其他绳文遗址。位于入口大厅，无需门票；周二闭馆。','오쇼로 환상열석과 조몬 시대 유적을 소개하는 패널 전시입니다. 입구 홀 전시로 입장료도 무료이며 화요일 휴관.'
]);
add({id:'otaru-stone-circles-lecture-20261129',title:'講演会「北東北を中心とした特異な埋葬と環状列石」',start:'2026-11-29',startTime:'13:30',endTime:'15:30',doorsOpenTime:'13:00',time:'13:00開場／13:30〜15:30',summary:'青森市文化遺産課の児玉大成氏が、北東北の埋葬と環状列石について解説します。入場無料、申込不要。パネル展とは会場が異なります。',source:'小樽観光協会',organizer:'おたる縄文人の会',url:stoneUrl,price:free,reservation:noBooking,reservationRequired:false},venue(l('小樽港観光船ターミナル 多目的ホール','Otaru Port Sightseeing Boat Terminal, multipurpose hall','小樽港觀光船碼頭多功能廳','小樽港观光船码头多功能厅','오타루항 관광선 터미널 다목적 홀'),'北海道小樽市港町4-1'),['Lecture: Burials and Stone Circles in Northern Tohoku','講座：北東北的埋葬與環狀列石','讲座：北东北的埋葬与环状列石','강연: 북부 도호쿠의 매장과 환상열석'],[
  '児玉大成 from Aomori City’s cultural heritage division discusses burials and stone circles in northern Tohoku. Free, no booking. Doors 1 PM JST. This venue differs from the panel exhibition.','青森市文化遺產課児玉大成介紹北東北的埋葬與環狀列石。免費，免預約，13:00入場。會場與展板展不同。','青森市文化遗产课児玉大成介绍北东北的埋葬与环状列石。免费，免预约，13:00入场。会场与展板展不同。','아오모리시 문화유산과의 児玉大成가 북부 도호쿠의 매장과 환상열석을 소개합니다. 무료, 예약 불필요, 13:00 입장. 패널 전시와 장소가 다릅니다.'
]);

for(const day of ['02','09']) add({id:`otaru-basic-balance-ball-202612${day}`,title:'基本のバランスボール教室',start:`2026-12-${day}`,startTime:'11:00',endTime:'11:40',
  summary:'バランスボールを使う基本的な運動教室。無料、定員10人、1回のみの参加も可能。11月22日までに申込、応募多数は抽選です。在学のみの場合の対象条件は体育館へ確認してください。',source:'小樽市 生涯スポーツ課',organizer:'小樽市／シンコースポーツ北海道',url:'https://www.city.otaru.lg.jp/docs/2026040600169/',registrationUrl:'https://forms.cloud.microsoft/r/Mu40VrXLD0',price:free,reservationRequired:true,reservationStatus:'required',
  audience:l('市内在住・在勤者。市内在学のみの場合は体育館へ要確認（公式内に記載差あり）','Otaru residents and workers; students who neither live nor work in Otaru should confirm eligibility with the gym, as the official page differs on this point','小樽居民及在市內工作者；僅在市內就學者請向體育館確認資格（官方頁面記載不一致）','小樽居民及在市内工作者；仅在市内就学者请向体育馆确认资格（官方页面记载不一致）','오타루 거주·근무자. 재학만 해당하는 경우 체육관에 자격 확인 필요(공식 안내에 차이 있음)'),
  reservation:l('11月2〜22日、公式フォームまたは総合体育館で申込。10人、応募多数は抽選。','Apply November 2–22 via the official form or at the gym. 10 places; lottery if oversubscribed.','11月2至22日由官方表單或至綜合體育館報名。10人，超額抽籤。','11月2至22日通过官方表单或到综合体育馆报名。10人，超额抽签。','11월 2~22일 공식 양식 또는 종합체육관 신청. 10명, 초과 시 추첨.')
},venue(l('小樽市総合体育館 第2体育室','Otaru General Gymnasium, Gym 2','小樽市綜合體育館第2體育室','小樽市综合体育馆第2体育室','오타루시 종합체육관 제2체육실'),'北海道小樽市花園5丁目2-2'),['Basic Exercise-Ball Class','基礎平衡球運動課','基础平衡球运动课','기초 밸런스볼 운동 교실'],[
  'A basic exercise-ball class. Free, 10 places; attending one session is allowed. Apply by November 22; lottery if oversubscribed. Students only studying in Otaru should confirm eligibility with the gym.',
  '平衡球基礎運動課。免費，10人，可只參加一場。11月22日前報名，超額抽籤。僅在小樽就學者請向體育館確認資格。',
  '平衡球基础运动课。免费，10人，可只参加一场。11月22日前报名，超额抽签。仅在小樽就学者请向体育馆确认资格。',
  '밸런스볼 기초 운동입니다. 무료, 10명, 1회만 참가 가능. 11월 22일까지 신청, 초과 시 추첨. 재학만 해당하는 경우 체육관에 자격을 확인하세요.'
]);

// Rechecked 2026-11-16: the published application deadlines have passed.
// Closed registration is distinct from a full event or a cancellation.
for (const [id, summaries, reservation] of [
  ['otaru-parent-aroma-care-20261117', l(
    '未就学児の保護者向けのアロマオイルを使った手のセルフケア体験。保護者7人・託児7人まで。申込は11月10日で終了しました。',
    'Aromatic-oil hand care for parents of preschool children. Seven adults, with childcare for up to seven children. Registration closed November 10.',
    '為未就學兒童家長舉辦的芳香精油手部護理體驗。家長7人、托育最多7人。報名已於11月10日截止。',
    '为学龄前儿童家长举办的芳香精油手部护理体验。家长7人、托育最多7人。报名已于11月10日截止。',
    '미취학 아동 보호자를 위한 아로마 오일 손 관리 체험. 보호자 7명, 돌봄 최대 7명. 신청은 11월 10일 마감되었습니다.'),
    l('申込終了（11月10日締切）。','Registration closed (November 10 deadline).','報名已截止（11月10日）。','报名已截止（11月10日）。','신청 마감(11월 10일).')],
  ['otaru-child-oral-care-20261127', l(
    '歯科衛生士から乳幼児の口の健康と歯みがきのコツを学ぶ講座。未就学児と保護者10組。申込は11月10日で終了しました。',
    'Learn about young children’s oral health and toothbrushing from a dental hygienist. For preschool children and guardians, 10 groups. Registration closed November 10.',
    '由牙科衛生士介紹嬰幼兒口腔健康與刷牙方法。未就學兒童與家長10組。報名已於11月10日截止。',
    '由牙科卫生士介绍婴幼儿口腔健康与刷牙方法。学龄前儿童与家长10组。报名已于11月10日截止。',
    '치과위생사에게 영유아 구강 건강과 양치법을 배우는 강좌. 미취학 아동과 보호자 10팀. 신청은 11월 10일 마감되었습니다.'),
    l('申込終了（11月10日締切）。','Registration closed (November 10 deadline).','報名已截止（11月10日）。','报名已截止（11月10日）。','신청 마감(11월 10일).')],
]) {
  const event=events.find(item=>item.id===id);
  Object.assign(event,{summary:summaries.ja,reservation,reservationStatus:'closed',sourceCheckedAt:'2026-11-16',updatedAt:'2026-11-16'});
  for(const lang of langs) Object.assign(event.translations[lang],{summary:summaries[lang],description:summaries[lang],reservation:reservation[lang]});
}

// Rechecked 2026-11-28: deadlines passed; this does not imply full capacity.
for(const event of events.filter(e=>e.id.startsWith('sukusuku-hiyoko-202612')||e.id.startsWith('otaru-basic-balance-ball-202612')||e.id==='otaru-shinkansen-construction-tour-20261212')) {
 const day=event.id.startsWith('sukusuku-')?'25':event.id.startsWith('otaru-basic-')?'22':'27';
 const closed=l(`申込終了（11月${day}日締切）。`,`Registration closed (November ${day} deadline).`,`報名已截止（11月${day}日）。`,`报名已截止（11月${day}日）。`,`신청 마감(11월 ${day}일).`);
 event.reservationStatus='closed';
 event.reservation=closed;
 event.sourceCheckedAt='2026-11-28';
 event.updatedAt='2026-11-28';
 event.summary=`${event.summary} ${closed.ja}`;
 for(const lang of langs){const t=event.translations[lang];t.summary=`${t.summary} ${closed[lang]}`;t.description=t.summary;t.reservation=closed[lang];}
}

export default events;
