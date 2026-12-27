const G=require('./where');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:640,height:360}});p.on('pageerror',e=>console.log('ERR',e.message));p.setDefaultTimeout(8000);await p.goto(G.url);
await p.click('#playBtn');await p.click('#rider0');
const pilots={nobody:()=>0,wandering:(R,m)=>{if(--m.n<0||m.n===undefined||isNaN(m.n)){m.n=20+Math.random()*50;m.d=Math.floor(Math.random()*3)-1}return m.d},
 child:(R,m)=>{/* looks for the next star, late and clumsy */ if(!(--m.n>0)){m.n=22;const t=R.items.find(i=>!i.got&&i.z>R.P.z+1&&(i.k==='star'||i.k==='ring'||i.k==='jelly'));const d=(t?t.l:0)-R.P.x+(Math.random()-.5)*.5;m.d=Math.abs(d)>.22?Math.sign(d):0}return m.d},
slowchild:(R,m)=>{if(!(--m.n>0)){m.n=42;const t=R.items.find(i=>!i.got&&i.z>R.P.z+2&&(i.k==='star'||i.k==='ring'||i.k==='jelly'));const d=(t?t.l:0)-R.P.x+(Math.random()-.5)*1.1;m.d=Math.abs(d)>.3?Math.sign(d):0;m.h=Math.abs(d)/1.6*60}return m.h-->0?m.d:0},
 careful:(R,m)=>{const t=R.items.find(i=>!i.got&&i.z>R.P.z&&(i.k==='star'||i.k==='ring'||i.k==='jelly'));const d=(t?t.l:0)-R.P.x;return Math.abs(d)>.08?Math.sign(d):0},left:()=>-1};
for(const k in pilots){const out=[];for(let r=0;r<(+process.env.N||8);r++){
 await p.evaluate(k=>{const c=i=>document.getElementById(i).click();if(document.getElementById('app').dataset.on==='end')c('again');else{c('goBtn');c('track'+k)}},+(process.env.T||0));await p.waitForFunction(()=>window.race.state==='count');
 out.push(await p.evaluate(src=>{const f=eval(src),R=window.race,m={};let t=0;while(R.state!=='menu'&&t<400){const d=f(R,m);R.input.right=d>0;R.input.left=d<0;R.step(1/60);t+=1/60;if(R.state==='home'&&!m.t)m.t=t-3.6}return [Math.round(m.t),R.stars,R.ringsHere?(x=>x>=.7?3:x>=.4?2:1)(R.rings/R.ringsHere)+'('+R.rings+'/'+R.ringsHere+')':R.place]},'('+pilots[k].toString()+')'));}
 console.log(k.padEnd(10),'seconds',out.map(o=>o[0]).join(' '),'| stars',out.map(o=>o[1]).join(' '),process.env.T==1?'| big stars':'| place',out.map(o=>o[2]).join(' '));}
await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
