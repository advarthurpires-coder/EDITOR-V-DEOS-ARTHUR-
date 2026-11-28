import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Carteira de Trabalho (CTPS) desenhada em CSS 3D, no layout da carteira física:
 * capa azul fosca, textos prateados ("REPÚBLICA FEDERATIVA DO BRASIL / MINISTÉRIO DO TRABALHO E EMPREGO",
 * "CARTEIRA DE TRABALHO E PREVIDÊNCIA SOCIAL"), brasão em relevo (traço próprio, simplificado),
 * espessura de páginas, reflexo de luz e, opcionalmente, cédulas estilizadas de R$ 100 saindo de dentro.
 * As cédulas são ilustrações (sem reprodução fiel de papel-moeda).
 */
export type PropsCarteira = {
  largura?: number;
  rotacao?: { x: number; y: number; z: number };
  brilhoInicio?: number;
  brilhoDuracao?: number;
  flutuar?: boolean;
  corCapa?: [string, string, string];
  notas?: number; // quantidade de cédulas (0 = sem dinheiro)
  notasInicio?: number; // frame em que as cédulas sobem
};

const PRATA = "linear-gradient(100deg,#9aa6c4 0%,#e9eef8 38%,#b4bfd8 58%,#f2f5fb 74%,#9ca8c6 100%)";
const LINHA_BRASAO = "rgba(176,192,226,.62)";

/** Brasão em traço monocromático (relevo), desenhado para o estúdio. */
export const BrasaoRelevo: React.FC<{ tamanho: number; cor?: string }> = ({ tamanho, cor = LINHA_BRASAO }) => {
  const c = 100;
  const estrela = (cx: number, cy: number, r: number, ri: number, rot = -90) => {
    const p: string[] = [];
    for (let i = 0; i < 10; i++) {
      const a = ((rot + i * 36) * Math.PI) / 180;
      const rr = i % 2 === 0 ? r : ri;
      p.push(`${(cx + Math.cos(a) * rr).toFixed(2)},${(cy + Math.sin(a) * rr).toFixed(2)}`);
    }
    return p.join(" ");
  };
  const raios = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const r1 = 34;
    const r2 = i % 2 === 0 ? 80 : 70;
    const l = 0.03;
    return `M${c + Math.cos(a - l) * r1},${c - 8 + Math.sin(a - l) * r1} L${c + Math.cos(a) * r2},${c - 8 + Math.sin(a) * r2} L${c + Math.cos(a + l) * r1},${c - 8 + Math.sin(a + l) * r1}`;
  });
  const anel = Array.from({ length: 27 }, (_, i) => {
    const a = (i / 27) * Math.PI * 2 - Math.PI / 2;
    return { x: c + Math.cos(a) * 25, y: c - 8 + Math.sin(a) * 25 };
  });
  const cruzeiro = [
    [c, c - 24],
    [c, c + 4],
    [c - 9, c - 10],
    [c + 9, c - 11],
    [c + 4, c - 3],
  ];
  const folhas = (lado: 1 | -1) =>
    Array.from({ length: 9 }, (_, i) => {
      const t = i / 8;
      const ang = Math.PI * (0.62 + 0.5 * t);
      const x = c + lado * Math.cos(ang) * -78;
      const y = c + 6 + Math.sin(ang) * 70 - 18;
      const rot = lado * (60 - t * 120);
      return <ellipse key={`${lado}${i}`} cx={x} cy={y} rx={9} ry={4} transform={`rotate(${rot} ${x} ${y})`} fill="none" stroke={cor} strokeWidth={1.3} />;
    });
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 200 200">
      <g fill="none" stroke={cor} strokeLinejoin="round">
        {/* ramos (café e fumo) */}
        <path d={`M${c - 30},${c + 66} C${c - 92},${c + 40} ${c - 92},${c - 40} ${c - 58},${c - 70}`} strokeWidth={1.6} />
        <path d={`M${c + 30},${c + 66} C${c + 92},${c + 40} ${c + 92},${c - 40} ${c + 58},${c - 70}`} strokeWidth={1.6} />
        {folhas(-1)}
        {folhas(1)}
        {/* raios */}
        {raios.map((d, i) => (
          <path key={i} d={d} strokeWidth={0.9} />
        ))}
        {/* espada */}
        <path d={`M${c},${c - 92} L${c},${c + 80}`} strokeWidth={2.2} />
        <path d={`M${c - 12},${c + 62} L${c + 12},${c + 62}`} strokeWidth={2.4} />
        <circle cx={c} cy={c + 84} r={3.5} strokeWidth={1.6} />
        {/* estrela dupla */}
        <polygon points={estrela(c, c - 8, 66, 27)} strokeWidth={2.4} style={{ fill: "rgba(28,52,128,.92)" }} />
        <polygon points={estrela(c, c - 8, 57, 23.5)} strokeWidth={1.2} />
        {/* círculo central com 27 estrelas e o Cruzeiro do Sul */}
        <circle cx={c} cy={c - 8} r={31} strokeWidth={2} style={{ fill: "rgba(24,44,112,.95)" }} />
        <circle cx={c} cy={c - 8} r={21} strokeWidth={1.1} />
        {anel.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={1.25} fill={cor} stroke="none" />
        ))}
        {cruzeiro.map(([x, y], i) => (
          <polygon key={i} points={estrela(x, y, 2.8, 1.2)} fill={cor} stroke="none" />
        ))}
        {/* faixa com legenda */}
        <path d={`M${c - 84},${c + 64} Q${c},${c + 96} ${c + 84},${c + 64} L${c + 78},${c + 80} Q${c},${c + 110} ${c - 78},${c + 80} Z`} strokeWidth={1.5} style={{ fill: "rgba(24,44,112,.95)" }} />
        <path id="faixaTexto" d={`M${c - 72},${c + 75} Q${c},${c + 102} ${c + 72},${c + 75}`} stroke="none" />
      </g>
      <text fill={cor} fontSize={7.2} fontFamily="Inter, Arial, sans-serif" fontWeight={700} letterSpacing={0.6}>
        <textPath href="#faixaTexto" startOffset="50%" textAnchor="middle">
          REPÚBLICA FEDERATIVA DO BRASIL
        </textPath>
      </text>
    </svg>
  );
};

