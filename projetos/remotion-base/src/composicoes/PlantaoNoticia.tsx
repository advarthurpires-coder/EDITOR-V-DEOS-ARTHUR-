import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import { marca } from "../marca";
import { curvas, molas } from "../curvas";
import { CarteiraTrabalho } from "../componentes/CarteiraTrabalho";
import { GraoFilme, Vinheta } from "../componentes";

/**
 * "Plantão" — informativo jurídico em estilo notícia, 100% motion graphics (1080x1920, 30 fps, 16 s).
 * Segue o padrão visual do perfil @adv.arthurpiresnascimento: azul-marinho profundo, dourado champanhe,
 * títulos serifados, texto em sans geométrica, molduras finas douradas, @ e site no topo, logo da marca.
 * Cenas: gancho (0–3 s) · data 1 (3–7 s) · data 2 (7–11 s) · atenção/fonte (11–13,5 s) · assinatura (13,5–16 s).
 * Conteúdo informativo (Provimento CFOAB 205/2021): sem promessa de resultado nem captação.
 */
export type DataPlantao = { rotulo: string; data: string; dia: string; texto: string };
export type PropsPlantaoNoticia = {
  rotulo: string;
  titulo: string[]; // 1ª linha em dourado, demais em branco
  subtitulo: string; // aceita **destaque**
  atualizado: string;
  datas: [DataPlantao, DataPlantao];
  atencao: { titulo: string; texto: string; fonte: string; chamada: string };
  ticker: string[];
  arroba: string;
  site: string;
  oab: string;
  trilha?: string; // arquivo em public/
  mostrarCarteira?: boolean;
};

export const plantaoPadrao: PropsPlantaoNoticia = {
  rotulo: "PLANTÃO TRABALHISTA",
  titulo: ["TRABALHADOR,", "ANOTE ESSAS", "DATAS!"],
  subtitulo: "13º salário: os prazos de **2026**",
  atualizado: "ATUALIZADO EM 28/11/2026",
  datas: [
    { rotulo: "1ª PARCELA", data: "30/11", dia: "SEGUNDA-FEIRA", texto: "Metade do salário, **sem descontos** de INSS e Imposto de Renda." },
    { rotulo: "2ª PARCELA", data: "18/12", dia: "SEXTA-FEIRA", texto: "O prazo legal é 20/12, mas cai num **domingo**: o pagamento é antecipado. Aqui entram os descontos." },
  ],
  atencao: {
    titulo: "ATENÇÃO",
    texto: "Não recebeu dentro do prazo? **Guarde seus holerites** e busque orientação.",
    fonte: "Fonte: Lei nº 4.749/1965, arts. 1º e 2º",
    chamada: "SALVE E COMPARTILHE",
  },
  ticker: ["13º SALÁRIO", "1ª PARCELA ATÉ 30/11 (SEGUNDA)", "2ª PARCELA ATÉ 18/12 (SEXTA)", "LEI Nº 4.749/1965", "INFORMATIVO TRABALHISTA"],
  arroba: "@adv.arthurpiresnascimento",
  site: "www.advarthurpires.com.br",
  oab: "OAB/MG 212.111",
  trilha: "audio/plantao-trilha.wav",
  mostrarCarteira: true,
};

// Paleta do perfil (amostrada dos posts publicados)
const cor = {
  marinho: "#050a26",
  marinhoMedio: "#0b1640",
  marinhoClaro: "#142357",
  ouro: "#c9a061",
  ouroClaro: "#f1d9a0",
  branco: "#ffffff",
  suave: "rgba(255,255,255,.72)",
};
const fonteSans = "Montserrat, Inter, 'Helvetica Neue', Arial, sans-serif";
const fonteSerif = marca.fontes.titulo;
const ouroGradiente: React.CSSProperties = {
  background: `linear-gradient(100deg, #b8894a 0%, ${cor.ouroClaro} 40%, ${cor.ouro} 62%, #e9cf94 82%, #a67c3f 100%)`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

// Tempos (frames a 30 fps), alinhados à grade de 120 BPM da trilha (0,5 s)
const T = { data1: 90, data2: 210, atencao: 330, final: 405, total: 480 };
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Texto com **destaque** em dourado. */
const Rico: React.FC<{ texto: string; corDestaque?: string }> = ({ texto, corDestaque = cor.ouro }) => (
  <>
    {texto.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
      p.startsWith("**") ? (
        <span key={i} style={{ color: corDestaque, fontWeight: 700 }}>
          {p.slice(2, -2)}
        </span>
      ) : (
        <React.Fragment key={i}>{p}</React.Fragment>
      ),
    )}
  </>
);

