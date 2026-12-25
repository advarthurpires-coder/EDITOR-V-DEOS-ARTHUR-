"""Gera os materiais do convite de casamento (papel, monograma, folhagens, camadas 2.5D, escrita, QR).
Uso: convite_materiais.py <pasta_trabalho> <saida> <etapa...>   etapas: papel mono folhas sombras fotos escrita qr"""
import sys, os, json, glob, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
W, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(2027)
# dados do casal: <pasta_trabalho>/dados.json (nunca versionar) = {"iniciais":"AB","qr":"https://...","escrita":{"nome1":..,"nome2":..,"esperamos":..,"comochegar":..}}
DADOS = json.load(open(f"{W}/dados.json"))
H = lambda s: np.array([int(s[i:i+2], 16) for i in (1, 3, 5)], float)/255
def salvar(n, rgb, a=None):
    x = np.clip(rgb, 0, 1)*255 + (rng.random(rgb.shape[:2])[..., None]-.5)
    x = np.clip(x, 0, 255).astype("u1")[..., ::-1]
    if a is not None: x = np.dstack([x, (np.clip(a, 0, 1)*255+.5).astype("u1")])
    cv2.imwrite(f"{OUT}/{n}", x)
def fonte(n, peso=400, estilo="normal"):
    from fontTools.ttLib import TTFont
    d = f"{W}/{n}-{peso}-{estilo}.ttf"
    if not os.path.exists(d):
        t = TTFont(f"{W}/f/node_modules/@fontsource/{n}/files/{n}-latin-{peso}-{estilo}.woff2"); t.flavor = None; t.save(d)
    return d
def ruido(h, w, s, o=1):
    r = 0
    for k in range(o):
        e = max(2, s/2**k); g = rng.standard_normal((int(h/e)+3, int(w/e)+3)).astype("f4")
        r = r + cv2.resize(g, (w, h), interpolation=cv2.INTER_CUBIC)/2**k
    return r/r.std()
def linho(h, w, p=5.0):
    """altura de um papel com trama de linho: fios irregulares nas duas direções + polpa"""
    y, x = np.mgrid[0:h, 0:w].astype("f4")
    dx, dy = ruido(h, w, 260)*1.6, ruido(h, w, 260)*1.6
    fh = np.sin((y+dy)*2*np.pi/p)*(.55+.45*cv2.GaussianBlur(rng.standard_normal((h, w)).astype("f4"), (0, 0), sigmaX=60, sigmaY=1.3)*9)
    fv = np.sin((x+dx)*2*np.pi/p)*(.55+.45*cv2.GaussianBlur(rng.standard_normal((h, w)).astype("f4"), (0, 0), sigmaX=1.3, sigmaY=60)*9)
    q = fh*.5+fv*.5+ruido(h, w, 3)*.35+ruido(h, w, 24, 3)*.35
    return q/q.std()
def luz(z, k, L=(-.62, -.55, .56)):
    gy, gx = np.gradient(z.astype("f4")); n = np.dstack([-gx*k, -gy*k, np.ones_like(gx)]); n /= np.linalg.norm(n, axis=2)[..., None]
    L = np.array(L)/np.linalg.norm(L); return n, (n@L)/L[2]
def mono_alpha(t):
    """iniciais escalonadas, como na papelaria de referência"""
    s = 3; im = Image.new("L", (t*s, t*s)); d = ImageDraw.Draw(im); f = ImageFont.truetype(fonte("cormorant-garamond", 500), int(t*s*.56))
    d.text((t*s*.385, t*s*.385), DADOS["iniciais"][0], 255, font=f, anchor="mm"); d.text((t*s*.60, t*s*.60), DADOS["iniciais"][1], 255, font=f, anchor="mm")
    return np.asarray(im.resize((t, t), Image.LANCZOS))/255.
def papel():
    h, w = 3840, 2160; z = linho(h, w); _, l = luz(z, .055)
    y, x = np.mgrid[0:h, 0:w]; x = x/w-.5; y = y/h-.5
    base = H("#F4EDE1")*np.ones((h, w, 1)); g = 1.012-.10*(x*x*1.5+y*y*.95)*1.5
    tom = 1+.006*ruido(h, w, 700, 3)
    salvar("papel.jpg", base*(g*tom*(1+(l-1)*.75))[..., None])
    b = H("#644536")*np.ones((h, w, 1)); salvar("papel-marrom.jpg", b*((1.05-.5*(x*x+y*y))*(1+(l-1)*1.3)*tom)[..., None])
    s = z[:2048, :2048]; cv2.imwrite(f"{W}/altura.png", np.clip(128+s*26, 0, 255).astype("u1"))
    # mapa orgânico da transição "o papel preenche a tela"
    m = ruido(960, 540, 260, 5)*.13 + np.linspace(1, 0, 960)[:, None]*1.0 + np.abs(np.linspace(-1, 1, 540))[None]*.12
    m = (m-m.min())/(m.max()-m.min()); cv2.imwrite(f"{OUT}/mapa-papel.png", cv2.resize((m*255).astype("u1"), (1080, 1920), interpolation=cv2.INTER_CUBIC))