/**
 * Cédula de R$ 100 (2ª família, verso) em ilustração vetorial: tons azul-turquesa, "100" grande vazado,
 * garoupa ao centro, guilhoché, microletras nas bordas, faixa de segurança e área clara da marca-d'água.
 * Desenhada na horizontal (440×200) e exibida na vertical, como no maço saindo da carteira.
 * É uma ilustração para o vídeo, não uma reprodução utilizável de papel-moeda.
 */
export const NotaCem: React.FC<{ largura: number; semente?: number }> = ({ largura, semente = 0 }) => {
  const altura = largura * 2.2;
  const id = `n100_${semente}`;
  // guilhoché: famílias de senoides cruzadas
  const guilloche = (amp: number, per: number, fase: number, y0: number, passo: number, n: number) =>
    Array.from({ length: n }, (_, i) => {
      const y = y0 + i * passo;
      let d = `M0,${y}`;
      for (let x = 0; x <= 440; x += 6) d += ` L${x},${(y + Math.sin((x + fase + i * 9) / per) * amp).toFixed(1)}`;
      return d;
    });
  const rosa = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI;
    return `M${80 + Math.cos(a) * 46},${140 + Math.sin(a) * 46} L${80 - Math.cos(a) * 46},${140 - Math.sin(a) * 46}`;
  });
  const micro = "REPÚBLICA FEDERATIVA DO BRASIL • ".repeat(6);
  const escamas = Array.from({ length: 22 }, (_, i) => ({ x: 205 + (i % 11) * 9 + (Math.floor(i / 11) % 2) * 4, y: 96 + Math.floor(i / 11) * 12 }));
  return (
    <svg width={largura} height={altura} viewBox="0 0 200 440" style={{ display: "block", filter: "drop-shadow(0 6px 10px rgba(0,0,0,.4))" }}>
      <defs>
        <linearGradient id={`${id}base`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#d8efeb" />
          <stop offset="0.3" stopColor="#b5ddd9" />
          <stop offset="0.62" stopColor="#7fbfcb" />
          <stop offset="1" stopColor="#bfe2dd" />
        </linearGradient>
        <linearGradient id={`${id}peixe`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f88a5" />
          <stop offset="1" stopColor="#245e7c" />
        </linearGradient>
        <radialGradient id={`${id}agua`} cx="0.55" cy="0.5" r="0.5">
          <stop offset="0" stopColor="rgba(64,140,168,.55)" />
          <stop offset="1" stopColor="rgba(64,140,168,0)" />
        </radialGradient>
        <linearGradient id={`${id}holo`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9f3f6" />
          <stop offset="0.5" stopColor="#a9c6d3" />
          <stop offset="1" stopColor="#f4fbfd" />
        </linearGradient>
        <filter id={`${id}papel`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={semente + 3} />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.18" />
          </feComponentTransfer>
        </filter>
      </defs>
      <g transform="translate(200 0) rotate(90)">
        <rect x="0" y="0" width="440" height="200" rx="5" fill={`url(#${id}base)`} />
        {/* guilhoché */}
        <g fill="none" stroke="rgba(30,104,120,.28)" strokeWidth={0.55}>
          {guilloche(5, 11, semente * 17, 6, 7, 28).map((d, i) => (
            <path key={`a${i}`} d={d} />
          ))}
        </g>
        <g fill="none" stroke="rgba(255,255,255,.35)" strokeWidth={0.5}>
          {guilloche(7, 17, 40 + semente * 5, 10, 11, 18).map((d, i) => (
            <path key={`b${i}`} d={d} />
          ))}
        </g>
        {/* roseta atrás do valor */}
        <g stroke="rgba(30,104,120,.25)" strokeWidth={0.5}>
          {rosa.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <circle cx="80" cy="140" r="46" fill="none" stroke="rgba(30,104,120,.35)" strokeWidth={1} />
        {/* água e garoupa */}
        <ellipse cx="265" cy="112" rx="120" ry="78" fill={`url(#${id}agua)`} />
        <g transform="translate(0 4)">
          <path d="M178,108 C192,78 236,64 280,70 C304,73 320,84 330,96 L354,74 C358,92 358,120 354,138 L330,118 C318,132 298,142 270,144 C230,148 192,136 178,108 Z" fill={`url(#${id}peixe)`} stroke="#1d4e68" strokeWidth={1.2} />
          <path d="M212,74 L220,58 L230,70 L240,55 L250,68 L262,54 L272,68 L284,58 L292,74" fill="#2f7392" stroke="#1d4e68" strokeWidth={1} />
          <path d="M238,140 L246,156 L258,142 M270,143 L280,156 L288,138" fill="#2f7392" stroke="#1d4e68" strokeWidth={1} />
          <path d="M226,110 C236,118 246,118 254,112" fill="none" stroke="#9fd0dc" strokeWidth={1.2} />
          {escamas.map((e, i) => (
            <circle key={i} cx={e.x} cy={e.y} r={2.4} fill="rgba(200,232,240,.55)" />
          ))}
          <circle cx="196" cy="100" r="5" fill="#e8f6fa" stroke="#1d4e68" strokeWidth={1} />
          <circle cx="197" cy="100" r="2.2" fill="#123447" />
          <path d="M180,112 C186,116 192,116 198,114" fill="none" stroke="#123447" strokeWidth={1.4} />
        </g>
        {/* algas/coral */}
        <g fill="none" stroke="rgba(36,94,124,.55)" strokeWidth={1.4}>
          <path d="M160,200 C156,180 168,170 160,150" />
          <path d="M172,200 C176,182 164,176 172,160" />
          <path d="M350,200 C346,178 360,170 352,150" />
          <path d="M364,200 C368,184 356,176 366,164" />
        </g>
        {/* faixa holográfica */}
        <rect x="140" y="0" width="12" height="200" fill={`url(#${id}holo)`} opacity={0.75} />
        {Array.from({ length: 10 }, (_, i) => (
          <text key={i} x="146" y={14 + i * 20} fontSize="6" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fill="rgba(40,96,120,.7)" textAnchor="middle">
            100
          </text>
        ))}
        {/* área clara da marca-d'água */}
        <ellipse cx="398" cy="128" rx="32" ry="44" fill="rgba(240,250,248,.75)" />
        <ellipse cx="398" cy="128" rx="20" ry="28" fill="none" stroke="rgba(30,104,120,.18)" strokeWidth={6} />
        {/* valor grande vazado, no canto superior esquerdo */}
        <text x="12" y="184" fontFamily="Inter, Arial, sans-serif" fontWeight={900} fontSize={78} letterSpacing={-3} fill="#2f7f93" stroke="#e6f6f3" strokeWidth={3} paintOrder="stroke">
          100
        </text>
        <text x="12" y="184" fontFamily="Inter, Arial, sans-serif" fontWeight={900} fontSize={78} letterSpacing={-3} fill="none" stroke="rgba(18,70,90,.5)" strokeWidth={0.8}>
          100
        </text>
        {/* valor pequeno e textos */}
        <text x="426" y="44" fontFamily="Inter, Arial, sans-serif" fontWeight={900} fontSize={30} fill="#2f7f93" textAnchor="end">
          100
        </text>
        <text x="18" y="26" fontFamily="Inter, Arial, sans-serif" fontWeight={700} fontSize={9} letterSpacing={1.2} fill="rgba(24,80,100,.85)">
          REPÚBLICA FEDERATIVA DO BRASIL
        </text>
        <text x="390" y="60" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={10} letterSpacing={2} fill="rgba(24,80,100,.85)" textAnchor="middle">
          REAIS
        </text>
        {/* microletras nas bordas */}
        <text x="6" y="7" fontSize="4.2" fontFamily="Inter, Arial, sans-serif" fontWeight={600} fill="rgba(24,80,100,.6)">{micro}</text>
        <text x="6" y="197" fontSize="4.2" fontFamily="Inter, Arial, sans-serif" fontWeight={600} fill="rgba(24,80,100,.6)">{micro}</text>
        <rect x="3" y="10" width="434" height="180" rx="3" fill="none" stroke="rgba(30,104,120,.4)" strokeWidth={0.8} />
        {/* textura de papel */}
        <rect x="0" y="0" width="440" height="200" rx="5" filter={`url(#${id}papel)`} />
      </g>
    </svg>
  );
};

export const CarteiraTrabalho: React.FC<PropsCarteira> = ({
  largura = 560,
  rotacao = { x: 14, y: -22, z: -8 },
  brilhoInicio = 20,
  brilhoDuracao = 40,
  flutuar = true,
  corCapa = ["#3457b4", "#26449a", "#1a3278"],
  notas = 4,
  notasInicio = 36,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const W = largura;
  const H = W * 1.36;
  const esp = W * 0.045;
  const f = flutuar ? frame : 0;
  const rx = rotacao.x + Math.sin(f / 38) * 2;
  const ry = rotacao.y + Math.sin(f / 52) * 3.5;
  const rz = rotacao.z + Math.cos(f / 47) * 1.1;
  const ty = flutuar ? Math.sin(f / 30) * 9 : 0;
  const brilho = interpolate(frame, [brilhoInicio, brilhoInicio + brilhoDuracao], [-60, 160], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const raio = `${W * 0.025}px ${W * 0.04}px ${W * 0.04}px ${W * 0.025}px`;
  const prata: React.CSSProperties = {
    background: PRATA,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
    fontFamily: "Inter, 'Helvetica Neue', Arial, sans-serif",
    fontWeight: 600,
    textAlign: "center",
    position: "absolute",
    left: 0,
    right: 0,
    paddingLeft: W * 0.03,
    whiteSpace: "nowrap",
    transform: "scaleX(0.88)",
    transformOrigin: "55% 50%",
  };
  const posNotas = [
    { x: 0.04, r: -9 },
    { x: 0.22, r: -3.5 },
    { x: 0.4, r: 2 },
    { x: 0.56, r: 7.5 },
  ].slice(0, notas);
  const nw = W * 0.4;

  return (
    <div style={{ width: W, height: H, perspective: 2200, position: "relative" }}>
      {/* sombra projetada */}
      <div style={{ position: "absolute", left: "8%", top: "16%", width: "92%", height: "90%", background: "rgba(0,0,0,.62)", filter: `blur(${W * 0.085}px)`, transform: `translate(${W * 0.06}px, ${W * 0.1 + ty}px) rotate(${rz}deg)`, borderRadius: W * 0.07 }} />
      <div style={{ width: "100%", height: "100%", position: "relative", transformStyle: "preserve-3d", transform: `translateY(${ty}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)` }}>
        {/* contracapa */}
        <div style={{ position: "absolute", inset: 0, borderRadius: raio, background: corCapa[2], transform: `translateZ(${-esp / 2}px)` }} />
        {/* cédulas entre a contracapa e a capa */}
        {posNotas.map((n, i) => {
          const s = spring({ frame: frame - notasInicio - i * 3, fps, config: { damping: 14, stiffness: 120 } });
          const sobe = interpolate(s, [0, 1], [W * 0.5, 0]);
          return (
            <div key={i} style={{ position: "absolute", left: W * n.x, top: -W * 0.42, transform: `translateZ(${-esp / 2 + 2 + i * 1.6}px) translateY(${sobe}px) rotate(${n.r}deg)`, transformOrigin: "50% 100%" }}>
              <NotaCem largura={nw} semente={i} />
            </div>
          );
        })}
        {/* páginas (borda direita) */}
        <div style={{ position: "absolute", top: W * 0.02, right: -esp / 2 + 2, width: esp, height: H - W * 0.04, transform: "rotateY(90deg)", background: "repeating-linear-gradient(90deg,#f1ece0 0px,#f1ece0 2px,#d6cfbd 2px,#d6cfbd 3px)", borderRadius: 4 }} />
        {/* páginas (borda inferior) */}
        <div style={{ position: "absolute", left: W * 0.025, bottom: -esp / 2 + 2, width: W - W * 0.055, height: esp, transform: "rotateX(90deg)", background: "repeating-linear-gradient(0deg,#f1ece0 0px,#f1ece0 2px,#d2cab6 2px,#d2cab6 3px)" }} />
        {/* capa */}
        <div style={{ position: "absolute", inset: 0, transform: `translateZ(${esp / 2}px)`, borderRadius: raio, overflow: "hidden", background: `linear-gradient(160deg, ${corCapa[0]} 0%, ${corCapa[1]} 50%, ${corCapa[2]} 100%)`, boxShadow: `inset 0 0 ${W * 0.07}px rgba(0,0,0,.4), inset ${W * 0.015}px 0 ${W * 0.02}px rgba(255,255,255,.07)` }}>
          {/* textura de vinil fosco */}
          <svg style={{ position: "absolute", inset: 0, opacity: 0.28, mixBlendMode: "multiply" }} width="100%" height="100%">
            <filter id="texturaCapa">
              <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves={3} seed={11} />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#texturaCapa)" />
          </svg>
          {/* vinco da lombada */}
          <div style={{ position: "absolute", left: W * 0.035, top: 0, bottom: 0, width: W * 0.005, background: "rgba(0,0,0,.25)", boxShadow: "1px 0 0 rgba(255,255,255,.1)" }} />
          <div style={{ ...prata, top: H * 0.105, fontSize: W * 0.05, letterSpacing: W * 0.0008 }}>REPÚBLICA FEDERATIVA DO BRASIL</div>
          <div style={{ ...prata, top: H * 0.152, fontSize: W * 0.045, letterSpacing: W * 0.0005 }}>MINISTÉRIO DO TRABALHO E EMPREGO</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.265, display: "flex", justifyContent: "center", paddingLeft: W * 0.03 }}>
            <BrasaoRelevo tamanho={W * 0.5} />
          </div>
          <div style={{ ...prata, top: H * 0.7, fontSize: W * 0.074, letterSpacing: 0 }}>CARTEIRA DE TRABALHO</div>
          <div style={{ ...prata, top: H * 0.772, fontSize: W * 0.064 }}>E</div>
          <div style={{ ...prata, top: H * 0.838, fontSize: W * 0.074, letterSpacing: 0 }}>PREVIDÊNCIA SOCIAL</div>
          {/* reflexo de luz */}
          <div style={{ position: "absolute", top: "-50%", left: `${brilho}%`, width: "36%", height: "200%", transform: "rotate(22deg)", background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.24) 50%, rgba(255,255,255,0) 100%)", mixBlendMode: "screen" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(200deg, rgba(255,255,255,.14) 0%, rgba(255,255,255,0) 38%)" }} />
        </div>
      </div>
    </div>
  );
};
