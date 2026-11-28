import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import child from '../data/events-child-civic-20261128.mjs';
import tourism from '../data/events-tourism-20261128.mjs';
import business from '../data/events-business-20261128.mjs';
import resident from '../data/events-resident-20261128.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const data=html=>JSON.parse(html.match(/window\.OTARU_PAGE_DATA=(.*?);<\/script>/s)[1]);
const baseline='18d5a5fb';
const previous=data(execFileSync('git',['show',`${baseline}:index.html`],{cwd:root,encoding:'utf8',maxBuffer:15*1024*1024}));
const current=data(read('index.html'));
const added=[...child,...tourism,...business,...resident];
assert.equal(added.length,60);
assert.equal(current.events.length,529);
assert.equal(new Set(current.events.map(e=>e.id)).size,529);
for(const old of previous.events) assert(current.events.some(e=>e.id===old.id&&e.slug===old.slug),`Preserve existing URL ${old.id}`);
for(const raw of added){
 assert(!previous.events.some(e=>e.id===raw.id),`Not duplicated ${raw.id}`);
 assert(!previous.events.some(e=>e.title===raw.title&&e.start===raw.start&&e.end===raw.end),`No title/date duplicate ${raw.id}`);
 assert.equal(raw.sourceCheckedAt,'2026-11-28');
 for(const lang of ['en','zh-Hant','zh-Hans','ko'])for(const k of ['name','summary','description','venueName'])assert(raw.translations[lang][k],`${raw.id} ${lang} ${k}`);
}
const closedIds=['otaru-healthy-cooking-20261211','otaru-senior-smartphone-20261211','otaru-basic-balance-ball-20261202','otaru-basic-balance-ball-20261209','otaru-shinkansen-construction-tour-20261212','otaru-japanese-class-20261128'];
const labels={ja:'受付終了',en:'Registration closed','zh-Hant':'報名已截止','zh-Hans':'报名已截止',ko:'신청 마감'};
for(const [prefix,lang] of [['','ja'],['en/','en'],['zh-hant/','zh-Hant'],['zh-hans/','zh-Hans'],['ko/','ko']]){
 const localized=data(read(prefix+'index.html'));
 assert.equal(localized.events.length,529);
 for(const raw of added){
  const event=localized.events.find(e=>e.id===raw.id);assert(event,raw.id);
  for(const k of ['start','end','url'])assert.equal(event[k],raw[k]);
  assert.equal(event.calendarParams.ctz,'Asia/Tokyo');
  if(lang!=='ja')assert.notEqual(event.summary,raw.summary);
  const html=read(`${prefix}events/${event.slug}/index.html`);
  assert(html.includes('2026-11-28'));
  assert(html.includes(event.url.replaceAll('&','&amp;')));
  const graphs=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap(m=>{const j=JSON.parse(m[1]);return j['@graph']||j;});
  const structured=graphs.find(g=>g['@type']==='Event');assert(structured);
  assert.equal(structured.inLanguage,lang);
  for(const key of ['startDate','endDate'])if(structured[key]?.includes('T'))assert(structured[key].endsWith('+09:00'));
 }
 for(const id of closedIds)assert.equal(localized.events.find(e=>e.id===id)?.statusLabel,labels[lang],`${lang} closed ${id}`);
 const sale=localized.events.find(e=>e.id==='otaru-business-support-market-20261208');
 assert.equal(sale.calendarParams.dates,'20261208T103000/20261208T160000');
 const festival=localized.events.find(e=>e.id==='otaru-school-culture-festival-20261206');assert(festival.timeDisplay.includes('10:40'));assert(!festival.timeDisplay.includes('17:00'));
}
assert.deepEqual(resident.map(e=>e.start),['02','07','08','09','10','11','14','15','16','21'].map(d=>`2026-12-${d}`));
assert(resident.every(e=>!e.endTime));
const ongoing=JSON.parse(read('data/ongoing.json')),translations=JSON.parse(read('data/ongoing-translations.json'));
assert.equal(ongoing.find(e=>e.title==='小樽ジョブナビEXPO2027 出展企業募集').expiresAt,'2026-11-30');
assert.equal(ongoing.find(e=>e.title==='小樽市営住宅 12月入居者募集').expiresAt,'2026-12-07');
assert(!ongoing.find(e=>e.title==='小樽市 パブリックコメント募集予定').summary.includes('体育館'));
for(const e of ongoing.filter(e=>e.sourceCheckedAt==='2026-11-28'))for(const lang of ['en','zh-Hant','zh-Hans','ko'])for(const k of ['title','summary','label'])assert(translations[e.title]?.[lang]?.[k],`${e.title} ${lang} ${k}`);
const population=JSON.parse(read('data/population.json'));assert.equal(population.population,100498);assert.equal(population.asOf,'2026-10-31');
for(const file of ['assets/site.css','assets/renewal.css','assets/everyday.css','assets/everyday.js','assets/submission.js','robots.txt','_headers','_redirects','data/garbage-regions.json','data/garbage-patterns.json']){
 if(!fs.existsSync(path.join(root,file)))continue;
 assert.equal(read(file),execFileSync('git',['show',`${baseline}:${file}`],{cwd:root,encoding:'utf8'}),`Unrelated asset/config unchanged ${file}`);
}
console.log('PASS: 60 new events, 469 preserved event URLs, 5 languages, verified dates/statuses/SEO, unchanged UI and configuration.');