// Texto legal exibido em marca d'água no fundo (Lei 4.090/1962 e Lei 4.749/1965)
const TEXTO_LEI = [
  { t: "LEI Nº 4.090, DE 13 DE JULHO DE 1962", titulo: true },
  { t: "Art. 1º No mês de dezembro de cada ano, a todo empregado será paga, pelo empregador, uma gratificação salarial, independentemente da remuneração a que fizer jus." },
  { t: "LEI Nº 4.749, DE 12 DE AGOSTO DE 1965", titulo: true },
  { t: "Art. 1º A gratificação salarial instituída pela Lei nº 4.090, de 13 de julho de 1962, será paga pelo empregador até o dia 20 de dezembro de cada ano, compensada a importância que, a título de adiantamento, o empregado houver recebido na forma do artigo seguinte." },
  { t: "Art. 2º Entre os meses de fevereiro e novembro de cada ano, o empregador pagará, como adiantamento da gratificação referida no artigo precedente, de uma só vez, metade do salário recebido pelo respectivo empregado no mês anterior." },
  { t: "§ 1º O empregador não estará obrigado a pagar o adiantamento, no mesmo mês, a todos os seus empregados." },
  { t: "§ 2º O adiantamento será pago ao ensejo das férias do empregado, sempre que este o requerer no mês de janeiro do correspondente ano." },
];

/** Fundo: gradiente marinho + texto da lei em marca d'água (rolagem lenta, em perspectiva) + foco de luz de estúdio. */
const Fundo: React.FC<{ focoX: number; focoIntensidade: number }> = ({ focoX, focoIntensidade }) => {
  const frame = useCurrentFrame();
  const rolagem = -frame * 1.1;
  const balanco = Math.sin(frame / 55) * 4;
  const bloco = (k: number) => (
    <div key={k} style={{ paddingBottom: 60 }}>
      {TEXTO_LEI.map((l, i) => (
        <p key={i} style={{ margin: "0 0 34px", fontFamily: l.titulo ? fonteSans : fonteSerif, fontWeight: l.titulo ? 700 : 500, fontSize: l.titulo ? 30 : 40, letterSpacing: l.titulo ? 5 : 0.3, lineHeight: 1.5, textAlign: l.titulo ? "center" : "justify", color: l.titulo ? "rgba(201,160,97,.5)" : "rgba(210,222,255,.55)" }}>
          {l.t}
        </p>
      ))}
    </div>
  );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 95% 70% at 50% 40%, ${cor.marinhoClaro} 0%, ${cor.marinhoMedio} 40%, ${cor.marinho} 74%, #01030f 100%)` }}>
      {/* marca d'água da lei */}
      <AbsoluteFill style={{ perspective: 1400, opacity: 0.12, filter: "blur(1.2px)", WebkitMaskImage: "linear-gradient(180deg, transparent 4%, #000 26%, #000 72%, transparent 96%)", maskImage: "linear-gradient(180deg, transparent 4%, #000 26%, #000 72%, transparent 96%)" }}>
        <div style={{ position: "absolute", left: 40, right: 40, top: 260, transform: `rotateX(24deg) translateY(${rolagem}px)`, transformOrigin: "50% 0%" }}>
          {bloco(0)}
          {bloco(1)}
        </div>
      </AbsoluteFill>
      {/* foco de luz de estúdio: cone de cima + poça de luz */}
      <div style={{ position: "absolute", left: focoX - 560 + balanco * 6, top: -120, width: 1120, height: 1900, opacity: 0.5 * focoIntensidade, background: "linear-gradient(180deg, rgba(150,180,255,.30) 0%, rgba(150,180,255,.10) 55%, rgba(150,180,255,0) 100%)", clipPath: "polygon(44% 0%, 56% 0%, 100% 100%, 0% 100%)", filter: "blur(40px)", transform: `rotate(${balanco * 0.6}deg)`, transformOrigin: "50% 0%", mixBlendMode: "screen" }} />
      <div style={{ position: "absolute", left: focoX - 520, top: 820, width: 1040, height: 900, borderRadius: "50%", opacity: focoIntensidade, background: "radial-gradient(ellipse at center, rgba(130,165,255,.22) 0%, rgba(201,160,97,.08) 45%, rgba(0,0,0,0) 70%)" }} />
      {/* contraluz dourado discreto no topo */}
      <div style={{ position: "absolute", left: 540 - 700, top: -500, width: 1400, height: 1000, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,160,97,.14) 0%, rgba(201,160,97,0) 60%)" }} />
    </AbsoluteFill>
  );
};

