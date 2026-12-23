from estilo import *
F=cv2.imread('tF.png');a=np.load('ta.npy');h0,w=a.shape;C=330
lb=cv2.cvtColor(F,cv2.COLOR_BGR2LAB).astype(int)
z=np.zeros((h0,w),bool);z[:1580,600:1130]=1;q=z&(lb[...,2]<126)&(lb[...,1]<138);lb[...,1][q]=127;lb[...,2][q]=131
q=(lb[...,1]>144)&(lb[...,2]>122);lb[...,2][q]=np.minimum(lb[...,2][q]+12,190)
F=cv2.cvtColor(lb.astype(np.uint8),cv2.COLOR_LAB2BGR);o=ilustra(F,gam=.50,sat=2.1,eps=.38)
pad=lambda x,v:np.concatenate([np.full((C,)+x.shape[1:],v,x.dtype),x]);o=pad(o,0);a=pad(a,0);h=h0+C
sol=(845,1010);rad=390
bg=np.full((h,w,3),hx('#EFB169'),np.uint8)
for r_,c in((1420,'#F2BE7E'),(1130,'#F5CC95'),(860,'#F8DAB0'),(610,'#FCE9CC')): cv2.circle(bg,sol,r_,hx(c).tolist(),-1,cv2.LINE_AA)
yy,xx=np.mgrid[0:h,0:w].astype(f32);T=trama(h,w,24);bg=bg.astype(f32)
am=.42*suave(yy,900,2100);d=suave(T,1-am,1-am+.06)*(am>.01);bg=bg*(1-.30*d[...,None])+hx('#D98F4E')*.30*d[...,None]
bg=np.ascontiguousarray(bg.astype(np.uint8));cv2.circle(bg,sol,rad+8,INK.tolist(),-1,cv2.LINE_AA);cv2.circle(bg,sol,rad,hx('#F5A03A').tolist(),-1,cv2.LINE_AA)
D=np.hypot(xx-sol[0],yy-sol[1]);am=.75*suave(yy,sol[1]-60,sol[1]+rad);d=suave(T,1-am,1-am+.06)*(D<rad-3);bg=bg*(1-.5*d[...,None])+hx('#E07E33')*.5*d[...,None];bg=np.ascontiguousarray(bg.astype(np.uint8))
x=np.arange(0,w+20,20)
def cerro(base,am,f,ph,c):
    y=base-am*(.55*np.sin(x/f+ph)+.3*np.sin(x/f*2.3+ph*2)+.15*np.sin(x/f*4.7));p=np.stack([x,y],1).astype(np.int32)
    cv2.fillPoly(bg,[np.vstack([p,[[w+20,h],[0,h]]])],hx(c).tolist(),cv2.LINE_AA);cv2.polylines(bg,[p],False,INK.tolist(),5,cv2.LINE_AA)
cerro(2110,60,300,.9,'#8DB9A6');cerro(2200,40,210,2.4,'#5FA892')
al=a[...,None];r=o*al+bg.astype(f32)*(1-al)
m=(a>.5).astype(np.uint8);e=cv2.dilate(m,cv2.getStructuringElement(2,(5,5)))-m;e=np.clip(cv2.GaussianBlur(e.astype(f32),(0,0),.9)*1.15,0,1)*(1-a);r=r*(1-e[...,None])+INK*e[...,None]
r=np.clip(r,0,255).astype(np.uint8);cv2.imwrite('torre.png',r)
D='/home/claude/sole-revision/site/static/assets/inicio/'
for W,k in((1100,''),(700,'-m')): cv2.imwrite(D+f'torre-arte{k}.webp',cv2.resize(r,(W,round(h*W/w)),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,84])
print(round(h*1100/w));cv2.imwrite('tm.jpg',cv2.resize(r,(1000,round(h*1000/w)),interpolation=cv2.INTER_AREA))
