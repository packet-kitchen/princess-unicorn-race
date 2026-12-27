# Puts the game together: src/ + the font + the start screen's meadow -> index.html
import base64,os,random,sys
HERE=os.path.dirname(os.path.abspath(__file__));os.chdir(HERE);sys.dont_write_bytecode=True;sys.path.insert(0,os.path.join(HERE,'mockups'))   # the meadow is drawn with the mockups' helpers
from build import *
font=base64.b64encode(open('fonts/grandstander.woff2','rb').read()).decode()
defs=grad('sky',(0,'#6ccdf0'),(.7,'#c9f1f3'),(1,'#fff3d6'))+grad('gr',(0,'#a9df78'),(1,'#62bd55'))+grad('h1',(0,'#bfe8c4'),(1,'#a4dba4'))+grad('h2',(0,'#92d58a'),(1,'#7bc96d'))
o='<rect width="1280" height="720" fill="url(#sky)"/>'+''.join(f'<circle cx="900" cy="640" r="{560-k*30}" fill="none" stroke="{c}" stroke-width="31"/>' for k,c in enumerate(RB))+'<circle cx="900" cy="640" r="395" fill="#d5f3f1"/>'
o+=cloud(1010,74,.62,'#fff','#e0f3fa')+cloud(700,96,.7,'#fff','#e0f3fa')+cloud(90,90,.9,'#fff','#e0f3fa')
o+='<path d="M0 500Q160 414 400 486T760 470T1080 440T1280 480V720H0Z" fill="url(#h1)"/><path d="M0 560Q200 480 480 540T900 540T1280 520V720H0Z" fill="url(#h2)"/><path d="M0 640Q300 560 640 596T1280 580V720H0Z" fill="url(#gr)"/>'+tree(560,604,.9,'#ff9ec4','#f07fae','#fff')+lolly(1226,650,1.0,'#8fd3ff','#fff')
random.seed(5)
for _ in range(26):
    x,y=random.randint(20,1260),random.randint(650,712);o+=flower(x,y,.9,random.choice(['#fff','#ff9ec4','#c79bf2','#ffb35c']))
o+='<ellipse cx="900" cy="668" rx="230" ry="24" fill="#2c5a2f" opacity=".25"/>'
body=open('src/body.html').read().replace('BACKDROP',f'<defs>{defs}</defs>{o}').replace('STAR',star(28,28,20))
html=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Princess Unicorn Race</title>
<meta name="claude:search" content="A simple kart-style racing game for young children. The player picks one of two riders by name, dresses up the princess and her unicorn, then steers left and right on one of three tracks: a sunny meadow, a night sky with golden rings, or a candy land with bouncy jellies. Stars collected in a race buy dresses, shoes, hair bands, wings and magic trails in the shop. Bright picture-book look, played with two big arrow buttons or the arrow keys. Also known as a princess racing game, unicorn game or kids' kart racer.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
{open('src/style.css').read()}</style>
<style>/* Grandstander by Tyler Finck, SIL Open Font License 1.1 */
@font-face{{font-family:Grandstander;font-weight:700 900;font-display:swap;src:url(data:font/woff2;base64,{font}) format('woff2')}}</style>
</head>
<body>
{body}
<script>
{{
{open('src/art.js').read()}
{open('src/extras.js').read()}
{open('src/game.js').read()}}}
</script>
</body>
</html>
'''
open('index.html','w').write(html);print(len(html))
