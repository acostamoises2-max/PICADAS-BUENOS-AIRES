const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = '/tmp/claude-0/s/724792775047/scratchpad/t/node_modules/three/';
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
  const page = await (await browser.newContext({ viewport: { width: 1000, height: 560 } })).newPage();
  page.on('pageerror',e=>console.log('E:',e.message));
  await page.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**', route => { const f = path.join(ROOT, route.request().url().split('three@0.160.0/')[1]);
    fs.existsSync(f) ? route.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(f), headers: { 'access-control-allow-origin': '*' } }) : route.fulfill({ status: 404, body: '' }); });
  await page.goto('http://localhost:8123/index.html?pr=0.8&hora=0&lluvia=0'); await page.waitForFunction(() => window.__picadas, null, { timeout: 60000 });
  await page.waitForTimeout(1000); await page.keyboard.press('Enter');
  await page.evaluate(() => window.__picadas.forceRace());
  for (const [n,yaw] of [['r',-1.45],['l',1.45]]) {
    await page.evaluate(([yaw]) => { const P = window.__picadas; const L=window.__LOOK; P.cars.forEach((c,i)=>{ if(c.isPlayer) c.reset(P.L*0.3, yaw<0?24:-24); else c.reset(P.L*0.3-200-i*10, 12); }); P.player.vx=0;P.player.vz=0; let k=0; P.TRAF.forEach(t=>{ if(Math.abs(t.d)>40){ t.s=P.player.s+5+k*9; k++; if(k>14)k=14; } }); L.drag=true; L.yaw=yaw*.8; L.pitch=.85; }, [yaw]);
    await page.waitForTimeout(4000);
    await page.screenshot({ path: `out/col-${n}.png` });
    console.log(n, JSON.stringify(await page.evaluate(()=>{ const P=window.__picadas, T=P.THREE; const m=P.scene.children.find(o=>o.isInstancedMesh&&o.count===P.TRAF.length); const out=[]; const v=new T.Vector3(), mm=new T.Matrix4();
      for(let i=0;i<P.TRAF.length;i++){ m.getMatrixAt(i,mm); v.setFromMatrixPosition(mm); const w=v.clone().project(P.camera); if(Math.abs(P.TRAF[i].d)>40 && w.z<1 && Math.abs(w.x)<1 && Math.abs(w.y)<1) out.push([i,+w.x.toFixed(2),+w.y.toFixed(2),P.TRAF[i].d]); } return {n:out.length,out:out.slice(0,8), total:P.TRAF.length}; })));
  }
  await browser.close();
})();
