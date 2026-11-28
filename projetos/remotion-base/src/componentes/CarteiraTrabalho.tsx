import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * Carteira de Trabalho (CTPS) desenhada em CSS 3D — sem foto de banco de imagens.
 * Capa azul com textura, letras em dourado-folha, emblema estilizado (não reproduz o brasão oficial),
 * lombada/páginas com espessura real, reflexo de luz animado e sombra.
 *
 * Props: largura (px), rotacao {x,y,z} em graus, brilhoInicio (frame em que o reflexo passa), flutuar.
 */
export type PropsCarteira = {
  largura?: number;
  rotacao?: { x: number; y: number; z: number };
  brilhoInicio?: number;
  brilhoDuracao?: number;
  flutuar?: boolean;
  corCapa?: [string, string, string];
};

const Emblema: React.FC<{ tamanho: number }> = ({ tamanho }) => {
  const estrelas = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + Math.cos(a) * 38, y: 50 + Math.sin(a) * 38 };
  });
  const estrela = (cx: number, cy: number, r: number) => {
    const p: string[] = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const rr = i % 2 === 0 ? r : r * 0.42;
      p.push(`${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`);
    }
    return p.join(" ");
  };
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 100 100">
      <defs>
        <linearGradient id="ouroEmblema" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dca4" />
          <stop offset="0.5" stopColor="#c9a061" />
          <stop offset="1" stopColor="#8a6a35" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="none" stroke="url(#ouroEmblema)" strokeWidth="1.6" opacity="0.9" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="url(#ouroEmblema)" strokeWidth="1.2" opacity="0.8" />
      {estrelas.map((e, i) => (
        <polygon key={i} points={estrela(e.x, e.y, 2.6)} fill="url(#ouroEmblema)" />
      ))}
      <polygon points={estrela(50, 50, 26)} fill="none" stroke="url(#ouroEmblema)" strokeWidth="2" />
      <polygon points={estrela(50, 50, 17)} fill="url(#ouroEmblema)" opacity="0.55" />
      <circle cx="50" cy="50" r="7" fill="none" stroke="url(#ouroEmblema)" strokeWidth="1.4" />
    </svg>
  );
};

