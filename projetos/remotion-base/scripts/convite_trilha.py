"""Trilha original (piano Salamander + cordas FluidR3) e sound design do convite. Uso: convite_trilha.py <trabalho> <saida.wav>"""
import sys, glob, subprocess, struct, numpy as np, os
from scipy.signal import fftconvolve, butter, sosfilt
W, OUT = sys.argv[1:3]; SR = 48000; DUR = 45.0; n = int(SR*DUR); rng = np.random.default_rng(7)
BAR = 2.5; T = BAR/3   # 72 bpm em 3/4: 18 compassos = 45 s
NOM = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def m(s): return 12*(int(s[-1])+1)+NOM[s[0]]+(1 if s[1] == "#" else 0)
# ---- piano por amostragem
AM = {}
for v in (5, 8):
    for f in glob.glob(f"{W}/f/node_modules/@audio-samples/piano-velocity{v}/audio/*.ogg"):
        k = os.path.basename(f)[:-4].replace(f"v{v}", "").replace("s", "#")
        r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-t", "9", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True).stdout
        x = np.frombuffer(r, "f4").reshape(-1, 2); i = np.argmax(np.abs(x).max(1) > .004); AM[v, m(k)] = x[max(0, i-60):]
pia = np.zeros((n+SR*6, 2)); 
def piano(nota, t, vel=.5, dur=3.2):
    nota = m(nota) if isinstance(nota, str) else nota; v = 8 if vel > .6 else 5; base = min((k for q, k in AM if q == v), key=lambda k: abs(k-nota)); x = AM[v, base]; r = 2**((nota-base)/12)
    t = max(0, t+rng.normal(0, .007)); L = min(int(dur*SR+.5*SR), int(len(x)/r)-2); p = np.arange(L)*r; i = p.astype(int); fr = (p-i)[:, None]; y = x[i]*(1-fr)+x[i+1]*fr
    env = np.ones(L); k = int(.5*SR); env[-k:] *= np.cos(np.linspace(0, np.pi/2, k))**2; s = int(t*SR); y = y*env[:, None]*vel*(1.0 if v == 5 else .75); e = min(len(pia), s+L); pia[s:e] += y[:e-s]
AC = [("D2", "A2 F#3 A3 D4"), ("G2", "D3 G3 B3 D4"), ("B1", "F#3 B3 D4 F#4"), ("G2", "D3 B3 D4 G4"), ("D2", "A2 F#3 A3 D4"), ("G2", "D3 G3 B3 D4"), ("E2", "B2 G3 B3 D4"), ("A1", "E3 A3 B3 E4"), ("A1", "E3 A3 C#4 E4"),
      ("D2", "A2 F#3 A3 D4"), ("C#2", "A2 E3 A3 C#4"), ("B1", "F#2 D3 F#3 B3"), ("F#2", "C#3 F#3 A3 C#4"), ("G2", "D3 G3 B3 D4"), ("F#2", "D3 F#3 A3 D4"), ("E2", "B2 G3 B3 E4"), ("A1", "E3 A3 C#4 G4"), ("D2", "A2 D3 F#3 A3")]
INT = [.30, .32, .36, .40, .44, .46, .48, .50, .56, .70, .68, .66, .62, .60, .54, .50, .44, .34]
for b, ((bx, ac), I) in enumerate(zip(AC, INT)):
    t = b*BAR; ac = ac.split(); piano(bx, t, I*.8, 3.0)
    if b >= 9 and b < 15: piano(m(bx)+12, t, I*.45, 2.6)
    pad = [0, 1, 2, 3, 2, 1] if b < 17 else [0, 1, 2, 3]
    if b < 2: pad = [0, 2, 3]
    for j, k in enumerate(pad): piano(ac[k], t+(j*T/2 if len(pad) == 6 else (j+.0)*T)+(T/2 if b >= 2 and j == 0 and False else 0)+(.02), I*(.42 if j else .5), 2.4)
