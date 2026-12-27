import math, random
def bez(p,n=14):
    """chain of cubic points -> samples"""
    out=[]
    for i in range(0,len(p)-1,3):
        a,b,c,d=p[i:i+4]
        for k in range(n+1):
            if k==0 and out: continue
            t=k/n;u=1-t
            out.append(tuple(u**3*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t**3*d[j] for j in(0,1)))
    return out
def smooth(pts,close=True):
    r=lambda v:f"{v:.0f}"
    s=f"M{r(pts[0][0])} {r(pts[0][1])}"
    for i in range(1,len(pts)-1):
        a,b=pts[i],pts[i+1]
        s+=f"Q{r(a[0])} {r(a[1])} {r((a[0]+b[0])/2)} {r((a[1]+b[1])/2)}"
    return s+f"L{r(pts[-1][0])} {r(pts[-1][1])}"+("Z" if close else "")
def strand(p,w,fill,start=.45,off=0,n=7,extra=''):
    c=bez(p,n);L=[];R=[]
    for i,(x,y) in enumerate(c):
        a=c[max(0,i-1)];b=c[min(len(c)-1,i+1)]
        dx,dy=b[0]-a[0],b[1]-a[1];m=math.hypot(dx,dy) or 1
        nx,ny=-dy/m,dx/m;t=i/(len(c)-1)
        ww=w*(start+(1-start)*math.sin(min(1,t/.55)*math.pi/2))*(1 if t<.55 else math.cos((t-.55)/.45*math.pi/2)**.8)
        o=off*math.sin(math.pi*min(1,t*1.1+.05))
        L.append((x+nx*(o+ww/2),y+ny*(o+ww/2)));R.append((x+nx*(o-ww/2),y+ny*(o-ww/2)))
    return f'<path d="{smooth(L+R[::-1])}" fill="{fill}"{extra}/>'
def bundle(p,w,cols,spread,**k):
    n=len(cols);return ''.join(strand(p,w,c,off=(i-(n-1)/2)*spread,**k) for i,c in enumerate(cols))

RB=['#ff6b8b','#ffa24d','#ffd84d','#5fd08a','#4fb4f0','#a97be8']
def pal(**k):
    d=dict(mane=RB,coat='#ffffff',shade='#dcd3f2',hoof='#f5b942',dress='#f0407f',dress2='#ff86b1',trim='#ffe0ec',skin='#f4c9a4',skin2='#e3a97f',hair='#7a4526',hair2='#96592f',gold='#ffcb3d',gold2='#e79a1c',ink='#4a2c5e')
    d.update(k);return d

def crown(cx,y,s,c):
    g=lambda x,yy:f"{cx+x*s:.0f} {y+yy*s:.0f}"
    return (f'<path d="M{g(-33,0)}L{g(-40,-36)}L{g(-19,-17)}L{g(0,-46)}L{g(19,-17)}L{g(40,-36)}L{g(33,0)}Q{g(0,11)} {g(-33,0)}Z" fill="{c["gold"]}"/>'
      f'<path d="M{g(-33,0)}L{g(-35,-10)}Q{g(0,2)} {g(35,-10)}L{g(33,0)}Q{g(0,11)} {g(-33,0)}Z" fill="{c["gold2"]}"/>'
      +''.join(f'<circle cx="{cx+x*s:.0f}" cy="{y+yy*s:.0f}" r="{5*s:.1f}" fill="{f}"/>' for x,yy,f in((-40,-37,'#fff3c4'),(0,-48,'#ff6b8b'),(40,-37,'#fff3c4'))))

def horn(x0,y0,x1,y1,tx,ty,c):
    s=f'<path d="M{x0} {y0}L{tx} {ty}L{x1} {y1}Q{(x0+x1)/2:.0f} {(y0+y1)/2+5:.0f} {x0} {y0}Z" fill="{c["gold"]}"/>'
    for t in(.2,.42,.62):
        a=(x0+(tx-x0)*t,y0+(ty-y0)*t);b=(x1+(tx-x1)*(t+.13),y1+(ty-y1)*(t+.13))
        s+=f'<path d="M{a[0]:.0f} {a[1]:.0f}L{b[0]:.0f} {b[1]:.0f}" stroke="{c["gold2"]}" stroke-width="4.5" stroke-linecap="round"/>'
    return s

