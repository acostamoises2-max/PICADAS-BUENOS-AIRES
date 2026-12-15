const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = '/tmp/claude-0/s/724792775047/scratchpad/t/node_modules/three/';
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
  const page = await (await browser.newContext({ viewport: { width: 1000, height: 560 } })).newPage();
  page.on('pageerror',e=>console.log('E:',e.message));
  await page.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**', route => { const f = path.join(ROOT, route.request().url().split('three@0.160.0/')[1]);
    fs.existsSync(f) ? route.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(f), headers: { 'access-control-allow-origin': '*' } }) : route.fulfill({ status: 404, body: '' }); });
  await page.goto('http://localhost:8123/index.html?pr=0.8&hora=2&lluvia=0'); await page.waitForFunction(() => window.__picadas, null, { timeout: 60000 });
  await page.waitForTimeout(1000); await page.keyboard.press('Enter');
  await page.evaluate(() => window.__picadas.forceRace());
  // 1) vista con trafico delante
  await page.evaluate(() => { const P = window.__picadas; P.cars.forEach((c,i)=>{ if(c.isPlayer) c.reset(P.L*0.3, 12); else c.reset(P.L*0.3-300-i*10, 12); });
    let k=0; P.TRAF.forEach(t=>{ if(t.same){ t.s=P.player.s+35+k*28; t.d=[6.5,12,17.5][k%3]; t.v=[30,26,22][k%3]; t.hide=false; if(++k>8)t.s=P.player.s+5000; } });
    const p=P.player; p.vx=Math.sin(p.h)*20; p.vz=Math.cos(p.h)*20; });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'out/same-a.png' });
  await page.keyboard.down('KeyW');
  // 2) choque: el jugador acelera contra un auto de su carril
  const r = await page.evaluate(() => new Promise(res => { const P = window.__picadas; const p=P.player; p.reset(P.L*0.3,12); p.vx=Math.sin(p.h)*45; p.vz=Math.cos(p.h)*45; p.speed=45;
    P.TRAF.forEach(t=>{ if(t.same){ t.s=P.player.s+5000; } }); const t0=P.TRAF.find(t=>t.same); t0.s=p.s+60; t0.d=12; t0.v=26; t0.hide=false;
    let minGap=1e9,maxHit=0,sp0=p.speed; const log=[];
    for(let i=0;i<240;i++){ P.trafRef.s=p.s; P.updateTraffic(1/60); P.simulate(1/60); minGap=Math.min(minGap,Math.hypot(p.x-t0.x,p.z-t0.z)); maxHit=Math.max(maxHit,p.hit||0); if(i%24==0)log.push([+p.speed.toFixed(1),+(t0.s-p.s).toFixed(1),+p.d.toFixed(1),+(p.hit||0).toFixed(2)]); }
    res({minGap:+minGap.toFixed(2),maxHit,sp0,log}); }));
  console.log(JSON.stringify(r));
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'out/same-b.png' });
  await browser.close();
})();