MEL = [(0, 1, "F#5", 2), (1, 0, "B4", 1), (1, 1, "D5", 2), (2, 0, "F#5", 1.5), (2, 1.5, "E5", .5), (2, 2, "D5", 1), (3, 0, "B4", 2), (3, 2, "D5", 1),
       (4, 0, "A5", 1.5), (4, 1.5, "G5", .5), (4, 2, "F#5", 1), (5, 0, "G5", 1), (5, 1, "F#5", 1), (5, 2, "D5", 1), (6, 0, "E5", 2), (6, 2, "G5", 1), (7, 0, "F#5", 1), (7, 1, "E5", 2), (8, 0, "E5", 1), (8, 1, "F#5", 1), (8, 2, "G5", 1),
       (9, 0, "A5", 1.5), (9, 1.5, "F#5", .5), (9, 2, "D6", 1), (10, 0, "C#6", 1.5), (10, 1.5, "A5", 1.5), (11, 0, "B5", 1.5), (11, 1.5, "A5", .5), (11, 2, "F#5", 1), (12, 0, "A5", 2), (12, 2, "F#5", 1),
       (13, 0, "G5", 1.5), (13, 1.5, "F#5", .5), (13, 2, "D5", 1), (14, 0, "F#5", 2), (14, 2, "A5", 1), (15, 0, "G5", 1), (15, 1, "F#5", 1), (15, 2, "E5", 1), (16, 0, "E5", 1.5), (16, 1.5, "D5", .5), (16, 2, "C#5", 1), (17, .1, "D5", 3)]
for b, p, nt, d in MEL:
    v = min(.85, INT[b]*1.18); piano(nt, b*BAR+p*T, v, d*T+1.6)
    if 9 <= b <= 12 and d >= 1.5: piano(m(nt)-12, b*BAR+p*T+.01, v*.5, d*T+1.2)
piano("D6", 43.9, .22, 2); piano("A5", 43.4, .22, 2)
# ---- cordas via FluidSynth (arquivo MIDI escrito à mão)
def vlq(x):
    o = [x & 127]; x >>= 7
    while x: o.append(x & 127 | 128); x >>= 7
    return bytes(reversed(o))
def midi(evs, prog, arq):
    evs = sorted(evs, key=lambda e: e[0]); d = b"\0\xc0"+bytes([prog]); t0 = 0
    for t, b in evs: k = int(t*960); d += vlq(k-t0)+b; t0 = k
    d += b"\0\xff\x2f\0"; open(arq, "wb").write(b"MThd"+struct.pack(">IHHH", 6, 0, 1, 480)+b"MTrk"+struct.pack(">I", len(d)+7)+b"\0\xff\x51\x03\x07\xa1\x20"+d)
def tocar(notas, prog, curva):
    ev = [(t, bytes([0xb0, 11, int(np.interp(t, *curva))])) for t in np.arange(0, DUR, .05)]
    for t, d, k, v in notas: k = m(k) if isinstance(k, str) else k; ev += [(t, bytes([0x90, k, v])), (t+d, bytes([0x80, k, 0]))]
    midi(ev, prog, f"{W}/s.mid"); subprocess.run(["fluidsynth", "-ni", "-g", "0.6", "-R", "0", "-C", "0", "-r", str(SR), "-F", f"{W}/s.wav", "/usr/share/sounds/sf2/FluidR3_GM.sf2", f"{W}/s.mid"], capture_output=True)
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{W}/s.wav", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True).stdout; x = np.frombuffer(r, "f4").reshape(-1, 2).astype(float); y = np.zeros((n+SR*6, 2)); L = min(len(x), len(y)); y[:L] = x[:L]; return y
pads = [(b*BAR-.12*(b > 0), BAR+.35, k, 62) for b, (bx, ac) in enumerate(AC) if b >= 2 for k in ac.split()[1:]]
cel = [(b*BAR-.05, BAR+.12, m(bx)+(12 if m(bx) < 40 else 0), 70) for b, (bx, _) in enumerate(AC) if b >= 4]
vio = [(b*BAR+p*T-.04, d*T+.12, nt, 66) for b, p, nt, d in MEL if 9 <= b <= 15]
C = ([0, 5, 11, 18, 22.4, 26, 32, 38, 42, 45], [0, 24, 46, 62, 100, 96, 76, 62, 44, 12])
st = tocar(pads, 49, C)*.9+tocar(cel, 42, C)*.42+tocar(vio, 48, ([21, 23.5, 30, 36, 40], [30, 74, 70, 50, 10]))*.5
sos = butter(2, 5200, "low", fs=SR, output="sos"); st = sosfilt(sos, st, axis=0)
harpa = tocar([(22.45+i*.085, 1.8, k, 44) for i, k in enumerate(["D4", "F#4", "A4", "D5", "F#5", "A5", "D6"])]+[(26.0+i*.11, 1.8, k, 42) for i, k in enumerate(["A4", "D5", "F#5", "A5"])]+[(40.95+i*.12, 2, k, 38) for i, k in enumerate(["E4", "A4", "C#5", "E5"])], 46, ([0, 45], [100, 100]))
# ---- reverberação de sala (IR sintética com pré-atraso e amortecimento de agudos)
def rev(x, s=2.6, pre=.022):
    L = int(s*SR); t = np.arange(L)/SR; ir = rng.standard_normal((L, 2))*np.exp(-6.9*t/s)[:, None]; g = butter(1, 3400, "low", fs=SR, output="sos"); h = butter(1, 220, "high", fs=SR, output="sos"); ir = sosfilt(h, sosfilt(g, ir, axis=0), axis=0)
    ir *= np.minimum(1, t/.012)[:, None]; ir /= np.sqrt((ir**2).sum(0)); ir = np.r_[np.zeros((int(pre*SR), 2)), ir]; return np.c_[fftconvolve(x[:, 0], ir[:, 0]), fftconvolve(x[:, 1], ir[:, 1])][:len(x)]