def rear(c,wings=False):
    """400x500, feet at 482, seen from behind"""
    o=''
    if wings:
        for m in(1,-1):
            t='' if m==1 else ' transform="translate(392 0) scale(-1 1)"'
            o+=f'<g{t}><path d="M150 268C96 208 40 190-14 196C-6 214 4 224 16 230C4 234-2 238-8 240C6 258 24 266 40 268C32 274 26 278 20 280C44 300 100 306 150 300Z" fill="#fff"/><path d="M150 284C100 262 50 240 16 230C4 234-2 238-8 240C6 258 24 266 40 268C32 274 26 278 20 280C44 300 100 306 150 300Z" fill="#cfd8ff"/></g>'
    # neck + head
    o+=bundle([(300,92),(236,96),(226,170),(222,300)],30,c['mane'][::-1],15)
    o+=f'<path d="M212 320C214 250 238 196 266 150L326 178C304 214 296 262 294 320Z" fill="{c["coat"]}"/><path d="M294 320C296 262 304 214 326 178L300 182C284 220 270 262 262 320Z" fill="{c["shade"]}"/>'
    o+=f'<path d="M284 104L276 60Q304 70 308 98Z" fill="{c["coat"]}"/><path d="M288 98L284 74Q298 80 301 96Z" fill="#ffb3cc"/>'
    o+=horn(306,96,330,106,352,18,c)
    o+=f'<path d="M260 152C252 108 288 84 320 96C346 106 370 138 378 160C384 182 362 198 340 190C322 184 304 198 286 192C268 186 262 170 260 152Z" fill="{c["coat"]}"/>'
    o+=f'<path d="M340 190C322 184 304 198 286 192C278 189 272 184 268 177C296 184 316 170 340 174C356 177 370 174 379 166C380 184 360 197 340 190Z" fill="{c["shade"]}"/>'
    o+=f'<ellipse cx="327" cy="136" rx="8" ry="11" fill="{c["ink"]}"/><circle cx="330" cy="132" r="3.2" fill="#fff"/><path d="M319 140l-11 3M319 133l-11-2M322 127l-8-7" stroke="{c["ink"]}" stroke-width="3.5" stroke-linecap="round"/><circle cx="364" cy="160" r="3.5" fill="#b79fd0"/><ellipse cx="312" cy="160" rx="10" ry="6.500" fill="#ffb3cc"/>'
    o+=strand([(318,98),(300,82),(276,96),(272,138)],20,c['mane'][0])+strand([(312,94),(290,82),(262,102),(262,150)],17,c['mane'][2])
    # legs
    for x,y,m in((-0,-14,1),(0,0,-1)):
        t=f' transform="translate({0 if m==1 else 392} {y}) scale({m} 1)"'
        o+=f'<g{t}><path d="M116 352C100 392 112 424 120 462L166 462C168 432 180 412 192 388Z" fill="{c["coat"]}"/><path d="M120 462L166 462C168 432 180 412 192 388L168 380C150 410 142 436 142 462Z" fill="{c["shade"]}"/><path d="M118 458H168L174 480Q144 492 112 480Z" fill="{c["hoof"]}"/></g>'
    o+=f'<ellipse cx="196" cy="344" rx="94" ry="80" fill="{c["coat"]}"/><path d="M286 320C304 380 256 426 196 424C150 422 118 398 106 368C150 402 250 402 286 320Z" fill="{c["shade"]}"/>'
    # tail
    o+=bundle([(196,300),(150,340),(250,380),(196,424),(168,446),(134,440),(104,470)],24,c['mane'],14,start=.5)
    # princess
    hem=lambda y,x0,n,w,h:''.join(f'q{w/2:.0f} {h} {w:.0f} 0' for _ in range(n))
    o+=f'<path d="M172 226C134 250 96 292 88 330{hem(0,0,6,36,24)}C296 292 258 250 220 226Z" fill="{c["trim"]}"/>'
    o+=f'<path d="M172 218C138 240 104 278 96 314{hem(0,0,5,40,24)}C288 278 254 240 220 218Z" fill="{c["dress"]}"/>'
    o+=f'<path d="M196 226C190 262 178 292 176 314q20 24 40 0C214 292 202 262 196 226Z" fill="{c["dress2"]}"/><path d="M180 224C158 250 140 282 136 314q-20 24-40 0C104 278 138 240 172 218Z" fill="{c["dress2"]}" opacity=".45"/>'
    o+=f'<path d="M226 186C246 196 262 206 276 214" stroke="{c["skin"]}" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M164 186C150 200 144 216 150 236" stroke="{c["skin"]}" stroke-width="15" stroke-linecap="round" fill="none"/>'
    o+=f'<path d="M166 226C164 196 168 180 178 170H214C224 180 228 196 226 226Z" fill="{c["dress"]}"/><circle cx="166" cy="184" r="18" fill="{c["dress2"]}"/><circle cx="226" cy="184" r="18" fill="{c["dress2"]}"/>'
    o+=f'<path d="M196 232L156 214Q150 234 160 252ZM196 232L236 214Q242 234 232 252Z" fill="{c["gold"]}"/><circle cx="196" cy="232" r="10" fill="{c["gold2"]}"/>'
    o+=f'<path d="M144 118C142 78 168 60 196 60C226 60 250 80 248 118C250 152 262 176 244 206C236 220 224 208 214 216C204 224 190 224 180 216C168 208 156 222 148 206C130 178 144 152 144 118Z" fill="{c["hair"]}"/>'
    o+=f'<path d="M176 76C160 104 172 150 160 198M212 74C232 104 218 150 232 196M194 78C192 120 200 160 196 210" stroke="{c["hair2"]}" stroke-width="9" stroke-linecap="round" fill="none"/>'
    return o+crown(196,72,1,c)

