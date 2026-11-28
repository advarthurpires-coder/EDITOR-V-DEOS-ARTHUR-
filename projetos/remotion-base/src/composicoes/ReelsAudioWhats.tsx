import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { InformativoFoto, PropsInformativoFoto, informativoFotoPadrao, Tempos } from "./InformativoFoto";
import { BalaoAudioWhats } from "../componentes/BalaoAudioWhats";

/**
 * Informativo realista + "áudio de WhatsApp" (humor): a foto e as datas do InformativoFoto,
 * mais o balão de voz tocando sincronizado, legendas frase a frase com palavra destacada,
 * emojis de risada pulando embaixo do balão e crédito do autor do áudio.
 * O áudio final (voz + trilha divertida baixa com ducking) é mixado fora, no FFmpeg.
 */
export type FraseLegenda = { de: number; ate: number; texto: string; destaque: number; cor: "y" | "r" };
export type PropsReelsAudioWhats = PropsInformativoFoto & {
  audioDuracao: number; // s
  ondas: number[];
  legendas: FraseLegenda[];
  emojis: string;
  credito: string;
  hora: string;
};

const FPS = 30;
const f = (s: number) => Math.round(s * FPS);

const LEGENDAS: FraseLegenda[] = [
  { de: 1.15, ate: 1.55, texto: "MEU PATRÃO", destaque: 1, cor: "r" },
  { de: 1.55, ate: 2.35, texto: "SEM QUERER SER", destaque: 1, cor: "r" },
  { de: 2.35, ate: 3.3, texto: "MUITO ANSIOSO", destaque: 1, cor: "y" },
  { de: 3.3, ate: 4.1, texto: "GOSTARIA DE SABER", destaque: 0, cor: "y" },
  { de: 4.1, ate: 4.55, texto: "QUANDO É QUE", destaque: 2, cor: "r" },
  { de: 4.55, ate: 4.95, texto: "VAI CAIR O", destaque: 1, cor: "r" },
  { de: 4.95, ate: 5.5, texto: "DÉCIMO, VIU?", destaque: 0, cor: "r" },
  { de: 5.5, ate: 5.95, texto: "PORQUE, RAPAZ", destaque: 1, cor: "r" },
  { de: 5.95, ate: 6.5, texto: "EU TÔ ANSIOSO", destaque: 2, cor: "y" },
  { de: 6.5, ate: 7.5, texto: "DEMAIS AQUI, GALERA", destaque: 0, cor: "r" },
  { de: 7.7, ate: 8.1, texto: "EU SEI QUE", destaque: 1, cor: "r" },
  { de: 8.1, ate: 8.5, texto: "É O COMEÇO", destaque: 2, cor: "r" },
  { de: 8.5, ate: 9.7, texto: "DA SEMANA AINDA", destaque: 1, cor: "r" },
  { de: 9.7, ate: 9.95, texto: "HOJE", destaque: 0, cor: "r" },
  { de: 9.95, ate: 11.1, texto: "AINDA É VINTE", destaque: 2, cor: "y" },
  { de: 11.1, ate: 11.5, texto: "E POUCO", destaque: 1, cor: "y" },
  { de: 11.5, ate: 11.95, texto: "QUE EU NEM", destaque: 2, cor: "y" },
  { de: 11.95, ate: 12.35, texto: "SEI MAIS QUANDO", destaque: 1, cor: "y" },
  { de: 12.35, ate: 12.75, texto: "É HOJE DO", destaque: 1, cor: "r" },
  { de: 12.75, ate: 13.4, texto: "MÊS", destaque: 0, cor: "r" },
  { de: 14.1, ate: 14.95, texto: "EU TÔ ANSIOSO", destaque: 2, cor: "y" },
  { de: 14.95, ate: 15.35, texto: "PARA RECEBER O", destaque: 1, cor: "y" },
  { de: 15.35, ate: 15.55, texto: "DÉCIMO", destaque: 0, cor: "y" },
  { de: 15.55, ate: 16.1, texto: "AÍ QUANDO É", destaque: 0, cor: "y" },
  { de: 16.1, ate: 16.35, texto: "QUE VOCÊ VAI", destaque: 1, cor: "y" },
  { de: 16.35, ate: 17.0, texto: "DEPOSITAR?", destaque: 0, cor: "y" },
];

