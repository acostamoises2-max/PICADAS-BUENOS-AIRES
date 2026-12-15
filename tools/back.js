const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = '/tmp/claude-0/s/724792775047/scratchpad/t/node_modules/three/';
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
  const page = await (await browser.newContext({ viewport: { width: 1000, height: 560 } })).newPage();
  await page.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**', route => {
    const f = path.join(ROOT, route.request().url().split('three@0.160.0/')[1]);
    fs.existsSync(f) ? route.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(f), headers: { 'access-control-allow-origin': '*' } }) : route.fulfill({ status: 404, body: '' });
  });
  await page.goto('http://localhost:8123/index.html?pr=0.8&hora=0&lluvia=0'); await page.waitForFunction(() => window.__picadas, null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  for (let i=0;i<(+process.argv[2]||0);i++){ await page.keyboard.press('ArrowRight'); await page.waitForTimeout(900); }
  await page.keyboard.press('Enter');
  await page.evaluate(() => { const P = window.__picadas; P.forceRace(); P.player.vx=0; });
  await page.waitForTimeout(1500);
  const info = await page.evaluate(() => { const P=window.__picadas; return P.cars.map(c=>({n:c.name,h:+c.h.toFixed(2),yaw:+(c.model.root.rotation.y).toFixed(2),s:+c.s.toFixed(0),d:+c.d.toFixed(1)})); });
  console.log(JSON.stringify(info));
  await page.screenshot({ path: 'out/back-'+(process.argv[2]||0)+'.png' });
  await browser.close();
})();