export const CarteiraTrabalho: React.FC<PropsCarteira> = ({
  largura = 560,
  rotacao = { x: 14, y: -26, z: -9 },
  brilhoInicio = 20,
  brilhoDuracao = 40,
  flutuar = true,
  corCapa = ["#2f5fcf", "#1b3f9c", "#0f2668"],
}) => {
  const frame = useCurrentFrame();
  const altura = largura * 1.39;
  const espessura = largura * 0.045;
  const f = flutuar ? frame : 0;
  const rx = rotacao.x + Math.sin(f / 38) * 2.2;
  const ry = rotacao.y + Math.sin(f / 52) * 4;
  const rz = rotacao.z + Math.cos(f / 47) * 1.2;
  const ty = flutuar ? Math.sin(f / 30) * 10 : 0;
  // reflexo diagonal atravessando a capa
  const brilho = interpolate(frame, [brilhoInicio, brilhoInicio + brilhoDuracao], [-60, 160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ouroTexto: React.CSSProperties = {
    background: "linear-gradient(100deg,#8a6a35 0%,#f6e2ad 35%,#c9a061 55%,#fbe9bd 70%,#9c7a40 100%)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
    fontFamily: "'Playfair Display', Georgia, serif",
    fontWeight: 700,
    letterSpacing: largura * 0.004,
    textAlign: "center",
    textShadow: "0 1px 0 rgba(0,0,0,.15)",
  };
  const u = largura / 560; // unidade relativa

  return (
    <div style={{ width: largura, height: altura, perspective: 2200, position: "relative" }}>
      {/* sombra projetada */}
      <div
        style={{
          position: "absolute",
          left: "8%",
          top: "18%",
          width: "92%",
          height: "90%",
          background: "rgba(0,0,0,.65)",
          filter: `blur(${48 * u}px)`,
          transform: `translate(${34 * u}px, ${60 * u + ty}px) rotate(${rz}deg)`,
          borderRadius: 40 * u,
        }}
      />
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
          transform: `translateY(${ty}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
        }}
      >
        {/* contracapa */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: `${14 * u}px ${30 * u}px ${30 * u}px ${14 * u}px`,
            background: corCapa[2],
            transform: `translateZ(${-espessura / 2}px)`,
          }}
        />
        {/* páginas (borda direita) */}
        <div
          style={{
            position: "absolute",
            top: 10 * u,
            right: -espessura / 2 + 2,
            width: espessura,
            height: altura - 20 * u,
            transform: `rotateY(90deg)`,
            transformOrigin: "center",
            background:
              "repeating-linear-gradient(90deg,#f4efe3 0px,#f4efe3 2px,#d9d2c0 2px,#d9d2c0 3px)",
            borderRadius: 4,
          }}
        />
        {/* páginas (borda inferior) */}
        <div
          style={{
            position: "absolute",
            left: 14 * u,
            bottom: -espessura / 2 + 2,
            width: largura - 30 * u,
            height: espessura,
            transform: `rotateX(90deg)`,
            background:
              "repeating-linear-gradient(0deg,#f4efe3 0px,#f4efe3 2px,#d4ccb8 2px,#d4ccb8 3px)",
          }}
        />
        {/* capa */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateZ(${espessura / 2}px)`,
            borderRadius: `${14 * u}px ${30 * u}px ${30 * u}px ${14 * u}px`,
            overflow: "hidden",
            background: `linear-gradient(145deg, ${corCapa[0]} 0%, ${corCapa[1]} 48%, ${corCapa[2]} 100%)`,
            boxShadow: `inset 0 0 ${40 * u}px rgba(0,0,0,.45), inset ${10 * u}px 0 ${14 * u}px rgba(255,255,255,.08)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* textura de vinil */}
          <svg style={{ position: "absolute", inset: 0, opacity: 0.35, mixBlendMode: "multiply" }} width="100%" height="100%">
            <filter id="texturaCapa">
              <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves={3} seed={7} />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#texturaCapa)" />
          </svg>
          {/* vinco da lombada */}
          <div style={{ position: "absolute", left: 22 * u, top: 0, bottom: 0, width: 3 * u, background: "rgba(0,0,0,.28)", boxShadow: "1px 0 0 rgba(255,255,255,.12)" }} />
          {/* moldura em baixo-relevo */}
          <div
            style={{
              position: "absolute",
              inset: `${26 * u}px ${26 * u}px ${26 * u}px ${42 * u}px`,
              border: `${1.5 * u}px solid rgba(214,180,110,.45)`,
              borderRadius: 10 * u,
            }}
          />
          <div style={{ ...ouroTexto, marginTop: 64 * u, fontSize: 19 * u, fontFamily: "Montserrat, Inter, sans-serif", fontWeight: 600, letterSpacing: 5 * u, paddingLeft: 16 * u }}>
            REPÚBLICA FEDERATIVA DO BRASIL
          </div>
          <div style={{ marginTop: 38 * u, paddingLeft: 16 * u }}>
            <Emblema tamanho={190 * u} />
          </div>
          <div style={{ ...ouroTexto, marginTop: 46 * u, fontSize: 50 * u, lineHeight: 1.12, paddingLeft: 16 * u }}>
            CARTEIRA
            <br />
            DE TRABALHO
          </div>
          <div style={{ ...ouroTexto, marginTop: 18 * u, fontSize: 25 * u, lineHeight: 1.3, letterSpacing: 4 * u, paddingLeft: 16 * u }}>
            E PREVIDÊNCIA SOCIAL
          </div>
          {/* reflexo de luz */}
          <div
            style={{
              position: "absolute",
              top: "-50%",
              left: `${brilho}%`,
              width: "38%",
              height: "200%",
              transform: "rotate(22deg)",
              background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.28) 50%, rgba(255,255,255,0) 100%)",
              mixBlendMode: "screen",
            }}
          />
          {/* luz de recorte (rim light) */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(200deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,0) 35%)" }} />
        </div>
      </div>
    </div>
  );
};
