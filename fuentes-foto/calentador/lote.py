import cv2,os,sys,time
from sr import amplia
P='/home/claude/sole/fuentes-foto/calentador/';U='/home/claude/sole/site/static/wp-content/uploads/2024/'
def va(src,dst,n,pre=None,post=None):
    if os.path.exists('hd/'+dst): return
    t=time.time();i=cv2.imread(src)
    if pre:i=cv2.resize(i,pre,interpolation=cv2.INTER_AREA)
    r=amplia(i,n)
    if post:r=cv2.resize(r,post,interpolation=cv2.INTER_AREA)
    cv2.imwrite('hd/'+dst,r);print(dst,r.shape,round(time.time()-t),'s',flush=True)
E='/tmp/eco/'
for s in('p46-003','p12-004','p8-004','p40-000','p22-004','p16-003','p12-003','p9-000','p4-017','p4-013','p4-011','p4-007','p4-019'): va(E+s+'.png',s+'.png','gen')
for f in('08/Panel-solar-para-calentador-de-agua','10/calentadores-presurizados-bogota','10/calentadores-presurizados-en-bogota','10/calentador-solar-despresurizado-bogota','10/calentador-solar-despresurizado-grupo-sole'): va(U+f+'.webp',f[3:]+'.png','gen')
va(P+'original.png','original.png','gen');va(P+'hato-original.jpg','hato.png','gen')
for n in('pres-blanco','nopres','precal','heatpipe','baja','pres-inox'): va(P+f'proveedor/{n}.jpg',n+'.png','x4',(650,414),(2560,1630))
for n in('valvulas','accesorios','varios','otros'): va(P+f'proveedor/{n}.jpg',n+'.png','x4',None,(2560,1630))
print('FIN')
