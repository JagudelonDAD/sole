import cv2,numpy as np,sys
sys.path.insert(0,'/home/claude/ia')
from sr import amplia
from PIL import Image,ImageOps
U='/mnt/user-data/uploads/';B='/tmp/claude-tool-results/3f193fb2-fd75-567d-b86d-893e2410f049/mcp-remote-devices-blob-1798600320976-'
G='/home/claude/sole/site/static/wp-content/uploads/2024/08/'
def le(f): return cv2.cvtColor(np.array(ImageOps.exif_transpose(Image.open(f)).convert('RGB')),cv2.COLOR_RGB2BGR)
def g(n,i): cv2.imwrite(n+'.png',i);print(n,i.shape)
poly=lambda im,p:cv2.fillPoly(np.zeros(im.shape[:2],np.uint8),[np.array(p,np.int32)],255)
# válvula: borra la marca grabada en la placa, con textura del mismo cuerpo
v=le(U+'8afd82b2-image.jpg');m=poly(v,[(1097,1925),(1130,1920),(1228,1962),(1222,2070),(1190,2062),(1095,2015)])
o=v.copy()
m=cv2.dilate(m,np.ones((7,7)));bajo=cv2.inpaint(cv2.resize(v,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),cv2.resize(m,None,fx=.25,fy=.25,interpolation=cv2.INTER_NEAREST),9,cv2.INPAINT_TELEA)
bajo=cv2.GaussianBlur(cv2.resize(bajo,(v.shape[1],v.shape[0]),interpolation=cv2.INTER_CUBIC),(0,0),7).astype(np.float32)
t=v[1830:2030,1230:1420].astype(np.float32);t=t-cv2.GaussianBlur(t,(0,0),9);tex=np.zeros_like(bajo);h0,w0=t.shape[:2];tex[1880:1880+h0,1070:1070+w0]=t
a=(cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),3))[...,None];o=np.clip(o*(1-a)+(bajo+tex*.8)*a,0,255).astype(np.uint8);g('valvula',o)
# colector no presurizado: letrero del múltiple (tinta azul sobre gris)
c=le(U+'ead17480-image.jpg');z=poly(c,[(1290,650+30),(900,640),(1290,640),(560,1000),(470,1010),(470,980)])
z=poly(c,[(445,985),(735,755),(870,755),(890,790),(530,1030),(480,1030)])
b,gg,r=[c[...,k].astype(int) for k in range(3)];f=cv2.medianBlur(c,1);fondo=cv2.GaussianBlur(r.astype(np.float32),(0,0),25)
t=((b-r>16)|(r<fondo-14))&(z>0);t=cv2.dilate(t.astype(np.uint8)*255,np.ones((7,7)));t[z==0]=0;c=cv2.inpaint(c,t,9,cv2.INPAINT_TELEA);g('baja',c)
# heat pipe en azotea: letreros de edificios
h=le('hp0.png')
m=np.zeros(h.shape[:2],np.uint8)
for x0,y0,x1,y1 in((1112,320,1137,338),(1084,450,1124,474),(1238,256,1262,280),(1788,350,1834,370),(1126,470,1144,488),(1642,546,1662,566)): m[y0:y1,x0:x1]=255
h=cv2.inpaint(h,m,5,cv2.INPAINT_TELEA);g('heatpipe',h[120:1500,0:2049])
t=le('tubo0.png');g('tubo',t)
n=le(B+'hvu1ks-b1279197.jpg');g('sala',amplia(n[2:906,267:944],'gen'))
n=le(B+'iqcm95-d0cf6e72.jpg');g('mezcladora',amplia(n[118:790,90:1090],'gen'))
n=le(B+'mvb0il-8d481fb1.jpg');g('placa',amplia(n[190:660,60:720],'gen'))
n=le(B+'feh7lz-264be4f4.jpg');g('bomba',amplia(n[120:556,304:907],'gen'))
for k,f in(('aux','Instalacion-de-calentadores-solares-en-bogota'),('sop1','Distribuidores-de-calentadores-solares-en-bogota'),('sop2','Calentadores-solares-en-venta'),('azotea','Clientes-satisfechos-con-calentadores-solares-')):
    import glob;f=[x for x in glob.glob(G+f+'*.webp') if Image.open(x).width==630][0];g(k,amplia(le(f),'x4' if k!='azotea' else 'gen'))
import subprocess;subprocess.run(['ffmpeg','-v','error','-y','-ss','21','-i',U+'67db2330-VID-20210210-WA0084.mp4','-frames:v','1','sol0.png'])
