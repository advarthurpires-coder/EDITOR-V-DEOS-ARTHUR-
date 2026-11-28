import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import { curvas } from "../curvas";
import { GraoFilme, Vinheta } from "../componentes";

/**
 * Informativo realista sobre FOTO (9:16), no formato "título + lista de datas" de Reels:
 * foto nítida na parte de baixo (sem cortar o assunto) + a mesma foto desfocada preenchendo o topo,
 * câmera viva (push-in lento, "punch" nas trocas de cena, leve tremor), título forte, itens que entram
 * um a um, chamada para salvar, e assinatura com logo/@ do escritório.
 * Tempos alinhados à trilha (scripts/trilha_noticia.py): 0 · 3 · 7 · 11 · 13,5 · 16 s.
 */
export type ItemInformativo = { destaque: string; texto: string };
export type PropsInformativoFoto = {
  foto: string; // em public/
  focoY?: number; // 0–1: ponto da foto que fica no centro do quadro inferior (para o push-in)
  titulo: string[];
  itens: ItemInformativo[];
  observacao?: string; // aceita **destaque**
  chamada: string;
  fonte: string;
  arroba: string;
  oab: string;
  trilha?: string;
  tempos?: Partial<Tempos>; // em frames (30 fps); padrão alinhado à trilha_noticia
  chamadaNoFinal?: boolean; // mostra "salve e compartilhe" na assinatura em vez de no meio
  extras?: React.ReactNode; // camadas extras sobre a foto (ex.: balão de áudio, legendas)
};

export const informativoFotoPadrao: PropsInformativoFoto = {
  foto: "fotos/ctps-notas.jpg",
  focoY: 0.55,
  titulo: ["TRABALHADOR,", "ANOTA ESSAS DATAS!"],
  itens: [
    { destaque: "30/11", texto: "1ª parcela do 13º salário" },
    { destaque: "18/12", texto: "2ª parcela do 13º salário" },
  ],
  observacao: "O prazo legal da 2ª parcela é 20/12, mas cai no **domingo**: pagamento antecipado.",
  chamada: "SALVE E COMPARTILHE",
  fonte: "Lei nº 4.749/1965",
  arroba: "@adv.arthurpiresnascimento",
  oab: "OAB/MG 212.111",
  trilha: "audio/foto-trilha.wav",
};

export type Tempos = { item1: number; item2: number; obs: number; chamada: number; final: number; total: number; punches: number[] };
const T: Tempos = { item1: 90, item2: 210, obs: 240, chamada: 330, final: 405, total: 480, punches: [0, 90, 210, 330] };
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ouro = "#e0b96c";
const ouroClaro = "#f5dea6";
const sans = "Montserrat, Inter, 'Helvetica Neue', Arial, sans-serif";
// contorno + sombra fortes (estilo legenda de Reels), legível sobre qualquer foto
const contorno = "0 0 2px #000, 0 0 2px #000, 0 3px 0 rgba(0,0,0,.55), 0 6px 18px rgba(0,0,0,.65)";

const Rico: React.FC<{ texto: string }> = ({ texto }) => (
  <>
    {texto.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
      p.startsWith("**") ? (
        <span key={i} style={{ color: ouroClaro, fontWeight: 800 }}>
          {p.slice(2, -2)}
        </span>
      ) : (
        <React.Fragment key={i}>{p}</React.Fragment>
      ),
    )}
  </>
);

/** Câmera: push-in contínuo + "punch" curto em cada troca de cena + tremor suave de mão. */
const useCamera = (T: Tempos) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const base = interpolate(frame, [0, T.final], [1.0, 1.1], cl);
  const punch = T.punches.reduce((acc, t) => {
    const s = spring({ frame: frame - t, fps, config: { damping: 18, stiffness: 220 } });
    return acc + (frame >= t ? 0.045 * (1 - s) : 0);
  }, 0);
  const x = Math.sin(frame / 23) * 3 + Math.sin(frame / 9.7) * 1.2;
  const y = Math.cos(frame / 19) * 3 + Math.sin(frame / 11.3) * 1.2;
  const r = Math.sin(frame / 31) * 0.25;
  return { escala: base + punch, x, y, r };
};

