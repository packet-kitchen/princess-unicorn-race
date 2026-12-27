// real time: keyboard, touch, pause, mute, close-ups
const G=require('./where');
const {chromium}=require('playwright');const F=G.url;(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:1024,height:768},hasTouch:true});const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(F);await p.click('#playBtn');await p.click('#rider0');await p.click('#dress1, #gown button:nth-child(3)');await p.click('#goBtn');await p.click('#track'+(process.env.T||0));await p.waitForFunction(()=>window.race.state==='race');
const X=()=>p.evaluate(()=>+window.race.P.x.toFixed(2));
const x0=await X();await p.keyboard.down('ArrowRight');await p.waitForTimeout(500);await p.keyboard.up('ArrowRight');const x1=await X();
await p.keyboard.down('ArrowLeft');await p.waitForTimeout(700);await p.keyboard.up('ArrowLeft');const x2=await X();
const cd=await c.newCDPSession(p);const bx=await p.locator('#right').boundingBox();await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:bx.x+50,y:bx.y+50}]});await p.waitForTimeout(500);const on=await p.evaluate(()=>document.getElementById('right').classList.contains('on'));await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});const x3=await X();await p.waitForTimeout(100);const off=await p.evaluate(()=>window.race.input.right);
console.log('x start',x0,'after right key',x1,'after left key',x2,'after right touch',x3,'lit',on,'still held',off);
await p.click('#pause');const z=await p.evaluate(()=>window.race.P.z);await p.waitForTimeout(300);console.log('pause holds',z===await p.evaluate(()=>window.race.P.z));await p.screenshot({path:'l-menu.png'});await p.click('#menu .sound');console.log('sound off shown',await p.locator('#menu .sound.off').count());await p.click('#keep');
// close-ups: a mushroom, a puddle, a rainbow arch, a friend next to her
const jump=async(find,name,back)=>{await p.evaluate(([f,back])=>{const R=window.race;const z=eval(f);const d=z-back-R.P.z;R.P.z+=d;R.P.x=.55;for(let i=0;i<2;i++)R.step(1/60);R.draw();R.bar()},[find,back]);await p.screenshot({path:name});};
await p.click('#pause');await p.evaluate(()=>{document.getElementById('menu').hidden=true});
await jump("R.items.find(i=>i.k==='mushroom').z",'l-a.png',2.2);await jump("R.items.find(i=>i.k==='puddle').z",'l-b.png',2);await jump("R.finishLine/4+2",'l-c.png',3.2);await jump("R.finishLine",'l-d.png',4);
console.log('ms per frame of game code',await p.evaluate(()=>{const R=window.race;R.P.z=100;const t=performance.now();for(let i=0;i<60;i++){R.step(1/60);R.draw()}return ((performance.now()-t)/60).toFixed(1)}));
console.log('errors',errs);await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
