// Does sound really come out? Measures the loudness reaching the speakers in several situations
const G=require('./where');
const {chromium}=require('playwright'),fs=require('fs');const file=process.argv[2]||G.file;
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=document-user-activation-required']});
const open=async(stored)=>{const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage();p.setDefaultTimeout(8000);p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
 await p.route('**/g.html',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync(file,'utf8')}));
 await p.addInitScript(s=>{if(s)localStorage.setItem('princess-unicorn-race',s);const k=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...a){if(d===this.context.destination&&this.context!==window.ctx){window.ctx=this.context;window.an=ctx.createAnalyser();an.fftSize=32768;k.call(this,an)}return k.call(this,d,...a)}},stored);
 await p.goto('http://localhost/g.html');return p};
const lvl=p=>p.evaluate(()=>{if(!window.an)return 'no audio made';const a=new Float32Array(an.fftSize);an.getFloatTimeDomainData(a);return ctx.state+' '+Math.max(...a.map(Math.abs)).toFixed(3)});
const start=async p=>{await p.click('#playBtn');await p.waitForTimeout(150);if(await p.locator('#names button').count())await p.click('#names button');await p.click('#goBtn');await p.click('#track'+(process.env.T||0));await p.waitForFunction(()=>window.race.state==='race',null,{timeout:25000});await p.waitForTimeout(1200)};
const cases={
 'fresh start':async p=>{await start(p)},
 'after reload':async p=>{await start(p);await p.reload();await start(p)},
 'pause then keep going':async p=>{await start(p);await p.click('#pause');await p.click('#keep');await p.waitForTimeout(1200)},
 'device put sound to sleep, then keep going':async p=>{await start(p);await p.click('#pause');await p.evaluate(()=>ctx.suspend());await p.click('#keep');await p.waitForTimeout(1200)},
 'device put sound to sleep mid-race, then steer':async p=>{await start(p);await p.evaluate(()=>ctx.suspend());await p.waitForTimeout(200);await p.keyboard.press('ArrowLeft');await p.waitForTimeout(1200)},
 'audio engine was closed, then keep going':async p=>{await start(p);await p.click('#pause');await p.evaluate(()=>ctx.close());await p.click('#keep');await p.waitForTimeout(1200)}};
await Promise.all([...Object.entries(cases).map(async([n,f])=>{const p=await open();try{await f(p);console.log((n+':').padEnd(52),await lvl(p),p.errs.length?p.errs:'')}catch(e){console.log(n,'FAIL',e.message.split('\n')[0],p.errs)}}),
 (async()=>{const p=await open(JSON.stringify({mute:true}));await start(p);console.log('sound switched off in an earlier visit:'.padEnd(52),await lvl(p))})()]);
await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
