const G=require('./where');
const {chromium}=require('playwright');const F=G.url;
(async()=>{const b=await chromium.launch();
const run=async(tag,w,h)=>{const p=await b.newPage({viewport:{width:w,height:h}});p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
 await p.goto(F);await p.waitForTimeout(300);await p.screenshot({path:`s-${tag}-1.png`});
 await p.click('#playBtn');await p.click('#rider0');await p.waitForTimeout(150);await p.screenshot({path:`s-${tag}-2.png`});
 await p.click('#goBtn');await p.click('#track'+(process.env.T||0));await p.waitForSelector('#play:not([hidden])');await p.waitForTimeout(1200);await p.screenshot({path:`s-${tag}-3.png`});
 const adv=(to)=>p.evaluate(to=>{const R=window.race;let n=0;while(R.state!=='menu'&&R.P.z<to&&n++<9000){const t=R.items.find(i=>!i.got&&i.z>R.P.z&&i.k==='star');const d=t?t.l-R.P.x:-R.P.x;R.input.right=d>.08;R.input.left=d<-.08;R.step(1/60)}R.draw();R.bar();return [R.P.z,R.stars,R.place,R.state]},to);
 console.log(tag,await adv(60));await p.screenshot({path:`s-${tag}-4.png`});console.log(tag,await adv(230));await p.screenshot({path:`s-${tag}-5.png`});await p.evaluate(()=>{const R=window.race;let n=0;while(R.state==='race'&&n++<9000)R.step(1/60);for(let i=0;i<40;i++)R.step(1/60);R.draw();R.bar()});await p.screenshot({path:`s-${tag}-7.png`});console.log(tag,await adv(1e9));await p.waitForTimeout(200);await p.screenshot({path:`s-${tag}-6.png`});
 console.log(tag,'errors',errs);await p.close()};
await Promise.all([run('land',1280,720),run('tall',390,844),run('phone',844,390)]);await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
