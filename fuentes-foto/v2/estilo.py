import cv2,numpy as np
f32=np.float32
hx=lambda s:np.array((int(s[5:7],16),int(s[3:5],16),int(s[1:3],16)),f32)
INK=hx('#1D2038');CRE=hx('#FFF4DC')
def suave(x,a,b): return np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
def niveles(L,n,k=7):          # cuantización con borde suave, sin escalones sucios
    q=L*n;b=np.floor(q);return (b+.5+.5*np.tanh(k*(q-b-.5))/np.tanh(k*.5))/n
def lineas(g,s=1.5,p=16,eps=.62,phi=9):   # XDoG
    a=cv2.GaussianBlur(g,(0,0),s);b=cv2.GaussianBlur(g,(0,0),s*1.6);d=(1+p)*a-p*b
    return np.where(d>=eps,1,1+np.tanh(phi*(d-eps))).astype(f32)
def trama(h,w,paso,ang=30):
    y,x=np.mgrid[0:h,0:w].astype(f32);c,s=np.cos(np.radians(ang)),np.sin(np.radians(ang))
    u=(c*x+s*y)*2*np.pi/paso;v=(-s*x+c*y)*2*np.pi/paso;return (np.cos(u)+np.cos(v)+2)/4
def ilustra(img,paso=11,lin=.85,sat=1.9,n=5,mez=.5,s=1.5,gam=.70,eps=.42):
    h,w=img.shape[:2];x=img
    for _ in range(3): x=cv2.bilateralFilter(x,9,32,7)
    lab=cv2.cvtColor(x.astype(f32)/255,cv2.COLOR_BGR2LAB);L=lab[...,0]/100
    cl=cv2.createCLAHE(1.8,(8,8)).apply((L*255).astype(np.uint8)).astype(f32)/255
    L2=np.clip((cl**gam)*1.06,0,1);Lq=niveles(L2,n)
    cr=np.hypot(lab[...,1],lab[...,2]);neu=1-suave(cr,5,15)
    lab2=lab.copy();lab2[...,0]=(.10+.88*Lq)*100;ch=np.minimum(cr*sat,62)/np.maximum(cr,1e-3);lab2[...,1]*=ch;lab2[...,2]*=ch
    col=np.clip(cv2.cvtColor(lab2,cv2.COLOR_LAB2BGR),0,1)*255
    # neutros -> gama de la casa (tinta, verde petróleo, menta claro, crema)
    pos=np.array([0,.28,.52,.76,1]);cs=np.stack([INK,hx('#33506B'),hx('#7FA9A8'),hx('#CFE3D6'),CRE])
    mp=np.stack([np.interp(Lq,pos,cs[:,k]) for k in range(3)],-1).astype(f32)
    o=col*(1-neu[...,None]*mez)+mp*neu[...,None]*mez
    sh=1-suave(Lq,.02,.26);o=o*(1-.45*sh[...,None])+INK*.45*sh[...,None]
    hi=suave(Lq,.82,.98);o=o*(1-.4*hi[...,None])+CRE*.4*hi[...,None]
    T=trama(h,w,paso);med=np.exp(-((L2-.42)/.13)**2);d=suave(T,1-.62*med,1-.62*med+.10)*suave(med,.15,.5)
    o=o*(1-.30*d[...,None])+INK*.30*d[...,None]
    g=cv2.GaussianBlur(cl,(0,0),.6);l=1-lineas(g**.8,s,eps=eps);l*=lin
    return o*(1-l[...,None])+INK*l[...,None]
