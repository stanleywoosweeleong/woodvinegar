// Text on phones: every word on every page is big and heavy enough, and no picture label spills out.
// Usage: node tests/text-test.js index.html
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(process.argv[2] || 'index.html');
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  for (const L of ['en', 'zh-Hans', 'ms']) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await ctx.addInitScript(L => localStorage.setItem('wv-lang', L), L);
    const p = await ctx.newPage(); await p.goto(file); await p.waitForTimeout(300);
    const r = await p.evaluate(() => {
      document.querySelectorAll('.sec').forEach(s => s.hidden = false);
      document.querySelectorAll('details').forEach(d => d.open = true);
      const small = [], light = [], spill = [];
      const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) {
        const e = n.parentElement; if (!n.textContent.trim() || !e || e.closest('sup, option')) continue; // options open in the phone's own picker
        if (/^\p{Extended_Pictographic}+$/u.test(n.textContent.trim())) continue;
        const cs = getComputedStyle(e); let px = parseFloat(cs.fontSize); const svg = e.closest('svg');
        if (svg && svg.closest('.ico,.pic')) continue;
        if (svg) px *= svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
        if (px < 14.9) small.push(`${px.toFixed(1)}px "${n.textContent.trim().slice(0, 20)}"`);
        if (+cs.fontWeight < 450) light.push(`${cs.fontWeight} "${n.textContent.trim().slice(0, 20)}"`);
      }
      document.querySelectorAll('main svg[viewBox]').forEach(svg => { const v = svg.viewBox.baseVal, sm = svg.getCTM().inverse();
        svg.querySelectorAll('text').forEach(t => { const bb = t.getBBox(), m = sm.multiply(t.getCTM()), q = (x, y) => { const pt = svg.createSVGPoint(); pt.x = x; pt.y = y; return pt.matrixTransform(m); };
          const a = q(bb.x, bb.y), c = q(bb.x + bb.width, bb.y + bb.height);
          if (Math.min(a.x, c.x) < v.x - 1 || Math.max(a.x, c.x) > v.x + v.width + 1 || Math.min(a.y, c.y) < v.y - 1 || Math.max(a.y, c.y) > v.y + v.height + 1) spill.push(`"${t.textContent.trim().slice(0, 20)}"`); }); });
      return { small, light, spill };
    });
    ok(!r.small.length, `${L}: all text at least 15 px on a 390 px phone ${r.small.slice(0, 5).join(', ')}`);
    ok(!r.light.length, `${L}: no text lighter than 450 ${r.light.slice(0, 5).join(', ')}`);
    ok(!r.spill.length, `${L}: picture labels stay inside their pictures ${r.spill.slice(0, 5).join(', ')}`);
    // the "new version" notice: its words and button must not be squeezed into a narrow column
    for (const width of [360, 390]) {
      await p.setViewportSize({ width, height: 844 });
      const t = await p.evaluate(() => {
        const box = document.querySelector('#toast'); box.hidden = false;
        const lh = e => parseFloat(getComputedStyle(e).lineHeight) || parseFloat(getComputedStyle(e).fontSize) * 1.3;
        const msg = box.querySelector('span'), go = box.querySelector('#toastGo'), r = box.getBoundingClientRect();
        const m = msg.getBoundingClientRect(), g = go.getBoundingClientRect(), x = box.querySelector('#toastX').getBoundingClientRect();
        const out = { msgLines: Math.round(m.height / lh(msg)), goLines: (() => { const rg = document.createRange(); rg.selectNodeContents(go); return new Set([...rg.getClientRects()].map(q => Math.round(q.top))).size; })(), left: r.left, right: innerWidth - r.right, below: g.top >= m.bottom - 1, wide: g.width >= r.width * 0.8, xTap: Math.min(x.width, x.height) >= 44 };
        box.hidden = true; return out;
      });
      ok(t.msgLines <= 2 && t.goLines <= 1 && t.left >= 0 && t.right >= 0 && t.below && t.wide && t.xTap, `${L} ${width}px: update notice in two rows (message, then a full-width button; × at least 44 px) (${JSON.stringify(t)})`);
      const h = await p.evaluate(() => { const b = document.querySelector('.brand b'), cs = getComputedStyle(b); return { px: parseFloat(cs.fontSize), w: +cs.fontWeight, cut: b.scrollWidth > b.clientWidth }; });
      ok(h.px >= 20 && h.w >= 800 && !h.cut, `${L} ${width}px: app name in the header is large, bold and whole (${JSON.stringify(h)})`);
    }
    await ctx.close();
  }
  await b.close();
  console.log(fails ? fails + ' failed' : 'all passed'); process.exit(fails ? 1 : 0);
})();
