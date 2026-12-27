// Logs where every rider is drawn, 60 times a second, and reports size and smoothness
const G=require('./where');
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});p.setDefaultTimeout(8000);p.on('pageerror',e=>console.log('ERR',e.message));
const html=fs.readFileSync(G.file,'utf8').replace(/function rider\(([^)]*)\) \{/,(m,a)=>`function rider(${a}) { (window.LOG||=[]).push([name,p.x,p.y,p.s,p.d,window.FR,arguments[2]]);`).replace('window.race = {','window.race = { get friends() { return friends; },');
await p.route('**/game.html',r=>r.fulfill({contentType:'text/html',body:html}));await p.goto('http://localhost/game.html');await p.click('#playBtn');await p.click('#rider0');await p.click('#goBtn');await p.click('#track'+(process.env.T||0));await p.waitForFunction(()=>window.race.state==='count');
const shots=process.argv[2];let n=0;
const run=(frames)=>p.evaluate(frames=>{const R=window.race,m=window.M||={n:0,d:0};let i=0;while(i++<frames&&R.state!=='menu'&&R.state!=='home'){if(!(--m.n>0)){m.n=40;const t=R.items.find(i=>!i.got&&i.z>R.P.z+2&&i.k==='star');const d=(t?t.l:0)-R.P.x+(Math.random()-.5);m.d=Math.abs(d)>.3?Math.sign(d):0;m.h=Math.abs(d)/1.6*60}const d=m.h-->0?m.d:0;R.input.right=d>0;R.input.left=d<0;window.FR=(window.FR||0)+1;R.step(1/60);R.draw()}R.bar();return R.state},frames);
await p.evaluate(()=>{window.race.input;const c=window.race});
for(let k=0;k<13;k++){await run(k?290:200);if(shots&&k<12)await p.screenshot({path:`m${k}.png`})}
const r=await p.evaluate(()=>{const L=window.LOG,U=432,me={},out={};for(const l of L)if(l[0]==='p')me[l[5]]=l;
 const jx=[],jy=[],js=[],gaps=[];for(const f of['f0','f1','f2']){const a=L.filter(l=>l[0]===f&&l[4]>1.25&&l[4]<9);for(let i=2;i<a.length;i++){const[x,y,z]=[a[i-2],a[i-1],a[i]];if(z[5]-x[5]!==2)continue;jx.push(Math.abs(z[1]-2*y[1]+x[1]));jy.push(Math.abs(z[2]-2*y[2]+x[2]))}for(const l of a)if(me[l[5]])gaps.push([l[4]-me[l[5]][4],l[3]/me[l[5]][3]])}
 const q=(v,p)=>{v.sort((a,b)=>a-b);return +(v[Math.floor(v.length*p)]||0).toFixed(2)};
 const hist=[0,.5,1,2,3,5,8].map((g,i,A)=>{const s=gaps.filter(v=>v[0]>=g&&v[0]<(A[i+1]||99));return `${g}+: ${(100*s.length/gaps.length).toFixed(0)}% of time, size ${s.length?(s.reduce((t,v)=>t+v[1],0)/s.length*100).toFixed(0):'-'}%`});
 return{sideways_jolt_px:[q(jx,.5),q(jx,.95),q(jx,.99)],updown_jolt_px:[q(jy,.5),q(jy,.95),q(jy,.99)],hist}});
console.log(JSON.stringify(r,null,1));await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
