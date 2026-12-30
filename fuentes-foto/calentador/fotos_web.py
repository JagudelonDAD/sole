# Fotos reales de la web: recortes, serpentín del precalentado y escenas de "Cómo funciona" en pop art suave
import cv2,numpy as np,sys,re,os
sys.path[:0]=['/home/claude/sole/fuentes-foto/v2','/home/claude/ia']
import estilo
from sr import amplia
from PIL import Image,ImageOps
f32=np.float32;D='/home/claude/sole/site/static/assets/calentadores/';HD='/home/claude/ia/hd/';U='/mnt/user-data/uploads/'
exec(re.search(r'def borra.*?(?=\ndef blanco)',open('/home/claude/sole/fuentes-foto/calentador/fotos.py').read(),re.S)[0])
def le(f): return cv2.cvtColor(np.array(ImageOps.exif_transpose(Image.open(f)).convert('RGB')),cv2.COLOR_RGB2BGR)
hechas=[]
F='/home/claude/sole/fuentes-foto/calentador/fichas/'
def sale(n,im,w=1600,q=80):
    if (len(sys.argv)>1)!=(n[0]=='e') and len(sys.argv)>1: return
    i=Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGR2RGB))
    if i.width>w:i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
    i.save((F if len(sys.argv)>1 else D)+n+'.webp',quality=q,method=6);hechas.append((n,i))
def rec(im,x,y,w,r=4/3,W=None):
    h=round(w/r);c=im[y:y+h,x:x+w];return cv2.resize(c,(W,round(W/r)),interpolation=cv2.INTER_AREA if w>W else cv2.INTER_CUBIC) if W else c
# --- originales limpios
pres=le(U+'0d90e96d-image.jpg');hato=cv2.imread(HD+'hato.png');K=hato.shape[1]/1280
b0=le(U+'ead17480-image.jpg');q=lambda x,y:(x+250,y+650)
baja=borra(b0,[q(228,356),q(650,75),q(650,132),q(228,428)],14,1)
v=cv2.imread('valvula.png');m=np.zeros(v.shape[:2],np.uint8);cv2.circle(m,(1107,2000),26,255,-1);v=cv2.inpaint(v,m,9,cv2.INPAINT_TELEA)
hp=cv2.imread('heatpipe.png')
sale('r-presurizado',rec(pres,0,330,2576));sale('r-pres-tanque',rec(pres,0,560,1160,W=1200),1200)
sale('r-no-presurizado',rec(hato,0,0,hato.shape[1],W=1600));sale('r-no-presurizado-2',rec(hato,int(500*K),int(300*K),int(780*K),W=1400),1400)
sale('r-aux',cv2.imread('aux.png'),1400);sale('r-soporte',cv2.imread('sop1.png'),1400);sale('r-soporte-2',cv2.imread('sop2.png'),1400)
sale('r-colector-no-presurizado',baja[:,120:2050+0] if 0 else rec(baja,560,0,1929,W=1600));sale('r-baja-detalle',rec(baja,250,640,1060,W=1300),1300)
sale('r-heat-pipe',rec(hp,130,0,1840,W=1600));
# heat pipe: foto de Julián recortada, sobre su propia instalación desenfocada
hn=cv2.imread('/home/claude/n/hpn.png');hn[:24,1230:]=255;fl=hn.copy();mk=np.zeros((hn.shape[0]+2,hn.shape[1]+2),np.uint8)
for sx,sy in((1400,100),(1400,600),(900,250),(900,430),(300,600),(1400,1100),(300,1170),(300,40)): cv2.floodFill(fl,mk,(sx,sy),(0,0,0),(9,9,9),(9,9,9),4|cv2.FLOODFILL_MASK_ONLY|(255<<8)|cv2.FLOODFILL_FIXED_RANGE)
mk=255-mk[1:-1,1:-1];nn,lb,st,_=cv2.connectedComponentsWithStats(mk);mk=np.where(np.isin(lb,[i for i in range(1,nn) if st[i][4]>20000]),255,0).astype(np.uint8)
mk=cv2.GaussianBlur(cv2.erode(mk,np.ones((5,5),np.uint8)).astype(f32),(0,0),1.6)[...,None]/255
fo=cv2.GaussianBlur(rec(pres,300,330,2276,W=1760),(0,0),15).astype(f32)*.92+8
H_,W_=hn.shape[:2];y_=(1320-H_)//2
def capa(o,c,a,dx,dy):
    M=np.float32([[1,0,dx],[0,1,dy]]);C=cv2.warpAffine(c,M,(o.shape[1],o.shape[0]),borderMode=cv2.BORDER_REPLICATE);A=cv2.warpAffine(a,M,(o.shape[1],o.shape[0]));A=A if A.ndim==3 else A[...,None];return o*(1-A)+C*A
