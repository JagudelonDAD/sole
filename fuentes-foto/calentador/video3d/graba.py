import sys,subprocess
from playwright.sync_api import sync_playwright
k,a,b=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3])
A=['--no-sandbox','--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',f'p{k}_t.mp4'],stdin=subprocess.PIPE)
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);g=br.new_page(viewport={'width':864,'height':1080});g.goto('http://localhost:8150/index.html');g.wait_for_function('window.listo',timeout=90000)
    for i in range(a,b):
        g.evaluate(f'cuadro({i/30})');ff.stdin.write(g.screenshot(type='jpeg',quality=92))
        if i%60==0: print(i,flush=True)
ff.stdin.close();assert ff.wait()==0
import os;os.rename(f'p{k}_t.mp4',f'p{k}.mp4');print('fin',k)
