// Version 3 scores kept? tracks switch cleanly? separate best scores? drawing time of the new track
const G=require('./where');
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:844,height:390},deviceScaleFactor:2});const p=await c.newPage();p.setDefaultTimeout(9000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/g.html',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync(G.file,'utf8')}));
await p.addInitScript(()=>{if(!localStorage.getItem('princess-unicorn-race'))localStorage.setItem('princess-unicorn-race','{"who":1,"riders":[{"mane":2,"dress":1,"hair":0,"best":55},{"mane":1,"dress":2,"hair":1,"best":20}]}')});
const save=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('princess-unicorn-race')).riders.map(r=>[r.best,r.sky].join('/')).join(' '));
const race=()=>p.evaluate(()=>{const R=window.race;let n=0;while(R.state!=='menu'&&n++<20000){const t=R.items.find(i=>!i.got&&i.z>R.P.z&&(i.k==='star'||i.k==='ring'));const d=(t?t.l:0)-R.P.x;R.input.right=d>.08;R.input.left=d<-.08;R.step(1/60)}R.input.left=R.input.right=false;return [R.stars,R.rings,R.place]});
const txt=()=>p.evaluate(()=>['title','rank','got','record'].map(i=>document.getElementById(i).textContent).join(' · '));
await p.goto('http://game.test/g.html');await p.click('#playBtn');await p.click('#rider0');
await p.click('#goBtn');await p.click('#backDress');await p.click('#goBtn');await p.click('#track1');await p.waitForFunction(()=>window.race.state==='count');console.log('saved',await save());
const ms=await p.evaluate(()=>{const R=window.race;for(let i=0;i<900;i++)R.step(1/60);const a=[];for(let i=0;i<200;i++){R.step(1/60);const t=performance.now();R.draw();a.push(performance.now()-t)}a.sort((x,y)=>x-y);return [a[100],a[190]].map(x=>x.toFixed(1))});console.log('sky ms per picture (middle, slowest)',ms);
console.log('sky',await race(),await txt(),'| saved',await save());
await p.click('#others');await p.click('#track0');await p.waitForFunction(()=>window.race.state==='count');console.log('meadow items',await p.evaluate(()=>[...new Set(window.race.items.map(i=>i.k))].join(',')),'sky look',await p.evaluate(()=>document.getElementById('play').classList.contains('sky')));
console.log('meadow',await race(),await txt(),'| saved',await save());
await p.click('#swap');await p.click('#rider1');await p.click('#goBtn');await p.click('#track1');await p.waitForFunction(()=>window.race.state==='count');console.log('Roma sky',await race(),await txt(),'| saved',await save());
await p.click('#again');await p.waitForFunction(()=>window.race.state==='count');await p.click('#pause');await p.click('#restart');await p.waitForTimeout(300);console.log('start again stays in the sky',await p.evaluate(()=>[document.getElementById('play').classList.contains('sky'),window.race.state,window.race.ringsHere]),errs);await b.close()})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)})