fo=capa(fo,np.zeros_like(hn).astype(f32),cv2.GaussianBlur(mk,(0,0),22)*.45,14,y_+34)
tub=np.clip(capa(fo,hn.astype(f32)*np.array([.95,.98,1.],f32),mk,0,y_),0,255).astype(np.uint8)[:1310,14:1760];sale('r-tubo-heat-pipe',tub,1400)
sala=cv2.imread('sala.png');S=4
sale('r-tanques',rec(sala,0,980,2708,18/13,1200),1200);sale('r-mezcladora',rec(cv2.imread('mezcladora.png'),300,80,3300,18/13,1200),1200)
sale('r-placa',rec(cv2.imread('placa.png'),30,0,2580,18/13,1200),1200);sale('r-bomba',rec(cv2.imread('bomba.png'),0,0,2412,18/13,1200),1200)
if not os.path.exists('sol.png'): cv2.imwrite('sol.png',amplia(cv2.imread('sol0.png')[325:672],'x4'))
sale('v-solenoide',cv2.resize(cv2.imread('sol.png'),(1200,867),interpolation=cv2.INTER_AREA),1200)
sale('v-alivio',rec(v,420,1165,1900,18/13,1200),1200)
# --- serpentín de cobre
pc=cv2.imread(HD+'precal.png');se=pc[92:338,640:1068];se=cv2.resize(se,None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC);sale('r-serpentin',rec(se,330,70,800,18/13,1100),1100)
def linea(im,p,q,c,g): cv2.line(im,p,q,c,g,cv2.LINE_AA)
NAR=(58,160,245);TIN=(67,43,33)
def ventana(im,cen,ej,fin,src,borde=9):
    """recuadro ovalado con foto del interior, unido con una línea a la pieza"""
    H,W=im.shape[:2];Q=3;o=im.copy();rx,ry=ej
    lay=cv2.resize(o,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);c2=(cen[0]*2,cen[1]*2);f2=(fin[0]*2,fin[1]*2)
    linea(lay,c2,f2,(255,255,255),borde*2+10);linea(lay,c2,f2,NAR,borde*2-4);cv2.circle(lay,f2,30,(255,255,255),-1,cv2.LINE_AA);cv2.circle(lay,f2,21,NAR,-1,cv2.LINE_AA)
    cv2.ellipse(lay,c2,((rx+borde+3)*2,(ry+borde+3)*2),0,0,360,(255,255,255),-1,cv2.LINE_AA);cv2.ellipse(lay,c2,((rx+borde-3)*2,(ry+borde-3)*2),0,0,360,NAR,-1,cv2.LINE_AA)
    k=max(2*rx/src.shape[1],2*ry/src.shape[0])*2;s=cv2.resize(src,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);y=(s.shape[0]-4*ry)//2;x=(s.shape[1]-4*rx)//2;s=s[y:y+4*ry,x:x+4*rx]
    msk=np.zeros(lay.shape[:2],np.uint8);cv2.ellipse(msk,c2,(rx*2,ry*2),0,0,360,255,-1,cv2.LINE_AA);cap=lay.copy();cap[c2[1]-2*ry:c2[1]+2*ry,c2[0]-2*rx:c2[0]+2*rx]=s
    a=msk[...,None]/255.;return cv2.resize((lay*(1-a)+cap*a).astype(np.uint8),(W,H),interpolation=cv2.INTER_AREA)
so=amplia(pc[90:340,780:1030],'gen')
base=rec(hato,int(280*K),int(200*K),int(1000*K),W=1600);sale('r-precalentado',ventana(base,(1200,385),(172,172),(850,462),so))
# controlador completo: se alarga el muro a los lados para que quepa en 4:3
ko=cv2.imread(HD+'p12-003.png').astype(f32);hk,wk=ko.shape[:2];WK=hk*4//3;x0k=300;tira=ko[:,:80];iz=np.concatenate([tira[:,::-1],tira]*3,1)[:,-x0k:];de=ko[:,::-1][:,:WK-x0k-wk]
kk=np.concatenate([iz,ko,de],1);bl=cv2.GaussianBlur(kk,(0,0),26);bl2=cv2.GaussianBlur(kk,(0,0),5);xx=np.arange(WK,dtype=f32)
ai=np.clip((x0k+10-xx)/40,0,1)[None,:,None];ad=np.clip((xx-(x0k+wk-70))/70,0,1)[None,:,None];bi=cv2.GaussianBlur(kk,(0,0),34);gr=np.random.default_rng(3).normal(0,1,kk.shape[:2]).astype(f32);gr=cv2.GaussianBlur(gr,(0,0),3);bi=bi+(gr/gr.std()*7)[...,None];kk=kk*(1-ai)+bi*ai;kk=kk*(1-ad)+bl*ad;sale('r-control',np.clip(kk,0,255).astype(np.uint8),1400)
# pieza de catálogo sobre fondo con tono
sg=cv2.imread(F+'v-seguridad.webp').astype(f32)/255;yy,xx=np.mgrid[0:sg.shape[0],0:sg.shape[1]];r_=np.clip(np.hypot((xx-sg.shape[1]*.5)/sg.shape[1],(yy-sg.shape[0]*.45)/sg.shape[0])*1.5,0,1)[...,None]
sale('v-seguridad',np.clip(sg*(np.array([226,204,190],f32)*(1-r_)+np.array([168,136,112],f32)*r_),0,255).astype(np.uint8),1080)
# --- escenas
REAL=len(sys.argv)>1
def pop(im,mez=.62,w=1400,r=4/3,paso=9):
    h=round(w/r);im=cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA)
    if REAL: return im
    i=estilo.ilustra(cv2.resize(im,None,fx=1.5,fy=1.5,interpolation=cv2.INTER_CUBIC),paso=paso*1.5,gam=.78,sat=1.55,eps=.36,s=1.5,lin=.7)
    i=cv2.resize(np.clip(i,0,255).astype(np.uint8),(w,h),interpolation=cv2.INTER_AREA);return np.clip(im*(1-mez)+i.astype(f32)*mez,0,255).astype(np.uint8)