/** Escrita "13º SALÁRIO" solta, em dourado, ao lado da carteira (impacto sonoro na trilha em 1,5 s). */
const SeloTreze: React.FC<{ recuo: number; ocultar: number }> = ({ recuo, ocultar }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 45, fps, config: { damping: 15, stiffness: 160 } });
  const escala = interpolate(s, [0, 1], [1.35, 1]);
  const brilho = interpolate(frame, [56, 84], [130, -30], cl); // reflexo atravessando as letras
  const dourado: React.CSSProperties = {
    background: `linear-gradient(100deg, #a67c3f 0%, ${cor.ouro} 30%, #fff3d2 45%, ${cor.ouro} 60%, #b8894a 100%)`,
    backgroundSize: "260% 100%",
    backgroundPosition: `${brilho}% 0`,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
  };
  const t2 = interpolate(frame, [54, 66], [0, 1], { ...cl, easing: curvas.saida });
  return (
    <div style={{ position: "absolute", left: 30, top: 1268, opacity: Math.min(1, s * 1.6) * (1 - recuo) * ocultar, transform: `scale(${escala}) rotate(-4deg)`, transformOrigin: "30% 60%", filter: "drop-shadow(0 10px 22px rgba(0,0,0,.75))" }}>
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <span style={{ ...dourado, fontFamily: fonteSerif, fontWeight: 700, fontSize: 190, lineHeight: 0.9 }}>13</span>
        <span style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 14, marginLeft: 4 }}>
          <span style={{ ...dourado, fontFamily: fonteSerif, fontWeight: 700, fontSize: 70, lineHeight: 0.9 }}>o</span>
          <span style={{ width: 34, height: 6, borderRadius: 3, marginTop: 4, background: `linear-gradient(90deg, ${cor.ouro}, ${cor.ouroClaro})` }} />
        </span>
      </div>
      <div style={{ marginTop: 6, marginLeft: 8, fontFamily: fonteSans, fontWeight: 800, fontSize: 32, letterSpacing: 7, color: cor.ouroClaro, opacity: t2, transform: `translateY(${(1 - t2) * 14}px)` }}>SALÁRIO</div>
    </div>
  );
};

const BarraTopo: React.FC<{ arroba: string; site: string; ocultar: number }> = ({ arroba, site, ocultar }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 12], [0, 1], cl) * ocultar;
  const estilo: React.CSSProperties = { fontFamily: fonteSans, fontWeight: 600, fontSize: 21, letterSpacing: 2.5, color: "rgba(255,255,255,.6)" };
  return (
    <div style={{ position: "absolute", top: 118, left: 64, right: 64, display: "flex", alignItems: "center", gap: 18, opacity: o }}>
      <span style={estilo}>{arroba}</span>
      <div style={{ flex: 1, borderTop: "2px dotted rgba(201,160,97,.45)" }} />
      <span style={estilo}>{site}</span>
    </div>
  );
};

