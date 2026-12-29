# Escena en pop art del calentador de la entrada, a partir de original.png
import sys,cv2,numpy as np;sys.path.insert(0,'../v2');import estilo
from estilo import hx,INK,CRE,suave,trama
f32=np.float32;Z=2;UP=230
im=cv2.imread('original.png');h,w=im.shape[:2];B,G,R=[im[...,k].astype(int) for k in range(3)]
Y,X=np.mgrid[0:h,0:w]
P=lambda *p:cv2.fillPoly(np.zeros((h,w),np.uint8),[np.array(p,np.int32)],1)>0
azul=(B>R+14)&(B>95)&(B>=G-2);nube=(np.minimum(np.minimum(R,G),B)>120)&(B>=R-8)
zona=P((0,0),(w,0),(w,175),(790,165),(720,172),(640,158),(590,160),(500,175),(440,172),(380,188),(330,190),(300,200),(255,190),(195,205),(178,205),(130,206),(100,198),(0,200))
cielo=zona&(azul|nube)
palo=P((30,0),(75,0),(100,204),(52,204));cielo|=palo
cielo[:40]=np.where(X[:40]<780,True,cielo[:40]) if True else cielo[:40]
n,l,st,_=cv2.connectedComponentsWithStats((~cielo).astype(np.uint8))
for i in range(1,n):
    if st[i][4]<14: cielo[l==i]=True
big=cv2.resize(im,None,fx=Z,fy=Z,interpolation=cv2.INTER_CUBIC)
il=estilo.ilustra(big,paso=11,gam=.74,sat=1.95,eps=.40,s=1.6)
H,W=(h+UP)*Z,w*Z
m=cv2.GaussianBlur(cv2.resize(cielo.astype(f32),(W,h*Z),interpolation=cv2.INTER_CUBIC),(0,0),1.1);m=np.clip((m-.35)/.3,0,1)
M=np.ones((H,W),f32);M[UP*Z:]=m
F=np.zeros((H,W,3),f32);F[UP*Z:]=il
# fondo: halos suaves y sol que sale detrás de la montaña
y,x=np.mgrid[0:H,0:W].astype(f32);cx,cy=1130,470;r=np.hypot(x-cx,y-cy)
bg=np.ones((H,W,3),f32)*hx('#F2B96F')
for rad,c in((930,'#F5C685'),(690,'#F8D39B'),(470,'#FBE0B4')):
    a=1-suave(r,rad-1.5,rad+1.5);bg=bg*(1-a[...,None])+hx(c)*a[...,None]
T=trama(H,W,22);d=suave(T,.62+.3*(y/H),.70+.3*(y/H))*(r>470)*np.clip(1-y/620,0,1)
bg=bg*(1-.28*d[...,None])+hx('#D9873A')*.28*d[...,None]
a=1-suave(r,266,269);bg=bg*(1-a[...,None])+INK*a[...,None]
a=1-suave(r,258,261);bg=bg*(1-a[...,None])+hx('#F5A03A')*a[...,None]
t2=suave(trama(H,W,20),.86-.5*np.clip((y-cy+60)/330,0,1),.92-.5*np.clip((y-cy+60)/330,0,1))*a*(y>cy-60)
bg=bg*(1-.55*t2[...,None])+hx('#E07F2A')*.55*t2[...,None]
o=F*(1-M[...,None])+bg*M[...,None]
# contorno de tinta entre escena y cielo
k=(M>.5).astype(np.uint8);b=cv2.GaussianBlur(cv2.morphologyEx(k,cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8)).astype(f32),(0,0),.9)
b=np.clip(b*.9,0,.8)*(y>UP*Z-50);o=o*(1-b[...,None])+INK*b[...,None]
# sello del panda en la tapa del tanque
from panda_claro import pega
o=np.clip(pega(o,(102*Z,(422+UP)*Z),78*Z),0,255).astype(np.uint8);cv2.imwrite('/tmp/arte.png',o)
real=np.clip(pega(cv2.resize(cv2.imread('/home/claude/ia/hd/original.png'),(w*Z,h*Z),interpolation=cv2.INTER_AREA).astype(f32),(102*Z,422*Z),78*Z,luz=.95),0,255).astype(np.uint8);cv2.imwrite('/tmp/real.png',real)
