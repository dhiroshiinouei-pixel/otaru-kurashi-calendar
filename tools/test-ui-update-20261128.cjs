const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const base = (process.env.TEST_URL || 'http://127.0.0.1:4173').replace(/\/$/, '');
const output = process.env.TEST_OUTPUT_PREFIX || '/private/tmp/otaru-update-20261128';
const locales = [['','ja'], ['en/','en'], ['zh-hant/','zh-Hant'], ['zh-hans/','zh-Hans'], ['ko/','ko']];

(async () => {
  const browser = await chromium.launch({headless:true, executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  const errors = [];
  try {
    const context = await browser.newContext({viewport:{width:390,height:844}, timezoneId:'Asia/Tokyo', reducedMotion:'reduce'});
    await context.route('**/*', route => new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort());
    const page = await context.newPage();
    page.on('pageerror', e => errors.push(e.message));
    page.setDefaultTimeout(15000);
    for (const [prefix, lang] of locales) {
      await page.goto(`${base}/${prefix}?month=2026-12&view=calendar`, {waitUntil:'domcontentloaded'});
      await page.waitForSelector('#calendarGrid .day-open');
      const event = await page.evaluate(() => window.OTARU_PAGE_DATA.events.find(e => e.id === 'otaru-wingbay-christmas-concert-20261205'));
      assert(event, `${lang}: new event loaded`);
      await page.locator('#eventSearch').fill(event.title);
      await page.waitForFunction(title => document.querySelector('#eventList')?.textContent.includes(title), event.title);
      assert.equal(await page.locator('#eventList .event-card').count(), 1, `${lang}: unique search result`);
      await page.locator('#viewCalendar').click();
      await page.locator('[data-date="2026-12-05"] .day-open').click();
      assert((await page.locator('#modalBody').innerText()).includes(event.title));
      await page.keyboard.press('Escape');
      await page.locator('#resetFilters').click();
      const month = await page.locator('#monthTitle').innerText();
      await page.locator('button[onclick="changeMonth(1)"]').click();
      assert.notEqual(await page.locator('#monthTitle').innerText(), month);
      await page.locator('button[onclick="changeMonth(-1)"]').click();
      assert.equal(await page.locator('#monthTitle').innerText(), month);
      await page.locator('[data-filter="business"]').click();
      assert.equal(await page.locator('#eventList .event-card:not(.category-business)').count(), 0);
      await page.goto(`${base}/${prefix}events/${event.slug}/`, {waitUntil:'domcontentloaded'});
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
      assert((await page.locator('main').innerText()).includes(event.title));
      const official = await page.locator('.source a').first().getAttribute('href');
      assert.equal(official, event.url);
      const calendar = new URL(await page.locator('a[href*="calendar.google.com/calendar/render"]').first().getAttribute('href'));
      assert.equal(calendar.searchParams.get('ctz'), 'Asia/Tokyo');
      assert.equal(calendar.searchParams.get('dates'), '20261205T130000/20261205T140000');
      assert.equal(calendar.searchParams.get('text'), event.title);
      const map = new URL(await page.locator('a[href*="google.com/maps/search/"]').first().getAttribute('href'));
      assert.equal(map.searchParams.get('query'), event.mapQuery);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      if (lang === 'ja' || lang === 'en') await page.screenshot({path:`${output}-new-detail-${lang}.png`,fullPage:true});
    }
    for (const width of [320,375,390,768,1024,1440]) {
      await page.setViewportSize({width,height:1000});
      await page.goto(`${base}/?month=2026-12&view=calendar`, {waitUntil:'domcontentloaded'});
      await page.waitForSelector('#calendarGrid .day-open');
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `December ${width}px`);
      await page.locator('#calendar').scrollIntoViewIfNeeded();
      await page.screenshot({path:`${output}-december-${width}.png`});
    }
    // Static event pages are useful without JavaScript, including translated content.
    const staticContext = await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
    await staticContext.route('**/*', route => new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort());
    const staticPage = await staticContext.newPage();
    for (const [prefix,lang] of locales) {
      const response = await staticPage.goto(`${base}/${prefix}events/otaru-wingbay-christmas-concert-20261205/`, {waitUntil:'domcontentloaded'});
      assert.equal(response.status(), 200);
      assert((await staticPage.locator('main').innerText()).includes('2026'));
      assert.equal(await staticPage.locator('a[href*="calendar.google.com/calendar/render"]').count(), 1);
      assert(await staticPage.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `No JS ${lang}`);
    }
    await staticContext.close();
    assert.deepEqual(errors, []);
    console.log('PASS: five-language new-event search, date modal, month navigation, category filter, official/map/Google Calendar links, JST times, six December viewport sizes, JavaScript-disabled details and no runtime errors.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode=1; });
