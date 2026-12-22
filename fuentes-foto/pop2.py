import re,cv2,numpy as np
src=open('pop.py').read().split('R=[]')[0]
src=re.sub(r"^tubo=.*\n^presa=.*\n","",src,flags=re.M);exec(src)
f32=np.float32
def al(m): return (np.clip(m,0,1)*255).astype(np.uint8)
def tonos(img,cols,lims,paso=9,clahe=2.5):
    g=cv2.cvtColor(cv2.bilateralFilter(img,7,45,45),cv2.COLOR_BGR2GRAY)
    if clahe: g=cv2.createCLAHE(clahe,(6,6)).apply(g)
    lut=np.zeros((256,3),np.uint8);l=[0,*lims,256]
    for k,c in enumerate(cols): lut[l[k]:l[k+1]]=c
    return lut[g],g
# ---------- PRESA ----------
im=cv2.imread('presa.jpg');h,w=im.shape[:2];B,G,R=[im[...,k].astype(int) for k in range(3)]
g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
ws=((g>205)&(abs(R-B)<45)).astype(np.uint8);ws[360:]=0
ridge=np.zeros(w)
for x in range(w):
    c=np.where(ws[:230,x])[0];ridge[x]=c.max() if len(c) else 0
import scipy.signal as ss
r=ss.medfilt(np.pad(ridge,40,'edge'),41)[40:-40]
r=cv2.GaussianBlur(r.astype(f32)[None],(0,0),3)[0]
Y=np.arange(h)[:,None];arriba=np.clip(r[None]-Y+.5,0,1)
hoja=np.clip((222-cv2.min(im[...,0],im[...,2]).astype(f32))/70,0,1)   # ramas contra cielo blanco
X=np.arange(w)[None]
hoja=np.where((X>595)&(Y<r[None]-1),hoja,0)
borde=np.clip((r[None]-Y)/5,0,1);sky=arriba*(1-hoja)
f=fondo(hx('#8FC3DD'),CRE,(330,140),hx('#3E86A8'))
o=mezcla(f,im,al(sky))
pts=np.stack([np.arange(w),r],1).astype(np.int32)
cv2.polylines(o,[pts],False,INK,4,cv2.LINE_AA)
# plantas del costado derecho
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV);H,S,V=[hsv[...,k].astype(int) for k in range(3)]
zona=lambda p:cv2.fillPoly(np.zeros((h,w),np.uint8),[np.array(p)],1)>0
pino=zona([(1200,300),(1120,318),(1050,335),(1040,420),(1015,440),(1000,560),(1050,640),(1200,640)])&(((g<95)&(G>=R-6)&(G>B))|((S>85)&(G>R)))
pasto=zona([(1200,520),(1080,530),(985,620),(955,720),(960,800),(1200,800)])&((S>70)|(g<100))
mata=zona([(825,715),(885,715),(890,800),(860,800),(825,760)])&(S>85)&(G>R)
juncos=zona([(480,580),(640,585),(960,480),(1200,640),(1200,800),(1000,800),(760,790),(660,700),(480,610)])&(R>B+14)&(S>38)&(R>=G-4)
ramas=zona([(600,0),(1200,0),(1200,345),(1060,330),(880,185),(890,140),(600,40)])&(Y>=r[None]-2)&(G>B+50)&(G>100)&(S>95)
gr=cv2.morphologyEx(cv2.morphologyEx(ramas.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3),np.uint8)),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(17,17)));ramas&=cv2.dilate(gr,np.ones((13,13),np.uint8))==0
rama_osc=zona([(890,55),(905,60),(1200,190),(1200,225),(1040,130),(890,75)])&(g<80)
m=(pino|pasto|mata|juncos|ramas|rama_osc).astype(np.uint8)
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
n,l,st,_=cv2.connectedComponentsWithStats(m)
k=np.isin(l,[i for i in range(1,n) if st[i][4]>=14]).astype(np.uint8)
pm=np.maximum(cv2.GaussianBlur(k.astype(f32),(0,0),.8),hoja*arriba)
pl,gg=tonos(im,[INK,hx('#1F6B58'),hx('#4DB58F'),hx('#F7C04A'),CRE],[62,112,165,222])
seco=(R>G+6)&(R>B+18);pl[seco&(gg>70)]=COR;pl[seco&(gg>150)]=SOL
b2=cv2.dilate(al(pm),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)))
big=cv2.dilate(k,np.ones((3,3),np.uint8))
o=mezcla(np.full_like(o,INK),o,(b2*.9).astype(np.uint8)) ;o=mezcla(pl,o,al(pm*1.15))
cv2.imwrite('presa-final.jpg',o,[1,92]);cv2.imwrite('/tmp/pz.jpg',o[:,700:])
# ---------- TALADRO ----------
t=cv2.imread('/home/claude/web/propuesta/taladro.webp');h,w=t.shape[:2]
g=cv2.cvtColor(t,cv2.COLOR_BGR2GRAY);B,G,R=[t[...,k].astype(int) for k in range(3)]
Y=np.arange(h)[:,None];X=np.arange(w)[None]
torre=np.zeros((h,w),np.uint8)
cv2.fillPoly(torre,[np.array([(498,330),(554,330),(570,540),(594,625),(594,665),(584,680),(600,960),(618,1000),(668,1110),(735,1080),(735,1200),(880,1170),(880,1240),(350,1240),(350,1068),(440,1068),(440,712),(420,700),(420,650),(470,642),(486,620),(494,400)])],1)
# color del cielo sin torre, por relleno
s=.25;sm=cv2.resize(t,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);tm=cv2.dilate(cv2.resize(torre,(sm.shape[1],sm.shape[0]),interpolation=0),np.ones((3,3),np.uint8))
fill=cv2.resize(cv2.GaussianBlur(cv2.inpaint(sm,tm,9,cv2.INPAINT_TELEA),(0,0),2),(w,h))
loc=cv2.GaussianBlur(cv2.dilate(cv2.medianBlur(t,3),np.ones((3,3),np.uint8)),(0,0),1)
blur=cv2.GaussianBlur(g,(0,0),1.2);tex=cv2.absdiff(g,blur)
cielo_col=((B>=R-2)&(B>=G-2)&(g>135))
grad=cv2.morphologyEx(g,cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8))
dif=np.abs(t.astype(int)-fill.astype(int)).max(2)
dentro=cielo_col&(((dif<42)&(grad<38))|((B-R>45)&(g>120)&(grad<60)))
fuera=(torre==0)&(cielo_col|((B-R>60)&(g>85)&(Y<900)))&(Y<1215)
hz=np.zeros((h,w),bool);hz[:1230]=True
sk=(np.where(torre>0,dentro,fuera)&hz).astype(np.uint8)
# fuera de la torre: solo el componente conectado con el borde superior
out=(fuera&hz).astype(np.uint8);out=cv2.morphologyEx(out,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
n,l=cv2.connectedComponents(out);keep=l==l[5,5]
near=(Y>1040)&(X>780)&out.astype(bool)     # huecos del árbol
sk=np.where(torre>0,sk,(keep|near)).astype(np.uint8)
sk[(Y>1165)&(X<355)]&=(g[(Y>1165)&(X<355)]>205).astype(np.uint8) if False else 1
n,l,st,_=cv2.connectedComponentsWithStats(sk);sk=np.isin(l,[i for i in range(1,n) if st[i][4]>=10]).astype(np.uint8)
inv=1-sk;n,l,st,_=cv2.connectedComponentsWithStats(inv)
sk[np.isin(l,[i for i in range(1,n) if st[i][4]<60 and st[i][1]<1000])]=1
sk[1072:1134,357:517]=0;sk[685:720,625:660]=1
a=al(cv2.GaussianBlur(sk.astype(f32),(0,0),.7)*1.0)
cv2.imwrite('/tmp/ta.png',a)
def fondo2(ca,cb,sol,rad,dots):
    f=rayos(w,h,*sol,ca,cb,30);f=puntos(f,dots,lambda u,v:max(0,min(1,(v-.12)*1.5)),20,.55)
    cv2.circle(f,sol,rad+6,INK,-1,cv2.LINE_AA);cv2.circle(f,sol,rad,hx('#F7C04A'),-1,cv2.LINE_AA);return f
F1=fondo2(MEN,CRE,(527,620),235,hx('#3E8C76'))
T1=mezcla(F1,t,a)
# 2: cielo + talud
tal=cv2.fillPoly(np.zeros((h,w),np.uint8),[np.array([(0,1360),(90,1364),(170,1352),(265,1345),(330,1372),(420,1382),(500,1398),(560,1420),(605,1452),(645,1488),(700,1526),(750,1566),(790,1602),(800,1612),(640,1626),(0,1620)])],1)
esp=(tal>0)&((G>=R-4)|(g<90));tal=cv2.morphologyEx(esp.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
n,l,st,_=cv2.connectedComponentsWithStats(tal);tal=(l==1+np.argmax(st[1:,4])).astype(np.uint8)
pt,_=tonos(cv2.GaussianBlur(t,(0,0),1.6),[INK,hx('#1F6B58'),hx('#4DB58F'),hx('#F7C04A')],[58,118,182])
F2=fondo2(hx('#F5B45C'),CRE,(527,620),235,COR)
T2=mezcla(F2,t,a);T2=mezcla(pt,T2,al(cv2.GaussianBlur(tal.astype(f32),(0,0),.9)))
e=cv2.morphologyEx(tal,cv2.MORPH_GRADIENT,cv2.getStructuringElement(2,(6,6)));T2=mezcla(np.full_like(t,INK),T2,al(cv2.GaussianBlur(e.astype(f32),(0,0),.8)))
# 3: sus mismas nubes, dibujadas
b=cv2.GaussianBlur(fill,(0,0),5);bb=b.astype(int);nub=255-np.clip((bb[...,0]-bb[...,2])*2.6,0,255).astype(np.uint8);nub=cv2.GaussianBlur(nub,(0,0),5)
F3=rayos(w,h,527,620,hx('#4E9CC4'),hx('#6FB3D3'),30);F3=puntos(F3,hx('#2F7CA3'),lambda u,v:.62,20,.5)
for lim,c in((95,hx('#A9D3E3')),(140,CRE),):
    mm=(nub>lim).astype(np.uint8);F3=mezcla(np.full_like(F3,c),F3,al(cv2.GaussianBlur(mm.astype(f32),(0,0),1)))
    if c==CRE:
        som=puntos(F3,hx('#F0B08A'),lambda u,v:.45*np.clip((v-.05)*1.6,0,1),20,.8);F3=np.where(mm[...,None]>0,som,F3)
        cs,_=cv2.findContours(cv2.copyMakeBorder(mm,0,0,0,0,0),cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE);cv2.drawContours(F3,[c for c in cs if len(c)>120],-1,INK,5,cv2.LINE_AA);F3[:6]=F3[7];F3[:,:6]=F3[:,7:8];F3[:,-6:]=F3[:,-8:-7]
T3=mezcla(F3,t,a)
for k,x in zip('123',(T1,T2,T3)): cv2.imwrite(f'taladro-{k}.jpg',x,[1,92])
cv2.imwrite('/tmp/th.jpg',np.hstack([cv2.resize(x,(660,1033),interpolation=cv2.INTER_AREA) for x in(T1,T2,T3)]))
cv2.imwrite('/tmp/tz.jpg',T1[600:1260,330:1100])

from PIL import Image,ImageDraw,ImageFont
BG=(0x15,0x17,0x2B);q=lambda f,z:Image.open(f).resize(z,Image.LANCZOS)
i=Image.new('RGB',(1660,650),BG);d=ImageDraw.Draw(i);F=ImageFont.truetype('/tmp/fig.ttf',30)
for x,n,t in((20,'tubo-B.jpg','Oleoducto: cielo pop art'),(840,'presa-final.jpg','Represa: cielo y plantas pop art')):
    d.text((x,22),t,font=F,fill='#F5A03A');i.paste(q(n,(800,533)),(x,80))
i.save('Oleoducto_y_represa_pop_art.jpg',quality=92)
i=Image.new('RGB',(1940,1100),BG);d=ImageDraw.Draw(i)
for k,t in enumerate(('1. Cielo menta con sol','2. Cielo naranja y talud pop art','3. Sus propias nubes, dibujadas')):
    x=20+k*640;d.text((x,22),t,font=F,fill='#F5A03A');i.paste(q(f'taladro-{k+1}.jpg',(620,970)),(x,80))
i.save('Opciones_taladro_pop_art.jpg',quality=92)