def mono():
    t = 1000; a = mono_alpha(t); cv2.imwrite(f"{W}/mono.png", (a*255).astype("u1"))
    dist = nd.distance_transform_edt(a > .5); alt = np.sqrt(np.clip(dist/9, 0, 1))*9
    alt = cv2.GaussianBlur(alt.astype("f4"), (0, 0), 1.6)
    rug = cv2.GaussianBlur(rng.standard_normal((t, t)).astype("f4"), (0, 0), 1.1)*.55 + ruido(t, t, 30)*.12
    n, _ = luz(alt+rug*.55, .62)
    escuro, medio, claro = H("#6E5330"), H("#B49464"), H("#F3E2B8")
    os.makedirs(f"{OUT}/mono", exist_ok=True); N = 60
    # recalque do papel ao redor da gravação (sombra/realce suaves)
    bx = cv2.GaussianBlur(a.astype("f4"), (0, 0), 7); _, lb = luz(bx*14, .55); d = lb-1; fora = np.clip(1-a, 0, 1)
    som = np.clip(-d, 0, 1)*fora*.55; rea = np.clip(d, 0, 1)*fora*.9
    rel = som+rea+1e-6; salvar("mono-relevo.png", (som[..., None]*H("#5a4130")+rea[..., None]*np.array([1, 1, .98]))/rel[..., None], np.clip(rel, 0, .8))
    X, Y = np.meshgrid(np.linspace(-1, 1, t), np.linspace(-1, 1, t))
    for i in range(N):   # a luz percorre a folha de ouro
        u = i/(N-1); Lx = -1.0+1.7*u; L = np.dstack([np.full((t, t), Lx)-X*.5, np.full((t, t), -.75)-Y*.3, np.full((t, t), .85)]); L /= np.linalg.norm(L, axis=2)[..., None]
        hv = L+[0, 0, 1]; hv /= np.linalg.norm(hv, axis=2)[..., None]
        dif = np.clip((n*L).sum(2), 0, 1); esp = np.clip((n*hv).sum(2), 0, 1)**22
        v = np.clip(.12+.78*dif, 0, 1)[..., None]; c = np.where(v < .55, escuro+(medio-escuro)*(v/.55), medio+(claro-medio)*((v-.55)/.45)*.55)
        c = c+esp[..., None]*(claro-c)*.75
        salvar(f"mono/{i:02d}.png", c, a)
def folha_img(L, larg, cor, sem):
    """folha em aquarela: borda de pigmento, granulação, nervura clara"""
    r = np.random.default_rng(sem); s = 2; h, w = int(L*s), int(larg*s*1.5); u = np.linspace(0, 1, h)
    meia = np.sin(np.pi*u**.82)**.85*larg*s/2; cx = w/2+np.sin(np.pi*u)*larg*s*.10*(1 if sem % 2 else -1)
    x = np.arange(w)[None]; ond = cv2.resize(r.standard_normal((9, 1)).astype("f4"), (1, h), interpolation=cv2.INTER_CUBIC)*larg*s*.014
    dentro = np.clip(meia[:, None]+ond-np.abs(x-cx[:, None])+.5, 0, 1)*(meia[:, None] > 1)
    d = nd.distance_transform_edt(np.pad(dentro > .5, 1))[1:-1, 1:-1]/(larg*s/2)
    g = lambda q: (lambda z: z/ (z.std()+1e-6))(cv2.resize(r.standard_normal((max(3, int(h/q)), max(3, int(w/q)))).astype("f4"), (w, h), interpolation=cv2.INTER_CUBIC))
    pig = .60+.34*np.exp(-d/.07)+.10*g(larg*s*.45)+.05*g(larg*s*.12)+.035*g(3)
    lado = np.where(x < cx[:, None], .10, -.05); pig = pig+lado
    ner = np.exp(-((x-cx[:, None])/(larg*s*.016))**2)*.42*(1-u[:, None]*.5)
    for k in np.linspace(.14, .82, 8):   # nervuras laterais
        for sg in (-1, 1):
            t = (x-cx[:, None])*sg/(larg*s/2); ner = ner+np.exp(-((u[:, None]-(k+t*.13))*L*s/(1.5*s))**2)*.10*(t > 0)
    pig = np.clip(pig-ner, .22, 1.05); c = H(cor); fundo = c*.45+.55*H("#F4EDE1"); esc = c*np.array([.62, .70, .66])
    rgb = np.where(pig[..., None] < .6, fundo+(c-fundo)*(pig[..., None]/.6), c+(esc-c)*((pig[..., None]-.6)/.45))
    a = cv2.GaussianBlur(dentro.astype("f4"), (0, 0), .8)*np.clip(.80+.2*pig, 0, .97)
    return rgb, a
