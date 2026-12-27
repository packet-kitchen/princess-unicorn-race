from art import *
import json,random,sys
FONT='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Grandstander:wght@600;700;800;900&amp;display=swap">'
def page(title,body,script='class Component extends DCLogic {\nrenderVals() { return {}; }\n}',css=''):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONT}
<style>
body{{margin:0}}
a{{color:#8a1f55}}a:hover{{color:#5e1239}}
{css}
</style>
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1280,"height":720}}}}'>
{script}
</script>
</body>
</html>
'''
F="font-family: Grandstander, 'Comic Sans MS', 'Trebuchet MS', sans-serif"
root=lambda bg,inner:f'<div style="position: relative; width: 1280px; height: 720px; overflow: hidden; background: {bg}; {F}">\n{inner}\n</div>'
svg=lambda inner,defs='':f'<svg aria-hidden="true" width="1280" height="720" viewBox="0 0 1280 720" style="position: absolute; inset: 0; display: block"><defs>{defs}</defs>{inner}</svg>'
grad=lambda i,*st:f'<linearGradient id="{i}" x1="0" y1="0" x2="0" y2="1">'+''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in st)+'</linearGradient>'
at=lambda x,y,s,g,flip=False:f'<g transform="translate({x:.0f} {y:.0f}) scale({-s if flip else s:.3f} {s:.3f})">{g}</g>'
def rider(x,y,s,c,**k): # x,y= feet centre
    return f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{118*s:.0f}" ry="{20*s:.0f}" fill="#3a2350" opacity=".22"/>'+at(x-196*s,y-484*s,s,rear(c,**k))
def arrows(fill,edge,ink):
    b=lambda side,lab,d:f'<button type="button" aria-label="{lab}" style="position: absolute; {side}: 32px; bottom: 32px; width: 148px; height: 148px; border: 0; border-radius: 50%; background: {fill}; box-shadow: 0 10px 0 {edge}; display: flex; align-items: center; justify-content: center; padding: 0"><svg aria-hidden="true" width="84" height="84" viewBox="0 0 84 84"><path d="{d}" fill="{ink}" stroke="{ink}" stroke-width="10" stroke-linejoin="round"/></svg></button>'
    return b('left','Steer left','M12 42L44 12V29H72V55H44V72Z')+'\n'+b('right','Steer right','M72 42L40 12V29H12V55H40V72Z')
def count(n,fill,ink,icon):
    return f'<div style="position: absolute; left: 32px; top: 28px; height: 76px; box-sizing: border-box; padding: 6px 28px 0 14px; border-radius: 38px; background: {fill}; color: {ink}; display: flex; align-items: center; gap: 12px; font-size: 44px; font-weight: 800; line-height: 1"><svg aria-hidden="true" width="56" height="56" viewBox="0 0 56 56" style="margin-top: -6px">{icon}</svg><span>{n}</span></div>'
def pause(fill,ink):
    return f'<button type="button" aria-label="Pause" style="position: absolute; right: 32px; top: 28px; width: 76px; height: 76px; border: 0; border-radius: 50%; background: {fill}; padding: 0; display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36"><path d="M11 6V30M25 6V30" stroke="{ink}" stroke-width="9" stroke-linecap="round"/></svg></button>'
def progress(pct,fill,bar,ends,ink,others=()):
    dots=''.join(f'<circle cx="{40+4.8*p:.0f}" cy="38" r="11" fill="{c}" stroke="#fff" stroke-width="4"/>' for p,c in others)
    x=40+4.8*pct
    return f'''<svg role="img" aria-label="How far along the track you are" width="600" height="76" viewBox="0 0 600 76" style="position: absolute; left: 340px; top: 28px"><rect width="600" height="76" rx="38" fill="{fill}"/><path d="M40 38H520" stroke="{bar}" stroke-width="14" stroke-linecap="round"/><path d="M40 38H{x:.0f}" stroke="{ends}" stroke-width="14" stroke-linecap="round"/>{dots}<path d="M546 60V26L553 32L560 20L567 32L574 26V60Z" fill="{ink}"/><path d="M556 60V50Q560 44 564 50V60Z" fill="{fill}"/><circle cx="{x:.0f}" cy="38" r="22" fill="#fff" stroke="{ends}" stroke-width="5"/><path d="M{x-9:.0f} 51Q{x-12:.0f} 34 {x-1:.0f} 32L{x+7:.0f} 20L{x+6:.0f} 34Q{x+15:.0f} 42 {x+12:.0f} 46L{x+3:.0f} 45L{x+4:.0f} 51Z" fill="{ink}"/></svg>'''
class Road:
    def __init__(s,cx,hor,W,a,f=None,H=720):
        s.cx,s.h,s.W,s.H=cx,hor,W,H;s.f=f or (lambda z:a*(z-1)**2)
    def p(s,l,z,up=0): return (s.cx+(s.f(z)+l*s.W)/z, s.h+(s.H-s.h-up)/z)
    def band(s,l0,l1,z0,z1,fill,n=1):
        L=[s.p(l0,z0+(z1-z0)*i/n) for i in range(n+1)];R=[s.p(l1,z0+(z1-z0)*i/n) for i in range(n+1)]
        return f'<path d="M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in L+R[::-1])+f'Z" fill="{fill}"/>'
def zs(a,b,k):
    o=[a]
    while o[-1]<b:o.append(o[-1]*k+.10)
    return o
def cloud(x,y,s,f='#fff',e=None):
    d='M-90 30Q-120 30-120 4Q-120-24-90-24Q-82-60-44-58Q-18-90 20-70Q50-80 62-46Q104-50 108-12Q124 30 84 30Z'
    return f'<g transform="translate({x} {y}) scale({s})"><path d="{d}" fill="{f}"/>'+(f'<path d="M-90 30Q-120 30-120 4Q-100 16-70 8Q-40 20-10 8Q30 18 56 4Q90 10 110-2Q116 30 84 30Z" fill="{e}"/>' if e else '')+'</g>'
def lolly(x,y,s,a,b,stem='#fff'):
    return f'<g transform="translate({x:.0f} {y:.0f}) scale({s:.2f})"><ellipse cx="6" cy="0" rx="40" ry="9" fill="#2c5a2f" opacity=".22"/><path d="M0 0V-110" stroke="{stem}" stroke-width="13" stroke-linecap="round"/><circle cy="-150" r="62" fill="{a}"/><path d="M0-150C0-172 32-170 32-146C32-116-18-108-34-138C-50-178-6-206 26-194" fill="none" stroke="{b}" stroke-width="15" stroke-linecap="round"/></g>'
def tree(x,y,s,a,b,c):
    return f'<g transform="translate({x:.0f} {y:.0f}) scale({s:.2f})"><ellipse cx="6" cy="0" rx="62" ry="11" fill="#2c5a2f" opacity=".22"/><path d="M-12 0L-8-80H8L12 0Z" fill="#a8683f"/><path d="M-78-88Q-88-140-48-152Q-44-206 4-204Q54-206 54-152Q92-138 78-90Q62-56 0-62Q-62-56-78-88Z" fill="{a}"/><path d="M-78-88Q-40-70 4-82Q56-84 72-130Q90-116 78-90Q62-56 0-62Q-62-56-78-88Z" fill="{b}"/>'+''.join(f'<circle cx="{i}" cy="{j}" r="9" fill="{c}"/>' for i,j in((-42,-116),(6,-160),(34,-112),(-6,-102)))+'</g>'
def flower(x,y,s,a):
    return f'<g transform="translate({x:.0f} {y:.0f}) scale({s:.2f})"><path d="M0 0V-34" stroke="#3f9a4c" stroke-width="6" stroke-linecap="round"/>'+''.join(f'<circle cx="{13*math.cos(i*1.257-1.57):.0f}" cy="{-46+13*math.sin(i*1.257-1.57):.0f}" r="10" fill="{a}"/>' for i in range(5))+'<circle cy="-46" r="8" fill="#ffd84d"/></g>'
def castle(x,y,s,w,sh,roof,rsh,win):
    t=lambda a,b,h,r:f'<path d="M{a} 0V{-h}H{b}V0Z" fill="{w}"/><path d="M{(a+b)/2+4:.0f} 0V{-h}H{b}V0Z" fill="{sh}"/><path d="M{a-10} {-h}L{(a+b)/2:.0f} {-h-r}L{b+10} {-h}Z" fill="{roof}"/><path d="M{(a+b)/2:.0f} {-h-r}L{b+10} {-h}H{(a+b)/2+4:.0f}Z" fill="{rsh}"/><path d="M{(a+b)/2:.0f} {-h-r}v-22l22 9l-22 9" fill="{win}" stroke="{win}" stroke-width="3"/><path d="M{(a+b)/2-7:.0f} {-h+44}v-14q7-12 14 0v14z" fill="{win}"/>'
    return f'<g transform="translate({x} {y}) scale({s})">'+t(-26,26,190,84)+t(-96,-56,120,64)+t(56,96,136,68)+f'<path d="M-70 0V-86h16v12h16v-12h16v12h16v-12h16v12h16v-12h16v12h16v-12h16V0Z" fill="{w}"/><path d="M20 0V-86h16v12h16v-12h16V0Z" fill="{sh}"/><path d="M-20 0V-32Q0-62 20-32V0Z" fill="{rsh}"/></g>'
PINK=pal()
BERRY=pal(mane=['#2f9fd8','#8fdcf5','#5b7be8'],dress='#2f8fd8',dress2='#7cc8f5',trim='#e2f6ff',hair='#f0b63c',hair2='#ffd470',skin='#fbd9bd')
SUN=pal(mane=['#ff9a3d','#ffd84d','#ff7a59'],dress='#f59a1c',dress2='#ffc55c',trim='#fff2d4',hair='#2f2036',hair2='#54395f',skin='#9a5d3c',skin2='#7d472b')
MINT=pal(mane=['#3fbf8f','#a5ecc8','#2a9d8f'],dress='#28a583',dress2='#74d9b8',trim='#e0fff2',hair='#b5482c',hair2='#dc6b45',skin='#f7cfae')
