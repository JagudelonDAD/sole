import cv2
exec(open('pop2.py').read().split('T1=mezcla')[0])
sol=(527,620);rad=235
yy,xx=np.mgrid[0:h,0:w].astype(f32);D=np.hypot(xx-sol[0],yy-sol[1]);v=np.clip(yy/1230,0,1)
lin=lambda c1,c2,t:(np.array(c1,f32)*(1-t[...,None])+np.array(c2,f32)*t[...,None]).astype(np.uint8)
def disco(f):
    cv2.circle(f,sol,rad+5,INK,-1,cv2.LINE_AA);cv2.circle(f,sol,rad,hx('#F7C04A'),-1,cv2.LINE_AA);return f
ray=lambda n:rayos(w,h,*sol,(0,0,0),(255,255,255),n)[...,0].astype(f32)/255
M1,M2,M3=hx('#7FC2AB'),hx('#98CFBB'),hx('#BFE0CF')
# A: tono sobre tono
fa=lin(M1,M3,v);A1=mezcla(np.full_like(fa,hx('#E3F0DF')),fa,al(ray(24)*.30))
A1=puntos(A1,hx('#5BA98F'),lambda u,q:max(0,min(.75,(q-.3)*1.1)),20,.28)
# B: rayos que se desvanecen al alejarse del sol
fb=lin(hx('#74B9A2'),hx('#A9D6C4'),v);k=np.clip(1-(D-rad)/620,0,1)**1.3
B1=mezcla(np.full_like(fb,CRE),fb,al(cv2.GaussianBlur(ray(22),(0,0),3)*k*.85))
# C: sin rayos, halos
C1=np.full((h,w,3),hx('#7DC0A9'),np.uint8)
for r_,c in((900,'#8AC8B2'),(720,'#9BD1BD'),(555,'#B0DBCA'),(410,'#C9E6D8')): cv2.circle(C1,sol,r_,hx(c),-1,cv2.LINE_AA)
C1=puntos(C1,hx('#5BA98F'),lambda u,q:max(0,min(.6,(q-.45)*1.1)),20,.25)
# D: sin rayos, trama de puntos que nace del sol
D1=lin(hx('#74B9A2'),hx('#A4D4C1'),v)
D1=puntos(D1,CRE,lambda u,q:.8*max(0,1-(np.hypot(u*w-sol[0],q*h-sol[1])-rad)/560),24,.62)
R4=[mezcla(disco(f),t,a) for f in(A1,B1,C1,D1)]
for n,x in zip('ABCD',R4): cv2.imwrite(f'taladro-1{n}.jpg',x,[1,92])
from PIL import Image,ImageDraw,ImageFont
i=Image.new('RGB',(2100,900),(0x15,0x17,0x2B));d=ImageDraw.Draw(i);F=ImageFont.truetype('/tmp/fig.ttf',28)
for q,s in enumerate(('A. Rayos tono sobre tono','B. Rayos que se desvanecen','C. Halos, sin rayos','D. Puntos, sin rayos')):
    x=20+q*520;d.text((x,22),s,font=F,fill='#F5A03A');i.paste(Image.open(f'taladro-1{"ABCD"[q]}.jpg').resize((500,782),Image.LANCZOS),(x,80))
i.save('Taladro_sol_suave.jpg',quality=92)
