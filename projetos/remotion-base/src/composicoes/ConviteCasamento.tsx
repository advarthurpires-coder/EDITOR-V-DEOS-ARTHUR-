import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";

/**
 * Convite de casamento "Quiet Luxury" — 45 s, 1080×1920 (renderizar com --scale=2 → 2160×3840).
 * Materiais em public/convite/ (fora do Git), gerados por scripts/convite_materiais.py,
 * convite_envelope3d.py e convite_trilha.py. Textos chegam por props (dados pessoais não são versionados).
 */
export type EscritaMeta = { w: number; h: number; px: number; base: number };
export type PropsConvite = {
  abertura: string; frases: [string, string, string]; chamada: string; celebrar: string;
  data: [string, string, string]; horario: string; local: string; alegria: string;
  comoChegarLocal: string; comoChegarData: string; instrucaoQr: string; dataFinal: string;
  escrita: Record<string, EscritaMeta>;
};

const C = { choco: "#644536", escuro: "#4A3126", champ: "#D8C4A8", marfim: "#F4EDE1", ouro: "#B49464", ouroTxt: "#8F6F42", oliva: "#66745B" };
const SERIF = "'Cormorant Garamond', serif";
const a = (n: string) => staticFile(`convite/${n}`);
const suave = Easing.bezier(0.22, 0.61, 0.2, 1);      // desaceleração longa
const inout = Easing.bezier(0.65, 0.02, 0.23, 1);     // câmera / páginas
const S = (s: number) => Math.round(s * 30);
/** progresso 0→1 entre dois instantes (segundos globais) */
const p = (f: number, ini: number, fim: number, e: (n: number) => number = suave) =>
  interpolate(f / 30, [ini, fim], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const FOIL = "linear-gradient(100deg,#8d6d3f 0%,#b49464 22%,#dcc79a 42%,#b49464 58%,#9a7947 78%,#c4a574 100%)";

const Cheio: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" };

/** sombras naturais de folhagem projetadas no papel */
const Sombras: React.FC<{ f: number; op?: number; lado?: 1 | -1 }> = ({ f, op = 1, lado = 1 }) => {
  const t = f / 30;
  const L = [
    { i: 2, x: -330, y: -300, s: 1.25, r: 4, o: 0.24, v: 0.55, am: 1.5 },
    { i: 1, x: -260, y: 120, s: 1.05, r: -6, o: 0.22, v: 0.75, am: 1.9 },
    { i: 0, x: -240, y: -220, s: 0.95, r: 16, o: 0.20, v: 0.95, am: 2.3 },
    { i: 1, x: 160, y: 1080, s: 1.1, r: 196, o: 0.15, v: 0.65, am: 1.7 },
  ];
  return (
    <AbsoluteFill style={{ mixBlendMode: "multiply", opacity: op, transform: lado < 0 ? "scaleX(-1)" : undefined }}>
      {L.map((l, k) => (
        <Img key={k} src={a(`sombra${l.i}.png`)} style={{
          position: "absolute", left: l.x, top: l.y, width: 1200, opacity: l.o, transformOrigin: "10% 40%",
          transform: `translate(${Math.sin(t * l.v + k) * 10}px, ${Math.cos(t * l.v * 0.8 + k * 2) * 8}px) rotate(${l.r + Math.sin(t * l.v * 1.3 + k * 1.7) * l.am + Math.sin(t * 2.1 + k) * 0.35}deg) scale(${l.s})`,
        }} />
      ))}
    </AbsoluteFill>
  );
};

const Papel: React.FC<{ f: number; zoom?: number; sombra?: number; lado?: 1 | -1 }> = ({ f, zoom = 1, sombra = 1, lado }) => (
  <AbsoluteFill>
    <Img src={a("papel.jpg")} style={{ ...Cheio, transform: `scale(${zoom})` }} />
    <AbsoluteFill style={{ background: "radial-gradient(120% 70% at 12% 8%, rgba(255,250,238,.55), rgba(255,250,238,0) 60%)" }} />
    <Sombras f={f} op={sombra} lado={lado} />
  </AbsoluteFill>
);

/** moldura dupla fina que se desenha a partir dos cantos */
const Moldura: React.FC<{ t: number; m?: number }> = ({ t, m = 54 }) => {
  const linha = (k: number, w: number, o: number) => {
    const W = 1080 - 2 * k, H = 1920 - 2 * k, d = (W + H);
    return (
      <g key={k} fill="none" stroke="url(#ouroM)" strokeWidth={w} opacity={o}>
        <path d={`M${k} ${1920 - k} V${k} H${1080 - k}`} strokeDasharray={d} strokeDashoffset={d * (1 - t)} />
        <path d={`M${1080 - k} ${k} V${1920 - k} H${k}`} strokeDasharray={d} strokeDashoffset={d * (1 - t)} />
      </g>
    );
  };
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", opacity: Math.min(1, t * 6), filter: "drop-shadow(0 1px .5px rgba(255,255,255,.8)) drop-shadow(0 -.5px .5px rgba(90,60,30,.25))" }}>
      <defs><linearGradient id="ouroM" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
        <stop offset="0" stopColor="#9a7947" /><stop offset=".3" stopColor="#c9ad7a" /><stop offset=".55" stopColor="#a5844f" /><stop offset=".8" stopColor="#d3ba8b" /><stop offset="1" stopColor="#96753f" />
      </linearGradient></defs>
      {linha(m, 2.4, 1)}{linha(m + 13, 1, 0.8)}
    </svg>
  );
};

