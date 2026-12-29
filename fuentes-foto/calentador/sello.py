# Sello redondo del panda de Grupo SOLE, puesto en perspectiva sobre la tapa del tanque
import cv2,numpy as np
from PIL import Image,ImageDraw
def sello(n=1200,borde=(29,32,56)):
    s=Image.new('RGBA',(n,n),(0,0,0,0));d=ImageDraw.Draw(s);d.ellipse((4,4,n-4,n-4),fill=borde+(255,));d.ellipse((38,38,n-38,n-38),fill=(255,247,228,255))
    p=Image.open('../../site/static/wp-content/uploads/2024/02/grupo-sole-panda.png').convert('RGBA');p=p.crop(p.getbbox());h=int(n*.74);p=p.resize((int(p.width*h/p.height),h),Image.LANCZOS)
    s.alpha_composite(p,((n-p.width)//2,int(n*.115)));return cv2.cvtColor(np.array(s),cv2.COLOR_RGBA2BGRA).astype(np.float32)
S=sello()
def pega(o,c,rx,ry,giro=0,luz=1.0,op=1):
    n=S.shape[0];a=np.radians(giro);ux=np.array([np.cos(a),np.sin(a)])*rx;uy=np.array([-np.sin(a),np.cos(a)])*ry;c=np.array(c,float)
    A=cv2.getPerspectiveTransform(np.float32([[0,0],[n,0],[n,n],[0,n]]),np.float32([c-ux-uy,c+ux-uy,c+ux+uy,c-ux+uy]))
    b=cv2.GaussianBlur(S,(0,0),max(.1,n/(4*rx*2)));w=cv2.warpPerspective(b,A,(o.shape[1],o.shape[0]),flags=cv2.INTER_LINEAR);al=w[...,3:]/255*op
    return o*(1-al)+w[...,:3]*luz*al
