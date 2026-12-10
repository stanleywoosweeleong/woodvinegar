// Checks every section in every language: no errors, no sideways scrolling, every citation resolves,
// and the main tools work (kiln, jar and dose sliders, calculator, quiz, share box).
// Usage: node tests/app-test.js [path/to/index.html]
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(process.argv[2] || 'index.html');
const SECS = ["home", "make", "refine", "compounds", "uses", "calc", "safety", "quiz", "glossary", "sources"];
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } };
(async () => {
  const b = await chromium.launch();
  for (const lang of ["en", "zh-Hans", "zh-Hant", "ms"]) {
    for (const theme of ["light", "dark"]) {
      const p = await b.newPage({ viewport: { width: 360, height: 780 }, colorScheme: theme });
      const errs = [];
      p.on('pageerror', e => errs.push(e.message));
      p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      await p.goto(file);
      ok(await p.isVisible('#langDlg'), `${lang}: language picker on first launch`);
      await p.click(`#langPick [data-pick="${lang}"]`);
      ok(await p.isHidden('#langDlg'), `${lang}: picker closes`);
      for (const s of SECS) {
        await p.$eval(`#tabs [data-sec="${s}"]`, e => e.click());
        const wide = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
        ok(!wide, `${lang}/${theme}: ${s} scrolls sideways`);
        const empty = await p.evaluate(s => document.querySelector('#sec-' + s).innerText.trim().length < 50, s);
        ok(!empty, `${lang}: ${s} empty`);
      }
      const bad = await p.evaluate(() => [...document.querySelectorAll('a[data-src]')].filter(a => !document.getElementById('src-' + a.dataset.src)).length);
      ok(bad === 0, `${lang}: ${bad} citations without a source`);
      const ha = await p.evaluate(() => (document.querySelector('main').innerText.match(/[^\n]{0,20}(t\/ha|kg\/ha|hectare|公頃|公顷|hektar)/g) || []));
      ok(ha.length === 0, `${lang}: per-hectare units left (use acres): ${ha}`);
      const pig = await p.evaluate(() => document.body.innerText.match(/\b(pigs?|swine|pork|babi|khinzir)\b|猪|豬/gi));
      ok(!pig, `${lang}: pig-related words must not appear: ${pig}`);
      const noDose = await p.$$eval('#useList .rate', a => a.filter(x => !/\d/.test(x.textContent)).map(x => x.textContent));
      ok(noDose.length === 0, `${lang}: use cards without a dose: ${noDose}`);
      const raw = await p.evaluate(() => document.querySelector('main').innerText.match(/\*\*|\{[a-z]+\}|\{\d/g));
      ok(!raw, `${lang}: unformatted markup ${raw}`);
      if (theme === 'light') {
        // kiln slider
        await p.$eval('#tabs [data-sec="make"]', e => e.click());
        for (const [t, cls] of [[60, 'mid'], [120, 'ok'], [200, 'bad']]) {
          await p.$eval('#kilnT', (e, t) => { e.value = t; e.dispatchEvent(new Event('input')); }, t);
          ok(await p.$eval('#kilnStatus', (e, c) => e.classList.contains(c), cls), `${lang}: kiln ${t} °C → ${cls}`);
        }
        await p.$eval('#tabs [data-sec="refine"]', e => e.click());
        await p.$eval('#jarM', e => { e.value = 4; e.dispatchEvent(new Event('input')); });
        ok(await p.$eval('#jarStatus', e => e.classList.contains('ok')), `${lang}: jar settled at 4 months`);
        // calculator: 1:400 in 16 L = 40 ml; 200 L drum = 500 ml
        await p.$eval('#tabs [data-sec="calc"]', e => e.click());
        ok((await p.textContent('#cOut')).includes('40'), `${lang}: 40 ml for 1:400 in 16 L`);
        ok(await p.isHidden('#cLitresWrap'), `${lang}: litres box hidden for a preset tank`);
        await p.selectOption('#cTank', '2');
        ok((await p.textContent('#cOut')).includes('500'), `${lang}: 500 ml for 1:400 in 200 L`);
        // jump from a use card to the calculator
        await p.$eval('#tabs [data-sec="uses"]', e => e.click());
        await p.click('[data-calc="2"]');
        ok(await p.$eval('#cRatio', e => e.value) === '900', `${lang}: seed soak opens calculator at 1:900`);
        // quiz
        await p.$eval('#tabs [data-sec="quiz"]', e => e.click());
        for (let i = 0; i < 17; i++) { await p.click('.qopt >> nth=0'); await p.click('#qNext'); }
        ok(await p.isVisible('#qAgain'), `${lang}: quiz reaches the score`);
        // citation link
        await p.$eval('#tabs [data-sec="home"]', e => e.click());
        await p.click('sup.cite a >> nth=0');
        ok(await p.isVisible('#sec-sources'), `${lang}: citation opens sources`);
        // share box
        await p.click('#shareBtn');
        ok(await p.isVisible('.qr-box svg'), `${lang}: QR code`);
        ok(await p.isVisible('#shareDlg .wb-link'), `${lang}: Woo Brothers link`);
        ok((await p.getAttribute('#shareWa', 'href')).includes(encodeURIComponent('https://stanleywoosweeleong.github.io/woodvinegar/')), `${lang}: WhatsApp text has the address`);
        await p.keyboard.press('Escape');
        ok(await p.isHidden('#shareDlg'), `${lang}: Escape closes share`);
      }
      ok(errs.length === 0, `${lang}/${theme}: errors ${errs.join(' | ')}`);
      await p.close();
    }
  }
  // the choice is remembered
  const ctx = await b.newContext();
  const p = await ctx.newPage();
  await p.goto(file); await p.click('#langPick [data-pick="ms"]');
  await p.reload();
  ok(await p.isHidden('#langDlg') && await p.evaluate(() => document.documentElement.lang) === 'ms', 'language remembered');
  await b.close();
  console.log(fails ? `${fails} failed` : 'all passed');
  process.exit(fails ? 1 : 0);
})();
