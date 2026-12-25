import React from "react";
import { Composition, staticFile } from "remotion";
import type { Caption } from "@remotion/captions";
import { Vinheta } from "./Vinheta";
import { ArthurShowcase } from "./ArthurShowcase";
import { Vitrine } from "./composicoes/Vitrine";
import { ReelsJuridico, PropsReelsJuridico } from "./composicoes/ReelsJuridico";
import { TransicaoShader, PropsTransicaoShader } from "./componentes/TransicaoShader";
import { ConviteCasamento, PropsConvite } from "./composicoes/ConviteCasamento";
import { AberturaYoutube, EncerramentoYoutube } from "./composicoes/YoutubeAberturaEncerramento";

const padraoTransicao: PropsTransicaoShader = {
  videoA: "exemplo-a.mp4", videoB: "exemplo-b.mp4", shader: "whip-pan",
  duracaoA: 3, duracaoB: 3, transicao: 0.8, largura: 1920, altura: 1080, fps: 30,
};

const padraoReels: PropsReelsJuridico = {
  gancho: "Atenção ao prazo!",
  legendas: [],
  estiloLegenda: "karaoke",
  nome: "Dr. Arthur Pires",
  cargo: "Advogado",
  cta: "Siga para mais conteúdos jurídicos",
  duracaoSegundos: 11,
};

// Textos-modelo; os reais vão em public/convite/props.json (fora do Git) via --props
const metaEscrita = { w: 400, h: 200, px: 260, base: 150 };
const padraoConvite: PropsConvite = {
  abertura: "Uma história de amor\nmerece ser celebrada.", frases: ["Frase um", "Frase dois", "Frase três"], chamada: "COM MUITO AMOR, CONVIDAMOS VOCÊ",
  celebrar: "Para celebrar o nosso casamento", data: ["01", "01", "2030"], horario: "Sábado, às 16h", local: "Local", alegria: "Será uma alegria!",
  comoChegarLocal: "Local", comoChegarData: "Data · hora", instrucaoQr: "Aponte a câmera do celular\npara abrir a localização.", dataFinal: "01.01.2030",
  escrita: { nome1: metaEscrita, nome2: metaEscrita, esperamos: metaEscrita, comochegar: metaEscrita },
};

export const RemotionRoot: React.FC = () => (
  <>
    {/* Composição original preservada: vinheta vertical 9:16 */}
    <Composition id="ConviteCasamento" component={ConviteCasamento} durationInFrames={1350} fps={30} width={1080} height={1920} defaultProps={padraoConvite} />
    <Composition id="Vinheta" component={Vinheta} durationInFrames={120} fps={30} width={1080} height={1920} defaultProps={{ titulo: "Arthur Pires", subtitulo: "Advocacia" }} />

    {/* Demonstrações executáveis: hook, zoom, counters, barras, phone mockup, giant captions, glass/CTA */}
    <Composition id="ArthurShowcase" component={ArthurShowcase} durationInFrames={320} fps={30} width={1080} height={1920} />

    {/* Vitrine dos componentes reutilizáveis de src/componentes (16:9) — referência visual e teste */}
    <Composition id="Vitrine" component={Vitrine} durationInFrames={360} fps={30} width={1920} height={1080} />

    {/* Template Reels/TikTok/Shorts jurídico (9:16). Props: video, gancho, legendas (Caption[]), estiloLegenda, nome, cargo, cta, duracaoSegundos */}
    <Composition
      id="ReelsJuridico"
      component={ReelsJuridico}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={padraoReels}
      calculateMetadata={async ({ props }) => {
        let legendas = props.legendas;
        if (!legendas.length) {
          const r = await fetch(staticFile("legendas-exemplo.json"));
          legendas = (await r.json()) as Caption[];
        }
        return { durationInFrames: Math.round(props.duracaoSegundos * 30), props: { ...props, legendas } };
      }}
    />

    {/* Abertura e encerramento de canal (16:9), sem marcas de terceiros */}
    <Composition id="AberturaYoutube" component={AberturaYoutube} durationInFrames={120} fps={30} width={1920} height={1080}
      defaultProps={{ titulo: "Arthur Pires", subtitulo: "Direito explicado" }} />
    <Composition id="EncerramentoYoutube" component={EncerramentoYoutube} durationInFrames={300} fps={30} width={1920} height={1080}
      defaultProps={{ titulo: "Obrigado por assistir", chamada: "Inscreva-se e ative as notificações", cartoes: ["Próximo vídeo", "Vídeo recomendado"] }} />

    {/* Transição GLSL (shaders dos blocos HyperFrames) entre dois clipes reais — use via: python3 scripts/estudio.py transicao-shader */}
    <Composition
      id="TransicaoShader"
      component={TransicaoShader}
      defaultProps={padraoTransicao}
      fps={30}
      width={1920}
      height={1080}
      durationInFrames={156}
      calculateMetadata={({ props }) => ({
        fps: props.fps,
        width: props.largura,
        height: props.altura,
        durationInFrames: Math.round((props.duracaoA + props.duracaoB - props.transicao) * props.fps),
      })}
    />
  </>
);