const Selo: React.FC<{ texto: string; ocultar: number }> = ({ texto, ocultar }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 2, fps, config: molas.natural });
  const pulso = 0.55 + 0.45 * Math.abs(Math.sin(frame / 9));
  return (
    <div style={{ position: "absolute", top: 300, width: "100%", display: "flex", justifyContent: "center", opacity: s * ocultar }}>
      <div style={{ transform: `scale(${interpolate(s, [0, 1], [0.7, 1])})`, display: "flex", alignItems: "center", gap: 16, padding: "14px 30px", borderRadius: 60, border: `2px solid ${cor.ouro}`, background: "rgba(201,160,97,.12)" }}>
        <div style={{ width: 16, height: 16, borderRadius: "50%", background: cor.ouro, opacity: pulso, boxShadow: `0 0 ${18 * pulso}px ${cor.ouro}` }} />
        <span style={{ fontFamily: fonteSans, fontWeight: 700, fontSize: 27, letterSpacing: 6, color: cor.ouroClaro }}>{texto}</span>
      </div>
    </div>
  );
};

const Logo: React.FC<{ largura: number; style?: React.CSSProperties; versao?: "branca" | "dourada" }> = ({ largura, style, versao = "branca" }) => (
  <Img src={staticFile(`marca/logo-${versao}.png`)} style={{ width: largura, ...style }} />
);

const Gancho: React.FC<{ p: PropsPlantaoNoticia }> = ({ p }) => {
  const frame = useCurrentFrame();
  const saida = interpolate(frame, [T.data1 - 8, T.data1 + 2], [0, 1], { ...cl, easing: curvas.entrada });
  return (
    <div style={{ position: "absolute", top: 392, width: "100%", textAlign: "center", opacity: 1 - saida, transform: `translateY(${-50 * saida}px)` }}>
      {p.titulo.map((linha, i) => {
        const t = interpolate(frame, [6 + i * 5, 22 + i * 5], [0, 1], { ...cl, easing: curvas.expressiva });
        return (
          <div key={i} style={{ overflow: "hidden", height: 106 }}>
            <div
              style={{
                fontFamily: fonteSerif,
                fontWeight: 600,
                fontSize: 100,
                lineHeight: "106px",
                letterSpacing: 1,
                transform: `translateY(${(1 - t) * 106}px)`,
                ...(i === 0 ? ouroGradiente : { color: cor.branco }),
              }}
            >
              {linha}
            </div>
          </div>
        );
      })}
      <div style={{ marginTop: 20, fontFamily: fonteSans, fontWeight: 500, fontSize: 38, color: cor.suave, opacity: interpolate(frame, [22, 34], [0, 1], cl), transform: `translateY(${interpolate(frame, [22, 34], [20, 0], { ...cl, easing: curvas.saida })}px)` }}>
        <Rico texto={p.subtitulo} />
      </div>
    </div>
  );
};

