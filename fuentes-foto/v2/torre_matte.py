import cv2,numpy as np
o=cv2.imread('/mnt/user-data/uploads/Downloads/IMG_20240222_092335.jpg')[:3230]
W=1800;t=cv2.resize(o,(W,round(3230*W/2592)),interpolation=cv2.INTER_AREA);h,w=t.shape[:2];q=W/907.2
g=cv2.cvtColor(t,6);B,G,R=[t[...,k].astype(int) for k in range(3)]
P=lambda *p:cv2.fillPoly(np.zeros((h,w),np.uint8),[(np.array(p)*q).astype(np.int32)],1)>0
Y=np.arange(h)[:,None]/q*np.ones((1,w));X=np.arange(w)[None]/q*np.ones((h,1))
sat=np.max(t,2).astype(int)-np.min(t,2)
gris=(sat<26)&(B>=R-3)&(g>92)
gr=cv2.morphologyEx(cv2.GaussianBlur(g,(0,0),.9),cv2.MORPH_GRADIENT,np.ones((5,5),np.uint8))
torre=P((388,0),(452,0),(464,60),(476,215),(501,316),(501,350),(492,362),(512,640),(530,718),(572,835),(612,800),(620,815),(670,815),(672,872),(765,982),(560,1010),(230,990),(60,950),(60,850),(95,775),(150,745),(195,750),(250,768),(330,800),(322,770),(335,600),(345,440),(320,430),(320,365),(364,355),(368,290))
solido=P((236,836),(262,808),(274,800),(335,803),(334,860),(236,862))|P((0,868),(54,872),(54,1010),(0,1010))|P((632,994),(907,968),(907,1130),(632,1130))
bajo=Y>985
sm=cv2.resize(t,None,fx=.25,fy=.25,interpolation=3);tm=cv2.dilate(cv2.resize(torre.astype(np.uint8),(sm.shape[1],sm.shape[0]),interpolation=0),np.ones((3,3),np.uint8))
fill=cv2.resize(cv2.GaussianBlur(cv2.inpaint(sm,tm,9,1),(0,0),3),(w,h));dif=np.abs(t.astype(int)-fill).max(2)
fu=(~torre)&gris&(gr<22)&~solido&~bajo
n,l=cv2.connectedComponents(cv2.morphologyEx(fu.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)));fu=(l==l[30,30])|(l==l[30,w-30])
de=(torre&gris&(gr<17)&(dif<46)&~solido&~bajo)|((Y>800)&(Y<985)&(X>100)&gris&(g>118)&(gr<30)&~solido)|(torre&gris&(g>150)&(gr<34)&(Y<800)&(dif<34))
de[P((466,198),(482,198),(482,232),(466,232))]=1
de=cv2.morphologyEx(de.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(de);de=np.isin(l,[i for i in range(1,n) if st[i][4]>=26])
tri=np.full((h,w),.5);tri[fu]=0;tri[de]=0
fg=((g<84)|(sat>40)|solido|bajo);fg=cv2.erode(fg.astype(np.uint8),np.ones((3,3),np.uint8))>0;tri[fg]=1
far=(~torre)&(Y<760)&(tri==.5);tri[far]=0;tri[P((467,200),(482,200),(482,230),(470,230))]=0
from pymatting import estimate_alpha_cf,estimate_foreground_ml
im=t[...,::-1]/255.;yb=int(990*q)
a=np.ones((h,w));a[:yb]=estimate_alpha_cf(im[:yb],tri[:yb]);a=np.clip((a-.07)/.84,0,1);a[(~torre)&(Y<740)]=0
F=estimate_foreground_ml(im,a);np.save('ta.npy',a.astype(np.float32));cv2.imwrite('tF.png',(np.clip(F,0,1)*255).astype(np.uint8)[...,::-1])
c=np.array([.98,.80,.55]);v=(np.clip(F*a[...,None]+c*(1-a[...,None]),0,1)*255).astype(np.uint8)[...,::-1];cv2.imwrite('tv.jpg',v)
