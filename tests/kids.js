// How often does a real beginner win? Clumsy riders: late, overshooting, tapping, drifting off, bumping into things. FILE = which build, T = track, N = races each
const G=require('./where');
const {chromium}=require('playwright');const F='file://'+(process.env.FILE||G.file),T=+(process.env.T||0),N=+(process.env.N||10);
const pilots={
 'never steers':()=>0,
 'wanders at random':(R,m)=>{if(!(--m.n>0)){m.n=20+Math.random()*50;m.d=Math.floor(Math.random()*3)-1}return m.d},
 'late, overshoots':(R,m)=>{/* sees a star half a second late, holds the arrow too long */ if(!(--m.n>0)){const t=R.items.find(i=>!i.got&&i.z>R.P.z+1.5&&i.k==='star'),d=(t?t.l:0)-R.P.x;m.d=Math.abs(d)>.25?Math.sign(d):0;m.n=30+Math.random()*35}return m.d},
 'short taps, often wrong':(R,m)=>{if(!(--m.n>0)){const t=R.items.find(i=>!i.got&&i.z>R.P.z+1.5&&i.k==='star'),d=(t?t.l:0)-R.P.x;m.d=Math.random()<.3?-Math.sign(d):Math.sign(d);m.n=40+Math.random()*40;m.h=8+Math.random()*10}return m.h-->0?m.d:0},
 'looks away a lot':(R,m)=>{if(!(--m.n>0)){m.busy=Math.random()<.45;const t=R.items.find(i=>!i.got&&i.z>R.P.z+1.5&&i.k==='star'),d=(t?t.l:0)-R.P.x;m.d=m.busy?(Math.random()<.4?(Math.random()<.5?-1:1):0):Math.abs(d)>.25?Math.sign(d):0;m.n=m.busy?60+Math.random()*90:25+Math.random()*20}return m.d},
 'bumps into everything':(R,m)=>{const t=R.items.find(i=>i.z>R.P.z+.3&&!['star','ring','jelly'].includes(i.k)),d=(t?t.l:0)-R.P.x;return Math.abs(d)>.12?Math.sign(d):0},
 'mostly on the grass':(R,m)=>{if(!(--m.n>0)){m.n=60+Math.random()*120;m.d=Math.random()<.75?(m.s=m.s||(Math.random()<.5?-1:1)):0}return m.d},
 'follows the stars':(R,m)=>{const t=R.items.find(i=>!i.got&&i.z>R.P.z&&(i.k==='star'||i.k==='ring')),d=(t?t.l:0)-R.P.x;return Math.abs(d)>.08?Math.sign(d):0}};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:640,height:360}});p.on('pageerror',e=>console.log('ERR',e.message));p.setDefaultTimeout(8000);await p.goto(F);await p.click('#playBtn');await p.click('#rider0');const tap=i=>p.evaluate(i=>document.getElementById(i).click(),i);await tap('goBtn');await tap('track'+T);
for(const k in pilots){const out=[];for(let r=0;r<N;r++){await p.waitForFunction(()=>window.race.state==='count');out.push(await p.evaluate(src=>{const f=eval(src),R=window.race,m={};let t=0,lead=0,when=null;while(R.state!=='menu'&&t<400){const d=f(R,m);R.input.right=d>0;R.input.left=d<0;R.step(1/60);t+=1/60;if(R.state==='race'){if(R.place===1){if(when===null)when=Math.round(R.P.z/R.finishLine*100)}else when=null}if(R.state==='home'&&!m.t)m.t=t-3.6}return [m.t,R.stars,R.ringsHere?R.rings/R.ringsHere:R.place,when]},'('+pilots[k].toString()+')'));await tap('again')}
 const av=i=>out.reduce((a,o)=>a+(o[i]||0),0)/N;console.log(('track '+T+'  '+k).padEnd(34),T===1?'rings '+Math.round(av(2)*100)+'%':'1st '+out.filter(o=>o[2]===1).length+'/'+N+'  2nd '+out.filter(o=>o[2]===2).length+'  3rd or 4th '+out.filter(o=>o[2]>2).length,'| seconds',Math.round(av(0)),'| stars',Math.round(av(1)),T===1?'':'| in front for good from '+out.map(o=>o[3]===null?'-':o[3]+'%').join(' '))}
await b.close()})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)})
