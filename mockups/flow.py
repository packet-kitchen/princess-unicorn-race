from build import *
def hills(d2=True):
    d=grad('sky',(0,'#6ccdf0'),(.7,'#c9f1f3'),(1,'#fff3d6'))+grad('gr',(0,'#a9df78'),(1,'#62bd55'))+grad('h1',(0,'#bfe8c4'),(1,'#a4dba4'))+grad('h2',(0,'#92d58a'),(1,'#7bc96d'))
    return d
def big(label,fill,edge,ink='#fff',size=48,pad='22px 56px',icon='',href=None):
    st=f'display: inline-flex; align-items: center; gap: 18px; border: 0; border-radius: 60px; padding: {pad}; background: {fill}; box-shadow: 0 10px 0 {edge}; color: {ink}; font: 800 {size}px/1.1 Grandstander, sans-serif; text-decoration: none; white-space: nowrap'
    return f'<a href="{href}" style="{st}">{icon}<span>{label}</span></a>' if href else f'<button type="button" style="{st}">{icon}<span>{label}</span></button>'
PLAY='<svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44"><path d="M12 8L36 22L12 36Z" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/></svg>'
def start():
    o='<rect width="1280" height="720" fill="url(#sky)"/>'
    o+=''.join(f'<circle cx="900" cy="640" r="{560-k*30}" fill="none" stroke="{c}" stroke-width="31"/>' for k,c in enumerate(RB))+'<circle cx="900" cy="640" r="395" fill="#d5f3f1"/>'
    o+=cloud(1010,74,.62,'#fff','#e0f3fa')+cloud(700,96,.7,'#fff','#e0f3fa')+cloud(90,90,.9,'#fff','#e0f3fa')
    o+='<path d="M0 500Q160 414 400 486T760 470T1080 440T1280 480V720H0Z" fill="url(#h1)"/>'
    o+='<path d="M0 560Q200 480 480 540T900 540T1280 520V720H0Z" fill="url(#h2)"/><path d="M0 640Q300 560 640 596T1280 580V720H0Z" fill="url(#gr)"/>'
    o+=tree(560,604,.9,'#ff9ec4','#f07fae','#fff')+lolly(1226,650,1.0,'#8fd3ff','#fff')
    random.seed(5)
    for _ in range(26): 
        x,y=random.randint(20,1260),random.randint(650,712)
        if 630<x<1140: continue
        o+=flower(x,y,.9,random.choice(['#fff','#ff9ec4','#c79bf2','#ffb35c']))
    o+='<ellipse cx="890" cy="668" rx="230" ry="24" fill="#2c5a2f" opacity=".25"/>'+at(600,120,1.02,side(PINK))
    b=svg(o,hills())+f'''
<div style="position: absolute; left: 72px; top: 150px; width: 560px; display: flex; flex-direction: column; align-items: flex-start; gap: 44px">
<h1 style="margin: 0; font-size: 92px; line-height: .98; font-weight: 900; color: #7a1f5c">Princess Unicorn Race</h1>
{big('Play','#f0407f','#b8245a',size=64,pad='20px 64px 16px 52px',icon=PLAY,href='ChooseUnicorn.dc.html')}
</div>
<button type="button" aria-label="Sound on" style="position: absolute; right: 32px; top: 28px; width: 76px; height: 76px; border: 0; border-radius: 50%; background: #fff; padding: 0; display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="42" height="42" viewBox="0 0 42 42"><path d="M6 16H13L22 8V34L13 26H6Z" fill="#7a1f5c" stroke="#7a1f5c" stroke-width="4" stroke-linejoin="round"/><path d="M29 14Q34 21 29 28M34 9Q42 21 34 33" fill="none" stroke="#7a1f5c" stroke-width="4" stroke-linecap="round"/></svg></button>'''
    return page('Start screen',root('#6ccdf0',b))