const Foto: React.FC<{ p: PropsInformativoFoto; escurecer: number; T: Tempos }> = ({ p, escurecer, T }) => {
  const cam = useCamera(T);
  const topoNitida = 560; // a foto nítida começa aqui (largura total, sem cortar o assunto)
  const alturaNitida = 1080 * (2400 / 1966);
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0d18" }}>
      {/* fundo: mesma foto, desfocada e escurecida, preenchendo o quadro */}
      <Img src={staticFile(p.foto)} style={{ position: "absolute", width: 1572, height: 1920, left: -246, top: 0, objectFit: "cover", filter: "blur(38px) brightness(.55) saturate(1.1)", transform: `scale(${1.15 + (cam.escala - 1) * 0.5})` }} />
      {/* foto nítida com câmera viva e borda superior esfumada */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: topoNitida,
          width: 1080,
          height: alturaNitida,
          transform: `translate(${cam.x}px, ${cam.y}px) rotate(${cam.r}deg) scale(${cam.escala})`,
          transformOrigin: `50% ${(p.focoY ?? 0.55) * 100}%`,
          WebkitMaskImage: "linear-gradient(180deg, transparent 0px, #000 190px)",
          maskImage: "linear-gradient(180deg, transparent 0px, #000 190px)",
        }}
      >
        <Img src={staticFile(p.foto)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      {/* sombra no topo para o texto e leve aquecimento de cor */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,8,20,.82) 0%, rgba(5,8,20,.55) 30%, rgba(5,8,20,0) 46%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(5,8,20,.55) 0%, rgba(5,8,20,0) 22%)" }} />
      <AbsoluteFill style={{ backgroundColor: `rgba(4,7,20,${escurecer})` }} />
    </AbsoluteFill>
  );
};

const Titulo: React.FC<{ linhas: string[]; saida: number }> = ({ linhas, saida }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", top: 236, width: "100%", textAlign: "center", opacity: 1 - saida }}>
      {linhas.map((l, i) => {
        const s = spring({ frame: frame - 4 - i * 6, fps, config: { damping: 12, stiffness: 200 } });
        return (
          <div key={i} style={{ fontFamily: sans, fontWeight: 900, fontSize: 74, lineHeight: 1.08, letterSpacing: -1, color: "#fff", textShadow: contorno, opacity: Math.min(1, s * 1.5), transform: `scale(${interpolate(s, [0, 1], [1.35, 1])})` }}>
            {l}
          </div>
        );
      })}
    </div>
  );
};

const Itens: React.FC<{ itens: ItemInformativo[]; observacao?: string; saida: number; T: Tempos }> = ({ itens, observacao, saida, T }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inicios = [T.item1, T.item2];
  const tObs = interpolate(frame, [T.obs, T.obs + 14], [0, 1], { ...cl, easing: curvas.saida });
  return (
    <div style={{ position: "absolute", top: 438, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: 1 - saida }}>
      {itens.map((it, i) => {
        const s = spring({ frame: frame - inicios[i], fps, config: { damping: 14, stiffness: 190 } });
        const marca = interpolate(frame - inicios[i], [8, 22], [0, 100], { ...cl, easing: curvas.saida });
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, opacity: Math.min(1, s * 1.6), transform: `translateX(${(1 - s) * (i % 2 ? 120 : -120)}px)` }}>
            <span style={{ position: "relative", fontFamily: sans, fontWeight: 900, fontSize: 58, color: "#10162e", padding: "2px 16px", textShadow: "none" }}>
              <span style={{ position: "absolute", inset: 0, width: `${marca}%`, background: `linear-gradient(90deg, ${ouro}, ${ouroClaro})`, borderRadius: 8, boxShadow: "0 6px 16px rgba(0,0,0,.45)" }} />
              <span style={{ position: "relative", color: marca > 40 ? "#10162e" : "#fff" }}>{it.destaque}</span>
            </span>
            <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 48, color: "#fff", textShadow: contorno }}>{it.texto}</span>
          </div>
        );
      })}
      {observacao && (
        <div style={{ marginTop: 6, maxWidth: 980, textAlign: "center", fontFamily: sans, fontWeight: 600, fontSize: 35, lineHeight: 1.3, color: "rgba(255,255,255,.92)", textShadow: contorno, opacity: tObs, transform: `translateY(${(1 - tObs) * 14}px)` }}>
          <Rico texto={observacao} />
        </div>
      )}
    </div>
  );
};

const IconeSalvar: React.FC = () => (
  <svg width={30} height={38} viewBox="0 0 40 50">
    <path d="M5 4 H35 V46 L20 34 L5 46 Z" fill="#10162e" />
  </svg>
);

