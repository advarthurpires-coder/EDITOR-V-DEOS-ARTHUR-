import React from "react";
import { Composition, staticFile } from "remotion";
import type { Caption } from "@remotion/captions";
import { Vinheta } from "./Vinheta";
import { ArthurShowcase } from "./ArthurShowcase";
import { Vitrine } from "./composicoes/Vitrine";
import { ReelsJuridico, PropsReelsJuridico } from "./composicoes/ReelsJuridico";
import { TransicaoShader, PropsTransicaoShader } from "./componentes/TransicaoShader";
import { AberturaYoutube, EncerramentoYoutube } from "./composicoes/YoutubeAberturaEncerramento";
import { PlantaoNoticia, plantaoPadrao, DURACAO_PLANTAO } from "./composicoes/PlantaoNoticia";
import { InformativoFoto, informativoFotoPadrao, DURACAO_INFORMATIVO_FOTO } from "./composicoes/InformativoFoto";
import { ReelsAudioWhats, reelsAudioWhatsPadrao, DURACAO_REELS_AUDIO } from "./composicoes/ReelsAudioWhats";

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

export const RemotionRoot: React.FC = () => (
  <>
    {/* Composição original preservada: vinheta vertical 9:16 */}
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

    {/* Informativo estilo notícia (9:16), 100% motion, padrão visual do perfil do escritório. Props: ver plantaoPadrao */}
    <Composition id="PlantaoNoticia" component={PlantaoNoticia} durationInFrames={DURACAO_PLANTAO} fps={30} width={1080} height={1920} defaultProps={plantaoPadrao} />

    {/* Informativo realista sobre FOTO (9:16): título + itens/datas, câmera viva, assinatura. Props: ver informativoFotoPadrao */}
    <Composition id="InformativoFoto" component={InformativoFoto} durationInFrames={DURACAO_INFORMATIVO_FOTO} fps={30} width={1080} height={1920} defaultProps={informativoFotoPadrao} />

    {/* InformativoFoto + balão de áudio estilo WhatsApp tocando, legendas e emojis (áudio mixado fora, no FFmpeg) */}
    <Composition id="ReelsAudioWhats" component={ReelsAudioWhats} durationInFrames={DURACAO_REELS_AUDIO} fps={30} width={1080} height={1920} defaultProps={reelsAudioWhatsPadrao} />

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