def folhas():
    cores = ["#66745B", "#74826A", "#5B6A52", "#7F8868", "#66745B", "#8A8F6E"]; inf = []
    for i in range(10):
        L, l = [(230, 74), (260, 80), (210, 64), (240, 88), (190, 56), (170, 52), (220, 60), (150, 46), (250, 70), (130, 40)][i]
        rgb, a = folha_img(L*2, l*2, cores[i % 6], i+3); rgb = cv2.resize(rgb.astype("f4"), None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA); a = cv2.resize(a, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA)
        salvar(f"folha{i}.png", rgb, a); inf.append([a.shape[1]/2, a.shape[0]/2])
    json.dump(inf, open(f"{OUT}/folhas.json", "w"))
    t = 160; y, x = np.mgrid[0:t, 0:t]; r = np.hypot(x-80, y-80)/62; a = np.clip((1-r)*62, 0, 1)  # baga
    v = np.clip(.75-.55*np.hypot(x-60, y-56)/90+.25*np.exp(-((r-.95)/.08)**2), 0, 1)[..., None]
    rgb = H("#7a4a34")*(1-v*.55)+H("#d8b48c")*v*.55; rgb = rgb+np.exp(-((x-58)**2+(y-54)**2)/90)[..., None]*.35
    salvar("baga.png", rgb, a*.95)
def sombras():
    """ramos desfocados para a sombra natural projetada no papel (4 profundidades)"""
    for k, (n, esc, bl) in enumerate([(26, 1.0, 13), (22, 1.35, 24), (15, 1.9, 42)]):
        T = 1400; im = np.zeros((T, T), "u1"); r = np.random.default_rng(50+k)
        for ramo in range(3):
            p = np.array([-40., 130+ramo*330]); ang = r.uniform(.05, .5); 
            for j in range(n):
                q = p+np.array([np.cos(ang), np.sin(ang)])*46; cv2.line(im, p.astype(int).tolist(), q.astype(int).tolist(), 255, int(7*esc*(1-j/n)+2), cv2.LINE_AA)
                for sg in (-1, 1):
                    if r.random() < .8:
                        b = ang+sg*r.uniform(.5, 1.05); L = r.uniform(90, 150)*esc*(1-.45*j/n); l = L*r.uniform(.2, .3)
                        c = q+np.array([np.cos(b), np.sin(b)])*L/2; u = np.linspace(-1, 1, 24); e = np.r_[np.c_[u*L/2, (1-u*u)*l/2], np.c_[-u*L/2, -(1-u*u)*l/2]]
                        R = np.array([[np.cos(b), np.sin(b)], [-np.sin(b), np.cos(b)]]); cv2.fillPoly(im, [(e@R+c).astype("i4")], 255, cv2.LINE_AA)
                p = q; ang += r.normal(.0, .07)
        a = cv2.GaussianBlur(np.pad(im, 150).astype("f4")/255, (0, 0), bl); salvar(f"sombra{k}.png", np.ones(a.shape+(3,))*H("#6b4a35"), a)
