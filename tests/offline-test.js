// Serves the app on localhost, lets the service worker cache it, then reloads with the network off.
// Also checks: another page in the folder is not answered with the app, and a first install
// whose index.html cannot be fetched does not leave a worker that would open nothing offline.
// Usage: node tests/offline-test.js
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
let hits = 0; // the worker's update checks of index.html
const serve = (breakIndexForWorker) => http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  // another app on the same address, as on github.io
  if (u.startsWith('/other-app/')) { r.writeHead(200, { 'Content-Type': 'image/png' }); return r.end(Buffer.from('other')); }
  if (!u.startsWith('/woodvinegar/')) { r.writeHead(404); return r.end(); }
  let f = path.join(root, u.slice('/woodvinegar'.length));
  if (f.endsWith('index.html') && q.headers['sec-fetch-dest'] !== 'document') hits++;
  if (f.endsWith('/')) f += 'index.html';
  // a worker's download (not the page itself) of index.html fails, as on a cut-off first visit
  if (breakIndexForWorker && f.endsWith('index.html') && q.headers['sec-fetch-dest'] !== 'document') { r.writeHead(503); return r.end(); }
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); } });
});
const listen = s => new Promise(res => s.listen(0, () => res(`http://localhost:${s.address().port}/woodvinegar/`)));
(async () => {
  const b = await chromium.launch();
  { // normal install, then offline
    const srv = serve(false), url = await listen(srv);
    const ctx = await b.newContext(); const p = await ctx.newPage();
    await p.goto(url); await p.click('#langPick [data-pick="en"]');
    await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(1500);
    await p.reload(); await p.waitForTimeout(300);
    ok(await p.evaluate(() => !!navigator.serviceWorker.controller), 'the page is controlled by the worker');
    { // coming back to the app checks for an update at most once an hour
      await p.waitForTimeout(1500); const h0 = hits;
      const back = () => p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
      for (let i = 0; i < 5; i++) await back();
      await p.waitForTimeout(1500);
      ok(hits === h0, `switching back to the app 5 times within the hour asks the server nothing (${hits - h0} checks)`);
      await p.evaluate(() => { const real = Date.now; Date.now = () => real() + 36e5 + 1000; });
      await back(); await p.waitForTimeout(1500);
      ok(hits === h0 + 1, `an hour later, coming back checks once (${hits - h0} checks)`);
    }
    const svg = await (await p.goto(url + 'qr.svg')).text();
    ok(svg.trimStart().startsWith('<svg') && !/<!doctype html/i.test(svg), 'another file in the folder is not answered with the app');
    await p.goto(url);
    const other = new URL('/other-app/icons/icon-192.png', url).href;
    await p.evaluate(u => fetch(u).then(r => r.text()), other);
    const names = await p.evaluate(() => caches.keys().then(ks => Promise.all(ks.map(k => caches.open(k).then(c => c.keys()).then(rs => rs.map(r => r.url))))).then(a => a.flat()));
    ok(!names.some(n => n.includes('/other-app/')), "another app's icon on the same address is not stored by this app");
    ok(names.length > 0 && names.every(n => n.includes('/woodvinegar/')), 'the worker stores only files in its own folder');
    await ctx.setOffline(true); await p.reload();
    const n = await p.evaluate(() => caches.open('wood-vinegar-shell').then(c => c.keys()).then(k => k.length));
    ok((await p.textContent('#sec-home h2') || '').length > 5, `offline reload works (${n} files cached)`);
    // Chrome checks offline support by fetching the start address without a page visit
    const start = await p.evaluate(u => fetch(u).then(r => r.text()).then(t => /<html/i.test(t)).catch(e => String(e)), url);
    ok(start === true, `offline, a plain request for the start address gets the app (${start})`);
    await ctx.close(); srv.close();
  }
  { // first install with index.html unreachable for the worker
    const srv = serve(true), url = await listen(srv);
    const ctx = await b.newContext(); const p = await ctx.newPage();
    await p.goto(url); await p.waitForTimeout(2000);
    const st = await p.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r ? { active: !!r.active, waiting: !!r.waiting } : null));
    ok(!st || (!st.active && !st.waiting), 'an install that could not cache the app does not take over');
    await ctx.close(); srv.close();
  }
  await b.close();
  console.log(fails ? fails + ' failed' : 'all passed'); process.exit(fails ? 1 : 0);
})();
