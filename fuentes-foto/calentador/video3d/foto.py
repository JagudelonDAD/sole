import sys,time
from playwright.sync_api import sync_playwright
A=['--no-sandbox','--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);g=b.new_page(viewport={'width':864,'height':1080});g.on('console',lambda m:print(m.text[:300]));g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8150/index.html');g.wait_for_function('window.listo',timeout=90000)
    for t in map(float,sys.argv[1:]):
        a=time.time();g.evaluate(f'cuadro({t})');g.screenshot(path=f'/tmp/f_{t:g}.jpg',type='jpeg',quality=90);print(t,round(time.time()-a,2))