def side(c,wings=False):
    """600x560 facing right, feet at 540"""
    o=''
    o+=bundle([(150,316),(60,240),(10,330),(60,400),(84,440),(60,480),(20,492)],30,c['mane'],17,start=.4)
    leg=lambda d,h,f:f'<path d="{d}" fill="{f}"/><path d="{h}" fill="{c["hoof"]}"/>'
    o+=leg('M196 380C176 420 190 460 214 500L254 490C240 450 250 420 262 396Z','M212 494L256 482L268 508Q242 526 220 522Z',c['shade'])
    o+=leg('M392 330C430 330 470 338 492 356C504 372 500 400 494 426L456 420C458 400 456 392 446 388C420 388 392 392 372 392Z','M454 414L497 420L498 448Q472 456 446 444Z',c['shade'])
    o+=bundle([(436,130),(330,120),(330,220),(286,330)],40,c['mane'],20,start=.5)
    o+=f'<path d="M136 350C130 290 180 268 250 276C300 280 340 270 372 214L462 246C452 320 420 420 330 432C240 442 142 430 136 350Z" fill="{c["coat"]}"/>'
    o+=f'<path d="M136 350C142 430 240 442 330 432C400 424 436 362 452 296C420 360 370 396 290 398C220 400 160 392 136 350Z" fill="{c["shade"]}"/>'
    o+=leg('M140 356C120 410 130 460 124 512L170 512C176 470 196 440 232 416Z','M122 506H172L180 534Q148 546 114 534Z',c['coat'])
    o+=leg('M352 372C380 410 376 460 384 512L428 512C432 460 440 400 420 340Z','M382 506H430L438 534Q408 546 374 534Z',c['coat'])
    o+=f'<path d="M424 118L412 66Q448 78 452 112Z" fill="{c["coat"]}"/><path d="M430 110L424 82Q442 90 444 110Z" fill="#ffb3cc"/>'
    o+=horn(452,110,484,122,520,14,c)
    o+=f'<path d="M370 190C364 128 412 98 458 108C504 118 520 154 540 184C562 200 566 234 544 250C520 266 486 258 466 262C420 270 374 246 370 190Z" fill="{c["coat"]}"/><path d="M544 250C520 266 486 258 466 262C424 268 384 250 373 214C400 244 440 244 470 232C500 222 536 238 557 222C560 234 556 242 544 250Z" fill="{c["shade"]}"/>'
    o+=f'<ellipse cx="472" cy="176" rx="13" ry="18" fill="{c["ink"]}"/><circle cx="477" cy="169" r="5.500" fill="#fff"/><circle cx="468" cy="184" r="3" fill="#fff"/><path d="M459 183l-15 5M458 173l-16-2M462 163l-13-9" stroke="{c["ink"]}" stroke-width="5" stroke-linecap="round"/><ellipse cx="452" cy="212" rx="16" ry="10" fill="#ffb3cc"/><ellipse cx="540" cy="208" rx="4" ry="5" fill="#b79fd0"/><path d="M506 236Q522 242 534 232" stroke="{c["ink"]}" stroke-width="5" stroke-linecap="round" fill="none"/>'
    m=c['mane'];k=len(m)
    o+=strand([(462,108),(430,86),(396,110),(398,176)],30,m[1%k])+strand([(456,106),(416,88),(376,122),(384,206)],28,m[3%k])+strand([(450,104),(404,90),(358,140),(366,236)],28,m[5%k])
    # reins
    o+=f'<path d="M520 246C470 280 400 286 336 268" stroke="{c["dress"]}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M500 126C486 170 494 220 520 256" stroke="{c["dress"]}" stroke-width="6" fill="none"/>'
    # princess: hair back
    o+=strand([(250,90),(170,90),(190,200),(128,250)],74,c['hair'],start=.8)+strand([(250,120),(190,150),(214,220),(166,268)],44,c['hair2'],start=.6)
    o+=f'<path d="M300 372C312 392 318 404 322 416L350 410C346 392 340 376 330 360Z" fill="{c["skin"]}"/><path d="M318 408L350 400Q374 408 376 422Q346 432 322 426Z" fill="{c["dress"]}"/>'
    q=lambda n,w,h:''.join(f'q{-w/2:.0f} {h} {-w} 0' for _ in range(n))
    o+=f'<path d="M282 248C324 276 350 330 354 376{q(5,36,24)}C178 330 196 280 236 248Z" fill="{c["trim"]}"/>'
    o+=f'<path d="M282 240C320 266 342 314 346 358{q(4,41,26)}C186 318 200 270 236 240Z" fill="{c["dress"]}"/>'
    o+=f'<path d="M262 250C268 290 268 326 264 358q-20 26-41 0C224 318 238 280 250 250Z" fill="{c["dress2"]}"/>'
    o+=f'<path d="M234 250C230 222 232 202 240 190H282C290 204 290 226 286 250Z" fill="{c["dress"]}"/><path d="M231 240H288V256Q260 264 231 256Z" fill="{c["gold"]}"/>'
    o+=f'<path d="M284 210C304 236 320 254 338 266" stroke="{c["skin"]}" stroke-width="17" stroke-linecap="round" fill="none"/><circle cx="284" cy="208" r="19" fill="{c["dress2"]}"/><circle cx="238" cy="208" r="16" fill="{c["dress2"]}"/>'
    o+=f'<path d="M250 176H276V196Q263 206 250 196Z" fill="{c["skin2"]}"/>'
    o+=f'<ellipse cx="264" cy="128" rx="55" ry="54" fill="{c["skin"]}"/>'
    o+=f'<path d="M206 142C196 88 228 62 264 62C304 62 330 90 320 138C312 112 296 100 280 92C266 110 232 116 214 112C212 124 210 132 206 142Z" fill="{c["hair"]}"/><path d="M280 92C262 88 240 92 226 104" stroke="{c["hair2"]}" stroke-width="6" stroke-linecap="round" fill="none"/>'
    o+=f'<ellipse cx="252" cy="136" rx="7" ry="10" fill="{c["ink"]}"/><ellipse cx="294" cy="136" rx="7" ry="10" fill="{c["ink"]}"/><circle cx="255" cy="132" r="3" fill="#fff"/><circle cx="297" cy="132" r="3" fill="#fff"/><ellipse cx="238" cy="154" rx="9" ry="6" fill="#ff8fa8" opacity=".7"/><ellipse cx="306" cy="154" rx="8" ry="6" fill="#ff8fa8" opacity=".7"/><path d="M262 156Q275 172 288 156Z" fill="#c2375f"/>'
    return o+crown(262,74,1,c)
def star(x,y,r,f='#ffcb3d',e='#e79a1c',face=False):
    p=lambda R,i,dy=0:f"{x+R*math.sin(i*math.pi/5):.0f} {y+dy-R*math.cos(i*math.pi/5):.0f}"
    d=lambda dy:'M'+'L'.join(p(r if i%2==0 else r*.55,i,dy) for i in range(10))+'Z'
    j=f'stroke-width="{r*.28:.0f}" stroke-linejoin="round"'
    return f'<path d="{d(r*.12)}" fill="{e}" stroke="{e}" {j}/><path d="{d(0)}" fill="{f}" stroke="{f}" {j}/>'