def choose():
    # placeholder colours swapped for live values
    k=dict(dress='#d00001',dress2='#d00002',trim='#d00003',hair='#d00004',hair2='#d00005',skin='#d00006',skin2='#d00007',mane=['#d00011','#d00012','#d00013','#d00014','#d00015','#d00016'])
    art=side(pal(**k))
    names={'#d00001':'d1','#d00002':'d2','#d00003':'d3','#d00004':'h1','#d00005':'h2','#d00006':'s1','#d00007':'s2',**{f'#d0001{i}':f'm{i}' for i in range(1,7)}}
    for a,b in names.items(): art=art.replace(a,'{{'+b+'}}')
    o='<rect width="1280" height="720" fill="#ffd3e4"/><path d="M0 0H620V720H0Z" fill="#ffb9d4"/>'
    o+=''.join(f'<path d="M{x} 0h62v96q-31 34-62 0z" fill="{c}"/>' for x,c in zip(range(0,620,62),['#f0407f','#fff']*5))
    o+='<path d="M0 560H620V720H0Z" fill="#f28fb5"/><ellipse cx="310" cy="636" rx="270" ry="46" fill="#d9618f"/><ellipse cx="310" cy="622" rx="270" ry="46" fill="#ffe3ee"/>'
    row=lambda title,lst,shape:f'''<fieldset style="margin: 0; padding: 0; border: 0">
<legend style="padding: 0; margin: 0 0 8px; font-size: 30px; font-weight: 800; line-height: 1.1">{title}</legend>
<div style="display: flex; gap: 18px">
<sc-for list="{{{{ {lst} }}}}" as="it" hint-placeholder-count="4">
<button type="button" aria-label="{{{{ it.name }}}}" aria-pressed="{{{{ it.on }}}}" onClick="{{{{ it.pick }}}}" style="width: 116px; height: 94px; border: 0; border-radius: 28px; padding: 0; background: #fff; box-shadow: {{{{ it.ring }}}}; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg aria-hidden="true" width="74" height="74" viewBox="0 0 80 80">{shape}</svg></button>
</sc-for>
</div>
</fieldset>'''
    tail=lambda i,p:f'<path d="M{14+i*9} 70Q{2+i*9} 40 {30+i*7} 10" fill="none" stroke="{{{{ it.c{p} }}}}" stroke-width="10" stroke-linecap="round"/>'
    b=svg(o)+f'''
<svg role="img" aria-label="Your princess on her unicorn" width="560" height="523" viewBox="-24 0 640 598" style="position: absolute; left: 26px; top: 122px">{art}</svg>
<div style="position: absolute; left: 676px; top: 32px; width: 540px; display: flex; flex-direction: column; gap: 28px; color: #6b1a4d">
<h1 style="margin: 0; font-size: 50px; line-height: 1; font-weight: 900">Get ready to ride!</h1>
{row('Unicorn','manes',tail(0,1)+tail(1.6,2)+tail(3.2,3))}
{row('Dress','dresses','<path d="M30 12H50L48 32Q66 48 70 68Q40 78 10 68Q14 48 32 32Z" fill="{{ it.c1 }}"/><path d="M40 34Q48 50 50 71Q40 73 30 71Q32 50 40 34Z" fill="{{ it.c2 }}"/><path d="M31 28H49V36H31Z" fill="#ffcb3d"/>')}
{row('Princess','hairs','<path d="M12 74Q6 10 40 8Q74 10 68 74Q40 80 12 74Z" fill="{{ it.c1 }}"/><circle cx="40" cy="42" r="22" fill="{{ it.c2 }}"/><path d="M17 40Q20 18 40 18Q60 18 63 40Q52 34 46 26Q36 36 17 40Z" fill="{{ it.c1 }}"/><circle cx="32" cy="44" r="3.500" fill="#4a2c5e"/><circle cx="48" cy="44" r="3.500" fill="#4a2c5e"/><path d="M33 53Q40 59 47 53" stroke="#4a2c5e" stroke-width="3" stroke-linecap="round" fill="none"/>')}
</div>
<div style="position: absolute; right: 48px; bottom: 34px">{big('Go!','#f0407f','#b8245a',size=52,pad='14px 44px 10px 36px',icon=PLAY,href='Main.dc.html')}</div>'''
    sc='''const MANES = [
  { name: 'Rainbow mane', c: ['#ff6b8b', '#ffa24d', '#ffd84d', '#5fd08a', '#4fb4f0', '#a97be8'], s: ['#ff6b8b', '#ffd84d', '#4fb4f0'] },
  { name: 'Pink mane', c: ['#e0508f', '#ff8fb8', '#ffc2d9', '#ff8fb8', '#e0508f', '#ff6fa5'], s: ['#e0508f', '#ff8fb8', '#ffc2d9'] },
  { name: 'Sea blue mane', c: ['#2f9fd8', '#8fdcf5', '#5b7be8', '#8fdcf5', '#2f9fd8', '#5b7be8'], s: ['#2f9fd8', '#8fdcf5', '#5b7be8'] },
  { name: 'Sunshine mane', c: ['#ff7a59', '#ff9a3d', '#ffd84d', '#ffb84a', '#ff9a3d', '#ff7a59'], s: ['#ff7a59', '#ff9a3d', '#ffd84d'] },
];
const DRESSES = [
  { name: 'Pink dress', c: ['#f0407f', '#ff86b1', '#ffe0ec'] },
  { name: 'Purple dress', c: ['#6a48d7', '#9d82f2', '#e9e2ff'] },
  { name: 'Blue dress', c: ['#2f8fd8', '#7cc8f5', '#e2f6ff'] },
  { name: 'Green dress', c: ['#28a583', '#74d9b8', '#e0fff2'] },
];
const HAIRS = [
  { name: 'Brown hair', c: ['#7a4526', '#96592f', '#f4c9a4', '#e3a97f'] },
  { name: 'Blonde hair', c: ['#f0b63c', '#ffd470', '#fbd9bd', '#edb896'] },
  { name: 'Black hair', c: ['#2f2036', '#54395f', '#9a5d3c', '#7d472b'] },
  { name: 'Red hair', c: ['#b5482c', '#dc6b45', '#f7cfae', '#e6ab85'] },
];
class Component extends DCLogic {
  state = { mane: 0, dress: 0, hair: 0 };
  list(key, all, a, b, c) {
    return all.map((x, i) => {
      const on = this.state[key] === i, s = x.s || x.c;
      return { name: x.name, on, c1: s[a], c2: s[b], c3: s[c], pick: () => this.setState({ [key]: i }),
        ring: on ? '0 0 0 7px #f0407f, 0 8px 0 7px #b8245a' : '0 6px 0 #eba3c0' };
    });
  }
  renderVals() {
    const m = MANES[this.state.mane].c, d = DRESSES[this.state.dress].c, h = HAIRS[this.state.hair].c;
    return { m1: m[0], m2: m[1], m3: m[2], m4: m[3], m5: m[4], m6: m[5], d1: d[0], d2: d[1], d3: d[2],
      h1: h[0], h2: h[1], s1: h[2], s2: h[3],
      manes: this.list('mane', MANES, 0, 1, 2), dresses: this.list('dress', DRESSES, 0, 1, 2), hairs: this.list('hair', HAIRS, 0, 2, 1) };
  }
}'''
    return page('Choose your unicorn',root('#ffd3e4',b),sc)
