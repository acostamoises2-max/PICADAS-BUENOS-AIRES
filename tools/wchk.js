const { chromium } = require('playwright'); const fs=require('fs'),path=require('path');
const ROOT='/tmp/claude-0/s/724792775047/scratchpad/t/node_modules/three/';
(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
 const p=await b.newPage({viewport:{width:800,height:450}}); const logs=[];
 p.on('pageerror',e=>logs.push(e.message)); p.on('console',m=>{if(m.type()=='error')logs.push(m.text())});
 await p.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{const f=path.join(ROOT,r.request().url().split('three@0.160.0/')[1]);fs.existsSync(f)?r.fulfill({status:200,contentType:'application/javascript',body:fs.readFileSync(f),headers:{'access-control-allow-origin':'*'}}):r.fulfill({status:404,body:''});});
 await p.goto('http://localhost:8123/index.html?pr=0.4'); await p.waitForFunction(()=>window.__picadas,null,{timeout:60000}); await p.waitForTimeout(9000);
 for(let i=0;i<6;i++){
  const r=await p.evaluate(()=>{const P=window.__picadas;const m=P.player.model;return {n:P.player.name,sp:m.spins.length,pv:m.pivots.length,real:!!P.player.cfg.real,u:m.spins.map(s=>s.userData.sgn)}});
  console.log(JSON.stringify(r)); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300);
 }
 await p.keyboard.press('ArrowLeft');
 await p.keyboard.press('Enter'); await p.evaluate(()=>window.__picadas.forceRace());
 await p.keyboard.down('KeyW'); await p.keyboard.down('KeyA'); await p.waitForTimeout(4000);
 console.log(JSON.stringify(await p.evaluate(()=>{const P=window.__picadas;const m=P.player.model;return {rot:m.spins.map(s=>+s.rotation.x.toFixed(2)),piv:m.pivots.map(s=>+s.rotation.y.toFixed(2)),v:P.player.speed}})));
 console.log(logs.join('\n')||'sin errores'); await b.close();
})();
