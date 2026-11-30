// Usage: TEST_URL=http://127.0.0.1:4248 node tools/test-discovery-renewal.cjs
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const origin = new URL(process.env.TEST_URL || 'http://127.0.0.1:4248').origin;
const langs = ['/', '/en/', '/zh-hant/', '/zh-hans/', '/ko/'];

(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const ctx = await browser.newContext({viewport:{width:390,height:844}, timezoneId:'Asia/Tokyo', reducedMotion:'reduce'});
    await ctx.route('**/*', r => new URL(r.request().url()).origin === origin ? r.continue() : r.abort());
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    for (const lang of langs) {
      await page.goto(origin + lang);
      await page.locator('.port-masthead-links a').last().click();
      await page.waitForSelector('[data-range="weekend"][aria-pressed="true"]');
      assert.equal(new URL(page.url()).hash, '#monthlyPanel');
      assert.equal(new URL(page.url()).pathname, lang);
      assert.equal(await page.locator('#viewList').getAttribute('aria-pressed'), 'true');
      const order = await page.evaluate(() =>
        !!(document.querySelector('#eventList').compareDocumentPosition(document.querySelector('#periodEvents')) & Node.DOCUMENT_POSITION_FOLLOWING));
      assert(order, 'Display date-specific events before long-running events');
      assert.equal(await page.locator('[data-lang-link]').count(), 5);
      assert(await page.locator('[data-lang-link]').evaluateAll(a => a.every(l => l.origin === location.origin && new URL(l.href).searchParams.get('range') === 'weekend')));
      await page.goto(origin + lang + 'privacy/');
      await page.locator('.policy-contents summary').click();
      const link = page.locator('.policy-contents li a').first();
      const target = await link.getAttribute('href');
      await link.click();
      assert.equal(await page.locator(target).count(), 1);
      assert.equal(new URL(page.url()).hash, target);
    }
    await page.goto(origin + '/?view=list#garbage');
    const area = await page.locator('#garbageRegionList option').first().getAttribute('value');
    await page.locator('#garbageRegion').fill(area);
    await page.locator('#garbageDate').fill('2026-12-01');
    await page.evaluate(() => {document.querySelector('#garbageResult').textContent = '';});
    await page.locator('#garbageRegion').press('Enter');
    await page.waitForSelector('#garbageResult .garbage-result-head');
    assert((await page.locator('#garbageResult').innerText()).includes(area));
    assert.deepEqual(errors, []);
    console.log('PASS: five localized weekend shortcuts, result grouping, same-host locale links, policy navigation, garbage lookup from keyboard.');
  } finally { await browser.close(); }
})().catch(error => {console.error(error);process.exitCode=1;});
