import cv2,numpy as np,glob
T='/tmp/claude-tool-results/'
def carga(g,x0,x1,y0,y1): return cv2.imread(glob.glob(T+'*/*'+g+'*.jpg')[0])[y0:y1,x0:x1]
P=(1200,800)
tubo=cv2.resize(carga('50ln1g',250,1190,265,892),P,interpolation=cv2.INTER_CUBIC)
presa=cv2.resize(carga('318160',80,1150,30,743),P,interpolation=cv2.INTER_CUBIC)
hx=lambda s:(int(s[5:7],16),int(s[3:5],16),int(s[1:3],16))
INK=hx('#1D2038');CRE=hx('#FFF1D6');SOL=hx('#F5A03A');MEN=hx('#6FB8A0');COR=hx('#D9694F')
def rayos(w,h,cx,cy,a,b,n=26):
    S=2;m=np.full((h*S,w*S,3),a,np.uint8);R=4000*S
    for k in range(n):
        t0=2*np.pi*k/n;t1=t0+np.pi/n
        cv2.fillPoly(m,[np.array([(cx*S,cy*S),(cx*S+R*np.cos(t0),cy*S+R*np.sin(t0)),(cx*S+R*np.cos(t1),cy*S+R*np.sin(t1))]).astype(np.int32)],b)
    return cv2.resize(m,(w,h),interpolation=cv2.INTER_AREA)
def puntos(img,col,fr,paso=17,alpha=.55):
    o=img.copy();h,w=img.shape[:2]
    for j,y in enumerate(range(0,h+paso,int(paso*.87))):
        for x in range((j%2)*paso//2,w+paso,paso):
            r=fr(x/w,y/h)*paso*.62
            if r>.8: cv2.circle(o,(x*16,y*16),int(r*16),col,-1,cv2.LINE_AA,4)
    return cv2.addWeighted(o,alpha,img,1-alpha,0)
def fondo(a,b,sol,dots):
    f=rayos(*P,*sol,a,b);f=puntos(f,dots,lambda u,v:max(0,1-v*2.1),18,.6)
    cv2.circle(f,sol,92,INK,-1,cv2.LINE_AA);cv2.circle(f,sol,87,CRE,-1,cv2.LINE_AA);return f
def cielo(img,tipo):
    g=cv2.cvtColor(img,cv2.COLOR_BGR2GRAY).astype(int);B,G,R=[img[...,k].astype(int) for k in range(3)]
    if tipo=='presa': m=(g>205)&(np.abs(R-B)<45)
    else: m=(B>=G+1)|(g>118)
    m=m.astype(np.uint8)*255
    lim=int(P[1]*(.46 if tipo=='presa' else .40));m[lim:]=0
    if tipo!='presa': m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
    n,l,s,_=cv2.connectedComponentsWithStats(m);k=np.zeros_like(m)
    for i in range(1,n):
        if s[i][1]<8 or (tipo=='presa' and s[i][4]>25 and s[i][1]<lim*.6) : k[l==i]=255
    inv=255-k;n,l,s,_=cv2.connectedComponentsWithStats(inv)
    if tipo!='presa':
        for i in range(1,n):
            if s[i][4]<900:k[l==i]=255
    return cv2.GaussianBlur(k,(0,0),1.0)
def mezcla(f,img,m): a=(m.astype(np.float32)/255)[...,None];return (f*a+img*(1-a)).astype(np.uint8)
def contorno(m,o,g=4):
    e=cv2.morphologyEx((m>127).astype(np.uint8)*255,cv2.MORPH_GRADIENT,np.ones((g,g),np.uint8));e[:75,1130:]=0;e=cv2.GaussianBlur(e,(0,0),.8);return mezcla(np.full_like(o,INK),o,e)
def poster(img,c):
    g=cv2.cvtColor(cv2.bilateralFilter(img,9,60,60),cv2.COLOR_BGR2GRAY);g=cv2.createCLAHE(2.2,(6,6)).apply(g)
    o=np.zeros_like(img);cs=c;lim=[0,70,125,185,256]
    for k in range(4): o[(g>=lim[k])&(g<lim[k+1])]=cs[k]
    s=cv2.resize(g,None,fx=1/12,fy=1/12,interpolation=cv2.INTER_AREA)
    return puntos(o,cs[0],lambda u,v:.85*max(0,.62-s[min(s.shape[0]-1,int(v*(s.shape[0]-1)))][min(s.shape[1]-1,int(u*(s.shape[1]-1)))]/255)*1.3,12,.55)
def A(img,c1,c2): # foto intacta en marco pop
    W,H=P;L=np.full((H+150,W+150,3),hx('#15172B'),np.uint8)
    pan=puntos(np.full((H,W,3),c1,np.uint8),c2,lambda u,v:1-v*.75,22,1.)
    L[120:120+H,120:120+W]=pan;cv2.rectangle(L,(120,120),(120+W-1,120+H-1),INK,5)
    L[40:40+H,40:40+W]=img;cv2.rectangle(L,(40,40),(40+W,40+H),hx('#F0EEF7'),9);return cv2.resize(L,P,interpolation=cv2.INTER_AREA)
def Bb(img,t,a,b,sol,d): m=cielo(img,t);o=mezcla(fondo(a,b,sol,d),img,m);n,l,st,_=cv2.connectedComponentsWithStats((m>127).astype(np.uint8));g=np.where(l==1+np.argmax(st[1:,4]),255,0).astype(np.uint8);g=cv2.morphologyEx(g,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8)) if t=='presa' else g;return contorno(g,o)
def C(img,c): # franja diagonal pop
    W,H=P;q=np.array([(int(W*.70),0),(W,0),(W,H),(int(W*.52),H)]);m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[q],255,cv2.LINE_AA)
    o=mezcla(poster(img,c),img,m);cv2.line(o,tuple(map(int,q[0])),tuple(map(int,q[3])),hx('#F0EEF7'),12,cv2.LINE_AA);return o
