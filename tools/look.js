const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = '/tmp/claude-0/s/724792775047/scratchpad/t/node_modules/three/';
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
  const page = await (await browser.newContext({ viewport: { width: 1000, height: 560 } })).newPage();
  const logs=[]; page.on('console', m => { if(!/GPU stall|pbrSpec/.test(m.text())) logs.push(m.text()); }); page.on('pageerror', e => logs.push('ERR '+e.message));
  await page.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**', route => {
    const f = path.join(ROOT, route.request().url().split('three@0.160.0/')[1]);
    fs.existsSync(f) ? route.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(f), headers: { 'access-control-allow-origin': '*' } }) : route.fulfill({ status: 404, body: '' });
  });
  await page.goto('http://localhost:8123/index.html?pr=0.8&hora=0&lluvia=0'); await page.waitForFunction(() => window.__picadas, null, { timeout: 90000 });
  await page.waitForTimeout(1200);
  for (let i=0;i<(+process.argv[2]||0);i++){ await page.keyboard.press('ArrowRight'); await page.waitForTimeout(900); }
  await page.keyboard.press('Enter');
  await page.evaluate(() => { const P = window.__picadas; P.forceRace(); P.cars.forEach((c,i)=>c.reset(0.3*P.L+i*9, 11+ (i%2)*6)); });
  await page.waitForTimeout(2500);
  const yaws = (process.argv[3]||'0').split(',');
  for (const y of yaws) {
    await page.evaluate(y => { const L=window.__LOOK; if(y==='b'){L.back=true;L.yaw=0;} else {L.back=false;L.drag=true;L.yaw=+y; L.pitch=.25;} }, y);
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `out/look-${process.argv[2]||0}-${y}.png` });
  }
  console.log(logs.join('\n')||'ok'); await browser.close();
})();