const CartaoData: React.FC<{ d: DataPlantao; inicio: number; top: number; brilhoAtivo: number }> = ({ d, inicio, top, brilhoAtivo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - inicio;
  const s = spring({ frame: f, fps, config: molas.natural });
  const saida = interpolate(frame, [T.atencao, T.atencao + 14], [0, 1], { ...cl, easing: curvas.entrada });
  const linha = interpolate(f, [4, 26], [0, 100], { ...cl, easing: curvas.saida });
  const brilho = interpolate(f, [10, 40], [-40, 140], cl);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 70,
        width: 940,
        opacity: s * (1 - saida) * brilhoAtivo,
        transform: `translateX(${(1 - s) * 140}px) translateY(${-80 * saida}px) scale(${interpolate(s, [0, 1], [0.94, 1])})`,
        borderRadius: 30,
        border: `2px solid rgba(201,160,97,.8)`,
        background: "linear-gradient(160deg, rgba(17,30,78,.94) 0%, rgba(6,11,38,.95) 100%)",
        boxShadow: "0 30px 80px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.08)",
        padding: "36px 46px 40px",
        overflow: "hidden",
      }}
    >
      {/* filete dourado superior */}
      <div style={{ position: "absolute", top: 0, left: 0, height: 5, width: `${linha}%`, background: `linear-gradient(90deg, ${cor.ouro}, ${cor.ouroClaro})` }} />
      {/* reflexo */}
      <div style={{ position: "absolute", top: "-60%", left: `${brilho}%`, width: "22%", height: "220%", transform: "rotate(18deg)", background: "linear-gradient(90deg, rgba(241,217,160,0), rgba(241,217,160,.14), rgba(241,217,160,0))" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <span style={{ fontFamily: fonteSans, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: cor.suave, marginRight: 14, marginBottom: 40, opacity: interpolate(f, [6, 16], [0, 1], cl) }}>ATÉ</span>
          {d.data.split("").map((c, i) => {
            const t = interpolate(f, [6 + i * 2.5, 20 + i * 2.5], [0, 1], { ...cl, easing: curvas.recuo });
            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  fontFamily: fonteSerif,
                  fontWeight: 700,
                  fontSize: 178,
                  lineHeight: 1,
                  ...ouroGradiente,
                  opacity: Math.min(1, t * 1.4),
                  transform: `translateY(${(1 - t) * -90}px)`,
                  filter: `blur(${(1 - Math.min(1, t)) * 10}px)`,
                }}
              >
                {c}
              </span>
            );
          })}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, opacity: interpolate(f, [14, 26], [0, 1], cl) }}>
          <div style={{ alignSelf: "flex-start", fontFamily: fonteSans, fontWeight: 800, fontSize: 27, letterSpacing: 2, color: cor.marinho, background: `linear-gradient(90deg, ${cor.ouro}, ${cor.ouroClaro})`, padding: "10px 20px", borderRadius: 10 }}>{d.rotulo}</div>
          <div style={{ fontFamily: fonteSans, fontWeight: 600, fontSize: 24, letterSpacing: 4, color: cor.suave }}>{d.dia}</div>
        </div>
      </div>
      <div style={{ marginTop: 22, height: 1, background: "rgba(201,160,97,.35)", width: `${linha}%` }} />
      <div style={{ marginTop: 22, fontFamily: fonteSans, fontWeight: 500, fontSize: 36, lineHeight: 1.35, color: cor.branco, opacity: interpolate(f, [18, 30], [0, 1], cl), transform: `translateY(${interpolate(f, [18, 30], [16, 0], { ...cl, easing: curvas.saida })}px)` }}>
        <Rico texto={d.texto} corDestaque={cor.ouroClaro} />
      </div>
    </div>
  );
};

const IconeAlerta: React.FC<{ tamanho: number }> = ({ tamanho }) => (
  <svg width={tamanho} height={tamanho} viewBox="0 0 100 100">
    <defs>
      <linearGradient id="ouroAlerta" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={cor.ouroClaro} />
        <stop offset="1" stopColor="#a67c3f" />
      </linearGradient>
    </defs>
    <path d="M50 6 L96 90 Q98 95 92 95 L8 95 Q2 95 4 90 Z" fill="url(#ouroAlerta)" />
    <rect x="45" y="34" width="10" height="34" rx="5" fill={cor.marinho} />
    <circle cx="50" cy="80" r="6" fill={cor.marinho} />
  </svg>
);

const IconeSalvar: React.FC<{ tamanho: number }> = ({ tamanho }) => (
  <svg width={tamanho} height={tamanho * 1.25} viewBox="0 0 40 50">
    <path d="M4 4 H36 V46 L20 34 L4 46 Z" fill="none" stroke={cor.ouro} strokeWidth="4" strokeLinejoin="round" />
  </svg>
);

