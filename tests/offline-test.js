// Serves the app on localhost, lets the service worker cache it, then reloads with the network off.
// Also checks: another page in the folder is not answered with the app, and a first install
// whose index.html cannot be fetched does not leave a worker that would open nothing offline.
// Usage: node tests/offline-test.js
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const serve = (breakIndexForWorker) => http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (f.endsWith('/')) f += 'index.html';
  // a worker's download (not the page itself) of index.html fails, as on a cut-off first visit
  if (breakIndexForWorker && f.endsWith('index.html') && q.headers['sec-fetch-dest'] !== 'document') { r.writeHead(503); return r.end(); }
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); } });
});
const listen = s => new Promise(res => s.listen(0, () => res(`http://localhost:${s.address().port}/`)));
(async () => {
  const b = await chromium.launch();
  { // normal install, then offline
    const srv = serve(false), url = await listen(srv);
    const ctx = await b.newContext(); const p = await ctx.newPage();
    await p.goto(url); await p.click('#langPick [data-pick="en"]');
    await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(1500);
    await p.reload(); await p.waitForTimeout(300);
    ok(await p.evaluate(() => !!navigator.serviceWorker.controller), 'the page is controlled by the worker');
    const svg = await (await p.goto(url + 'qr.svg')).text();
    ok(svg.trimStart().startsWith('<svg') && !/<!doctype html/i.test(svg), 'another file in the folder is not answered with the app');
    await p.goto(url);
    await ctx.setOffline(true); await p.reload();
    const n = await p.evaluate(() => caches.open('wood-vinegar-shell').then(c => c.keys()).then(k => k.length));
    ok((await p.textContent('#sec-home h2') || '').length > 5, `offline reload works (${n} files cached)`);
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
