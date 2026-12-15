// Coloca al jugador en (s,d) y saca una captura. Uso: node view.js "s:d:name,s:d:name"
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = '/tmp/claude-0/s/724792775047/scratchpad/t/node_modules/three/';
const OUT = '/tmp/claude-0/s/724792775047/scratchpad/t/out/';
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  const logs = [];
  page.on('console', m => { if (!/GPU stall/.test(m.text())) logs.push(`[${m.type()}] ${m.text()}`); });
  page.on('pageerror', e => logs.push(`[pageerror] ${e.message}\n${e.stack}`));
  await page.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**', route => {
    const f = path.join(ROOT, route.request().url().split('three@0.160.0/')[1]);
    fs.existsSync(f) ? route.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(f), headers: { 'access-control-allow-origin': '*' } }) : route.fulfill({ status: 404, body: '' });
  });
  await page.goto('http://localhost:8123/index.html?pr=0.8'+(process.env.Q||'')+'');
  await page.waitForFunction(() => window.__picadas, null, { timeout: 60000 });
  await page.waitForTimeout(1000);
  await page.keyboard.press('Enter');
  await page.evaluate(() => window.__picadas.forceRace());
  for (const spec of (process.argv[2] || '50:16:a').split(',')) {
    let [s, d, name, v] = spec.split(':'); if(+s<1) s = String((+s)*(await page.evaluate(()=>window.__picadas.L)));
    await page.evaluate(([s, d, v]) => { const P = window.__picadas; P.cars.forEach((c, i) => { if (c.isPlayer) c.reset(+s, +d); else c.reset((+s) + 30 + i * 12, 12 + i * 4); });
      const p = P.player; const fx = Math.sin(p.h), fz = Math.cos(p.h); p.vx = fx * (+v || 0); p.vz = fz * (+v || 0); }, [s, d, v]);
    await page.waitForTimeout(3500);
    await page.screenshot({ path: OUT + `view-${name}.png` });
  }
  console.log('render info:', JSON.stringify(await page.evaluate(()=>{const i=window.__picadas.info;return {calls:i.render.calls,tris:i.render.triangles,geo:i.memory.geometries,tex:i.memory.textures}})));
  console.log(logs.join('\n'));
  await browser.close();
})();
