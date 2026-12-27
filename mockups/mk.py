# Draws the mockup screens again: screens/*.dc.html (for the design canvas) and preview/*.html (to open in a browser)
import os,re,sys
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('preview',exist_ok=True)
from race1 import race1;from race2 import race2;from race3 import race3
A={'Main':race1,'StarlightSky':race2,'CandyKingdom':race3}
try:
    from flow import FLOW;A.update(FLOW)
except ImportError: pass
for k,f in A.items():
    s=f();open(f'screens/{k}.dc.html','w').write(s)
    h=re.search(r'<x-dc>(.*)</x-dc>',s,re.S)[1].replace('<helmet>','').replace('</helmet>','')
    open(f'preview/{k}.html','w').write('<!doctype html><meta charset=utf-8>'+h);print(k,len(s))
