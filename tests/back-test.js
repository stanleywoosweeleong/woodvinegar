// Checks the Back button: it steps back one section at a time (as in Soil Recovery), returns to the same
// place on the page, closes an open dialog first, and undoes a jump to a source.
// Usage: node tests/back-test.js [path/to/index.html]
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(process.argv[2] || 'index.html');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const sec = () => p.evaluate(() => document.querySelector('.sec:not([hidden])').dataset.s);
  const back = async () => { await p.goBack(); await p.waitForTimeout(150); };
  await p.goto(file);
  await p.click('#langPick [data-pick="en"]');
  await p.waitForTimeout(150);
  ok(await p.isHidden('#langDlg'), 'language picker closes after a choice');
  ok(await sec() === 'home', 'opens on the overview');

  // Back while the first-launch picker is open does not leave it unanswered
  const p2 = await b.newPage(); await p2.goto(file); await p2.goBack().catch(() => {}); await p2.waitForTimeout(150);
  ok(await p2.isVisible('#langDlg'), 'Back cannot skip the first-launch language picker');
  await p2.close();

  // next, next, tab → Back walks the same way back
  await p.click('#nextBtn'); await p.waitForTimeout(550);
  await p.click('#nextBtn'); await p.waitForTimeout(550);
  await p.$eval('#tabs [data-sec="uses"]', e => e.click());
  ok(await sec() === 'uses', 'tabs move to Farm uses');
  await back(); ok(await sec() === 'refine', 'Back → Refining');
  await back(); ok(await sec() === 'make', 'Back → How it is made');
  await back(); ok(await sec() === 'home', 'Back → Overview');
  await p.goForward(); await p.waitForTimeout(150); ok(await sec() === 'make', 'Forward → How it is made');

  // double tap moves one section only
  await p.dblclick('#nextBtn'); await p.waitForTimeout(150);
  ok(await sec() === 'refine', 'a quick double tap moves one section');

  // scroll position comes back
  await p.$eval('#tabs [data-sec="uses"]', e => e.click());
  await p.evaluate(() => scrollTo(0, 1500)); await p.waitForTimeout(100);
  const y = await p.evaluate(() => scrollY);
  await p.$eval('#tabs [data-sec="calc"]', e => e.click()); // tap without Playwright's scroll-into-view
  ok(await p.evaluate(() => scrollY) === 0, 'a new section starts at the top');
  await back();
  ok(await sec() === 'uses' && Math.abs(await p.evaluate(() => scrollY) - y) < 5, 'Back returns to the same place on the page');

  // each section remembers its spot for Previous / Next / the list; the calculator button and the logo open at the top
  await p.$eval('#tabs [data-sec="uses"]', e => e.click());
  const yu = await p.evaluate(() => { const b = document.querySelector('#sec-uses [data-calc="1"]'); b.scrollIntoView({ block: 'center' }); return scrollY; });
  await p.$eval('#sec-uses [data-calc="1"]', e => e.click()); await p.waitForTimeout(150);
  ok(await sec() === 'calc' && await p.evaluate(() => scrollY) === 0, 'the calculator button opens the calculator at the top');
  await p.evaluate(() => scrollTo(0, 200)); await p.waitForTimeout(400);
  await p.click('#prevBtn'); await p.waitForTimeout(150);
  ok(await sec() === 'uses' && Math.abs(await p.evaluate(() => scrollY) - yu) < 5, 'Previous returns to the same card in Farm uses');
  await p.waitForTimeout(400); await p.click('#nextBtn'); await p.waitForTimeout(150);
  ok(await sec() === 'calc' && Math.abs(await p.evaluate(() => scrollY) - 200) < 5, 'Next returns to the same spot in the calculator');
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(400); await p.click('#prevBtn'); await p.waitForTimeout(150);
  await p.click('#curBtn'); await p.waitForTimeout(80); await p.$eval('#menuList [data-sec="uses"]', e => e.click()); await p.waitForTimeout(150);
  ok(await sec() === 'uses' && await p.evaluate(() => scrollY) === 0, 'picking the section you are on from the list goes to its top');
  await p.evaluate(() => scrollTo(0, 900)); await p.$eval('#brand', e => e.click()); await p.waitForTimeout(150);
  await p.evaluate(() => scrollTo(0, 300)); await p.$eval('#tabs [data-sec="uses"]', e => e.click()); await p.waitForTimeout(150);
  ok(Math.abs(await p.evaluate(() => scrollY) - 900) < 5, 'the section list returns to the remembered spot');
  await p.$eval('#brand', e => e.click()); await p.waitForTimeout(150);
  ok(await sec() === 'home' && await p.evaluate(() => scrollY) === 0, 'the logo opens Overview at the top');
  await p.$eval('#tabs [data-sec="refine"]', e => e.click()); await p.waitForTimeout(150); // the later checks expect Refining before Farm uses
  await p.$eval('#tabs [data-sec="uses"]', e => e.click()); await p.waitForTimeout(150);

  // a citation jumps to Sources; Back comes back to the same place
  const y2 = await p.evaluate(() => { const a = [...document.querySelectorAll('#sec-uses sup.cite a')].find(a => a.getBoundingClientRect().top > 100); a.scrollIntoView({ block: 'center' }); return scrollY; });
  await p.evaluate(() => [...document.querySelectorAll('#sec-uses sup.cite a')].find(a => { const r = a.getBoundingClientRect(); return r.top > 100 && r.bottom < innerHeight - 80; }).click());
  await p.waitForTimeout(150);
  ok(await sec() === 'sources' && /#src-\d+/.test(p.url()), 'citation opens its source');
  await back();
  ok(await sec() === 'uses' && Math.abs(await p.evaluate(() => scrollY) - y2) < 5, 'Back from a source returns to the citation');

  // dialogs: Back closes them and stays in the section
  for (const [btn, dlg] of [['#shareBtn', '#shareDlg'], ['#curBtn', '#menuDlg'], ['#langBtn', '#langDlg']]) {
    await p.click(btn); await p.waitForTimeout(80);
    ok(await p.isVisible(dlg), `${dlg} opens`);
    await back();
    ok(await p.isHidden(dlg) && await sec() === 'uses', `Back closes ${dlg} and stays on the page`);
  }
  // closing with × does not leave an extra Back step behind
  await p.click('#shareBtn'); await p.click('#shareClose'); await p.waitForTimeout(150);
  ok(await p.isHidden('#shareDlg'), '× closes the share box');
  await back(); ok(await sec() === 'refine', 'after ×, Back goes to the previous section');

  // picking a section from the list: Back returns to where the list was opened
  await p.click('#curBtn'); await p.click('#menuList [data-sec="safety"]'); await p.waitForTimeout(150);
  ok(await sec() === 'safety' && await p.isHidden('#menuDlg'), 'section list moves to Safety');
  await back(); ok(await sec() === 'refine' && await p.isHidden('#menuDlg'), 'Back from Safety → Refining (list not reopened)');

  // the list shows 8 numbered sections, a divider, then glossary and sources
  const nums = await p.$$eval('#menuList .n', a => a.map(x => x.textContent));
  ok(nums.join(',') === '1,2,3,4,5,6,7,8,,' && await p.$$eval('#menuList hr', a => a.length) === 1, 'list numbers 1–8, divider, then reference pages');

  // a use card's calculator button, then Back
  await p.$eval('#tabs [data-sec="uses"]', e => e.click()); await p.click('[data-calc="2"]'); await p.waitForTimeout(100);
  ok(await sec() === 'calc', 'calculator button opens the calculator');
  await back(); ok(await sec() === 'uses', 'Back → Farm uses');

  // the farm map: a label shows all cards and jumps to its card
  await p.$eval('#useChips [data-f="animal"]', e => e.click());
  await p.$eval('#useMap [data-jump="9"]', e => e.dispatchEvent(new MouseEvent('click', { bubbles: true }))); await p.waitForTimeout(150);
  ok(await p.evaluate(() => { const c = document.querySelectorAll('#useList .card')[9], r = c.getBoundingClientRect(); return getComputedStyle(c).display !== 'none' && r.top > 0 && r.top < 200; }), 'a farm-map label jumps to its card, even when filtered');

  ok(await p.evaluate(() => { const s = document.querySelector('#useMap svg').getBoundingClientRect(); return [...document.querySelectorAll('#useMap .maplink rect')].every(r => { const b = r.getBoundingClientRect(); return b.left - s.left >= 3 && s.right - b.right >= 3 && b.top - s.top >= 3 && s.bottom - b.bottom >= 3; }); }), 'farm-map labels stay inside the picture');

  // reload keeps the section
  await p.$eval('#tabs [data-sec="quiz"]', e => e.click()); await p.reload(); await p.waitForTimeout(150);
  ok(await sec() === 'quiz', 'reload stays on the same section');

  ok(errs.length === 0, 'no script errors ' + errs.join(' | '));
  await b.close();
  console.log(fails ? `${fails} failed` : 'all passed');
  process.exit(fails ? 1 : 0);
})();
