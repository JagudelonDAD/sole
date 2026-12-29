import torch,cv2,numpy as np,time
from spandrel import ModelLoader
torch.set_num_threads(2);C={}
def modelo(n):
    if n not in C: C[n]=ModelLoader().load_from_file(f'/home/claude/ia/{n}.pth').eval()
    return C[n]
def amplia(im,n='x4',t=256,p=12):
    """im BGR uint8 -> x4, por bloques"""
    m=modelo(n);h,w=im.shape[:2];o=np.zeros((h*4,w*4,3),np.float32);x=torch.from_numpy(im[...,::-1].astype(np.float32).copy()/255).permute(2,0,1)[None]
    with torch.inference_mode():
        for y0 in range(0,h,t):
            for x0 in range(0,w,t):
                a,b,c,d=max(0,y0-p),min(h,y0+t+p),max(0,x0-p),min(w,x0+t+p);q=x[...,a:b,c:d]
                if float(q.min())>.985: r=torch.ones(1,3,(b-a)*4,(d-c)*4)
                else: r=m(q)
                r=r[0].permute(1,2,0).clamp(0,1).numpy();y1,x1=min(h,y0+t),min(w,x0+t)
                o[y0*4:y1*4,x0*4:x1*4]=r[(y0-a)*4:(y1-a)*4,(x0-c)*4:(x1-c)*4]
    return (o[...,::-1]*255).round().astype(np.uint8)
