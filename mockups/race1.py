from build import *
def race1():
    r=Road(600,318,430,0,lambda z:26*(z-1)**2 if z<15 else 26*196+728*(z-15))
    d=grad('sky',(0,'#6ccdf0'),(.75,'#c9f1f3'),(1,'#fff3d6'))+grad('gr',(0,'#a9df78'),(1,'#62bd55'))+grad('h1',(0,'#bfe8c4'),(1,'#a4dba4'))+grad('h2',(0,'#92d58a'),(1,'#7bc96d'))
    o='<rect width="1280" height="330" fill="url(#sky)"/><circle cx="196" cy="196" r="92" fill="#fff6cf" opacity=".6"/><circle cx="196" cy="196" r="62" fill="#ffe07a"/>'
    o+=''.join(f'<path d="M{430-k*17} 340A{420-k*17} {330-k*17} 0 0 1 {1270+k*-17+17*k} 340" fill="none"/>' for k in())
    o+=''.join(f'<circle cx="520" cy="400" r="{272-k*15}" fill="none" stroke="{c}" stroke-width="15.500" opacity=".55"/>' for k,c in enumerate(RB))
    o+=cloud(300,236,.66,'#fff','#e0f3fa')+cloud(770,214,.6,'#fff','#e0f3fa')+cloud(1130,170,1,'#fff','#e0f3fa')
    o+='<path d="M0 300Q160 214 340 286T700 268T1000 244T1280 276V340H0Z" fill="url(#h1)"/>'
    o+=castle(1010,262,.86,'#fff4fa','#e8d3ec','#f0407f','#c22a62','#7a4fb0')
    o+='<path d="M0 330Q150 266 330 312T740 306T1080 262T1280 300V360H0Z" fill="url(#h2)"/><rect y="318" width="1280" height="402" fill="url(#gr)"/>'
    Z=zs(.9,46,1.13)
    for i,(a,b) in enumerate(zip(Z,Z[1:])):
        if i%2: o+=r.band(-30,30,a,b,'#ffffff" opacity=".10')
    for i,(a,b) in enumerate(zip(Z,Z[1:])):
        o+=r.band(-1.13,1.13,a,b,['#fff','#f0407f'][i%2],2)+r.band(-1,1,a,b,['#ffe6bd','#ffdfae'][i%2],2)
        if i%2 and a<14:o+=r.band(-.36,-.31,a,b,'#fff',2)+r.band(.31,.36,a,b,'#fff',2)
    items=[]
    def put(z,l,fn): items.append((z,fn,*r.p(l,z)))
    T=[('#ff9ec4','#f07fae','#fff'),('#7ed08a','#55b56b','#ff6b8b'),('#ffc27a','#f5a353','#fff')]
    for i,(z,l) in enumerate([(9,-1.9),(7.2,1.75),(6,-2.1),(5,1.8),(4.2,-2.3),(3.4,2.2),(2.7,-2.15),(2.15,2.35)]):
        put(z,l,(lambda c:lambda x,y,s:tree(x,y,s*1.9,*c))(T[i%3]) if i%2==0 else (lambda c:lambda x,y,s:lolly(x,y,s*1.9,*c))([('#ff7fa8','#fff'),('#8fd3ff','#fff'),('#ffd05c','#fff')][i%3]))
    random.seed(4)
    for i in range(26):
        z=random.uniform(1.3,7);l=random.choice((-1,1))*random.uniform(1.3,2.6);put(z,l,(lambda c:lambda x,y,s:flower(x,y,s*1.1,c))(['#fff','#ff9ec4','#c79bf2','#ffb35c'][i%4]))
    for z,l in((1.55,.46),(1.95,.33),(2.6,.12)): put(z,l,lambda x,y,s:f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{44*s:.0f}" ry="{9*s:.0f}" fill="#b0763a" opacity=".3"/>'+star(x,y-74*s,52*s))
    put(9,.42,lambda x,y,s:rider(x,y,s*1.02,MINT));put(4.2,-.3,lambda x,y,s:rider(x,y,s*1.02,BERRY));put(2.5,.66,lambda x,y,s:rider(x,y,s*1.0,SUN))
    # arch
    def arch(x,y,s):
        xl,yl=r.p(-1.25,10);xr,yr=r.p(1.25,10);h=130
        return f'<path d="M{xl:.0f} {yl:.0f}V{yl-h+26:.0f}Q{(xl+xr)/2:.0f} {yl-h-34:.0f} {xr:.0f} {yl-h+26:.0f}V{yr:.0f}" fill="none" stroke="#a97be8" stroke-width="13"/><path d="M{xl:.0f} {yl:.0f}V{yl-h+26:.0f}Q{(xl+xr)/2:.0f} {yl-h-34:.0f} {xr:.0f} {yl-h+26:.0f}V{yr:.0f}" fill="none" stroke="#fff" stroke-width="13" stroke-dasharray="10 12"/>'
    put(10,0,arch)
    for z,fn,x,y in sorted(items,key=lambda t:-t[0]): o+=fn(x,y,1/z)
    # sparkle trail + player
    x,y=r.p(-.44,1.19)
    o+=rider(x,y,.80,PINK)
    b=svg(o,d)+'\n'+count(12,'#fff','#4a2c5e','<g transform="translate(28 28)">'+star(0,0,20)+'</g>')+'\n'+progress(46,'#fff','#e6dcf2','#f0407f','#4a2c5e',((53,'#f59a1c'),(66,'#2f8fd8'),(80,'#28a583')))+'\n'+pause('#fff','#4a2c5e')+'\n'+arrows('#fff','rgba(74,44,94,.28)','#f0407f')
    return page('Rainbow Meadow race screen',root('#6ccdf0',b))
