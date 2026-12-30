import sys,subprocess
from playwright.sync_api import sync_playwright
P,k,a,b=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
A=['--no-sandbox','--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',f'v_{P}_{k}_t.mp4'],stdin=subprocess.PIPE)
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);g=br.new_page(viewport={'width':864,'height':1080});g.goto('http://localhost:8150/p.html?p='+P);g.wait_for_function('window.listo',timeout=90000)
    for i in range(a,b):
        g.evaluate(f'cuadro({i/30})');ff.stdin.write(g.screenshot(type='jpeg',quality=92))
        if i%60==0: print(i,flush=True)
ff.stdin.close();assert ff.wait()==0
import os;os.rename(f'v_{P}_{k}_t.mp4',f'v_{P}_{k}.mp4');print('fin',P,k)
