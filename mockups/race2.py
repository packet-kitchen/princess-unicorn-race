from build import *
def race2():
    f=lambda z:( -300*math.sin((z-1)*.62) + 26*max(0,z-1)**1.5)
    r=Road(640,262,400,0,f)
    d=grad('ns',(0,'#141a5a'),(.5,'#3340a0'),(.8,'#8a63c9'),(1,'#ffa9c6'))+grad('cl',(0,'#ffd9ea'),(1,'#a98be0'))+grad('c2',(0,'#fff'),(1,'#c9c0f7'))
    random.seed(8)
    o='<rect width="1280" height="720" fill="url(#ns)"/>'
    o+=''.join(f'<circle cx="{random.randint(0,1280)}" cy="{random.randint(0,360)}" r="{random.choice((1.5,2,3))}" fill="#fff" opacity="{random.choice((.5,.8,1))}"/>' for _ in range(90))
    o+='<circle cx="1010" cy="196" r="118" fill="#fff1c9" opacity=".18"/><circle cx="1010" cy="196" r="88" fill="#fff1c9"/><path d="M1064 126A88 88 0 1 1 938 246A92 92 0 0 0 1064 126Z" fill="#f6d999"/><circle cx="984" cy="176" r="13" fill="#f6d999"/><circle cx="1016" cy="212" r="8" fill="#f6d999"/>'
    o+=cloud(300,262,1.1,'#b79be8')+cloud(150,300,1.2,'#c7a7ea')+cloud(480,300,1.0,'#c7a7ea')+castle(250,300,.70,'#f3ecff','#cdbdf2','#5fd6e8','#35a9c8','#ffd84d')+cloud(200,316,.9,'#efdcfb','#d5bdf0')+cloud(320,322,.7,'#efdcfb','#d5bdf0')
    o+=cloud(1130,360,1.3,'#c7a7ea')+cloud(860,330,.8,'#c7a7ea')
    # crossing strip of cloud floor
    for x,y,s in((40,470,1.6),(1240,480,1.8),(1080,590,1.3)): o+=cloud(x,y,s,'#e6c9f2','#c9a5e2')
    # ribbon underside
    n=60;ZZ=[.86*(1.075**i) for i in range(48)]
    def strip(l0,l1,fill,dy=0):
        L=[r.p(l0,z) for z in ZZ];R=[r.p(l1,z) for z in ZZ]
        return '<path d="M'+'L'.join(f'{x:.0f} {y+dy/z:.0f}' for (x,y),z in list(zip(L,ZZ))+list(zip(R,ZZ))[::-1])+f'Z" fill="{fill}"/>'
    o+=strip(-1.1,1.1,'#5a3fa8',56)+strip(-1.1,1.1,'#fff')
    for k,c in enumerate(['#ff7d9c','#ffb066','#ffe071','#7fdca0','#74c8f7','#bd98f0']): o+=strip(-1+k/3,-1+(k+1)/3+.004,c)
    for z in(1.35,1.9,2.6,3.5,4.7,6.3): o+=r.band(-1,1,z,z*1.09,'#fff" opacity=".28',2)
    it=[]
    def put(z,l,fn): it.append((z,fn,*r.p(l,z)))
    def ring(x,y,s):
        return f'<ellipse cx="{x:.0f}" cy="{y-150*s:.0f}" rx="{150*s:.0f}" ry="{165*s:.0f}" fill="#fff" opacity=".22"/><ellipse cx="{x:.0f}" cy="{y-150*s:.0f}" rx="{150*s:.0f}" ry="{165*s:.0f}" fill="none" stroke="#e79a1c" stroke-width="{38*s:.0f}"/><ellipse cx="{x:.0f}" cy="{y-154*s:.0f}" rx="{150*s:.0f}" ry="{165*s:.0f}" fill="none" stroke="#ffd84d" stroke-width="{26*s:.0f}"/>'
    put(2.6,.66,ring);put(2.59,.66,lambda x,y,s:star(x,y-150*s,62*s));put(6.4,-.3,ring)
    for z,l in((1.6,.36),(4,.2),(4.6,.0),(5.3,-.18)): put(z,l,lambda x,y,s:star(x,y-70*s,46*s))
    for z,fn,x,y in sorted(it,key=lambda t:-t[0]): o+=fn(x,y,1/z)
    x,y=r.p(-.46,1.2)
    random.seed(2)
    o+=''.join(star(x+random.uniform(-190,190),y+random.uniform(-20,34),random.choice((5,7,9)),'#fff','#ffd84d') for _ in range(14))
    o+=rider(x,y-26,.80,pal(dress='#6a48d7',dress2='#9d82f2',trim='#e9e2ff',shade='#cfcdf5'),wings=True)
    for x,y,s in((-10,690,1.5),(1290,700,1.6)): o+=cloud(x,y,s,'#fff','#d9c8f5')
    b=svg(o,d)+'\n'+count(27,'#fff','#2b2f86','<g transform="translate(28 28)">'+star(0,0,20)+'</g>')+'\n'+progress(62,'#fff','#dcdcf5','#6a48d7','#2b2f86')+'\n'+pause('#fff','#2b2f86')+'\n'+arrows('#fff','rgba(43,47,134,.4)','#6a48d7')
    return page('Starlight Sky race screen',root('#141a5a',b))