/** ramo botânico em aquarela: cada folha é uma camada com crescimento e balanço próprios */
const FOLHAS = [[165, 230], [180, 260], [144, 210], [198, 240], [126, 190], [117, 170], [135, 220], [103, 150], [157, 250], [90, 130]];
const Ramo: React.FC<{ f: number; t: number; x: number; y: number; ang: number; esc?: number; n?: number; seed?: number; flip?: 1 | -1 }> = ({ f, t, x, y, ang, esc = 1, n = 7, seed = 0, flip = 1 }) => {
  const s = f / 30; const passo = 62; const pts: [number, number, number][] = [[0, 0, 0]]; let an = 0;
  for (let j = 0; j < n; j++) { const [px, py] = pts[j]; an += 0.085; pts.push([px + Math.cos(an) * passo, py + Math.sin(an) * passo, an]); }
  const d = "M0 0 " + pts.slice(1).map((q) => `L${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" ");
  const comp = n * passo + 4;
  return (
    <div style={{ position: "absolute", left: x, top: y, transformOrigin: "0 0", transform: `rotate(${ang + Math.sin(s * 0.9 + seed) * 0.7}deg) scale(${esc},${esc * flip})` }}>
      <svg width={600} height={500} style={{ position: "absolute", overflow: "visible" }}>
        <path d={d} fill="none" stroke="#7a6146" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} strokeDasharray={comp} strokeDashoffset={comp * (1 - Math.min(1, t * 1.5))} />
      </svg>
      {pts.slice(1).flatMap(([px, py, r], j) => [-1, 1].map((sg) => {
        if (j === n - 1 && sg > 0) return null;
        const k = (j * 2 + (sg > 0 ? 1 : 0) + seed) % 10; const [w, h] = FOLHAS[k];
        const cresce = suave(Math.max(0, Math.min(1, t * 2.1 - (j / n) * 1.1)));
        const e = (0.62 - 0.028 * j) * cresce; const abre = j === n - 1 ? 4 : sg * (46 + ((k * 7) % 14) - j * 2.5);
        const bal = Math.sin(s * 1.25 + j * 0.9 + sg + seed) * 1.8;
        return <Img key={`${j}${sg}`} src={a(`folha${k}.png`)} style={{ position: "absolute", left: px - w / 2, top: py - h * 0.985, width: w, height: h, transformOrigin: "50% 98.5%", opacity: Math.min(1, cresce * 2) * 0.93, transform: `rotate(${(r * 180) / Math.PI + 90 + abre + bal}deg) scale(${e})`, filter: "sepia(.24) drop-shadow(0 3px 4px rgba(80,55,35,.16))" }} />;
      }))}
      {[[1, 14, -6], [1, 30, 8], [3, 8, 14], [3, 24, -2], [3, 20, 22]].map(([j, dx, dy], i) => {
        const b = suave(Math.max(0, Math.min(1, t * 2.4 - 0.9 - i * 0.08)));
        return <Img key={i} src={a("baga.png")} style={{ position: "absolute", left: pts[j][0] + dx - 13, top: pts[j][1] + dy - 13, width: 27, transform: `scale(${b})`, filter: "drop-shadow(0 2px 2px rgba(70,40,20,.25))" }} />;
      })}
    </div>
  );
};

/** caligrafia escrita pela pena: o glifo é o da fonte real; só o instante de aparição de cada pixel é animado */
const Escrita: React.FC<{ id: string; meta: EscritaMeta; t: number; tam: number; cor?: string; style?: React.CSSProperties }> = ({ id, meta, t, tam, cor = C.escuro, style }) => {
  const e = tam / meta.px; const k = 26; const u = mix(-0.05, 1.05, t); const n = parseInt(cor.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => (v / 255).toFixed(4)); const fid = `esc-${id}-${n}`;
  if (t <= 0) return <div style={{ width: meta.w * e, height: meta.h * e, ...style }} />;
  return (
    <div style={{ width: meta.w * e, height: meta.h * e, position: "relative", ...style }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={fid} colorInterpolationFilters="sRGB" x="0" y="0" width="1" height="1">
          <feColorMatrix type="matrix" values={`0 0 0 0 ${r}  0 0 0 0 ${g}  0 0 0 0 ${b}  ${-k} 0 0 0 ${(k * u).toFixed(4)}`} result="tinta" />
          <feComposite in="tinta" in2="SourceGraphic" operator="in" />
        </filter>
      </svg>
      <Img src={a(`escrita-${id}.png`)} style={{ width: "100%", height: "100%", filter: t >= 1 && false ? undefined : `url(#${fid})` }} />
    </div>
  );
};

/** texto serifado que emerge por máscara de opacidade suave, da esquerda para a direita */
const Texto: React.FC<{ t: number; children: React.ReactNode; tam: number; esp?: number; cor?: string; peso?: number; italico?: boolean; style?: React.CSSProperties }> = ({ t, children, tam, esp = 0, cor = C.choco, peso = 500, italico, style }) => {
  const q = mix(-35, 135, t); const m = `linear-gradient(100deg,#000 ${q - 35}%,transparent ${q}%)`;
  return (
    <div style={{ fontFamily: SERIF, fontSize: tam, letterSpacing: `${esp}em`, paddingLeft: `${esp}em`, color: cor, fontWeight: peso, fontStyle: italico ? "italic" : "normal", textAlign: "center", lineHeight: 1.28, transform: `translateY(${mix(16, 0, t)}px)`, filter: t < 1 ? `blur(${mix(5, 0, t)}px)` : undefined, ...(t < 1 ? { WebkitMaskImage: m, maskImage: m } : {}), ...style }}>{children}</div>
  );
};
const Fio: React.FC<{ t: number; w?: number; style?: React.CSSProperties }> = ({ t, w = 300, style }) => (
  <div style={{ width: w * t, height: 2, background: "linear-gradient(90deg,transparent,#a98850 18%,#d6be90 50%,#a98850 82%,transparent)", ...style }} />
);

/** monograma em folha de ouro gravada: relevo do papel + ouro com luz que caminha */
const Monograma: React.FC<{ f: number; ini: number; tam: number; dur?: number; style?: React.CSSProperties }> = ({ f, ini, tam, dur = 2.1, style }) => {
  const rel = p(f, ini, ini + dur * 0.62); const our = p(f, ini + dur * 0.2, ini + dur, inout);
  const lz = Math.max(0, Math.min(59, Math.round(29.5 - 29.5 * Math.cos(((f / 30 - ini - 0.2) / 4.6) * Math.PI))));
  const q = mix(-20, 130, our); const m = `linear-gradient(118deg,#000 ${q - 24}%,transparent ${q}%)`;
  return (
    <div style={{ position: "relative", width: tam, height: tam, transform: `scale(${mix(1.035, 1, rel)})`, ...style }}>
      <Img src={a("mono-relevo.png")} style={{ position: "absolute", width: "100%", opacity: rel }} />
      <Img src={a(`mono/${String(lz).padStart(2, "0")}.png`)} style={{ position: "absolute", width: "100%", WebkitMaskImage: m, maskImage: m }} />
    </div>
  );
};

/** nomes: destaque absoluto da peça */
const Nomes: React.FC<{ f: number; ini: number; tam: number; meta: PropsConvite["escrita"]; empilhado?: boolean; vel?: number; suf?: string }> = ({ f, ini, tam, meta, empilhado, vel = 1 }) => {
  const t1 = p(f, ini, ini + 0.95 * vel, Easing.bezier(0.4, 0.1, 0.5, 1)); const te = p(f, ini + 0.7 * vel, ini + 1.2 * vel); const t2 = p(f, ini + 0.95 * vel, ini + 1.9 * vel, Easing.bezier(0.4, 0.1, 0.5, 1));
  const e = <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, fontSize: tam * 0.62, lineHeight: 1, opacity: te, transform: `translateY(${mix(10, 0, te)}px)`, background: FOIL, WebkitBackgroundClip: "text", color: "transparent", padding: "0 .12em" }}>&amp;</div>;
  if (!empilhado) return <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: tam * 0.04 }}><Escrita id="nome1" meta={meta.nome1} t={t1} tam={tam} />{e}<Escrita id="nome2" meta={meta.nome2} t={t2} tam={tam} /></div>;
  return (
    <div style={{ position: "relative", width: 860, height: tam * 1.86 }}>
      <Escrita id="nome1" meta={meta.nome1} t={t1} tam={tam} style={{ position: "absolute", left: 30, top: 0 }} />
      <div style={{ position: "absolute", left: 170, top: tam * 1.04 }}>{e}</div>
      <Escrita id="nome2" meta={meta.nome2} t={t2} tam={tam} style={{ position: "absolute", right: 20, top: tam * 0.86 }} />
    </div>
  );
};

