import cv2,numpy as np
s=open('pop2.py').read()
halo='''
def halos(W,H,sol,rad,base,cols,rs,dots):
    f=np.full((H,W,3),hx(base),np.uint8)
    for r_,c in zip(rs,cols): cv2.circle(f,sol,r_,hx(c),-1,cv2.LINE_AA)
    f=puntos(f,hx(dots),lambda u,v:max(0,min(.6,(v*H/W-.02)*2.2)),18,.22)
    cv2.circle(f,sol,rad+5,INK,-1,cv2.LINE_AA);cv2.circle(f,sol,rad,hx('#F7C04A'),-1,cv2.LINE_AA);return f
def fondo(a,b,sol,d):
    if a==MEN: return halos(1200,800,sol,87,'#7DC0A9',('#8AC8B2','#9BD1BD','#B0DBCA','#C9E6D8'),(560,430,305,190),'#5BA98F')
    return halos(1200,800,sol,87,'#7DB6D3',('#8CC0DA','#9FCCE1','#B6D9E9','#CFE7F0'),(620,470,325,195),'#4F93B5')
'''
s=s.replace("f32=np.float32",halo+"f32=np.float32").split('# ---------- TALADRO')[0]
exec(s)
t=cv2.imread('tubo.jpg');cv2.imwrite('tubo-final.jpg',Bb(t,'tubo',MEN,CRE,(610,120),0),[1,94])
cv2.imwrite('/tmp/par.jpg',np.hstack([cv2.imread('tubo-final.jpg'),cv2.imread('presa-final.jpg')]))
D='/home/claude/sole-revision/site/static/assets/inicio/'
for n,src,ws in(('taladro-pop','taladro-1C.jpg',(1100,760)),('oleoducto-pop','tubo-final.jpg',(1200,700)),('presa-pop','presa-final.jpg',(1200,700))):
    i=cv2.imread(src)
    for w_,x in zip(ws,('','-m')): cv2.imwrite(D+n+x+'.webp',cv2.resize(i,(w_,round(i.shape[0]*w_/i.shape[1])),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,82])
