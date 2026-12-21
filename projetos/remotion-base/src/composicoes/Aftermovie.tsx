import React from "react";
import {
  AbsoluteFill, Audio, Easing, interpolate, OffthreadVideo, random, Sequence, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import "@fontsource/great-vibes/400.css";
import { marca } from "../marca";

/**
 * Aftermovie de evento (9:16) — modelo parametrizado inspirado nas fichas de referência
 * (.claude/skills/arthur-video-editor/referencias/videos-referencia/aftermovie-cantata-natal.md).
 *
 * Linha do tempo = cenas em sequência (corte seco) + cartão final. Por cena: trecho do clipe, P&B, push-in/out,
 * exposição. Por cima: flashes brancos, light leaks, neve, título de abertura, frase cinética (palavra a palavra)
 * e cartão final. Trilha = faixas de áudio posicionadas com fades (crossfade = sobreposição de duas faixas).
 */

export type CenaAftermovie = {
  src: string;            // arquivo em public/ (vídeo normalizado 1080x1920)
  de: number;             // início no clipe (s)
  dur: number;            // duração na montagem (s)
  pb?: boolean;           // preto e branco de alto contraste
  zoom?: "in" | "out";    // push-in / pull-out suave ao longo da cena
  exposicao?: number;     // multiplicador de brilho (1 = neutro)
  velocidade?: number;    // 0.5 = câmera lenta
  espelhar?: "v" | "h";   // "v" desvira reflexos (ex.: palco refletido na água); "h" espelha na horizontal
};
export type FaixaAftermovie = { src: string; de: number; em: number; dur: number; ganho?: number; fadeIn?: number; fadeOut?: number };
export type FraseAftermovie = { palavras: string[]; em: number; porPalavra: number; segura?: number };
export type PropsAftermovie = {
  cenas: CenaAftermovie[];
  faixas: FaixaAftermovie[];
  flashes?: number[];       // instantes (s) de flash branco
  leaks?: number[];         // instantes (s) de light leak
  neve?: [number, number][];// intervalos (s) com neve
  titulo?: { linha1: string; linha2?: string; data?: string; em: number; dur: number };
  frases?: FraseAftermovie[];
  final: { linha1: string; linha2?: string; rodape?: string; dur: number; fundo?: CenaAftermovie };
  perfil?: string;          // @perfil para marca d'água (opcional)
  grade?: { contraste: number; saturacao: number; brilho: number };
};

export const duracaoAftermovie = (p: PropsAftermovie, fps = 30) =>
  Math.round((p.cenas.reduce((s, c) => s + c.dur, 0) + p.final.dur) * fps);

const ouro = marca.cores.destaque;
const script = "'Great Vibes', cursive";

const Cena: React.FC<{ c: CenaAftermovie; frames: number; grade: NonNullable<PropsAftermovie["grade"]> }> = ({ c, frames, grade }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(f, [0, frames], [0, 1], { extrapolateRight: "clamp" });
  const escala = c.zoom === "in" ? 1.0 + 0.07 * p : c.zoom === "out" ? 1.07 - 0.07 * p : 1.0;
  const exp = c.exposicao ?? 1;
  const esp = c.espelhar === "v" ? " scaleY(-1)" : c.espelhar === "h" ? " scaleX(-1)" : "";
  const filtro = c.pb
    ? `grayscale(1) contrast(${grade.contraste + 0.25}) brightness(${grade.brilho * exp})`
    : `contrast(${grade.contraste}) saturate(${grade.saturacao}) brightness(${grade.brilho * exp})`;
  return (
    <AbsoluteFill style={{ backgroundColor: "black", overflow: "hidden" }}>
      <OffthreadVideo
        src={staticFile(c.src)}
        muted
        trimBefore={Math.round(c.de * fps)}
        playbackRate={c.velocidade ?? 1}
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${escala})${esp}`, filter: filtro }}
      />
    </AbsoluteFill>
  );
};

const Flash: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 2, 9], [0, 1, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
  return <AbsoluteFill style={{ backgroundColor: "#fff8ec", opacity: o }} />;
};

const LightLeak: React.FC<{ seed: number }> = ({ seed }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 6, 22], [0, 0.85, 0], { extrapolateRight: "clamp" });
  const x = 20 + random(`lx${seed}`) * 60 + f * 0.8;
  const y = 10 + random(`ly${seed}`) * 50;
  return (
    <AbsoluteFill style={{
      opacity: o, mixBlendMode: "screen",
      background: `radial-gradient(ellipse 70% 55% at ${x}% ${y}%, rgba(255,170,60,0.95), rgba(255,90,20,0.45) 45%, rgba(0,0,0,0) 75%),
                   radial-gradient(ellipse 40% 60% at ${100 - x}% ${80 - y / 2}%, rgba(255,220,140,0.6), rgba(0,0,0,0) 70%)`,
    }} />
  );
};

const Neve: React.FC<{ frames: number }> = ({ frames }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 15, frames - 15, frames], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flocos = Array.from({ length: 70 }, (_, i) => {
    const r = 2 + random(`r${i}`) * 5;
    const vel = 1.2 + random(`v${i}`) * 2.2;
    const x0 = random(`x${i}`) * 1080;
    const y = ((random(`y${i}`) * 2100 + f * vel * 2.2) % 2100) - 90;
    const x = x0 + Math.sin((f + i * 13) / 30) * 18;
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: r * 2, height: r * 2, borderRadius: "50%",
      background: "white", opacity: 0.35 + random(`o${i}`) * 0.5, filter: r > 5 ? "blur(1.5px)" : undefined }} />;
  });
  return <AbsoluteFill style={{ opacity: o, pointerEvents: "none" }}>{flocos}</AbsoluteFill>;
};

const Titulo: React.FC<{ t: NonNullable<PropsAftermovie["titulo"]>; frames: number }> = ({ t, frames }) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [0, 22], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const ent2 = interpolate(f, [10, 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const sai = interpolate(f, [frames - 12, frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const linha = interpolate(f, [18, 44], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 470, opacity: sai,
      background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.0) 45%)" }}>
      <div style={{ fontFamily: marca.fontes.titulo, fontWeight: 700, fontSize: 150, color: "white", lineHeight: 1,
        letterSpacing: `${0.02 + 0.04 * ent}em`, opacity: ent, filter: `blur(${(1 - ent) * 10}px)`, textShadow: "0 6px 30px rgba(0,0,0,0.6)" }}>
        {t.linha1}
      </div>
      {t.linha2 ? (
        <div style={{ fontFamily: script, fontSize: 150, color: ouro, marginTop: -30, opacity: ent2,
          transform: `translateY(${(1 - ent2) * 30}px)`, textShadow: "0 6px 30px rgba(0,0,0,0.7)" }}>{t.linha2}</div>
      ) : null}
      <div style={{ height: 3, width: 360 * linha, background: ouro, margin: "18px 0 20px" }} />
      {t.data ? (
        <div style={{ fontFamily: marca.fontes.corpo, fontWeight: 600, fontSize: 38, color: "white", letterSpacing: "0.45em", opacity: linha }}>{t.data}</div>
      ) : null}
    </AbsoluteFill>
  );
};

const Frase: React.FC<{ fr: FraseAftermovie }> = ({ fr }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pp = fr.porPalavra * fps;
  const total = fr.palavras.length * pp;
  const i = Math.min(fr.palavras.length - 1, Math.floor(f / pp));
  const local = f - i * pp;
  const pop = interpolate(local, [0, 5], [1.25, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.back(2)) });
  const final = f >= total;
  const o = final ? interpolate(f, [total, total + (fr.segura ?? 0.6) * fps], [1, 0], { extrapolateRight: "clamp" }) : 1;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: o }}>
      <div style={{ fontFamily: marca.fontes.corpo, fontWeight: 800, fontSize: 132, color: "white", textTransform: "uppercase",
        transform: `scale(${pop})`, textShadow: "0 8px 40px rgba(0,0,0,0.75), 0 0 2px rgba(0,0,0,0.9)", textAlign: "center", padding: "0 70px", lineHeight: 1.05 }}>
        {fr.palavras[i]}
      </div>
    </AbsoluteFill>
  );
};

const Final: React.FC<{ fi: PropsAftermovie["final"]; frames: number; grade: NonNullable<PropsAftermovie["grade"]> }> = ({ fi, frames, grade }) => {
  const f = useCurrentFrame();
  const e1 = interpolate(f, [4, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const e2 = interpolate(f, [16, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const e3 = interpolate(f, [34, 56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const out = interpolate(f, [frames - 20, frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {fi.fundo ? (
        <AbsoluteFill style={{ opacity: 0.45, filter: "blur(6px)" }}>
          <Cena c={{ ...fi.fundo, zoom: "in" }} frames={frames} grade={grade} />
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0.15) 20%, rgba(0,0,0,0.8) 100%)" }} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: out }}>
        <div style={{ fontFamily: marca.fontes.titulo, fontWeight: 700, fontSize: 130, color: "white", opacity: e1,
          letterSpacing: `${0.02 + 0.04 * e1}em`, filter: `blur(${(1 - e1) * 8}px)` }}>{fi.linha1}</div>
        {fi.linha2 ? <div style={{ fontFamily: script, fontSize: 140, color: ouro, marginTop: -20, opacity: e2,
          transform: `translateY(${(1 - e2) * 24}px)` }}>{fi.linha2}</div> : null}
        <div style={{ height: 3, width: 300 * e3, background: ouro, margin: "26px 0" }} />
        {fi.rodape ? <div style={{ fontFamily: marca.fontes.corpo, fontWeight: 600, fontSize: 36, color: "white", letterSpacing: "0.4em",
          opacity: e3, textAlign: "center", padding: "0 80px", lineHeight: 1.5 }}>{fi.rodape}</div> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const MarcaPerfil: React.FC<{ perfil: string }> = ({ perfil }) => (
  <div style={{ position: "absolute", right: 64, top: 240, fontFamily: marca.fontes.corpo, fontWeight: 700, fontSize: 30,
    color: "white", opacity: 0.85, letterSpacing: "0.06em", textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}>{perfil}</div>
);

export const Aftermovie: React.FC<PropsAftermovie> = (p) => {
  const { fps, durationInFrames } = useVideoConfig();
  const grade = p.grade ?? { contraste: 1.08, saturacao: 1.15, brilho: 1.02 };
  let t = 0;
  const cenas = p.cenas.map((c, i) => {
    const from = Math.round(t * fps);
    t += c.dur;
    const frames = Math.round(t * fps) - from;
    return <Sequence key={`c${i}`} from={from} durationInFrames={frames}><Cena c={c} frames={frames} grade={grade} /></Sequence>;
  });
  const inicioFinal = Math.round(t * fps);
  const framesFinal = durationInFrames - inicioFinal;
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {cenas}
      <Sequence from={inicioFinal} durationInFrames={framesFinal}><Final fi={p.final} frames={framesFinal} grade={grade} /></Sequence>
      {/* vinheta leve sobre as cenas */}
      <Sequence durationInFrames={inicioFinal}>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)" }} />
      </Sequence>
      {(p.neve ?? []).map(([a, b], i) => (
        <Sequence key={`n${i}`} from={Math.round(a * fps)} durationInFrames={Math.round((b - a) * fps)}><Neve frames={Math.round((b - a) * fps)} /></Sequence>
      ))}
      {p.titulo ? (
        <Sequence from={Math.round(p.titulo.em * fps)} durationInFrames={Math.round(p.titulo.dur * fps)}>
          <Titulo t={p.titulo} frames={Math.round(p.titulo.dur * fps)} />
        </Sequence>
      ) : null}
      {(p.frases ?? []).map((fr, i) => (
        <Sequence key={`f${i}`} from={Math.round(fr.em * fps)} durationInFrames={Math.round((fr.palavras.length * fr.porPalavra + (fr.segura ?? 0.6)) * fps)}>
          <Frase fr={fr} />
        </Sequence>
      ))}
      {(p.leaks ?? []).map((s, i) => (
        <Sequence key={`l${i}`} from={Math.max(0, Math.round(s * fps) - 6)} durationInFrames={24}><LightLeak seed={i} /></Sequence>
      ))}
      {(p.flashes ?? []).map((s, i) => (
        <Sequence key={`x${i}`} from={Math.max(0, Math.round(s * fps) - 2)} durationInFrames={10}><Flash /></Sequence>
      ))}
      {p.perfil ? <Sequence durationInFrames={inicioFinal}><MarcaPerfil perfil={p.perfil} /></Sequence> : null}
      {p.faixas.map((a, i) => {
        const dur = Math.round(a.dur * fps);
        const fi = Math.max(1, Math.round((a.fadeIn ?? 0) * fps));
        const fo = Math.max(1, Math.round((a.fadeOut ?? 0) * fps));
        return (
          <Sequence key={`a${i}`} from={Math.round(a.em * fps)} durationInFrames={dur}>
            <Audio src={staticFile(a.src)} trimBefore={Math.round(a.de * fps)}
              volume={(f) => (a.ganho ?? 1) * Math.min(1, interpolate(f, [0, fi], [0, 1], { extrapolateRight: "clamp" }),
                interpolate(f, [dur - fo, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
