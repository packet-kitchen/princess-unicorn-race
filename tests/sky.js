// Starlight Sky: pictures at three sizes
const G=require('./where');
const {chromium}=require('playwright');const F=G.url;(async()=>{const b=await chromium.launch();
await Promise.all([['land',1280,720],['tall',390,844],['phone',844,390]].map(async([tag,w,h])=>{const p=await b.newPage({viewport:{width:w,height:h}});p.setDefaultTimeout(9000);const errs=[];p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));const snap=i=>p.screenshot({path:`k-${tag}-${i}.png`});
try{await p.goto(F);await p.click('#playBtn');await p.click('#rider1');await p.click('#goBtn');await p.waitForTimeout(100);await snap(0);await p.click('#track1');await p.waitForSelector('#play:not([hidden])');await p.waitForTimeout(1100);await snap(1);
const adv=to=>p.evaluate(to=>{const R=window.race;let n=0;while(R.state!=='menu'&&R.P.z<to&&n++<9000){const t=R.items.find(i=>!i.got&&i.z>R.P.z&&i.k!=='nap');const d=(t?t.l:0)-R.P.x;R.input.right=d>.08;R.input.left=d<-.08;R.step(1/60)}R.input.left=R.input.right=false;R.draw();R.bar();return [Math.round(R.P.z),R.stars,R.rings+'/'+R.ringsHere,R.state]},to);
const nextTo=async(k,back,from)=>adv(await p.evaluate(([k,back,from])=>window.race.items.find(i=>i.k===k&&i.z>from).z-back,[k,back,from]));
await nextTo('ring',2.6,10);await snap(2);await nextTo('nap',2.6,40);await snap(3);await nextTo('ring',.1,150);await snap(4);await adv(300);await snap(5);const r=await adv(1e9);await p.waitForTimeout(150);await snap(6);console.log(tag,r,errs)}catch(e){console.log(tag,'FAIL',e.message.split('\n')[0],errs)}await p.close()}));await b.close()})()