const Atencao: React.FC<{ a: PropsPlantaoNoticia["atencao"]; atualizado: string }> = ({ a, atualizado }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - (T.atencao + 8);
  const sIcone = spring({ frame: f, fps, config: molas.elastica });
  const t = (i: number) => interpolate(f, [6 + i * 5, 20 + i * 5], [0, 1], { ...cl, easing: curvas.saida });
  const saida = interpolate(frame, [T.final - 4, T.final + 8], [0, 1], cl);
  return (
    <div style={{ position: "absolute", top: 470, left: 80, right: 80, textAlign: "center", opacity: 1 - saida, transform: `scale(${1 - 0.05 * saida})` }}>
      <div style={{ transform: `scale(${sIcone})`, opacity: Math.min(1, sIcone) }}>
        <IconeAlerta tamanho={120} />
      </div>
      <div style={{ fontFamily: fonteSerif, fontWeight: 600, fontSize: 120, lineHeight: 1.05, ...ouroGradiente, opacity: t(0), transform: `translateY(${(1 - t(0)) * 30}px)` }}>{a.titulo}</div>
      <div style={{ marginTop: 24, fontFamily: fonteSans, fontWeight: 500, fontSize: 46, lineHeight: 1.35, color: cor.branco, opacity: t(1), transform: `translateY(${(1 - t(1)) * 24}px)` }}>
        <Rico texto={a.texto} corDestaque={cor.ouroClaro} />
      </div>
      <div style={{ margin: "44px auto 0", display: "inline-block", padding: "18px 34px", border: `2px solid rgba(201,160,97,.7)`, borderRadius: 18, fontFamily: fonteSans, fontWeight: 600, fontSize: 27, letterSpacing: 1, color: cor.suave, opacity: t(2) }}>{a.fonte}<div style={{ marginTop: 8, fontSize: 20, letterSpacing: 4, color: cor.ouro }}>{atualizado}</div></div>
      <div style={{ marginTop: 50, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: t(3) }}>
        <IconeSalvar tamanho={34} />
        <span style={{ fontFamily: fonteSans, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: cor.ouroClaro }}>{a.chamada}</span>
      </div>
    </div>
  );
};

const Ticker: React.FC<{ itens: string[] }> = ({ itens }) => {
  const frame = useCurrentFrame();
  const entrada = interpolate(frame, [T.data1 + 4, T.data1 + 18], [0, 1], { ...cl, easing: curvas.saida });
  const saida = interpolate(frame, [T.final - 6, T.final + 6], [0, 1], cl);
  const texto = itens.join("   •   ") + "   •   ";
  const larguraTexto = texto.length * 15.5; // aproximação para Montserrat 600 26px com tracking
  const x = -((frame * 3.4) % larguraTexto);
  return (
    <div style={{ position: "absolute", top: 1468, left: 0, width: 1080, height: 74, display: "flex", opacity: entrada * (1 - saida), transform: `translateY(${(1 - entrada) * 60}px)`, borderTop: `2px solid ${cor.ouro}`, borderBottom: "1px solid rgba(201,160,97,.4)", background: "rgba(3,7,28,.92)" }}>
      <div style={{ zIndex: 2, flexShrink: 0, display: "flex", alignItems: "center", padding: "0 26px", background: `linear-gradient(90deg, ${cor.ouro}, ${cor.ouroClaro})`, fontFamily: fonteSans, fontWeight: 800, fontSize: 25, letterSpacing: 3, color: cor.marinho }}>PLANTÃO</div>
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, height: 72, display: "flex", alignItems: "center", whiteSpace: "nowrap", transform: `translateX(${x}px)`, fontFamily: fonteSans, fontWeight: 600, fontSize: 26, letterSpacing: 2, color: cor.branco }}>
          {texto.repeat(4)}
        </div>
      </div>
    </div>
  );
};

const Assinatura: React.FC<{ p: PropsPlantaoNoticia }> = ({ p }) => {
  const frame = useCurrentFrame();
  const f = frame - (T.final + 4);
  const revela = interpolate(f, [0, 22], [100, 0], { ...cl, easing: curvas.cinematica });
  const escala = interpolate(f, [0, 75], [1.08, 1], { ...cl, easing: curvas.saida });
  const linha = interpolate(f, [14, 36], [0, 1], { ...cl, easing: curvas.saida });
  const t = (i: number) => interpolate(f, [24 + i * 6, 38 + i * 6], [0, 1], { ...cl, easing: curvas.saida });
  const brilho = interpolate(f, [20, 50], [-30, 130], cl);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: f < 0 ? 0 : 1 }}>
      <div style={{ position: "absolute", width: 1100, height: 1100, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,160,97,.22) 0%, rgba(201,160,97,0) 60%)", opacity: interpolate(f, [0, 30], [0, 1], cl) }} />
      <div style={{ marginTop: -120, position: "relative", transform: `scale(${escala})`, clipPath: `inset(0 ${revela}% 0 0)` }}>
        <Logo largura={820} />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: `${brilho}%`, width: "16%", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.35), rgba(255,255,255,0))", mixBlendMode: "screen", transform: "skewX(-18deg)" }} />
      </div>
      <div style={{ marginTop: 56, width: 520 * linha, height: 2, background: `linear-gradient(90deg, rgba(201,160,97,0), ${cor.ouro}, rgba(201,160,97,0))` }} />
      <div style={{ marginTop: 40, fontFamily: fonteSans, fontWeight: 600, fontSize: 38, letterSpacing: 1, color: cor.ouroClaro, opacity: t(0), transform: `translateY(${(1 - t(0)) * 20}px)` }}>{p.arroba}</div>
      <div style={{ marginTop: 18, fontFamily: fonteSans, fontWeight: 600, fontSize: 24, letterSpacing: 6, color: "rgba(255,255,255,.6)", opacity: t(1) }}>{p.oab}</div>
    </AbsoluteFill>
  );
};

