"""EXEMPLO (não é ferramenta genérica): remove as motos atrás da pessoa na cena A (IMG_3049, 1450x2576)
para que a exposição longa simulada mostre só os rastros. Coordenadas fixas desta foto.

Técnica (reaproveitável em outras fotos, ajustando os polígonos):
  1. LaMa (big-lama.pt, torch.jit) em DUAS etapas: primeiro o que fica acima do meio-fio distante
     (tapume/calçada), com o asfalto provisoriamente chapado; depois o asfalto. Em uma etapa só o
     modelo "puxa" a coluna escura do prédio para dentro da rua.
  2. A pessoa entra no buraco só como contexto (para o modelo não estender a roupa pelo chão);
     o resultado sob ela é descartado.
  3. Cor do asfalto devolvida linha a linha a partir do trecho limpo à esquerda (o modelo acinzenta).
  4. Gradil em primeiro plano redesenhado por cima (poste e barra com a cor medida na foto; barra
     superior recopiada 90 px ao longo dela mesma).

Modelo: curl -L -o tools/modelos/big-lama.pt \
  https://github.com/enesmsahin/simple-lama-inpainting/releases/download/v0.1.0/big-lama.pt
Dependências: pip install torch opencv-python-headless
Uso: python3 projetos/fotos-long-exposure/remover_moto_cena_A.py foto.jpg mascara_pessoa.png chapa.png
"""
import os, sys
import cv2, numpy as np, torch, warnings
warnings.filterwarnings("ignore")
FOTO, MASCARA, SAIDA = sys.argv[1:4]
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
o=cv2.imread(FOTO); mo=cv2.imread(MASCARA,0); h,w=o.shape[:2]
model=torch.jit.load(os.path.join(RAIZ,'tools/modelos/big-lama.pt'),map_location='cpu').eval()
def lama(img,m):
    a=cv2.cvtColor(img,cv2.COLOR_BGR2RGB).astype(np.float32)/255
    with torch.no_grad():
        out=model(torch.from_numpy(a).permute(2,0,1)[None], torch.from_numpy(m.astype(np.float32))[None,None])
    r=(out[0].permute(1,2,0).numpy()*255).clip(0,255).astype(np.uint8)
    return cv2.cvtColor(r,cv2.COLOR_RGB2BGR)
k=lambda n: np.ones((2*n+1,2*n+1),np.uint8)
poly=np.array([(368,1500),(440,1400),(520,1390),(578,1420),(600,1560),(730,1640),(730,1810),(600,1818),(480,1868),(326,1868),(326,1640),(366,1568)])
moto=np.zeros((h,w),np.uint8); cv2.fillPoly(moto,[poly],1)
pessoa=(mo>128).astype(np.uint8)
pessoa_l=cv2.dilate((mo>20).astype(np.uint8),k(5))
trilho=np.zeros((h,w),np.uint8)   # barra superior também entra no buraco e é recopiada depois
yy=np.arange(h)[:,None]*np.ones((1,w))
xx=np.ones((h,1))*np.arange(w)[None]
meio_fio=1570-0.05*(xx-330)       # abaixo disso é asfalto
x0,y0,x1,y1=136,1240,840,1960
sl=(slice(y0,y1),slice(x0,x1))
# etapa 1: parte de cima (calçada/tapume do outro lado)
tmp=o.copy()
baixo=(moto>0)&(yy>meio_fio)
tmp[baixo]=(238,129,56)
m1=((moto>0)&(yy<=meio_fio)&(pessoa==0)&(trilho==0)).astype(np.uint8)
m1=cv2.dilate(m1,k(2)); m1[(pessoa>0)|(trilho>0)]=0
m1p=m1.copy(); m1p[(pessoa_l>0)&(yy<=meio_fio)&(yy>1380)&(xx<760)]=1
r1=lama(tmp[sl],m1p[sl])
e1=o.copy(); e1[sl]=np.where(m1[sl][...,None]>0,r1,o[sl])
# etapa 2: asfalto (pessoa entra no buraco só para não "puxar" a roupa para o chão)
m2=(baixo&(trilho==0)).astype(np.uint8)
m2=cv2.dilate(m2,k(2)); m2[trilho>0]=0
m2[(yy<=meio_fio-3)]=0
m2p=m2.copy(); m2p[(pessoa_l>0)]=1
r2=lama(e1[sl],m2p[sl])
limpo=e1.copy()
usar=cv2.GaussianBlur(((m2>0)&(pessoa==0)).astype(np.float32),(0,0),1.2)[...,None]
limpo[sl]=(e1[sl]*(1-usar[sl])+r2*usar[sl]).astype(np.uint8)
m1s=cv2.GaussianBlur(m1.astype(np.float32),(0,0),1.2)[...,None]
# cor do asfalto: o modelo acinzenta perto da calçada; devolve o azul medido linha a linha à esquerda
yc=np.where(xx<555,1852-0.28*(xx-439),1819-0.12*(xx-555))-6      # meio-fio próximo
zona=cv2.GaussianBlur((((m2>0)|(pessoa_l>0))&(yy>meio_fio+2)&(yy<yc)&(xx>326)&(xx<760)).astype(np.float32),(0,0),3)[...,None]
alvo_l=np.zeros((h,1,3),np.float32)
for y in range(1560,1900):
    fx=o[y,150:325].astype(np.float32); cl=fx[fx.max(axis=1)>120]
    alvo_l[y,0]=np.median(cl,axis=0) if len(cl)>20 else (238,129,56)
alvo_l=cv2.GaussianBlur(alvo_l,(0,0),sigmaX=0.1,sigmaY=6)
lf=cv2.GaussianBlur(limpo.astype(np.float32),(0,0),14)
limpo=np.clip(limpo+zona*(alvo_l-lf),0,255).astype(np.uint8)
# barra superior: recopia o trecho limpo (90 px à esquerda, ao longo da própria barra)
dx=90; dy=int(round(0.096*dx)); xs0,xs1=322,420
for x in range(xs0,xs1):
    ycb=int(round(1604-0.096*(x-150)))
    limpo[ycb-6:ycb+7,x]=o[ycb-6+dy:ycb+7+dy,x-dx]
# gradil redesenhado por cima (poste direito + barra do meio), cor medida na foto
barra=np.zeros((h,w),np.float32)
cv2.fillPoly(barra,[np.array([(417,1570),(433,1570),(437,1888),(421,1888)])],1.0,cv2.LINE_AA)
cv2.line(barra,(322,1803),(421,1774),1.0,7,cv2.LINE_AA)
barra=cv2.GaussianBlur(barra,(0,0),0.7)[...,None]
rng=np.random.default_rng(3); cor=np.array([24,9,4],np.float32)+rng.normal(0,2.0,(h,w,1)).astype(np.float32)
limpo=np.clip(limpo*(1-barra)+cor*barra,0,255).astype(np.uint8)
cv2.imwrite(SAIDA,limpo)
print('ok:',SAIDA)
