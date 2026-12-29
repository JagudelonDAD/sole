# Panda en claro (para fondos oscuros): sin sello, la tapa del tanque es el fondo
import cv2,numpy as np
from PIL import Image
p=Image.open('../../site/static/wp-content/uploads/2024/02/grupo-sole-panda.png').convert('RGBA');p=np.array(p.crop(p.getbbox())).astype(np.float32)
rgb,a=p[...,:3],p[...,3:]/255
nar=((rgb[...,0]-rgb[...,2])>90)&(a[...,0]>.5)
c,_=cv2.findContours(cv2.morphologyEx(nar.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((61,61),np.uint8)),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
hoja=cv2.drawContours(np.zeros(nar.shape,np.uint8),[max(c,key=cv2.contourArea)],-1,1,-1).astype(np.float32)[...,None]
t=np.clip((rgb[...,:1]-rgb[...,2:3])/255,0,1)      # 1 = naranja, 0 = negro
cl=np.array([255,247,228],np.float32);osc=np.array([20,20,32],np.float32);na=np.array([255,132,20],np.float32)
neg=cl*(1-hoja)+osc*hoja
C=neg*(1-t)+na*t
S=np.dstack([C[...,::-1],a[...,0]*255]).astype(np.float32)
def pega(o,c,alto,ex=.92,luz=1.0):
    h,w=S.shape[:2];ry=alto/2;rx=ry*w/h*ex;x,y=c
    M=cv2.getPerspectiveTransform(np.float32([[0,0],[w,0],[w,h],[0,h]]),np.float32([[x-rx,y-ry],[x+rx,y-ry],[x+rx,y+ry],[x-rx,y+ry]]))
    pre=S.copy();pre[...,:3]*=pre[...,3:]/255;b=cv2.GaussianBlur(pre,(0,0),max(.1,h/(alto*2.6)))
    k=cv2.warpPerspective(b,M,(o.shape[1],o.shape[0]));return o*(1-k[...,3:]/255)+k[...,:3]*luz