export const PlantaoNoticia: React.FC<PropsPlantaoNoticia> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ocultarFinal = interpolate(frame, [T.final - 6, T.final + 6], [1, 0], cl);

  // Carteira: entra como herói (gancho), recua para o fundo nas datas e sai na assinatura
  const entrada = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 90, mass: 1.2 } });
  const recuo = interpolate(frame, [T.data1 - 6, T.data1 + 22], [0, 1], { ...cl, easing: curvas.cinematica });
  const cx = interpolate(recuo, [0, 1], [0, 300]);
  const cy = interpolate(entrada, [0, 1], [760, 0]) + interpolate(recuo, [0, 1], [0, -60]);
  const cEscala = interpolate(entrada, [0, 1], [1.35, 1]) * interpolate(recuo, [0, 1], [1, 0.7]);
  const cOpac = Math.min(1, entrada * 1.5) * interpolate(recuo, [0, 1], [1, 0.28]) * ocultarFinal;
  const cBlur = interpolate(recuo, [0, 1], [0, 5]);
  const cRot = interpolate(entrada, [0, 1], [-30, -7]);

  // destaque do cartão ativo
  const brilho1 = interpolate(frame, [T.data2, T.data2 + 14, 296, 310], [1, 0.5, 0.5, 1], cl);

  return (
    <AbsoluteFill style={{ backgroundColor: cor.marinho, overflow: "hidden" }}>
      <Fundo focoX={540 + cx} focoIntensidade={1 - 0.6 * recuo} />
      {p.mostrarCarteira !== false && (
        <>
          <div style={{ position: "absolute", left: 540 - 270, top: 990, opacity: cOpac, filter: cBlur > 0.1 ? `blur(${cBlur}px)` : undefined, transform: `translate(${cx}px, ${cy}px) scale(${cEscala})` }}>
            <CarteiraTrabalho largura={540} rotacao={{ x: 14, y: -20, z: cRot }} brilhoInicio={30} brilhoDuracao={34} notas={4} notasInicio={34} />
          </div>
          <SeloTreze recuo={recuo} ocultar={ocultarFinal} />
        </>
      )}
      <BarraTopo arroba={p.arroba} site={p.site} ocultar={ocultarFinal} />
      <div style={{ position: "absolute", top: 172, width: "100%", display: "flex", justifyContent: "center", opacity: interpolate(frame, [4, 18], [0, 0.95], cl) * ocultarFinal }}>
        <Logo largura={196} />
      </div>
      <Selo texto={p.rotulo} ocultar={ocultarFinal} />
      {frame < T.data1 + 4 && <Gancho p={p} />}
      {frame >= T.data1 && frame < T.atencao + 16 && (
        <>
          <CartaoData d={p.datas[0]} inicio={T.data1} top={420} brilhoAtivo={brilho1} />
          {frame >= T.data2 && <CartaoData d={p.datas[1]} inicio={T.data2} top={940} brilhoAtivo={1} />}
        </>
      )}
      {frame >= T.atencao + 6 && frame < T.final + 10 && <Atencao a={p.atencao} atualizado={p.atualizado} />}
      {frame < T.final + 8 && <Ticker itens={p.ticker} />}
      {frame >= T.final && <Assinatura p={p} />}
      <Vinheta intensidade={0.5} />
      <GraoFilme opacidade={0.03} />
      {p.trilha ? <Audio src={staticFile(p.trilha)} /> : null}
    </AbsoluteFill>
  );
};

export const DURACAO_PLANTAO = T.total;
