import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Balão de mensagem de voz no estilo WhatsApp (tema escuro) tocando:
 * avatar com microfone, botão de pausa, ondas reais do áudio (parte tocada em azul), marcador de
 * progresso, tempo decorrido, hora e ✓✓ azul. As ondas vêm do próprio áudio (lista de 0–1).
 * Ilustração genérica de interface (sem logotipo).
 */
export type PropsBalaoAudio = {
  inicio: number; // frame em que o áudio começa
  duracao: number; // duração do áudio em segundos
  ondas: number[];
  hora?: string;
  largura?: number;
  cor?: string; // fundo do balão
};

const AZUL = "#53bdeb";
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export const BalaoAudioWhats: React.FC<PropsBalaoAudio> = ({ inicio, duracao, ondas, hora = "18:28", largura = 880, cor = "#005c4b" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada = spring({ frame: frame - inicio + 8, fps, config: { damping: 14, stiffness: 180 } });
  const t = Math.max(0, (frame - inicio) / fps);
  const prog = Math.min(1, t / duracao);
  const tocando = t > 0 && t < duracao;
  const alturaOnda = 64;
  const n = ondas.length;
  const larguraOnda = largura - 236;
  const passo = larguraOnda / n;
  const pulso = tocando ? 1 + 0.06 * Math.abs(Math.sin(frame / 4)) : 1;
  return (
    <div style={{ position: "relative", width: largura, opacity: Math.min(1, entrada * 1.4), transform: `scale(${interpolate(entrada, [0, 1], [0.85, 1])})`, transformOrigin: "50% 100%" }}>
      {/* rabicho */}
      <svg width={26} height={22} viewBox="0 0 26 22" style={{ position: "absolute", right: -14, top: 0 }}>
        <path d="M0 0 H26 L4 22 Z" fill={cor} />
      </svg>
      <div style={{ background: cor, borderRadius: "26px 0 26px 26px", padding: "20px 26px 12px 20px", boxShadow: "0 18px 40px rgba(0,0,0,.55)", display: "flex", alignItems: "center", gap: 18 }}>
        {/* avatar + microfone */}
        <div style={{ position: "relative", width: 96, height: 96, flexShrink: 0 }}>
          <svg width={96} height={96} viewBox="0 0 96 96">
            <circle cx="48" cy="48" r="48" fill="#6a7b85" />
            <circle cx="48" cy="38" r="17" fill="#cfd8dc" />
            <path d="M16 84 C20 62 34 56 48 56 C62 56 76 62 80 84 Z" fill="#cfd8dc" />
          </svg>
          <svg width={34} height={34} viewBox="0 0 24 24" style={{ position: "absolute", left: -6, bottom: -4 }}>
            <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z" fill={tocando || prog >= 1 ? AZUL : "#cfd8dc"} />
          </svg>
        </div>
        {/* pausa / play */}
        <svg width={44} height={44} viewBox="0 0 24 24" style={{ flexShrink: 0, transform: `scale(${pulso})` }}>
          {tocando ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="#d9dee0" /> : <path d="M7 4v16l13-8z" fill="#d9dee0" />}
        </svg>
        {/* ondas + tempos */}
        <div style={{ flex: 1 }}>
          <div style={{ position: "relative", height: alturaOnda, width: larguraOnda }}>
            {ondas.map((v, i) => {
              const tocado = i / n <= prog;
              const h = Math.max(6, v * alturaOnda * (tocando && Math.abs(i / n - prog) < 0.03 ? 1.12 : 1));
              return <div key={i} style={{ position: "absolute", left: i * passo, top: (alturaOnda - h) / 2, width: Math.max(3, passo * 0.55), height: h, borderRadius: 3, background: tocado ? AZUL : "rgba(255,255,255,.42)" }} />;
            })}
            <div style={{ position: "absolute", left: prog * larguraOnda - 11, top: alturaOnda / 2 - 11, width: 22, height: 22, borderRadius: "50%", background: AZUL, boxShadow: "0 0 0 3px rgba(83,189,235,.25)" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontFamily: "Inter, Roboto, Arial, sans-serif", fontSize: 24, color: "rgba(255,255,255,.62)" }}>
            <span>{fmt(prog >= 1 ? duracao : t)}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {hora}
              <svg width={30} height={20} viewBox="0 0 30 20">
                <path d="M2 11 L7 16 L17 4 M11 15 L12 16 L22 4" fill="none" stroke={AZUL} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