/** fotografia em 2.5D: fundo e casal em planos separados; os rostos nunca são deformados, só escalados com a câmera */
const Foto25D: React.FC<{ f: number; u: number; cx?: number; largura?: number; topo?: number; amp?: number }> = ({ f, u, cx = 0.5, largura = 1440, topo = 0, amp = 1 }) => {
  const h = largura * 1448 / 1086; const x = 540 - largura * cx; const t = f / 30;
  const cam: React.CSSProperties = { position: "absolute", left: x, top: topo, width: largura, height: h, transformOrigin: `${cx * 100}% 3%` };
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#2c2415" }}>
      <Img src={a("fundo.jpg")} style={{ ...cam, transform: `scale(${mix(1.05, 1.075, u * amp)}) translate(${mix(7, -7, u) * amp}px,0)`, filter: `blur(${mix(1, 3.2, u)}px)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(60% 40% at 82% 10%, rgba(255,226,160,.30), rgba(255,226,160,0) 70%)", opacity: 0.7 + 0.3 * Math.sin(t * 0.8), mixBlendMode: "screen" }} />
      <Img src={a("casal.png")} style={{ ...cam, transform: `scale(${mix(1.05, 1.15, u * amp)}) translate(${mix(-4, 4, u) * amp}px,0)` }} />
      <Img src={a("sombra2.png")} style={{ position: "absolute", left: 640, top: -460, width: 1100, opacity: 0.5, mixBlendMode: "multiply", filter: "brightness(.35)", transform: `rotate(${160 + Math.sin(t * 0.9) * 2.4}deg) translate(${Math.sin(t * 0.7) * 12}px,0)` }} />
    </AbsoluteFill>
  );
};

/** luz quente que vaza pela lente, discreta */
const LuzVazada: React.FC<{ f: number; o?: number }> = ({ f, o = 1 }) => {
  const t = f / 30;
  return <AbsoluteFill style={{ mixBlendMode: "screen", opacity: o, background: `radial-gradient(55% 34% at ${88 + Math.sin(t * 0.5) * 8}% ${12 + Math.cos(t * 0.4) * 5}%, rgba(255,205,130,.34), rgba(255,190,110,0) 72%)` }} />;
};
const Grao: React.FC<{ f: number }> = ({ f }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", mixBlendMode: "soft-light", opacity: 0.20 }}>
    <filter id="grao"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={Math.floor(f / 2) % 24} /><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  1.6 0 0 0 -.3" /><feComponentTransfer><feFuncA type="linear" slope="1" /></feComponentTransfer></filter>
    <filter id="grao2"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={Math.floor(f / 2) % 24} /><feColorMatrix type="saturate" values="0" /></filter>
    <rect width="100%" height="100%" filter="url(#grao2)" />
  </svg>
);
const LegendaFoto: React.FC<{ t: number; sai?: number; children: React.ReactNode; claro?: boolean; tam?: number }> = ({ t, sai = 0, children, claro = true, tam = 74 }) => (
  <div style={{ opacity: 1 - sai }}><Texto t={t} tam={tam} italico peso={500} cor={claro ? "#FBF5EA" : C.choco} style={{ lineHeight: 1.16, textShadow: claro ? "0 2px 26px rgba(30,18,8,.55), 0 1px 3px rgba(30,18,8,.35)" : undefined }}>{children}</Texto></div>
);

// ───────────────────────── cenas (tempos globais em segundos) ─────────────────────────
const Cena1: React.FC<{ f: number; d: PropsConvite }> = ({ f, d }) => {
  const z = interpolate(f, [0, 160], [1, 1.075], { easing: Easing.bezier(0.3, 0, 0.7, 1) }); const sai = p(f, 4.35, 4.95, Easing.inOut(Easing.quad));
  return (
    <AbsoluteFill>
      <Papel f={f} zoom={1.02 * z} sombra={1.15} />
      <AbsoluteFill style={{ alignItems: "center", transform: `scale(${mix(1, z, 1.35)})`, transformOrigin: "50% 45%", opacity: 1 - sai, filter: sai > 0 ? `blur(${sai * 9}px)` : undefined }}>
        <Monograma f={f} ini={0.45} tam={520} dur={2.3} style={{ marginTop: 500 }} />
        <Fio t={p(f, 1.9, 2.9)} w={240} style={{ marginTop: 26 }} />
        <div style={{ marginTop: 54 }}><Texto t={p(f, 2.0, 3.5)} tam={66} italico>{d.abertura.split("\n").map((l, i) => <div key={i}>{l}</div>)}</Texto></div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Cena2: React.FC<{ f: number; d: PropsConvite }> = ({ f, d }) => {
  const q = Math.max(0, Math.min(126, f - S(4.6))); const paper = p(f, 8.35, 8.8, Easing.inOut(Easing.quad)); const z = interpolate(f, [S(8.3), S(11.4)], [1.05, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: suave });
  return (
    <AbsoluteFill>
      {paper < 1 ? <Img src={a(`envelope/${String(q).padStart(4, "0")}.png`)} style={{ ...Cheio, filter: "url(#neutro)" }} /> : null}
      <svg width={0} height={0} style={{ position: "absolute" }}><filter id="neutro" colorInterpolationFilters="sRGB"><feColorMatrix values=".992 0 0 0 0  0 1.005 0 0 0  0 0 1.022 0 0  0 0 0 1 0" /></filter></svg>
      {paper > 0 ? <AbsoluteFill style={{ opacity: paper }}>
        <Papel f={f} zoom={1.03 * z} sombra={0.8} />
        <AbsoluteFill style={{ transform: `scale(${z})` }}>
          <Moldura t={p(f, 8.5, 10.0, inout)} />
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}><div style={{ transform: "translateY(-30px)" }}><Nomes f={f} ini={8.75} tam={166} meta={d.escrita} /></div>
            <Fio t={p(f, 10.0, 10.7)} w={260} /></AbsoluteFill>
        </AbsoluteFill></AbsoluteFill> : null}
    </AbsoluteFill>
  );
};

const Foto1: React.FC<{ f: number; d: PropsConvite }> = ({ f, d }) => {
  const u = interpolate(f, [S(10.8), S(15.2)], [0, 1], { easing: Easing.bezier(0.3, 0.1, 0.6, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" }); const foco = p(f, 10.8, 11.7);
  return (
    <AbsoluteFill style={{ filter: foco < 1 ? `blur(${mix(22, 0, foco)}px)` : undefined, transform: `scale(${mix(1.06, 1, foco)})` }}>
      <Foto25D f={f} u={u} cx={0.485} />
      <LuzVazada f={f} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(40,24,12,0) 56%, rgba(52,32,20,.62) 84%, rgba(48,29,19,.78) 100%)" }} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 1400 }}><LegendaFoto t={p(f, 11.7, 13.0)}>{d.frases[0].split("\n").map((l, i) => <div key={i}>{l}</div>)}</LegendaFoto></div>
    </AbsoluteFill>
  );
};

/** página do álbum com a segunda fotografia impressa */
const Foto2: React.FC<{ f: number; d: PropsConvite }> = ({ f, d }) => {
  const u = p(f, 14.2, 18.4, Easing.bezier(0.3, 0.1, 0.6, 1)); const sai = p(f, 17.45, 18.05, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{ filter: sai > 0 ? `blur(${sai * 26}px)` : undefined, transform: `scale(${1 + sai * 0.10})` }}>
      <Papel f={f} zoom={mix(1.02, 1.05, u)} sombra={0.9} lado={-1} />
      <Moldura t={1} />
      <Ramo f={f} t={p(f, 14.7, 16.6, Easing.linear)} x={1100} y={1890} ang={214} esc={0.92} n={7} seed={4} />
      <div style={{ position: "absolute", left: 130, top: 300, width: 820, height: 850, transform: `scale(${mix(0.985, 1.03, u)}) rotate(${mix(-0.8, -0.3, u)}deg)`, background: "#FBF7EF", padding: 22, boxShadow: "0 2px 3px rgba(70,45,25,.22), 0 14px 26px rgba(70,45,25,.20), 0 40px 70px rgba(70,45,25,.18)" }}>
        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
          <Img src={a("foto2.jpg")} style={{ position: "absolute", width: 930, left: -62, top: -10, transformOrigin: "50% 38%", transform: `scale(${mix(1.0, 1.085, u)})` }} />
          <LuzVazada f={f} o={0.8} />
          <AbsoluteFill style={{ boxShadow: "inset 0 0 0 1px rgba(90,60,35,.25)" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 90, right: 90, top: 1255 }}><LegendaFoto claro={false} t={p(f, 15.1, 16.4)}>{d.frases[1].split("\n").map((l, i) => <div key={i}>{l}</div>)}</LegendaFoto></div>
    </AbsoluteFill>
  );
};

/** detalhe das mãos em janela de arco, com o casal desfocado ao fundo */
const Foto3: React.FC<{ f: number; d: PropsConvite }> = ({ f, d }) => {
  const u = p(f, 17.6, 21.8, Easing.bezier(0.3, 0.1, 0.6, 1)); const foco = p(f, 17.75, 18.6);
  return (
    <AbsoluteFill style={{ filter: foco < 1 ? `blur(${mix(24, 0, foco)}px)` : undefined }}>
      <Img src={a("papel-marrom.jpg")} style={{ ...Cheio, transform: `scale(${mix(1.02, 1.06, u)})` }} />
      <Sombras f={f} op={1.5} />
      <div style={{ position: "absolute", left: 150, top: 260, width: 780, height: 960, borderRadius: "390px 390px 0 0", overflow: "hidden", boxShadow: "0 30px 70px rgba(25,12,5,.45)" }}>
        <Img src={a("detalhe.jpg")} style={{ position: "absolute", height: 1010, left: -100, top: -25, transformOrigin: "40% 52%", transform: `scale(${mix(1.0, 1.10, u)})` }} />
        <LuzVazada f={f} o={0.9} />
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute" }}><path d="M126 1244 V650 A414 414 0 0 1 954 650 V1244 Z" fill="none" stroke="#c4a574" strokeWidth={2} strokeDasharray={3400} strokeDashoffset={3400 * (1 - p(f, 18.0, 19.8, inout))} /></svg>
      <div style={{ position: "absolute", left: 90, right: 90, top: 1330 }}><LegendaFoto t={p(f, 18.5, 19.7)}>{d.frases[2].split("\n").map((l, i) => <div key={i}>{l}</div>)}</LegendaFoto></div>
    </AbsoluteFill>
  );
};

const Cena4: React.FC<{ f: number; d: PropsConvite }> = ({ f, d }) => {
  const z = interpolate(f, [S(20.8), S(32.4)], [1.035, 1], { extrapolateRight: "clamp", easing: suave }); const r = p(f, 21.4, 24.2, Easing.linear);
  return (
    <AbsoluteFill>
      <Papel f={f} zoom={1.03 * z} sombra={0.62} />
      <Moldura t={p(f, 21.3, 23.0, inout)} />
      <Ramo f={f} t={r} x={-14} y={36} ang={14} esc={0.86} n={6} />
      <Ramo f={f} t={r} x={1094} y={1884} ang={194} esc={0.86} n={6} seed={3} />
      <AbsoluteFill style={{ alignItems: "center", transform: `scale(${z})` }}>
        <Texto t={p(f, 21.8, 22.8)} tam={35} esp={0.13} style={{ marginTop: 415 }}>{d.chamada}</Texto>
        <div style={{ marginTop: 40 }}><Nomes f={f} ini={22.5} tam={262} meta={d.escrita} empilhado vel={1.15} /></div>
        <Texto t={p(f, 24.5, 25.5)} tam={48} italico style={{ marginTop: 34 }}>{d.celebrar}</Texto>
        <Fio t={p(f, 25.0, 25.9)} w={420} style={{ marginTop: 34 }} />
        <div style={{ display: "flex", alignItems: "center", marginTop: 20, gap: 34, color: C.escuro }}>
          {d.data.map((x, i) => <React.Fragment key={i}>
            {i > 0 ? <div style={{ width: 2, height: 84 * p(f, 25.9 + i * 0.12, 26.6 + i * 0.12), background: C.ouro }} /> : null}
            <Texto t={p(f, 25.6 + i * 0.22, 26.5 + i * 0.22)} tam={112} cor={C.escuro} esp={0.03} style={{ lineHeight: 1.1, fontVariantNumeric: "lining-nums" }}>{x}</Texto></React.Fragment>)}
        </div>
        <Fio t={p(f, 26.4, 27.2)} w={420} style={{ marginTop: 20 }} />
        <Texto t={p(f, 26.7, 27.6)} tam={54} peso={600} cor={C.escuro} style={{ marginTop: 30, fontVariantNumeric: "lining-nums" }}>{d.horario}</Texto>
        <Texto t={p(f, 27.2, 28.1)} tam={64} peso={600} cor={C.escuro} esp={0.02} style={{ marginTop: 2 }}>{d.local}</Texto>
        <Texto t={p(f, 28.0, 29.1)} tam={44} italico style={{ marginTop: 40, lineHeight: 1.22 }}>{d.alegria.split("\n").map((l, i) => <div key={i}>{l}</div>)}</Texto>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Cena5: React.FC<{ f: number; d: PropsConvite }> = ({ f, d }) => {
  const q = p(f, 33.0, 33.8); const r = p(f, 32.2, 34.4, Easing.linear);
  return (
    <AbsoluteFill>
      <Papel f={f} zoom={1.03} sombra={0.62} lado={-1} />
      <Moldura t={1} />
      <Ramo f={f} t={r} x={1094} y={36} ang={166} esc={0.80} n={6} flip={-1} seed={5} />
      <Ramo f={f} t={r} x={-14} y={1884} ang={-14} esc={0.80} n={6} flip={-1} seed={1} />
      <AbsoluteFill style={{ alignItems: "center" }}>
        <Escrita id="comochegar" meta={d.escrita.comochegar} t={p(f, 32.1, 33.4, Easing.bezier(0.4, 0.1, 0.5, 1))} tam={176} style={{ marginTop: 380 }} />
        <Texto t={p(f, 32.9, 33.7)} tam={62} peso={600} cor={C.escuro} style={{ marginTop: 14 }}>{d.comoChegarLocal}</Texto>
        <Texto t={p(f, 33.1, 33.9)} tam={46} cor={C.escuro} style={{ marginTop: 2, fontVariantNumeric: "lining-nums" }}>{d.comoChegarData}</Texto>
        {/* QR: sem escala, máscara ou textura — apenas opacidade na entrada, depois totalmente estático */}
        <div style={{ marginTop: 48, opacity: q, background: "#fff", padding: 20, boxShadow: `0 0 0 2px #b49464, 0 0 0 14px #f9f4ea, 0 0 0 15px #c9ad7a, 0 22px 50px rgba(80,55,30,.20)` }}><Img src={a("qr.png")} style={{ width: 500, height: 500, display: "block", imageRendering: "pixelated" }} /></div>
        <Texto t={p(f, 33.8, 34.7)} tam={46} italico style={{ marginTop: 56, lineHeight: 1.2 }}>{d.instrucaoQr.split("\n").map((l, i) => <div key={i}>{l}</div>)}</Texto>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Cena6Foto: React.FC<{ f: number }> = ({ f }) => {
  const u = interpolate(f, [S(37.5), S(42)], [0, 1], { easing: Easing.bezier(0.3, 0.1, 0.6, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" }); const foco = p(f, 37.6, 38.6);
  return (
    <AbsoluteFill style={{ filter: foco < 1 ? `blur(${mix(18, 0, foco)}px)` : undefined }}>
      <Foto25D f={f} u={1 - u} cx={0.47} largura={1800} topo={0} amp={1} />
      <LuzVazada f={f} o={1.3} />
      <AbsoluteFill style={{ background: "radial-gradient(95% 70% at 50% 42%, rgba(40,24,12,0) 55%, rgba(48,29,19,.50) 100%)" }} />
    </AbsoluteFill>
  );
};
const Cena6Fim: React.FC<{ f: number; d: PropsConvite }> = ({ f, d }) => {
  const z = interpolate(f, [S(40), S(45)], [1.0, 1.03]);
  return (
    <AbsoluteFill>
      <Papel f={f} zoom={1.02 * z} sombra={0.9} />
      <Moldura t={p(f, 40.7, 42.2, inout)} />
      <AbsoluteFill style={{ alignItems: "center", transform: `scale(${z})` }}>
        <Monograma f={f} ini={40.5} tam={400} dur={1.5} style={{ marginTop: 390 }} />
        <Escrita id="esperamos" meta={d.escrita.esperamos} t={p(f, 41.0, 42.4, Easing.bezier(0.4, 0.1, 0.5, 1))} tam={116} style={{ marginTop: 50 }} />
        <Fio t={p(f, 41.9, 42.6)} w={300} style={{ marginTop: 26 }} />
        <Texto t={p(f, 42.0, 42.7)} tam={52} italico style={{ marginTop: 34 }}>Com amor,</Texto>
        <div style={{ marginTop: 8 }}><Nomes f={f} ini={42.1} tam={132} meta={d.escrita} vel={0.62} /></div>
        <Texto t={p(f, 42.7, 43.4)} tam={54} esp={0.12} cor={C.escuro} style={{ marginTop: 26, fontVariantNumeric: "lining-nums" }}>{d.dataFinal}</Texto>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** preenchimento orgânico por papel: limiar animado sobre um mapa de fibras, com borda de luz e sombra */
const MascaraPapel: React.FC<{ t: number; id: string; children: React.ReactNode }> = ({ t, id, children }) => {
  if (t >= 1) return <>{children}</>; if (t <= 0) return null; const k = 15; const lim = mix(-0.16, 1.02, t);
  return (
    <AbsoluteFill style={{ filter: "drop-shadow(0 -10px 26px rgba(50,30,15,.35))" }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}><defs>
        <filter id={`f${id}`} colorInterpolationFilters="sRGB" x="0" y="0" width="1" height="1"><feColorMatrix values={`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  ${-k} 0 0 0 ${k * lim + 0.4}`} /></filter>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920" style={{ maskType: "alpha" }}><image href={a("mapa-papel.png")} width={1080} height={1920} filter={`url(#f${id})`} /></mask></defs></svg>
      <AbsoluteFill style={{ mask: `url(#m${id})`, WebkitMask: `url(#m${id})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** página que vira (dobradiça à esquerda), com curvatura sugerida por luz */
const PaginaVirando: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => {
  if (t <= 0) return <>{children}</>; if (t >= 1) return null;
  return (
    <AbsoluteFill style={{ perspective: 3200, perspectiveOrigin: "42% 50%" }}>
      <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(40,22,10,${0.42 * (1 - t)}), rgba(40,22,10,${0.10 * (1 - t)}) ${mix(100, 40, t)}%, rgba(40,22,10,0))` }} />
      <AbsoluteFill style={{ transformOrigin: "0% 50%", transform: `rotateY(${-104 * t}deg)`, backfaceVisibility: "hidden", boxShadow: "18px 0 60px rgba(30,15,5,.45)" }}>
        {children}
        <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(30,15,6,${0.45 * t}) 0%, rgba(255,240,215,${0.22 * Math.sin(Math.PI * t)}) 45%, rgba(30,15,6,${0.5 * t}) 100%)` }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const ConviteCasamento: React.FC<PropsConvite> = (d) => {
  const f = useCurrentFrame(); const s = f / 30; const quad = Easing.inOut(Easing.quad); const on = (x: number, y: number) => s >= x && s < y;
  const t45 = p(f, 31.6, 32.4, inout);
  return (
    <AbsoluteFill style={{ background: C.marfim, overflow: "hidden" }}>
      {on(0, 5.4) ? <Cena1 f={f} d={d} /> : null}
      {on(4.6, 11.6) ? <AbsoluteFill style={{ opacity: p(f, 4.6, 5.35, quad) }}><Cena2 f={f} d={d} /></AbsoluteFill> : null}
      {on(17.2, 22.4) ? <Foto3 f={f} d={d} /> : null}
      {on(14.1, 18.1) ? <AbsoluteFill style={{ opacity: 1 - p(f, 17.55, 18.05, quad) }}><Foto2 f={f} d={d} /></AbsoluteFill> : null}
      {on(10.8, 15.2) ? <PaginaVirando t={p(f, 14.15, 15.15, inout)}><AbsoluteFill style={{ opacity: p(f, 10.8, 11.5, quad) }}><Foto1 f={f} d={d} /></AbsoluteFill></PaginaVirando> : null}
      {on(20.6, 32.4) ? <MascaraPapel t={p(f, 20.6, 22.0, Easing.bezier(0.45, 0.05, 0.4, 1))} id="a"><AbsoluteFill style={{ filter: t45 > 0 ? `blur(${t45 * 12}px)` : undefined, transform: `scale(${1 + t45 * 0.05})` }}><Cena4 f={f} d={d} /></AbsoluteFill></MascaraPapel> : null}
      {on(31.6, 38.6) ? <AbsoluteFill style={{ opacity: t45 }}><Cena5 f={f} d={d} /></AbsoluteFill> : null}
      {on(37.6, 42) ? <AbsoluteFill style={{ opacity: p(f, 37.6, 38.4, quad) }}><Cena6Foto f={f} /></AbsoluteFill> : null}
      {on(40, 45.1) ? <AbsoluteFill style={{ opacity: p(f, 40.0, 41.2, Easing.inOut(Easing.cubic)) }}><Cena6Fim f={f} d={d} /></AbsoluteFill> : null}
      <Grao f={f} />
      <AbsoluteFill style={{ background: "#1d120b", opacity: Math.max(1 - p(f, 0, 0.7, Easing.out(Easing.quad)), p(f, 44.0, 44.95, Easing.inOut(Easing.quad))) }} />
      <Sequence><Audio src={a("trilha.wav")} /></Sequence>
    </AbsoluteFill>
  );
};
