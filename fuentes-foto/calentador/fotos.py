# Fotos de producto: borra marcas ajenas, pone el panda y exporta a assets/calentadores
import cv2,numpy as np
from PIL import Image
import panda_claro as PC
f32=np.float32;D='../../site/static/assets/calentadores/'
HD='/home/claude/ia/hd/';Q=2   # fotos ampliadas x4 con Real-ESRGAN (ver mejora.md); coordenadas en la escala original x Q
L=lambda n:cv2.imread(HD+n+'.png')
osc=PC.S.copy();p=np.array(Image.open('../../site/static/wp-content/uploads/2024/02/grupo-sole-panda.png').convert('RGBA').crop(Image.open('../../site/static/wp-content/uploads/2024/02/grupo-sole-panda.png').convert('RGBA').getbbox())).astype(f32)
osc[...,:3]=p[...,2::-1];osc[...,3]=p[...,3]
def panda(o,c,alto,ex=.92,claro=False,cor=0,op=1):
    c=(c[0]*Q,c[1]*Q);alto*=Q;S=PC.S if claro else osc;h,w=S.shape[:2];ry=alto/2;rx=ry*w/h*ex;x,y=c;k=cor*rx
    M=cv2.getPerspectiveTransform(f32([[0,0],[w,0],[w,h],[0,h]]),f32([[x-rx,y-ry-k],[x+rx,y-ry+k],[x+rx,y+ry+k],[x-rx,y+ry-k]]))
    q=S.copy();q[...,3]*=op;q[...,:3]*=q[...,3:]/255;b=cv2.GaussianBlur(q,(0,0),max(.1,h/(alto*2.6)));z=cv2.warpPerspective(b,M,(o.shape[1],o.shape[0]))
    return np.clip(o*(1-z[...,3:]/255)+z[...,:3],0,255).astype(np.uint8)
def borra(im,pol,ancho=31,q=None):
    pol=[(x*(q or Q),y*(q or Q)) for x,y in pol];ancho*=(q or Q)
    m=cv2.fillPoly(np.zeros(im.shape[:2],np.uint8),[np.array(pol,np.int32)],255);o=im.astype(f32).copy()
    # interpolación a lo largo del eje del tanque (pol: sup-izq, sup-der, inf-der, inf-izq)
    a,b,c,d=[np.array(q,float) for q in pol];n=int(max(np.linalg.norm(b-a),np.linalg.norm(c-d)));h=int(max(np.linalg.norm(d-a),np.linalg.norm(c-b)))
    M=cv2.getPerspectiveTransform(f32(pol),f32([[0,0],[n,0],[n,h],[0,h]]));q=cv2.warpPerspective(im,M,(n,h),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(f32)
    w=max(4,ancho//4);iz=cv2.GaussianBlur(np.repeat(q[:,:w].mean(1,keepdims=True),3,1),(0,0),1)[:,1:2];de=cv2.GaussianBlur(np.repeat(q[:,-w:].mean(1,keepdims=True),3,1),(0,0),1)[:,1:2]
    t=np.linspace(0,1,n)[None,:,None];r=iz*(1-t)+de*t+np.random.default_rng(1).normal(0,1.1,(h,n,1))
    back=cv2.warpPerspective(r.astype(f32),np.linalg.inv(M),(im.shape[1],im.shape[0]),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    al=cv2.GaussianBlur(cv2.erode(m,np.ones((5,5),np.uint8)).astype(f32)/255,(0,0),1.6)[...,None]
    return np.clip(o*(1-al)+back*al,0,255).astype(np.uint8)
def blanco(im,u=246): 
    x=im.astype(f32);g=x.min(2);a=np.clip((g-(u-10))/10,0,1)[...,None];return np.clip(x*(1-a)+255*a,0,255).astype(np.uint8)
def recorta(im,mar=44):
    m=(im.min(2)<244).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));y,x=np.where(m);h,w=im.shape[:2]
    y0,y1,x0,x1=y.min(),y.max(),x.min(),x.max();c=im[y0:y1+1,x0:x1+1];return cv2.copyMakeBorder(c,mar,mar,mar,mar,cv2.BORDER_CONSTANT,value=(255,255,255))
def sale(n,im,w=1400,q=82):
    i=Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGR2RGB));
    if i.width>w:i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
    i.save(D+n+'.webp',quality=q);print(n,i.size);return i
def pres():
    a=L('pres-blanco');a=borra(a,[(606,100),(822,72),(824,166),(608,190)]);a=borra(a,[(880,100),(922,95),(924,166),(882,170)])
    return panda(a,(1008,131),84,.72,True)
def inox():
    a=L('pres-inox');a=borra(a,[(618,96),(856,58),(860,146),(622,178)]);return panda(a,(1031,106),66,.62)
