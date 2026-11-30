const copy = {
  ja: {
    place: '北海道・小樽市',
    title: ['小樽暮らし', 'カレンダー'],
    description: '地域の催しや親子の体験、仕事の説明会を探せます。',
    today: '今日の予定', weekend: '今週末の予定', nav: '日程から探す',
    photo: '夕暮れの小樽運河と倉庫群',
  },
  en: {
    place: 'Otaru, Hokkaido',
    title: ['Otaru Events', ' Calendar'],
    description: 'Find local events, family activities and job fairs by date.',
    today: 'Today’s events', weekend: 'This weekend', nav: 'Explore by date',
    photo: 'The Otaru Canal and its warehouses at dusk',
  },
  'zh-Hant': {
    place: '北海道・小樽市',
    title: ['小樽活動', '日曆'],
    description: '按日期查找在地活動、親子體驗與就業說明會。',
    today: '今日活動', weekend: '本週末活動', nav: '依日期瀏覽',
    photo: '黃昏時分的小樽運河與沿岸倉庫',
  },
  'zh-Hans': {
    place: '北海道・小樽市',
    title: ['小樽活动', '日历'],
    description: '按日期查找当地活动、亲子体验和就业说明会。',
    today: '今日活动', weekend: '本周末活动', nav: '按日期浏览',
    photo: '黄昏时分的小樽运河与沿岸仓库',
  },
  ko: {
    place: '홋카이도 오타루시',
    title: ['오타루 행사', ' 캘린더'],
    description: '지역 행사와 가족 체험, 채용 설명회를 날짜별로 찾아보세요.',
    today: '오늘의 행사', weekend: '이번 주말 행사', nav: '날짜별로 찾기',
    photo: '해 질 무렵의 오타루 운하와 강변 창고',
  },
};

export function renderHomeHero(lang, escape) {
  const text = copy[lang];
  const title = text.title.map(part => `<span>${escape(part)}</span>`).join('');
  return `<section class="port-masthead wrap" aria-labelledby="port-masthead-title">
    <picture>
      <source type="image/webp" srcset="/assets/otaru-canal-640.webp 640w, /assets/otaru-canal-1440.webp 1440w" sizes="(max-width: 640px) calc(100vw - 28px), (max-width: 1196px) calc(100vw - 56px), 1140px">
      <img class="port-masthead-photo" src="/assets/otaru-canal-photo-20260713.jpg" alt="${escape(text.photo)}" width="1672" height="941" fetchpriority="high">
    </picture>
    <div class="port-masthead-copy">
      <p class="port-masthead-place">${escape(text.place)}</p>
      <h1 id="port-masthead-title">${title}</h1>
      <p class="port-masthead-description">${escape(text.description)}</p>
      <nav class="port-masthead-links js-only" aria-label="${escape(text.nav)}">
        <a href="?range=today&amp;view=list#monthlyPanel">${escape(text.today)} <span aria-hidden="true">→</span></a>
        <a href="?range=weekend&amp;view=list#monthlyPanel">${escape(text.weekend)} <span aria-hidden="true">→</span></a>
      </nav>
    </div>
  </section>`;
}
