import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const locales = [['', 'ja'], ['en', 'en'], ['zh-hant', 'zh-Hant'], ['zh-hans', 'zh-Hans'], ['ko', 'ko']];
const pageData = html => JSON.parse(html.match(/window\.OTARU_PAGE_DATA=(.*?);<\/script>/s)[1]);
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
const current = pageData(read('index.html'));
const previous = pageData(execFileSync('git', ['show', 'a28bd8950e03dc60a760a9a9d1dd0efe906a9ab4:index.html'], {cwd:root, encoding:'utf8', maxBuffer:15*1024*1024}));
const oldIds = new Set(previous.events.map(e => e.id));
const added = current.events.filter(e => !oldIds.has(e.id));
assert.equal(added.length, 42);
assert.equal(current.events.length, 469);
assert.equal(new Set(current.events.map(e => e.id)).size, current.events.length);
for (const old of previous.events) assert(current.events.some(e => e.id === old.id && e.slug === old.slug), `Preserved event URL: ${old.id}`);
for (const event of added) {
  assert.equal(event.calendarParams.ctz, 'Asia/Tokyo');
  assert(event.start <= event.end);
  assert(!current.events.some(e => e.id !== event.id && e.title === event.title && e.start === event.start && e.end === event.end), `Duplicate: ${event.id}`);
}
for (const [locale, lang] of locales) {
  const prefix = locale ? locale + '/' : '';
  const html = read(prefix + 'index.html');
  const data = pageData(html);
  assert.equal(data.events.length, current.events.length);
  assert(html.includes('100,498'), `Latest population ${lang}`);
  for (const original of added) {
    const event = data.events.find(e => e.id === original.id);
    assert.equal(event.start, original.start);
    assert.equal(event.end, original.end);
    assert.equal(event.url, original.url);
    if (locale) assert.notEqual(event.summary, original.summary, `Translated summary ${lang}: ${event.id}`);
    const detail = read(`${prefix}events/${event.slug}/index.html`);
    assert(detail.includes('2026-11-16'), `Verified date ${event.id}`);
    assert(detail.includes('calendar.google.com/calendar/render'), `Calendar link ${event.id}`);
    assert(detail.includes(event.url.replaceAll('&', '&amp;')), `Official source ${event.id}`);
    const graphs = [...detail.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap(m => {
      const json = JSON.parse(m[1]); return json['@graph'] || json;
    });
    const structured = graphs.find(g => g['@type'] === 'Event');
    assert(structured, `Event JSON-LD ${event.id}`);
    assert.equal(structured.inLanguage, lang);
    assert(!JSON.stringify(structured).includes('schema.org/EventCompleted'));
    for (const key of ['startDate', 'endDate']) if (structured[key]?.includes('T')) assert(structured[key].endsWith('+09:00'));
  }
  for (const id of ['otaru-art-base-nakasendo-talk-20261107', 'otaru-art-base-nakasendo-talk-20261123']) {
    assert.equal(data.events.find(e => e.id === id)?.eventStatus, 'EventCancelled', `Official cancellation ${lang} ${id}`);
  }
  for (const id of ['otaru-aquarium-otaria-tour-20261121', 'otaru-aquarium-otaria-tour-20261122', 'otaru-art-healing-concert-20261121']) {
    const event = data.events.find(e => e.id === id);
    assert(event, id);
    assert.equal(event.statusLabel, {ja:'受付終了・満席', en:'Full / registration closed', 'zh-Hant':'已額滿／報名結束', 'zh-Hans':'已满／报名结束', ko:'마감・만석'}[lang], `Full capacity ${lang} ${id}`);
  }
  for (const id of ['otaru-senior-smartphone-20261125', 'otaru-business-succession-consultation-20261120', 'otaru-parent-aroma-care-20261117', 'otaru-child-oral-care-20261127', 'otaru-elementary-soccer-20261121', 'otaru-elementary-soccer-20261128']) {
    assert.equal(data.events.find(e => e.id === id)?.statusLabel, {ja:'受付終了', en:'Registration closed', 'zh-Hant':'報名已截止', 'zh-Hans':'报名已截止', ko:'신청 마감'}[lang], `Closed application ${lang} ${id}`);
  }
}
const population = JSON.parse(read('data/population.json'));
assert.equal(population.population, 100498);
assert.equal(population.asOf, '2026-10-31');
const ongoing = JSON.parse(read('data/ongoing.json'));
const oldOngoing = JSON.parse(execFileSync('git', ['show', 'a28bd895:data/ongoing.json'], {cwd:root, encoding:'utf8'}));
const newOngoing = ongoing.filter(item => !oldOngoing.some(old => old.title === item.title));
assert.equal(newOngoing.length, 5);
const ongoingTranslations = JSON.parse(read('data/ongoing-translations.json'));
for (const item of newOngoing) {
  assert.equal(item.sourceCheckedAt, '2026-11-16');
  for (const lang of ['en', 'zh-Hant', 'zh-Hans', 'ko']) {
    for (const key of ['title', 'label', 'summary']) assert(ongoingTranslations[item.title]?.[lang]?.[key], `Ongoing translation ${lang}: ${item.title} ${key}`);
  }
}
for (const file of ['assets/site.css', 'assets/renewal.css', 'assets/everyday.css', 'assets/everyday.js', 'assets/submission.js', 'robots.txt', '_headers', '_redirects']) {
  if (!fs.existsSync(path.join(root, file))) continue;
  const old = execFileSync('git', ['show', `a28bd8950e03dc60a760a9a9d1dd0efe906a9ab4:${file}`], {cwd:root, encoding:'utf8'});
  assert.equal(read(file), old, `Unrelated configuration preserved: ${file}`);
}
console.log(`PASS: ${added.length} new events; ${previous.events.length} existing IDs/URLs retained; five-language facts, JSON-LD, cancellations, sold-out/closed status and October population verified.`);
