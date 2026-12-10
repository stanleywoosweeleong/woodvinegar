// Serves the app on localhost, lets the service worker cache it, then reloads with the network off.
// Usage: node tests/offline-test.js
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); } });
}).listen(0, async () => {
  const url = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch(); const ctx = await b.newContext(); const p = await ctx.newPage();
  await p.goto(url); await p.click('#langPick [data-pick="en"]');
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.waitForTimeout(1500);
  await ctx.setOffline(true);
  await p.reload();
  const ok = (await p.textContent('#sec-home h2') || '').length > 5;
  const manifest = await p.evaluate(() => caches.open('wood-vinegar-shell').then(c => c.keys()).then(k => k.length));
  console.log(ok ? `offline reload works (${manifest} files cached)` : 'FAIL: offline reload');
  await b.close(); srv.close(); process.exit(ok ? 0 : 1);
});
