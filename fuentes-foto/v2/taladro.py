from estilo import *
F=cv2.imread('F.png');a=np.load('a.npy');h,w=a.shape
lb=cv2.cvtColor(F,cv2.COLOR_BGR2LAB).astype(int);z=np.zeros((h,w),bool);z[:2110,820:1360]=1
q=z&(lb[...,2]<124)&(lb[...,1]<140);lb[...,1][q]=128;lb[...,2][q]=130;F=cv2.cvtColor(lb.astype(np.uint8),cv2.COLOR_LAB2BGR)
q=np.zeros((h,w),bool);q[2100:2470,1560:]=1;q&=(lb[...,2]<126)&(lb[...,0]>95)&(np.arange(h)[:,None]<2345);lb[...,1][q]=126;lb[...,2][q]=132
q=(lb[...,1]>146)&(lb[...,2]>122);lb[...,2][q]=np.minimum(lb[...,2][q]+14,190)
F=cv2.cvtColor(lb.astype(np.uint8),cv2.COLOR_LAB2BGR);o=ilustra(F)
sol=(1054,1240);rad=470;S=1
bg=np.full((h,w,3),hx('#7DC0A9'),f32).astype(np.uint8)
for r_,c in((1800,'#8AC8B2'),(1440,'#9BD1BD'),(1110,'#B0DBCA'),(800,'#C9E6D8')): cv2.circle(bg,sol,r_,hx(c).tolist(),-1,cv2.LINE_AA)
bg=bg.astype(f32)
yy=np.arange(h,dtype=f32)[:,None]
T=trama(h,w,26);am=.42*suave(yy,900,2500)+0*T;d=suave(T,1-am,1-am+.06)*(am>.01);bg=bg*(1-.28*d[...,None])+hx('#5BA98F')*.28*d[...,None]
bg=np.ascontiguousarray(bg.astype(np.uint8))
cv2.circle(bg,sol,rad+9,INK.tolist(),-1,cv2.LINE_AA);cv2.circle(bg,sol,rad,hx('#F7C04A').tolist(),-1,cv2.LINE_AA)
# brillo interior del sol en trama
yy2,xx2=np.mgrid[0:h,0:w].astype(f32);D=np.hypot(xx2-sol[0],yy2-sol[1])
am=.75*suave(yy2,sol[1]-60,sol[1]+rad);d=suave(T,1-am,1-am+.06)*(D<rad-3);bg=bg*(1-.55*d[...,None])+hx('#F09A3A')*.55*d[...,None]
bg=np.ascontiguousarray(bg.astype(np.uint8))
# cerros dibujados
x=np.arange(0,w+20,20)
def cerro(base,am,f,ph,c,lw):
    y=base-am*(.55*np.sin(x/f+ph)+.3*np.sin(x/f*2.3+ph*2)+.15*np.sin(x/f*4.7));p=np.stack([x,y],1).astype(np.int32)
    cv2.fillPoly(bg,[np.vstack([p,[[w+20,h],[0,h]]])],hx(c).tolist(),cv2.LINE_AA)
    cv2.polylines(bg,[p],False,INK.tolist(),lw,cv2.LINE_AA)
cerro(2310,70,330,.6,'#5FA892',5);cerro(2395,42,230,2.1,'#3E8674',5)
bg=bg.astype(f32)
# contraluz: borde cálido donde la torre cruza el sol
cer=np.clip(1-(D-rad*.55)/(rad*.9),0,1)*(yy2<2130);o=o*(1-.10*cer[...,None])+hx('#F7B24A')*.10*cer[...,None]
al=a[...,None];r=o*al+bg*(1-al)
# tinta alrededor de la silueta (misma línea que sol y cerros)
m=(a>.5).astype(np.uint8);ext=cv2.dilate(m,cv2.getStructuringElement(2,(5,5)))-m;ext=cv2.GaussianBlur(ext.astype(f32),(0,0),.9);ext=np.clip(ext*1.15,0,1)*(1-a)
r=r*(1-ext[...,None])+INK*ext[...,None]
r=np.clip(r,0,255).astype(np.uint8);cv2.imwrite('taladro.png',r)
cv2.imwrite('m1.jpg',cv2.resize(r,(1100,1721),interpolation=cv2.INTER_AREA),[1,92]);cv2.imwrite('m2.jpg',r[2000:2700,600:1820])