export const reelsAudioWhatsPadrao: PropsReelsAudioWhats = {
  ...informativoFotoPadrao,
  trilha: "",
  chamadaNoFinal: true,
  tempos: { item1: f(4.95), item2: f(5.5), obs: f(9.95), final: f(17.3), total: f(20), punches: [0, f(4.95), f(9.95), f(16.35)] },
  audioDuracao: 17.2,
  ondas: [0.18, 1.0, 0.3, 0.93, 0.83, 0.83, 0.72, 0.63, 0.79, 0.54, 0.72, 0.72, 0.87, 0.89, 0.66, 0.78, 0.68, 0.75, 0.8, 0.67, 0.21, 0.64, 0.8, 0.71, 0.92, 0.91, 0.77, 0.95, 0.36, 0.58, 0.75, 0.73, 0.8, 0.8, 0.78, 0.6, 0.2, 0.36, 0.64, 0.86, 0.73, 0.77, 0.6, 0.64, 0.66, 0.63],
  legendas: LEGENDAS,
  emojis: "😂🤣😂",
  credito: "Áudio: @vamoszapear",
  hora: "18:28",
};

const sans = "Montserrat, Inter, 'Helvetica Neue', Arial, sans-serif";
const AMARELO = "#ffd400";
const VERMELHO = "#ff2b2b";
const contornoForte = [
  "4px 0 0 #000", "-4px 0 0 #000", "0 4px 0 #000", "0 -4px 0 #000",
  "3px 3px 0 #000", "-3px 3px 0 #000", "3px -3px 0 #000", "-3px -3px 0 #000",
  "0 8px 16px rgba(0,0,0,.6)",
].join(", ");

const Legenda: React.FC<{ legendas: FraseLegenda[]; ocultar: number }> = ({ legendas, ocultar }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const atual = legendas.find((l) => t >= l.de && t < l.ate);
  if (!atual) return null;
  const s = spring({ frame: frame - Math.round(atual.de * fps), fps, config: { damping: 11, stiffness: 260 } });
  const palavras = atual.texto.split(" ");
  return (
    <div style={{ position: "absolute", top: 985, width: "100%", textAlign: "center", opacity: ocultar, transform: `scale(${interpolate(s, [0, 1], [0.7, 1])})` }}>
      {palavras.map((p, i) => (
        <span key={i} style={{ fontFamily: sans, fontWeight: 900, fontSize: 66, letterSpacing: 0.5, color: i === atual.destaque ? (atual.cor === "y" ? AMARELO : VERMELHO) : "#fff", textShadow: contornoForte, marginRight: i < palavras.length - 1 ? 18 : 0 }}>
          {p}
        </span>
      ))}
    </div>
  );
};

const Emojis: React.FC<{ texto: string; inicio: number; ocultar: number }> = ({ texto, inicio, ocultar }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lista = Array.from(texto);
  return (
    <div style={{ position: "absolute", top: 1282, width: "100%", display: "flex", justifyContent: "center", gap: 30, opacity: ocultar }}>
      {lista.map((e, i) => {
        const s = spring({ frame: frame - inicio - i * 5, fps, config: { damping: 9, stiffness: 200 } });
        const pulo = Math.abs(Math.sin((frame + i * 7) / 6)) * 18;
        const giro = Math.sin((frame + i * 11) / 8) * 10;
        return (
          <span key={i} style={{ fontFamily: "'Noto Color Emoji', sans-serif", fontSize: 92, lineHeight: 1, display: "inline-block", transform: `translateY(${-pulo}px) rotate(${giro}deg) scale(${s})`, filter: "drop-shadow(0 6px 10px rgba(0,0,0,.45))" }}>
            {e}
          </span>
        );
      })}
    </div>
  );
};

const CamadaAudio: React.FC<{ p: PropsReelsAudioWhats; T: Tempos }> = ({ p, T }) => {
  const frame = useCurrentFrame();
  const ocultar = interpolate(frame, [T.final - 6, T.final + 4], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Legenda legendas={p.legendas} ocultar={ocultar} />
      <div style={{ position: "absolute", top: 1100, width: "100%", display: "flex", justifyContent: "center", opacity: ocultar }}>
        <BalaoAudioWhats inicio={0} duracao={p.audioDuracao} ondas={p.ondas} hora={p.hora} largura={860} />
      </div>
      <Emojis texto={p.emojis} inicio={10} ocultar={ocultar} />
      <div style={{ position: "absolute", top: 1398, width: "100%", textAlign: "center", fontFamily: sans, fontWeight: 600, fontSize: 24, color: "rgba(255,255,255,.85)", textShadow: "0 2px 6px rgba(0,0,0,.9)", opacity: ocultar }}>
        {p.credito}
      </div>
    </>
  );
};

export const ReelsAudioWhats: React.FC<PropsReelsAudioWhats> = (p) => {
  const T = p.tempos as Tempos;
  return <InformativoFoto {...p} extras={<CamadaAudio p={p} T={T} />} />;
};

export const DURACAO_REELS_AUDIO = f(20);
