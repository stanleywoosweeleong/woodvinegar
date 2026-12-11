// Failure paths: bad calculator entries, a phone that refuses to save settings,
// a language change in the middle of a quiz question, a broken source link, and the kiln and settling jar Play buttons.
// Usage: node tests/robust-test.js index.html
const { chromium, devices } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(process.argv[2] || 'index.html');
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  const page = async (init, hash = '') => {
    const ctx = await b.newContext({ ...devices['iPhone 13'] }); await ctx.addInitScript(init);
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(file + hash); await p.waitForTimeout(300); return { p, ctx, errs };
  };

  // calculator: no amount for an empty, zero, negative or impossible entry
  { const { p, ctx, errs } = await page(() => { localStorage.setItem('wv-lang', 'en'); localStorage.setItem('wv-sec', 'calc'); });
    const set = async (sel, v) => { await p.fill(sel, String(v)); await p.waitForTimeout(30); };
    const out = () => p.textContent('#cOut');
    for (const v of ['', '0', '-5', '0.5', '1e9']) { await set('#cRatio', v); ok(await out() === '—' && await p.isHidden('#cTip'), `ratio "${v}" gives no amount`); }
    await set('#cRatio', '400'); ok((await out()).startsWith('40'), 'ratio 400 in 16 L gives 40 ml');
    await set('#cRatio', '12.5'); ok(await p.isVisible('#cWarn'), 'a mix stronger than 1:16 shows the crop warning');
    await set('#cRatio', '400'); ok(await p.isHidden('#cWarn'), 'a normal mix shows no warning');
    const custom = await p.$$eval('#cTank option', o => o.length - 1); await p.selectOption('#cTank', String(custom));
    for (const v of ['', '0', '-3']) { await set('#cLitres', v); ok(await out() === '—', `tank "${v}" L gives no amount`); }
    await set('#cLitres', '2.5'); ok((await out()).startsWith('6'), '2.5 L at 1:400 gives about 6 ml');
    ok(!errs.length, 'calculator: no script errors ' + errs.join(' '));
    await ctx.close(); }

  // a phone that refuses to save: the language picker still closes, the theme button still works
  { const { p, ctx, errs } = await page(() => { Storage.prototype.setItem = () => { throw new Error('QuotaExceededError'); }; });
    ok(await p.isVisible('#langDlg'), 'first launch shows the language picker');
    await p.click('#langPick [data-pick="ms"]'); await p.waitForTimeout(100);
    ok(await p.isHidden('#langDlg'), 'the picker closes even when the choice cannot be saved');
    const t0 = await p.evaluate(() => document.documentElement.dataset.theme);
    await p.click('#themeBtn'); const t1 = await p.evaluate(() => document.documentElement.dataset.theme);
    ok(t0 !== t1, 'the theme button works even when it cannot be saved');
    ok(!errs.length, 'storage refused: no script errors ' + errs.join(' '));
    await ctx.close(); }

  // quiz: answer, change language before Next, the answer and score stay
  { const { p, ctx } = await page(() => { localStorage.setItem('wv-lang', 'en'); localStorage.setItem('wv-sec', 'quiz'); });
    await p.click('#quizBox .qopt >> nth=0');
    const right0 = await p.$$eval('#quizBox .qopt', o => o.findIndex(x => x.classList.contains('right')));
    await p.click('#langBtn'); await p.click('#langPick [data-pick="zh-Hans"]'); await p.waitForTimeout(150);
    ok(await p.isVisible('#qNext'), 'after a language change the answered question still shows Next');
    ok(await p.$$eval('#quizBox .qopt', o => o.findIndex(x => x.classList.contains('right'))) === right0, 'the right answer is still marked');
    await p.click('#quizBox .qopt >> nth=1'); await p.click('#qNext'); await p.waitForTimeout(50);
    ok(/2\D+17/.test(await p.textContent('#quizBox p.muted')), 'it moves on to question 2 (no second answer to question 1)');
    await ctx.close(); }

  // kiln: Play heats it through the three stages; touching the slider stops it; smoke keeps moving
  { const { p, ctx, errs } = await page(() => { localStorage.setItem('wv-lang', 'en'); localStorage.setItem('wv-sec', 'make'); });
    await p.evaluate(() => { const s = document.querySelector('#kilnT'); s.value = 40; s.dispatchEvent(new Event('input')); });
    ok(/Play/.test(await p.textContent('#kilnPlay')), 'the kiln has a Play button');
    ok(await p.$eval('#kilnStatus', e => e.classList.contains('mid')), 'at 40 °C it is too early');
    await p.click('#kilnPlay'); await p.waitForTimeout(2000);
    const t = await p.$eval('#kilnT', s => +s.value);
    ok(t > 80 && t < 150 && await p.$eval('#kilnStatus', e => e.classList.contains('ok')) && /Pause/.test(await p.textContent('#kilnPlay')), 'after 2 s it is in the collect window (' + Math.round(t) + ' °C)');
    ok(/^\d+5? °C$|0 °C$/.test(await p.textContent('#kilnRead')) && (parseInt(await p.textContent('#kilnRead')) % 5) === 0, 'the readout goes in 5 °C steps: ' + await p.textContent('#kilnRead'));
    const sm = () => p.$eval('#kilnSvg .anim-smoke', e => e.getAnimations().length ? e.getAnimations()[0].currentTime : -1);
    const s0 = await sm(); await p.waitForTimeout(300); const s1 = await sm();
    ok(s0 >= 0 && s1 - s0 > 200, 'the smoke keeps moving while the kiln heats (not restarted every frame: ' + Math.round(s0) + ' → ' + Math.round(s1) + ' ms)');
    await p.evaluate(() => { const s = document.querySelector('#kilnT'); s.value = 100; s.dispatchEvent(new Event('input')); });
    await p.waitForTimeout(400);
    ok(await p.$eval('#kilnT', s => +s.value) === 100 && /Play/.test(await p.textContent('#kilnPlay')), 'moving the slider by hand stops the kiln');
    await p.click('#kilnPlay'); await p.waitForTimeout(5500);
    ok(await p.$eval('#kilnT', s => +s.value) === 250 && await p.$eval('#kilnStatus', e => e.classList.contains('bad')), 'played to the end: stop collecting');
    await p.click('#kilnPlay'); await p.waitForTimeout(300);
    ok(await p.$eval('#kilnT', s => +s.value) < 60, 'Play at the end starts again from the coolest');
    await p.evaluate(() => { location.hash = ''; document.querySelector('[data-sec="refine"]').click(); }); await p.waitForTimeout(300);
    ok(/Play/.test(await p.$eval('#kilnPlay', b => b.textContent)), 'leaving the page stops the kiln');
    ok(!errs.length, 'no script errors ' + errs.join(' '));
    await ctx.close(); }

  // settling jar: Play moves the slider to clear; touching the slider stops it; readout in half months
  { const { p, ctx, errs } = await page(() => { localStorage.setItem('wv-lang', 'en'); localStorage.setItem('wv-sec', 'refine'); });
    await p.evaluate(() => { const s = document.querySelector('#jarM'); s.value = 0; s.dispatchEvent(new Event('input')); });
    ok(/Play/.test(await p.textContent('#jarPlay')), 'the jar has a Play button');
    await p.click('#jarPlay'); await p.waitForTimeout(1500);
    const mid = await p.$eval('#jarM', s => +s.value);
    ok(mid > 0.5 && mid < 6 && /Pause/.test(await p.textContent('#jarPlay')), 'Play moves the slider and shows Pause (' + mid.toFixed(2) + ')');
    await p.evaluate(() => { const s = document.querySelector('#jarM'); s.value = 2.3; s.dispatchEvent(new Event('input')); });
    await p.waitForTimeout(400);
    ok(await p.$eval('#jarM', s => +s.value) === 2.3 && /Play/.test(await p.textContent('#jarPlay')), 'moving the slider by hand stops the animation');
    ok(/2\.5/.test(await p.textContent('#jarRead')), 'the readout rounds to half months: ' + await p.textContent('#jarRead'));
    await p.click('#jarPlay'); await p.waitForTimeout(4500);
    ok(await p.$eval('#jarM', s => +s.value) === 6 && await p.$eval('#jarStatus', e => e.classList.contains('ok')), 'played to the end, the jar is ready');
    ok(/Play/.test(await p.textContent('#jarPlay')), 'the button returns to Play at the end');
    ok(!errs.length, 'no script errors ' + errs.join(' '));
    await ctx.close(); }

  // a broken source link in the address bar does nothing harmful
  { const { p, ctx, errs } = await page(() => localStorage.setItem('wv-lang', 'en'), '#src-1%22%5D)');
    await p.waitForTimeout(200);
    ok(!errs.length, 'a malformed #src- link causes no script error ' + errs.join(' '));
    await ctx.close(); }

  await b.close();
  console.log(fails ? fails + ' failed' : 'all passed'); process.exit(fails ? 1 : 0);
})();