R=[]
for n,img,a in(('tubo',tubo,(MEN,CRE,(610,120),hx('#3E8C76'))),('presa',presa,(hx('#8FC3DD'),CRE,(330,140),hx('#3E86A8')))):
    c=[INK,hx('#2F6F62') if n=='tubo' else hx('#2E6A8C'),SOL,CRE]
    r=[A(img,SOL if n=='tubo' else MEN,COR if n=='tubo' else hx('#3E8C76')),Bb(img,n,*a),C(img,c)]
    for k,x in zip('ABC',r): cv2.imwrite(f'{n}-{k}.jpg',x,[1,90])
    cv2.imwrite(n+'.jpg',img,[1,92]);R.append(r)
s=lambda i:cv2.resize(i,(750,500),interpolation=cv2.INTER_AREA)
cv2.imwrite('hoja.jpg',np.vstack([np.hstack([s(R[0][k]),s(R[1][k])]) for k in range(3)]),[1,88])

from PIL import Image,ImageDraw,ImageFont
import glob as G
w,h=780,520;L=74;M=np.full((3*(h+L)+20,2*w+60,3),hx('#15172B'),np.uint8)
for k in range(3):
    for j in range(2): y=k*(h+L)+L;x=20+j*(w+20);M[y:y+h,x:x+w]=cv2.resize(R[j][k],(w,h),interpolation=cv2.INTER_AREA)
i=Image.fromarray(M[...,::-1]);d=ImageDraw.Draw(i);f=ImageFont.truetype('/tmp/fig.ttf',30)
for k,t in enumerate(('A. Foto real en marco pop','B. Foto real con cielo pop art','C. Foto real con franja pop art')): d.text((22,k*(h+L)+20),t,font=f,fill='#F5A03A')
i.save('Ejemplos fotos pop art.png'.replace(' ','_'))