const Chamada: React.FC<{ texto: string; fonte: string; T: Tempos; topo?: number; semSaida?: boolean }> = ({ texto, fonte, T, topo = 1378, semSaida }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - T.chamada, fps, config: { damping: 12, stiffness: 180 } });
  const saida = semSaida ? 0 : interpolate(frame, [T.final - 6, T.final + 4], [0, 1], cl);
  return (
    <div style={{ position: "absolute", top: topo, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: Math.min(1, s * 1.5) * (1 - saida), transform: `translateY(${(1 - s) * 60}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 30px", borderRadius: 60, background: `linear-gradient(90deg, ${ouro}, ${ouroClaro})`, boxShadow: "0 12px 30px rgba(0,0,0,.5)" }}>
        <IconeSalvar />
        <span style={{ fontFamily: sans, fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#10162e" }}>{texto}</span>
      </div>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: "#fff", textShadow: contorno }}>Fonte: {fonte}</div>
    </div>
  );
};

const IconeInstagram: React.FC<{ tamanho: number }> = ({ tamanho }) => (
  <svg width={tamanho} height={tamanho} viewBox="0 0 100 100">
    <rect x="8" y="8" width="84" height="84" rx="24" fill="none" stroke="#fff" strokeWidth="8" />
    <circle cx="50" cy="50" r="19" fill="none" stroke="#fff" strokeWidth="8" />
    <circle cx="73" cy="27" r="5.5" fill="#fff" />
  </svg>
);

const Assinatura: React.FC<{ p: PropsInformativoFoto; T: Tempos }> = ({ p, T }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - T.final;
  const s = spring({ frame: f, fps, config: { damping: 16, stiffness: 140 } });
  const t = (i: number) => interpolate(f, [10 + i * 6, 24 + i * 6], [0, 1], { ...cl, easing: curvas.saida });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: f < 0 ? 0 : 1 }}>
      <div style={{ transform: `scale(${interpolate(s, [0, 1], [0.86, 1])})`, opacity: s, display: "flex", flexDirection: "column", alignItems: "center", marginTop: -80 }}>
        <Img src={staticFile("marca/logo-branca.png")} style={{ width: 720 }} />
      </div>
      <div style={{ marginTop: 60, display: "flex", alignItems: "center", gap: 18, opacity: t(0), transform: `translateY(${(1 - t(0)) * 20}px)` }}>
        <IconeInstagram tamanho={56} />
        <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: "#fff" }}>{p.arroba}</span>
      </div>
      <div style={{ marginTop: 16, fontFamily: sans, fontWeight: 600, fontSize: 24, letterSpacing: 6, color: ouroClaro, opacity: t(1) }}>{p.oab}</div>
    </AbsoluteFill>
  );
};

export const InformativoFoto: React.FC<PropsInformativoFoto> = (p) => {
  const frame = useCurrentFrame();
  const T: Tempos = { ...TEMPOS_PADRAO, ...(p.tempos ?? {}) };
  const saidaTextos = interpolate(frame, [T.final - 6, T.final + 4], [0, 1], cl);
  const escurecer = interpolate(frame, [T.final - 6, T.final + 10], [0, 0.78], { ...cl, easing: curvas.suave });
  const logoTopo = interpolate(frame, [2, 14], [0, 1], cl) * (1 - saidaTextos);
  const flash = interpolate(frame, [0, 2, 8], [0.9, 0.6, 0], cl);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Foto p={p} escurecer={escurecer} T={T} />
      <div style={{ position: "absolute", top: 120, width: "100%", display: "flex", justifyContent: "center", opacity: logoTopo }}>
        <Img src={staticFile("marca/logo-branca.png")} style={{ width: 210, filter: "drop-shadow(0 2px 6px rgba(0,0,0,.6))" }} />
      </div>
      <Titulo linhas={p.titulo} saida={saidaTextos} />
      <Itens itens={p.itens} observacao={p.observacao} saida={saidaTextos} T={T} />
      {p.extras}
      {!p.chamadaNoFinal && frame >= T.chamada && <Chamada texto={p.chamada} fonte={p.fonte} T={T} />}
      {frame >= T.final && <Assinatura p={p} T={T} />}
      {p.chamadaNoFinal && frame >= T.final + 14 && <Chamada texto={p.chamada} fonte={p.fonte} T={{ ...T, chamada: T.final + 14 }} topo={1330} semSaida />}
      <Vinheta intensidade={0.35} />
      <GraoFilme opacidade={0.04} />
      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: flash, pointerEvents: "none" }} />
      {p.trilha ? <Audio src={staticFile(p.trilha)} /> : null}
    </AbsoluteFill>
  );
};

export const TEMPOS_PADRAO = T;
export const DURACAO_INFORMATIVO_FOTO = T.total;
