const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = '/tmp/claude-0/s/724792775047/scratchpad/t/node_modules/three/';
const OUT = '/tmp/claude-0/s/724792775047/scratchpad/t/out/';
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, acceptDownloads: true });
  const page = await ctx.newPage();
  const logs = [];
  page.on('console', m => { if (!/GPU stall/.test(m.text())) logs.push(`[${m.type()}] ${m.text()}`); });
  page.on('pageerror', e => logs.push(`[pageerror] ${e.message}\n${e.stack}`));
  await page.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**', route => {
    const f = path.join(ROOT, route.request().url().split('three@0.160.0/')[1]);
    fs.existsSync(f) ? route.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(f), headers: { 'access-control-allow-origin': '*' } }) : route.fulfill({ status: 404, body: '' });
  });
  await page.goto('http://localhost:8123/index.html?pr=0.5');
  await page.waitForFunction(() => window.__picadas, null, { timeout: 60000 });
  await page.waitForTimeout(800);
  await page.keyboard.press('Enter');

  // 1) carrera completa de IA (el jugador tambien con piloto automatico)
  const res = await page.evaluate(() => {
    const P = window.__picadas; P.autopilot = true; P.forceRace();
    const out = { walls: 0, nan: false, maxV: 0, minD: 99, maxD: 0, log: [] };
    let t = 0;
    while (t < 1500) {
      P.simulate(1 / 60); t += 1 / 60;
      for (const c of P.cars) { if (!isFinite(c.x) || !isFinite(c.speed)) out.nan = true; out.maxV = Math.max(out.maxV, c.speed); out.minD = Math.min(out.minD, c.d); out.maxD = Math.max(out.maxD, c.d); }
      if (Math.abs(t % 60) < 1 / 60) out.log.push(P.cars.map(c => `${c.name}:${(c.D/1000).toFixed(1)}km@${(c.speed * 3.6) | 0}`).join(' '));
      if (P.cars.every(c => c.finished)) break;
    }
    out.t = t; out.fin = P.cars.map(c => `${c.name} ${c.finishTime.toFixed(1)}s`);
    return out;
  });
  console.log(JSON.stringify(res, null, 1));

  // 2) pantalla de resultados + captura F2 + R
  await page.waitForTimeout(2500);
  await page.screenshot({ path: OUT + 'results.png' });
  const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.keyboard.press('F2')]);
  await dl.saveAs(OUT + 'f2.png'); console.log('F2 download:', dl.suggestedFilename());
  await page.keyboard.press('KeyR'); await page.waitForTimeout(1500);
  console.log('state after R:', await page.evaluate(() => window.__picadas.state));

  // 3) entrada real de teclado: acelerar, doblar a la derecha contra el borde y comprobar que no sale de la calzada
  await page.evaluate(() => { const P = window.__picadas; P.autopilot = false; P.forceRace(); });
  await page.keyboard.down('KeyW'); await page.keyboard.down('ShiftLeft'); await page.keyboard.down('KeyD');
  const r2 = await page.evaluate(() => new Promise(res => { const P = window.__picadas; let n = 0, minD = 99, maxD = 0, wall = 0; const id = setInterval(() => {
    for (let i = 0; i < 30; i++) { P.simulate(1 / 60); const c = P.player; minD = Math.min(minD, c.d); maxD = Math.max(maxD, c.d); }
    if (++n > 40) { clearInterval(id); res({ minD, maxD, v: P.player.speed * 3.6, nitro: P.player.nitro, d: P.player.d }); } }, 5); }));
  console.log('teclado (W+SHIFT+D):', JSON.stringify(r2));
  await browser.close();
  console.log(logs.join('\n'));
})();