def esc(n,im): sale(n,im,1400,80)
ctl=le(D+'p-control.webp')
P=pop(rec(pres,0,330,2576));P=ventana(P,(1090,860),(200,150),(830,560),pop(tub[90:1010,560:1760],.35,1200,1200/920));esc('e-presurizado',P)
esc('e-gravedad',pop(rec(hato,int(100*K),int(75*K),int(1180*K))))
PC=pop(rec(hato,int(280*K),int(200*K),int(1000*K)));esc('e-precalentado',ventana(PC,(1095,190),(150,150),(735,403),pop(so,.3,900,1)))
# heat pipe: colector + cuarto de tanques, separados en diagonal
A=pop(rec(hp,130,0,1840));T=pop(rec(sala,0,30,2708,2708/3560),.62,900,2708/3560);T=T[:1050] if T.shape[0]>=1050 else T
o=A.copy();x0=1400-690;tq=cv2.resize(T,(798,1050)) if T.shape[1]!=798 else T;tq=cv2.resize(pop(rec(sala,0,30,2708,2708/3560),.62,798,798/1050),(798,1050))
lay=o.copy();lay[:,1400-798:]=tq;msk=np.zeros((1050,1400),np.uint8);cv2.fillPoly(msk,[np.array([(760,0),(1400,0),(1400,1050),(620,1050)])],255,cv2.LINE_AA)
a=msk[...,None]/255.;o=(o*(1-a)+lay*a).astype(np.uint8);cv2.line(o,(760,-5),(620,1055),(255,255,255),16,cv2.LINE_AA);cv2.line(o,(760,-5),(620,1055),NAR,7,cv2.LINE_AA);ct=pop(ctl[:round(ctl.shape[1]*.8)],.4,700,1/.8);si=cv2.imread(F+'a-sistema.webp');vs=cv2.resize(si[492:690,716:872],None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC);vs=pop(np.clip(vs.astype(f32)/255*np.array([214,190,172],f32),0,255).astype(np.uint8),.4,624,624/792);o=ventana(o,(980,945),(92,82),(1010,745),vs);o=ventana(o,(1205,935),(105,88),(1140,640),ct);esc('e-heatpipe',o)
tk=le('/tmp/ecs/i-520.png');tk=pop(tk,.5,900,tk.shape[1]/tk.shape[0]);ct=pop(ctl[:round(ctl.shape[1]*.8)],.4,700,1/.8)
Bj=pop(rec(baja,250,60,1840));Bj=ventana(Bj,(1140,205),(230,165),(985,300),tk);Bj=ventana(Bj,(700,150),(130,105),(640,520),ct) if 0 else Bj;esc('e-baja',Bj)
pj=cv2.imread(HD+'p9-000.png');print('conjunto',pj.shape);esc('e-piscina',pop(pj,.55,1400,pj.shape[1]/pj.shape[0]))
from PIL import ImageDraw
for f,L in(('/tmp/w1.png',[h for h in hechas if h[0][0]!='e']),('/tmp/w2.png',[h for h in hechas if h[0][0]=='e'])):
    C=5 if f.endswith('1.png') else 2;w=400 if C==5 else 980;s=Image.new('RGB',(C*w,((len(L)+C-1)//C)*int(w*.79)));d=ImageDraw.Draw(s)
    for k,(n,i) in enumerate(L): t=i.copy();t.thumbnail((w-6,int(w*.74)));s.paste(t,(k%C*w,k//C*int(w*.79)));d.text((k%C*w,k//C*int(w*.79)+int(w*.74)),n,fill='white')
    if L: s.save(f)
