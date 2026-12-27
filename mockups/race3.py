from build import *
def race3():
    # view from above: winding biscuit road running up the screen
    c=[(560,800),(560,640),(820,600),(820,440),(820,270),(500,300),(500,110),(500,0),(560,-60),(620,-140)]
    path='M560 800C560 640 820 600 820 440C820 270 500 300 500 110C500 0 560-60 620-140'
    o='<rect width="1280" height="720" fill="#a6e6cf"/>'
    random.seed(12)
    pts=bez(c,30)
    far=lambda x,y,d:all(math.hypot(x-a,y-b)>d for a,b in pts)
    # strawberry milk river
    o+='<path d="M-20 470C120 420 190 520 330 470S420 350 300 270S120 220 120 120S40 20-20 30Z" fill="#7fd0b6"/><path d="M-20 456C120 406 190 506 330 456S420 336 300 256S120 206 120 106S40 6-20 16Z" fill="#ffb6d0"/><path d="M-20 420C90 380 190 460 300 420S360 336 270 286S80 220 76 130S20 50-20 60Z" fill="#ffc9dd"/>'
    o+='<path d="M60 380q24-14 48 0t48 0M150 330q20-12 40 0t40 0M30 250q20-12 40 0" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>'
    for _ in range(70):
        x,y=random.randint(0,1280),random.randint(0,720)
        if far(x,y,150) and not(x<400 and y<490):
            a=random.randint(0,180);o+=f'<path d="M{x-9} {y}h18" stroke="{random.choice(["#fff","#ff8fb8","#ffd84d","#8f7be8"])}" stroke-width="8" stroke-linecap="round" transform="rotate({a} {x} {y})"/>'
    o+=f'<path d="{path}" transform="translate(0 16)" fill="none" stroke="#6fc4a8" stroke-width="262"/><path d="{path}" fill="none" stroke="#fff" stroke-width="258"/><path d="{path}" fill="none" stroke="#f0407f" stroke-width="258" stroke-dasharray="34 34"/><path d="{path}" fill="none" stroke="#c9854a" stroke-width="224"/><path d="{path}" fill="none" stroke="#e9b06c" stroke-width="212"/><path d="{path}" fill="none" stroke="#f3c68a" stroke-width="150"/>'
    for i in range(4,len(pts)-3,6):
        x,y=pts[i];a,b=pts[i-1];e=math.hypot(x-a,y-b) or 1;nx,ny=-(y-b)/e,(x-a)/e
        o+=''.join(f'<circle cx="{x+nx*k:.0f}" cy="{y+ny*k:.0f}" r="7" fill="#d9995a"/>' for k in(-88,88))
    def cup(x,y,s,a,b,w):
        return f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="8" cy="4" rx="86" ry="18" fill="#6fc4a8"/><path d="M-70-74L-50 0Q0 14 50 0L70-74Z" fill="{w}"/><path d="M-46-70L-34 4M-16-70L-12 8M16-70L12 8M46-70L34 4" stroke="#fff" stroke-width="7" opacity=".6"/><path d="M-86-80Q-92-116-58-122Q-54-156-20-156Q-12-186 8-196Q18-170 34-156Q60-152 60-122Q94-114 86-80Q0-52-86-80Z" fill="{a}"/><path d="M-86-80Q-40-84 10-92Q56-98 84-104Q92-90 86-80Q0-52-86-80Z" fill="{b}"/><path d="M-58-122Q-10-112 34-128M-20-156Q4-150 24-160" stroke="{b}" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="8" cy="-206" r="19" fill="#e5304f"/><circle cx="2" cy="-212" r="5" fill="#fff"/></g>'
    def gum(x,y,s,a,b): return f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="4" cy="4" rx="46" ry="11" fill="#6fc4a8"/><path d="M-42 0V-34Q-42-76 0-76T42-34V0Q0 14-42 0Z" fill="{a}"/><path d="M14 6V-50Q30-60 30-68Q42-58 42-34V0Q30 5 14 6Z" fill="{b}"/><path d="M-26-30V-38Q-24-56-10-62" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/></g>'
    o+=cup(1110,300,1.0,'#fff','#ffd3e4','#8f7be8')+lolly(1010,190,.85,'#ff7fa8','#fff')+lolly(1196,520,.95,'#5bbcf2','#fff')+cup(250,640,.95,'#ff9ec4','#f07fae','#f5a353')
    o+=gum(720,214,.7,'#8f7be8','#6f58d6')+gum(1060,420,.8,'#ff6b8b','#e0456b')+gum(1130,440,.9,'#4fb4f0','#2f8fd8')+gum(500,500,.8,'#ffc93d','#ef9f1f')+gum(1030,640,.8,'#5fd08a','#38ad68')+lolly(400,700,.9,'#a97be8','#fff')
    o+=lolly(240,230,.8,'#5fd08a','#fff')+gum(330,230,.7,'#ff6b8b','#e0456b')
    for i in(65,59,53,47): 
        x,y=pts[i];o+=f'<ellipse cx="{x+30:.0f}" cy="{y+34:.0f}" rx="22" ry="6" fill="#b06e36" opacity=".45"/>'+star(x+30,y,24)
    # sleepy obstacle: marshmallow
    o+='<g transform="translate(452 176)"><ellipse cx="2" cy="28" rx="42" ry="10" fill="#b06e36" opacity=".45"/><path d="M-38-22Q-38-40 0-40T38-22V18Q38 32 0 32T-38 18Z" fill="#fff"/><path d="M14 32Q38 30 38 18V-22Q38-28 28-33Q24 0 14 32Z" fill="#ffd9e8"/><path d="M-22-2q6 7 12 0M4-2q6 7 12 0M-6 12q5 5 10 0" stroke="#4a2c5e" stroke-width="4.500" stroke-linecap="round" fill="none"/></g>'
    o+=rider(526,176+70,.24,MINT) if 0 else ''
    o+=rider(836,418,.40,BERRY)+rider(670,662,.60,pal(dress='#f0407f'))
    b=svg(o)+'\n'+count(8,'#fff','#5a3320','<g transform="translate(28 28)">'+star(0,0,20)+'</g>')+'\n'+progress(28,'#fff','#f3e2cf','#f0407f','#5a3320',((40,'#2f8fd8'),))+'\n'+pause('#fff','#5a3320')+'\n'+arrows('#fff','rgba(40,110,88,.45)','#f0407f')
    return page('Candy Kingdom race screen',root('#a6e6cf',b))