def finish():
    random.seed(21)
    o='<rect width="1280" height="720" fill="#ffd84d"/>'+''.join(f'<path d="M640 470L{640+1100*math.cos(a*math.pi/12-.13):.0f} {470+1100*math.sin(a*math.pi/12-.13):.0f}L{640+1100*math.cos(a*math.pi/12+.13):.0f} {470+1100*math.sin(a*math.pi/12+.13):.0f}Z" fill="#ffe37d"/>' for a in range(24))
    o+='<path d="M0 556Q320 504 640 516T1280 556V720H0Z" fill="url(#gr)"/>'
    for _ in range(75):
        x,y=random.randint(10,1270),random.randint(10,500)
        if 330<x<950 and y<150: continue
        o+=f'<rect x="{x}" y="{y}" width="20" height="10" rx="3" fill="{random.choice(["#f0407f","#4fb4f0","#5fd08a","#a97be8","#fff","#ff8a3d"])}" transform="rotate({random.randint(0,180)} {x} {y})"/>'
    o+='<g transform="translate(0 -46)">'
    pod=lambda x,w,h,c,e:f'<path d="M{x-w/2:.0f} {664-h}H{x+w/2:.0f}V664H{x-w/2:.0f}Z" fill="{c}"/><path d="M{x+w/2-26:.0f} {664-h}h26V664h-26Z" fill="{e}"/><ellipse cx="{x}" cy="{664-h}" rx="{w/2:.0f}" ry="18" fill="#fff"/>'
    o+=pod(270,250,60,'#8fd3ff','#5bb2ea')+pod(1010,250,60,'#a5ecc8','#63cda0')+pod(640,400,104,'#f0407f','#c22a62')
    o+=at(150,372,.42,side(BERRY))+at(1130,372,.42,side(MINT),True)
    o+=at(640-300*.72,562-538*.72,.72,side(PINK))
    o+='</g>'
    b=svg(o,hills())+f'''
<h1 style="position: absolute; left: 240px; top: 26px; width: 800px; margin: 0; text-align: center; font-size: 84px; line-height: 1; font-weight: 900; color: #7a1f5c">You did it!</h1>
<div style="position: absolute; left: 540px; top: 536px; width: 200px; display: flex; align-items: center; justify-content: center; gap: 12px; color: #fff; font-size: 56px; font-weight: 900; line-height: 1"><svg aria-hidden="true" width="60" height="60" viewBox="0 0 56 56" style="margin-top: -8px">{star(28,28,20)}</svg><span>34</span></div>
<div style="position: absolute; left: 32px; bottom: 26px">{big('Home','#fff','#c9a21c','#7a1f5c',34,'18px 34px 14px 28px','<svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36"><path d="M5 18L18 6L31 18M9 17V30H27V17" fill="none" stroke="#7a1f5c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>','StartScreen.dc.html')}</div>
<div style="position: absolute; right: 32px; bottom: 26px">{big('Race again','#7a4fb0','#543080','#fff',34,'18px 34px 14px 26px',PLAY.replace('width="44" height="44"','width="34" height="34"'),'Main.dc.html')}</div>'''
    return page('Finish line',root('#ffd84d',b))
FLOW={'StartScreen':start,'ChooseUnicorn':choose,'FinishLine':finish}