R={'foto-presurizado':recorta(blanco(pres())),'foto-presurizado-inox':recorta(blanco(inox()))}
a=L('nopres');a=borra(a,[(966,150),(1026,150),(1026,214),(966,214)],12);R['foto-no-presurizado']=recorta(blanco(panda(a,(995,184),62,.8),240))
a=L('precal');R['foto-precalentado']=recorta(blanco(panda(a,(735,236),84,1)))
a=L('heatpipe');a=borra(a,[(352,61),(446,68),(446,97),(364,94)],10);R['foto-heat-pipe']=recorta(blanco(panda(a,(505,91),26,1,cor=.12)))
R['foto-colector-no-presurizado']=recorta(blanco(L('baja')))
v=L('valvulas');h2,w2=v.shape[0]//2,v.shape[1]//2
def marco(im,W=1080,H=780,mar=60):
    c=recorta(blanco(im),0);k=min((W-2*mar)/c.shape[1],(H-2*mar)/c.shape[0]);c=cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC if k>1 else cv2.INTER_AREA);o=np.full((H,W,3),255,np.uint8);y,x=(H-c.shape[0])//2,(W-c.shape[1])//2;o[y:y+c.shape[0],x:x+c.shape[1]]=c;return o
al=v[:h2,:w2].copy();al=borra(al,[(289,77),(320,77),(320,96),(289,96)],8)
R['v-alivio']=marco(al);R['v-seguridad']=marco(v[:h2,w2:]);R['v-solenoide']=marco(v[h2:,:w2]);R['v-mezcladora']=marco(v[h2:,w2:])
J=lambda n:cv2.imread(f'proveedor/{n}.jpg')
rec=lambda im,x,y,w:cv2.resize(im[y:y+round(w*13/18),x:x+w],(1080,780),interpolation=cv2.INTER_AREA if w>1080 else cv2.INTER_CUBIC)
bo=J('c-corte');bo=borra(bo,[(880,300),(1156,304),(1154,374),(880,370)],10,1);bo=borra(bo,[(474,594),(760,596),(760,668),(474,666)],10,1)
R['v-corte']=rec(bo,152,0,1128);R['v-flotador']=rec(J('c-flotador'),76,40,1010);R['v-purgador']=rec(J('c-purgador'),152,0,1128);R['v-cheque']=rec(J('c-cheque'),76,0,1128)
x=L('accesorios');R['a-sistema']=marco(x[:h2,:w2]);R['a-soporte']=marco(x[:h2,w2:]);R['a-tubo']=marco(x[h2:,:w2],mar=0);R['a-punta']=marco(x[h2:,w2:],mar=0)
y=L('varios');R['a-tanques']=marco(y[:h2,:w2]);R['a-serpentin']=y[24*Q:384*Q,642*Q:1276*Q];R['a-heat-pipe']=y[h2+6:,28*Q:612*Q];R['foto-colector-una-cara']=marco(y[h2:,w2:])
z=L('otros');R['foto-no-presurizado-frente']=marco(z[:h2,:w2]);R['foto-no-presurizado-lado']=marco(z[:h2,w2:]);R['foto-colector-modulos']=marco(z[h2:,:w2])
o={k:sale(k,i) for k,i in R.items()}
import subprocess
E='/tmp/eco/'
def Z(s,n,w=1400): o[n]=sale(n,cv2.imread(HD+s+'.png'),w)
Q=2;ha=cv2.resize(cv2.imread(HD+'hato.png'),(2560,1920),interpolation=cv2.INTER_AREA)
ha=panda(ha,(603,536),66,.56);ha=panda(ha,(371,363),42,.46,True)
o['hato-cordoba']=sale('hato-cordoba',ha,1600,80);sale('hato-cordoba-m',ha,800,78)
for s,n in(('p46-003','p-colectores-piscina'),('p12-004','p-polipropileno-techo'),('p8-004','p-casa'),('p40-000','p-finca'),('p22-004','p-mariposa-campo'),('p16-003','p-manta'),('p12-003','p-control'),('p9-000','p-conjunto')): Z(s,n)
def alfa(a,b,n):
    i=Image.open(HD+a+'.png').convert('RGB');al=Image.open(E+b+'.png').convert('L').resize(i.size,Image.BICUBIC);f=Image.new('RGB',i.size,'white');f.paste(i,(0,0),al);im=cv2.cvtColor(np.array(f),cv2.COLOR_RGB2BGR);o[n]=sale(n,marco(im,1080,780,44))
alfa('p4-017','p4-018','t-polipropileno');alfa('p4-013','p4-014','t-mariposa');alfa('p4-011','p4-012','t-heat-pipe');alfa('p4-007','p4-008','t-placa');alfa('p4-019','p4-020','t-bomba')
for s,n in(('calentadores-presurizados-bogota','d-pres-tanque'),('calentadores-presurizados-en-bogota','d-pres-base'),('calentador-solar-despresurizado-bogota','d-nopres-auxiliar'),('calentador-solar-despresurizado-grupo-sole','d-nopres-base'),('Panel-solar-para-calentador-de-agua','m-tubos')): Z(s,n)
W=6;s=Image.new('RGB',(W*330,((len(o)+W-1)//W)*240),'#888')
from PIL import ImageDraw
d=ImageDraw.Draw(s)
for k,(n,i) in enumerate(o.items()):
    t=i.copy();t.thumbnail((324,215));s.paste(t,(k%W*330,k//W*240));d.text((k%W*330+4,k//W*240+218),n,fill='white')
s.save('/tmp/fot.png')
s=Image.new('RGB',(1700,1000),'white')
for k,n in enumerate(('foto-presurizado','foto-presurizado-inox','foto-no-presurizado','foto-heat-pipe')): t=o[n].copy();t.thumbnail((840,490));s.paste(t,(k%2*850,k//2*500))
s.save('/tmp/fot2.png')