rms = lambda x: np.sqrt((x**2).mean())
pia /= rms(pia); st /= rms(st); harpa /= np.abs(harpa).max()
mus = pia*.085+rev(pia)*.026+st*.050+rev(st)*.030+harpa*.10+rev(harpa)*.06
# ---- sound design
fx = np.zeros_like(mus)
def banda(L, a, b): return sosfilt(butter(2, [a, b], "band", fs=SR, output="sos"), rng.standard_normal(L))
def por(y, t, g, pan=0.): 
    s = int(t*SR); e = min(len(fx), s+len(y)); y = y/np.abs(y).max()*g; fx[s:e, 0] += (y*np.sqrt(.5-pan/2))[:e-s]; fx[s:e, 1] += (y*np.sqrt(.5+pan/2))[:e-s]
def papel(t, d, g, a=900, b=7000, graos=60, pan=0., pico=.35):
    L = int(d*SR); u = np.linspace(0, 1, L); e = np.where(u < pico, u/pico, (1-u)/(1-pico))**1.6; gr = np.zeros(L)   # atrito = ruído modulado por microgrãos de fibra
    for q in rng.integers(0, L, int(graos*d*4)): k = min(L-q, int(rng.uniform(.002, .02)*SR)); gr[q:q+k] += rng.uniform(.2, 1)*np.exp(-np.linspace(0, 5, k))
    por(banda(L, a, b)*e*(.35+gr), t, g, pan)
def ar(t, d, g, f=700, pico=.55, pan=0): L = int(d*SR); u = np.linspace(0, 1, L); por(banda(L, f*.35, f*1.6)*np.where(u < pico, u/pico, (1-u)/(1-pico))**2, t, g, pan)
def toque(t, g, f=170): L = int(.16*SR); q = np.arange(L)/SR; por(np.sin(2*np.pi*f*q)*np.exp(-q*38)+banda(L, 800, 4000)*np.exp(-q*120)*.5, t, g)
papel(.5, 1.6, .030, 1500, 8000, 40); papel(1.6, .9, .022, 2000, 9000, 30, .15)           # gravação do monograma
toque(6.15, .05, 210); papel(6.35, .28, .085, 1200, 8000, 160, 0, .15)                      # selo se solta
papel(6.5, .95, .070, 700, 6000, 80, -.1); papel(7.05, 1.05, .085, 900, 7500, 110, .1, .5)  # aba e cartão
ar(7.9, 1.3, .055, 600); papel(8.95, 1.7, .018, 2600, 9500, 90, .1, .5)                     # aproximação e pena
papel(14.15, .85, .090, 700, 6500, 90, .25, .45); ar(17.3, 1.0, .045, 520)                  # página do álbum / desfoque
papel(20.55, 1.5, .060, 600, 5500, 70, -.1, .6); papel(22.5, 2.0, .015, 2600, 9500, 90, 0, .5)
ar(31.6, 1.0, .045, 560); toque(34.05, .035, 180); papel(34.0, .3, .04, 1200, 7000, 100)
ar(37.6, 1.0, .045, 520); papel(40.4, 1.5, .040, 600, 5500, 60, 0, .5)
fx *= 2.2
mix = mus+fx+rev(fx, 1.2)*.35; mix = mix[:n]; t = np.arange(n)/SR
mix *= (np.minimum(1, t/.25)*np.clip((DUR-t)/2.4, 0, 1)**1.3)[:, None]; mix /= np.abs(mix).max()*1.1
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "loudnorm=I=-16:TP=-1.5:LRA=14,aresample=48000", "-t", "45", "-c:a", "pcm_s16le", OUT], input=mix.astype("f4").tobytes(), check=True)
for i in range(0, 45, 5): print(i, "s:", round(20*np.log10(rms(mix[i*SR:(i+5)*SR])), 1), "| fx", round(20*np.log10(rms(fx[i*SR:(i+5)*SR])+1e-9), 1))
