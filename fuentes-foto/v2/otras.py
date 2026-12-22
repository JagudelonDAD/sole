import sys,cv2,numpy as np;sys.path.insert(0,'/home/claude/web/pop/v2')
import estilo
def IL(p,**k):
    i=cv2.imread(p);b=cv2.resize(i,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC)
    return np.clip(cv2.resize(estilo.ilustra(b,paso=10,**k),(i.shape[1],i.shape[0]),interpolation=cv2.INTER_AREA),0,255).astype(np.uint8)
s=open('pop4.py').read().split("D='/home")[0]
s=s.replace("exec(s)\n","s=s.replace('o=mezcla(f,im,al(sky))',\"PR=IL('presa.jpg',gam=1.18,sat=1.7,eps=.36);o=mezcla(f,PR,al(sky))\").replace('presa-final.jpg','v2/presa.png')\nexec(s)\n")
s=s.replace("cv2.imwrite('tubo-final.jpg',Bb(t,'tubo',MEN,CRE,(610,120),0),[1,94])","TU=IL('tubo.jpg',gam=.62,sat=1.9,eps=.36);m=cielo(t,'tubo');m=cv2.GaussianBlur(cv2.medianBlur(m,7),(0,0),.8);o=mezcla(fondo(MEN,CRE,(610,120),0),TU,m);cv2.imwrite('v2/tubo.png',contorno(m,o,3))")
s=s.replace("cv2.imread('tubo-final.jpg'),cv2.imread('presa-final.jpg')","cv2.imread('v2/tubo.png'),cv2.imread('v2/presa.png')")
exec(s)