def fotos():
    from pymatting import estimate_foreground_ml
    im = cv2.imread(f"{W}/foto1.png")[..., ::-1]/255.; m = cv2.imread(f"{W}/mask1.png", 0)/255.
    a = np.clip((m-.06)/.88, 0, 1); f = estimate_foreground_ml(im, a)
    k = 2.0; up = lambda z, i=cv2.INTER_LANCZOS4: cv2.resize(z.astype("f4"), None, fx=k, fy=k, interpolation=i)
    def nit(z): return z+(z-cv2.GaussianBlur(z, (0, 0), 1.7))*.38    # só acutância; nenhum traço é redesenhado
    salvar("casal.png", nit(up(f)), up(a, cv2.INTER_CUBIC))
    # fundo: preenche o vão do casal por difusão normalizada em pirâmide + leve desfoque óptico
    w = 1-np.clip(nd.grey_dilation(a, size=(13, 13)), 0, 1); num = np.zeros_like(im); den = np.zeros(a.shape)
    for s, p in [(3, 1), (8, .12), (20, .015), (50, .002), (130, 2e-4)]:
        num += p*cv2.GaussianBlur(im*w[..., None], (0, 0), s); den += p*cv2.GaussianBlur(w, (0, 0), s)
    ench = num/(den[..., None]+1e-9); ench = ench+(ruido(*a.shape, 5)*.012)[..., None]
    b = im*w[..., None]+ench*(1-w[..., None]); b = cv2.GaussianBlur(b, (0, 0), 1.3); salvar("fundo.jpg", up(b))
    salvar("foto1.jpg", nit(up(im)))
    # detalhe das mãos (recorte da mesma fotografia)
    d = im[600:1010, 300:760]; d = cv2.resize(d.astype("f4"), None, fx=3, fy=3, interpolation=cv2.INTER_LANCZOS4); salvar("detalhe.jpg", d+(d-cv2.GaussianBlur(d, (0, 0), 2.4))*.4)
    g = cv2.imread(f"{W}/ref/{os.environ.get('QUADRO','s01.png')}")[..., ::-1]/255.; g = g[0:560]
    g = cv2.resize(g.astype("f4"), None, fx=3, fy=3, interpolation=cv2.INTER_LANCZOS4); salvar("foto2.jpg", g+(g-cv2.GaussianBlur(g, (0, 0), 2.4))*.45)
def escrita():
    """para cada texto: PNG com R = instante em que a pena alcança o pixel, A = cobertura do glifo real"""
    from skimage.graph import MCP_Geometric
    txt = DADOS["escrita"]; meta = {}
    for n, t in txt.items():
        px = 440 if n in ("nome1", "nome2") else 260; f = ImageFont.truetype(fonte("pinyon-script"), px)
        x0, y0, x1, y1 = f.getbbox(t, anchor="ls"); mg = 24; w, h = x1-x0+2*mg, y1-y0+2*mg
        full = Image.new("L", (w, h)); ImageDraw.Draw(full).text((mg-x0, mg-y0), t, 255, font=f, anchor="ls"); A = np.asarray(full)/255.
        T = np.full(A.shape, np.inf); ini = 0.
        for i, c in enumerate(t):
            if c == " ": ini += px*.25; continue
            g = Image.new("L", (w, h)); ImageDraw.Draw(g).text((mg-x0+f.getlength(t[:i]), mg-y0), c, 255, font=f, anchor="ls"); g = np.asarray(g) > 40
            # grafo dentro da tinta; ilhas (acentos) começam depois do corpo
            lab, q = nd.label(g, np.ones((3, 3))); tam = nd.sum(g, lab, range(1, q+1)); ordem = np.argsort(-tam); fim = ini
            for o in ordem:
                if tam[o] < 12: continue
                r = lab == o+1; ys, xs = np.nonzero(r); 
                s = np.argmin(xs+(ys*.15))
                if c in "EC": s = np.argmax(xs-ys*1.6)       # maiúsculas nascem no topo, como na escrita real
                D, _ = MCP_Geometric(np.where(r, 1., -1.)).find_costs([(ys[s], xs[s])]); D = np.where(r, D, np.inf)
                mx = D[r].max(); esc = .55 if c in "EC" else .62; T = np.minimum(T, np.where(r, fim+D*esc, np.inf)); fim = fim+mx*esc
            ini = ini+(fim-ini)*.86
        inv = ~np.isfinite(T); idx = nd.distance_transform_edt(inv, return_distances=False, return_indices=True); T = T[tuple(idx)]; T = T/T.max()
        cv2.imwrite(f"{OUT}/escrita-{n}.png", np.dstack([(T*255).astype("u1")]*3+[(A*255).astype("u1")]))
        meta[n] = dict(w=w, h=h, px=px, base=mg-y0)
    json.dump(meta, open(f"{OUT}/escrita.json", "w"))
def qr():
    import qrcode, zxingcpp
    url = DADOS["qr"]; q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_Q, box_size=24, border=4); q.add_data(url); q.make(fit=True)
    q.make_image(fill_color="#2A1C15", back_color="white").save(f"{OUT}/qr.png"); assert zxingcpp.read_barcodes(cv2.imread(f"{OUT}/qr.png"))[0].text == url; print("QR ok")
for e in sys.argv[3:]: globals()[e](); print(e, "ok", flush=True)
