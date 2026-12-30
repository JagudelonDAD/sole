import cv2,numpy as np,sys;sys.path.insert(0,'/home/claude/ia')
from sr import amplia
B='/tmp/claude-tool-results/3f193fb2-fd75-567d-b86d-893e2410f049/mcp-remote-devices-blob-1798605449340-';f32=np.float32
a=cv2.imread(B+'8ioj2s-8d52ae27.jpg')[2:906,14:1190]
m=np.zeros(a.shape[:2],np.uint8);cv2.ellipse(m,(588,343),(30,13),20,0,360,255,-1);a=cv2.inpaint(a,m,7,cv2.INPAINT_TELEA)
A=amplia(a,'gen');h=round(A.shape[1]*13/18);A=cv2.resize(A[150:150+h] if h+150<=A.shape[0] else A[-h:],(1200,867),interpolation=cv2.INTER_AREA)
c=cv2.imread(B.replace('340-','341-')+'mrkmhn-4671e6ae.jpg')[54:854,4:1112];C=cv2.resize(amplia(c,'gen'),(1200,867),interpolation=cv2.INTER_AREA)
v=cv2.imread('/home/claude/ia/hd/valvulas.png');H,W=v.shape[0]//2,v.shape[1]//2;v=v[H:,W:];v=cv2.resize(v,None,fx=1.2,fy=1.2,interpolation=cv2.INTER_CUBIC)
fl=v.copy();mk=np.zeros((v.shape[0]+2,v.shape[1]+2),np.uint8);cv2.floodFill(fl,mk,(5,5),0,(7,7,7),(7,7,7),4|cv2.FLOODFILL_MASK_ONLY|(255<<8)|cv2.FLOODFILL_FIXED_RANGE);mk=255-mk[1:-1,1:-1]
n,l,s,_=cv2.connectedComponentsWithStats(mk);mk=np.where(l==1+np.argmax(s[1:,4]),255,0).astype(np.uint8);mk=cv2.morphologyEx(mk,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));mk=cv2.GaussianBlur(cv2.erode(mk,np.ones((5,5),np.uint8)).astype(f32)/255,(0,0),1.4)
ys,xs=np.where(mk>.5);x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max();p=v[y0:y1,x0:x1].astype(f32);q=mk[y0:y1,x0:x1];k=960/p.shape[1];p=cv2.resize(p,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);q=cv2.resize(q,None,fx=k,fy=k)
g=cv2.GaussianBlur(cv2.resize(cv2.imread('sol.png'),(1200,867)),(0,0),13).astype(f32)*.9
def pon(o,p,q,x,y):
    X=np.zeros_like(o);Q=np.zeros(o.shape[:2],f32);X[y:y+p.shape[0],x:x+p.shape[1]]=p;Q[y:y+p.shape[0],x:x+p.shape[1]]=q;return X,Q[...,None]
yy=(867-p.shape[0])//2-20;_,S=pon(g,p,q,130,yy+40);S=cv2.GaussianBlur(S,(0,0),20)[...,None]*.5;g=g*(1-S);X,Q=pon(g,p,q,120,yy);D=np.clip(g*(1-Q)+X*Q,0,255).astype(np.uint8)
for n,i in(('m1',A),('m2',D),('m3',C)): cv2.imwrite(n+'.png',i);cv2.imwrite(f'/home/claude/previa/{n}.png',i)
