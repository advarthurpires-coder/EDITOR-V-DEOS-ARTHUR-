import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * Selo-medalha dourado (estilo roseta premiada): borda serrilhada, anel com texto circular,
 * disco central marinho com número serifado + ordinal, fitas inferiores e brilho que atravessa.
 * Ex.: <SeloMedalha numero="13" ordinal rotulo="SALÁRIO" textoCircular="★ 13º SALÁRIO ★ 2026 " />
 */
export type PropsSeloMedalha = {
  tamanho?: number;
  numero: string;
  ordinal?: boolean;
  rotulo: string;
  textoCircular?: string;
  variante?: "roseta" | "discreta"; // discreta: só disco marinho com aros finos dourados
  fitas?: boolean;
  brilhoInicio?: number;
  corBase?: string; // marinho do disco central/fitas
};

export const SeloMedalha: React.FC<PropsSeloMedalha> = ({
  tamanho = 260,
  numero,
  ordinal = false,
  rotulo,
  textoCircular = "",
  variante = "roseta",
  fitas = true,
  brilhoInicio = 0,
  corBase = "#0b1640",
}) => {
  const frame = useCurrentFrame();
  const id = "selo" + numero + variante;
  const roseta = variante === "roseta";
  const cx = 150;
  const cy = 140;
  const dentes = 36;
  const serrilha = Array.from({ length: dentes * 2 }, (_, i) => {
    const a = (i / (dentes * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? 124 : 114;
    return `${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`;
  }).join(" ");
  const brilho = interpolate(frame, [brilhoInicio, brilhoInicio + 26], [-120, 320], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rTexto = 85;
  const voltas = Math.PI * 2 * rTexto;
  const estrela = (x: number, y: number, r: number) =>
    Array.from({ length: 10 }, (_, i) => {
      const a = (-90 + i * 36) * (Math.PI / 180);
      const rr = i % 2 === 0 ? r : r * 0.42;
      return `${(x + Math.cos(a) * rr).toFixed(2)},${(y + Math.sin(a) * rr).toFixed(2)}`;
    }).join(" ");

  return (
    <svg width={tamanho} height={(tamanho * 340) / 300} viewBox="0 0 300 340" style={{ overflow: "visible", filter: "drop-shadow(0 22px 34px rgba(0,0,0,.6))" }}>
      <defs>
        <linearGradient id={`${id}ouro`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbeac0" />
          <stop offset="0.35" stopColor="#d8b46e" />
          <stop offset="0.65" stopColor="#b08440" />
          <stop offset="1" stopColor="#f0d394" />
        </linearGradient>
        <linearGradient id={`${id}ouroEsc`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a6a35" />
          <stop offset="0.5" stopColor="#c9a061" />
          <stop offset="1" stopColor="#7a5c2c" />
        </linearGradient>
        <linearGradient id={`${id}texto`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1cc" />
          <stop offset="0.5" stopColor="#e3c27f" />
          <stop offset="1" stopColor="#b88c46" />
        </linearGradient>
        <radialGradient id={`${id}disco`} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#1c2f6e" />
          <stop offset="1" stopColor={corBase} />
        </radialGradient>
        <radialGradient id={`${id}gloss`} cx="0.32" cy="0.25" r="0.6">
          <stop offset="0" stopColor="rgba(255,255,255,.45)" />
          <stop offset="1" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <clipPath id={`${id}clip`}>
          <circle cx={cx} cy={cy} r={roseta ? 124 : 84} />
        </clipPath>
        <path id={`${id}circ`} d={`M${cx - rTexto},${cy} a${rTexto},${rTexto} 0 1,1 ${rTexto * 2},0 a${rTexto},${rTexto} 0 1,1 ${-rTexto * 2},0`} />
      </defs>

      {/* fitas */}
      {roseta && fitas && (
        <g>
          <path d={`M${cx - 52},${cy + 70} L${cx - 92},${cy + 196} L${cx - 66},${cy + 180} L${cx - 50},${cy + 206} L${cx - 14},${cy + 92} Z`} fill={corBase} stroke={`url(#${id}ouroEsc)`} strokeWidth={3} />
          <path d={`M${cx + 52},${cy + 70} L${cx + 92},${cy + 196} L${cx + 66},${cy + 180} L${cx + 50},${cy + 206} L${cx + 14},${cy + 92} Z`} fill={corBase} stroke={`url(#${id}ouroEsc)`} strokeWidth={3} />
          <path d={`M${cx - 44},${cy + 96} L${cx - 72},${cy + 184}`} stroke="rgba(201,160,97,.5)" strokeWidth={1.5} />
          <path d={`M${cx + 44},${cy + 96} L${cx + 72},${cy + 184}`} stroke="rgba(201,160,97,.5)" strokeWidth={1.5} />
        </g>
      )}

      {roseta ? (
        <>
      {/* roseta serrilhada */}
      <polygon points={serrilha} fill={`url(#${id}ouro)`} stroke="#8a6a35" strokeWidth={1.2} />
      <circle cx={cx} cy={cy} r={108} fill={`url(#${id}ouroEsc)`} />
      <circle cx={cx} cy={cy} r={104} fill={`url(#${id}ouro)`} />
      <circle cx={cx} cy={cy} r={103} fill="none" stroke="rgba(122,92,44,.8)" strokeWidth={1} />
      {/* serrilhado fino (moeda) */}
      <circle cx={cx} cy={cy} r={99} fill="none" stroke="rgba(122,92,44,.55)" strokeWidth={4} strokeDasharray="1.2 2.4" />

      {/* texto circular */}
      <text fontFamily="Montserrat, Inter, sans-serif" fontWeight={800} fontSize={15} fill={corBase} letterSpacing={2}>
        <textPath href={`#${id}circ`} textLength={voltas - 6} lengthAdjust="spacing">
          {textoCircular}
          {textoCircular}
        </textPath>
      </text>

        </>
      ) : (
        <>
          <circle cx={cx} cy={cy} r={84} fill={`url(#${id}disco)`} />
          <circle cx={cx} cy={cy} r={82} fill="none" stroke={`url(#${id}ouro)`} strokeWidth={3} />
          <circle cx={cx} cy={cy} r={75} fill="none" stroke="rgba(227,194,127,.55)" strokeWidth={1} />
        </>
      )}
      {/* disco central */}
      {roseta && (
        <>
          <circle cx={cx} cy={cy} r={70} fill={`url(#${id}ouroEsc)`} />
          <circle cx={cx} cy={cy} r={66} fill={`url(#${id}disco)`} />
          <circle cx={cx} cy={cy} r={60} fill="none" stroke="rgba(227,194,127,.75)" strokeWidth={1.2} />
          <circle cx={cx} cy={cy} r={57} fill="none" stroke="rgba(227,194,127,.35)" strokeWidth={0.8} strokeDasharray="2 3" />
        </>
      )}

      {/* número + ordinal */}
      <text x={cx - (ordinal ? 8 : 0)} y={cy + 20} textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontWeight={700} fontSize={62} fill={`url(#${id}texto)`}>
        {numero}
      </text>
      {ordinal && (
        <g>
          <text x={cx + 34} y={cy - 6} textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontWeight={700} fontSize={24} fill={`url(#${id}texto)`}>
            o
          </text>
          <rect x={cx + 27} y={cy - 1} width={14} height={2.4} rx={1} fill={`url(#${id}texto)`} />
        </g>
      )}
      <text x={cx} y={cy + 42} textAnchor="middle" fontFamily="Montserrat, Inter, sans-serif" fontWeight={800} fontSize={13} letterSpacing={3.5} fill={`url(#${id}texto)`}>
        {rotulo}
      </text>
      <polygon points={estrela(cx - 20, cy - 42, 3.2)} fill="#e3c27f" />
      <polygon points={estrela(cx, cy - 46, 4.6)} fill="#e3c27f" />
      <polygon points={estrela(cx + 20, cy - 42, 3.2)} fill="#e3c27f" />

      {/* brilho e gloss */}
      <g clipPath={`url(#${id}clip)`}>
        <circle cx={cx} cy={cy} r={124} fill={`url(#${id}gloss)`} opacity={roseta ? 1 : 0.35} />
        <rect x={brilho} y={-40} width={46} height={380} fill="rgba(255,255,255,.4)" transform={`rotate(24 ${cx} ${cy})`} style={{ mixBlendMode: "screen" }} />
      </g>
    </svg>
  );
};
