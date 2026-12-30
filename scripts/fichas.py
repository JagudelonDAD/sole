# Convierte dist-fichas/*.html en PDF en dist-fichas/pdf (no van en la web). Uso: node scripts/fichas.mjs && python3 scripts/fichas.py
import json,shutil,http.server,threading,functools,os
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(s,p): p=p.split('?')[0];return R+'/dist-fichas/'+p[3:] if p.startswith('/f/') else R+'/fuentes-foto/calentador/fichas/'+p[13:] if p.startswith('/fotos-ficha/') else R+'/site/static'+p
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8199),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox']);g=b.new_page()
    os.makedirs(R+"/dist-fichas/pdf",exist_ok=True)
    for i,n,d in json.load(open(R+'/dist-fichas/lista.json')):
        g.goto(f'http://localhost:8199/f/{i}.html',wait_until='networkidle');g.evaluate('document.fonts.ready')
        sob=g.evaluate("[...document.querySelectorAll('.pg')].map(p=>{const t=p.querySelector('.pie').getBoundingClientRect().top;return Math.round(t-Math.max(...[...p.children].filter(c=>!c.classList.contains('pie')).map(c=>c.getBoundingClientRect().bottom)))})")
        g.pdf(path=f'{R}/dist-fichas/pdf/{n}.pdf',prefer_css_page_size=True,print_background=True);shutil.copy(f'{R}/dist-fichas/pdf/{n}.pdf',R+'/site/static'+d) if d.startswith('/wp-content') else 0   # enlaces de cotizaciones ya enviadas
        print(i,'espacio libre por página (px):',sob)
    b.close()
