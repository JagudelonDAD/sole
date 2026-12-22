import cv2,numpy as np,time
f32=np.float32
o=cv2.imread('/mnt/user-data/uploads/Downloads/IMG_20240222_132419.jpg')[553:4608]
t=cv2.resize(o,(2200,3442),interpolation=cv2.INTER_AREA);cv2.imwrite('t.png',t)
h,w=t.shape[:2];Z=2
g=cv2.cvtColor(t,cv2.COLOR_BGR2GRAY);B,G,R=[t[...,k].astype(int) for k in range(3)]
Y=np.arange(h)[:,None]/Z;X=np.arange(w)[None]/Z
P=lambda *p:cv2.fillPoly(np.zeros((h,w),np.uint8),[(np.array(p)*Z).astype(np.int32)],1)>0
torre=P((496,316),(556,316),(574,540),(600,620),(600,665),(588,690),(604,960),(622,1000),(672,1100),(735,1078),(738,1200),(880,1165),(880,1240),(345,1240),(345,1060),(436,1060),(436,714),(416,705),(416,645),(468,640),(484,620),(492,400))
s=.25;sm=cv2.resize(t,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);tm=cv2.dilate(cv2.resize(torre.astype(np.uint8),(sm.shape[1],sm.shape[0]),interpolation=0),np.ones((3,3),np.uint8))
fill=cv2.resize(cv2.GaussianBlur(cv2.inpaint(sm,tm,9,cv2.INPAINT_TELEA),(0,0),2),(w,h))
azul=(B>=R-1)&(B>=G-3)&(((g>128))|((B-R>50)&(g>80)))
gr=cv2.morphologyEx(cv2.GaussianBlur(g,(0,0),.8),cv2.MORPH_GRADIENT,np.ones((5,5),np.uint8))
dif=np.abs(t.astype(int)-fill.astype(int)).max(2)
casi=P((357,1083),(478,1071.5),(515,1072.5),(516,1122),(478,1122),(355,1132))
# fondo seguro
bg_out=(~torre)&azul&(Y<1216)
n,l=cv2.connectedComponents(cv2.morphologyEx(bg_out.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3),np.uint8)))
bg_out=(l==l[10,10])|((Y>1040)&(X>770)&bg_out)|((Y>1150)&bg_out)
bajo=P((345,1133),(738,1125),(738,1232),(345,1232))
bg_in=torre&azul&(((gr<24)&((dif<60)|(B-R>34)))|(bajo&(g>132)&(B>R+6))|((g>196)&(B>R+3)&(gr<60)&(Y<900)))&~casi
bg_in=cv2.morphologyEx(bg_in.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
n,l,st,_=cv2.connectedComponentsWithStats(bg_in);bg_in=np.isin(l,[i for i in range(1,n) if st[i][4]>=16])
obj=(~azul|(g<118))|casi
fg=torre&(obj|casi);fg=(cv2.erode(fg.astype(np.uint8),np.ones((3,3),np.uint8))>0)
tri=np.where(bg_out,0.,1.)
band=cv2.dilate(cv2.morphologyEx(bg_out.astype(np.uint8),cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8)),np.ones((3,3),np.uint8))>0
tri[band]=.5;tri[torre]=.5;tri[bg_in]=0;tri[fg]=1;tri[casi]=1
cs=cv2.morphologyEx(casi.astype(np.uint8),cv2.MORPH_GRADIENT,np.ones((5,5),np.uint8))>0;tri[cs]=.5;tri[P((361,1087),(477,1076),(512,1077),(512,1118),(478,1118),(361,1127))]=1
tri[P((636,692),(652,692),(652,722),(636,722))]=0
tri[2464:]=1
cv2.imwrite('tri.png',(tri*255).astype(np.uint8))
from pymatting import estimate_alpha_cf,estimate_foreground_ml
a=np.where(tri==.5,.5,tri).astype(np.float64)
y0,y1,x0,x1=600,2480,0,2200;T=time.time()
im=t[...,::-1]/255.
# bloques: torre y horizonte
for (yy0,yy1,xx0,xx1) in((620,2130,800,1360),(2110,2480,0,2200)):
    r=estimate_alpha_cf(im[yy0:yy1,xx0:xx1],tri[yy0:yy1,xx0:xx1]);a[yy0:yy1,xx0:xx1]=r;print(time.time()-T)
a[:620]=0;m=np.ones_like(a,bool);m[620:2130,800:1360]=0;m[2110:]=0;a[m]=0
a=np.clip((a-.06)/.86,0,1);np.save('a.npy',a.astype(f32))
F=estimate_foreground_ml(im,a);cv2.imwrite('F.png',(np.clip(F,0,1)*255).astype(np.uint8)[...,::-1]);cv2.imwrite('a.png',(a*255).astype(np.uint8))
c=np.array([.68,.86,.79]);v=F*a[...,None]+c*(1-a[...,None]);v=(np.clip(v,0,1)*255).astype(np.uint8)[...,::-1]
cv2.imwrite('v.jpg',np.hstack([v[620:2500,660:1800]]));cv2.imwrite('v2.jpg',v[2050:2500,600:1820])
