// contact sheet: every accessory from the side and from behind
const G=require('./where');
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const src=fs.readFileSync(G.src+'art.js','utf8')+fs.readFileSync(G.src+'extras.js','utf8');
const f=new Function(src+`;const H={hair:'#7a4526',hair2:'#96592f',skin:'#f4c9a4',skin2:'#e3a97f'},B={...BASE,...H,dress:'#f0407f',dress2:'#ff86b1',trim:'#ffe0ec'};
const D=[{dress:'#ffc629',dress2:'#ffe37d',trim:'#fff6d0'},{dress:'#d92c48',dress2:'#ff7d8c',trim:'#ffe3e6'},{dress:'#18aeb8',dress2:'#74dfe0',trim:'#e4fdff',print:'dots'},{dress:'#2b2f86',dress2:'#4b53b8',trim:'#dfe2ff',print:'stars'},{dress:'#ff6b8b',dress2:'#ffa24d',trim:'#fff',print:'rainbow'}];
const L=[...D,...['ruby','rain','boots','glass'].map(k=>({shoes:k})),...Object.keys(BANDS).map(k=>({band:k})),...['cape','teddy','butterfly','fairy'].map(k=>({back:k})),...['tailbow','garland','socks','blanket'].map(k=>({pet:k})),...Object.keys(TRAILS).map(k=>({trail:k}))];
const cell=(c,i)=>'<div><svg viewBox="-30 -30 640 590">'+sideView({...B,...c})+'</svg><svg viewBox="-20 -40 440 540">'+rearView({...B,...c},.1)+'</svg></div>';
const candy=[cupShape('#fff','#ffd3e4','#8f7be8'),gumShape('#ff6b8b','#e0456b'),caneShape('#f0407f'),coneShape('#ffc2dc','#ff8fb8','#8f7be8'),gingerShape('#4fb4f0','#ff6b8b'),crumbShape(0),mallowShape,jellyShape,syrupShape];
return [L.filter((c,i)=>[3,4,5,8,9,13,14,19,20,22,25,24].includes(i)).map(cell).join(''),candy.map(a=>'<svg viewBox="-120 -220 260 250">'+a+'</svg>').join('')+'<svg viewBox="-390 -440 780 452">'+donutArch+'</svg><svg viewBox="-130 -310 260 312">'+candyCastle()+'</svg>']`)();
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1600,height:760}});
await p.setContent('<style>body{margin:0;background:#a6d9c4;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}div{background:#cdeaf5;display:flex}svg{flex:1;min-width:0}</style>'+f[0]);await p.screenshot({path:'A1.png'});
await p.setViewportSize({width:1300,height:460});await p.setContent('<style>body{margin:0;background:#8fd9bd}svg{width:210px;height:220px}</style>'+f[1]);await p.screenshot({path:'A2.png'});await b.close()})()
