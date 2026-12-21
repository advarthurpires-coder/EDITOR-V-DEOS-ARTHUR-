# Ficha de referência — Aftermovie de evento (Cantatas de Natal)

**Recebida em:** 2026-12-21 · **Enviada por:** Dr. Arthur Pires, como referência de edição
**Material:** 3 vídeos verticais de resumo (aftermovie) de cantatas de Natal em igrejas, publicados nos perfis de
Instagram das próprias igrejas. São de terceiros: **referência de estilo, não material reutilizável**
(originais não versionados; ver `README.md` desta pasta).

Os três têm a mesma assinatura técnica (mesmo container, mesmo bitrate, mesmos elementos gráficos),
o que indica **o mesmo editor ou o mesmo template**. Por isso a ficha descreve um **estilo**, com três variações.

## 1. Dados técnicos medidos

| | Vídeo A (Save Church) | Vídeo B (Igreja Athos) | Vídeo C (Freedom Americana) |
|---|---|---|---|
| Resolução / fps | 720×1280 (9:16) · 30 fps | 720×1280 · 30 fps | 720×1280 · 30 fps |
| Duração | 59,9 s | 68,6 s | 43,6 s |
| Vídeo / áudio | H.264 ~2,4 Mb/s · AAC 44,1 kHz estéreo | idem | idem |
| Loudness integrado | −13,7 LUFS | −13,7 LUFS | −13,5 LUFS |
| Pico real | **+0,1 dBTP** (clipa) | +0,1 dBTP | +0,1 dBTP |
| LRA | 2,6 LU (muito comprimido) | 8,0 LU | 3,2 LU |
| Planos detectados* | ~20 (muitas fusões/light leaks escondem cortes) | ~30 | ~41 |
| Duração mediana do plano | ~2–3 s | 1,24 s | 0,90 s |
| Luma média / saturação média (0–255) | 64 / 21,8 | 55 / 14,6 (abre em P&B) | 68 / 18,6 |
| Andamento estimado da trilha** | ~100 BPM | ~86 BPM (ou 172) | ~86 BPM (ou 172) |

\* `ffmpeg select='gt(scene,0.2)'`; cortes a menos de 0,15 s um do outro agrupados.
\** autocorrelação de onsets (estimativa grosseira; `estudio.py batidas` dá o valor preciso quando o HyperFrames está instalado).

**Leitura:** trilha musical masterizada "alta" (−13,5 LUFS, sem margem de pico); imagem escura e contrastada
(luma média baixa, palco com luz de show); corte cada vez mais rápido do vídeo A (contemplativo) ao C (energético).

## 2. Estrutura (a "receita" comum aos três)

| Bloco | Tempo | O que acontece | Função |
|---|---|---|---|
| **Gancho** | 0–2 (até 4) s | Montagem-relâmpago: planos de **0,13–0,17 s (4–5 quadros)** passando por todos os momentos do evento (B: em **preto e branco**). Em A, no lugar disso, título "Cantata de Natal" sobre o cenário do presépio | Mostra a escala do evento e prende antes do 1º segundo |
| **Desenvolvimento** | 2 s → ~85% | Cortes no tempo da música; alternância **plano aberto (palco/plateia) ↔ plano fechado (rosto, mãos, instrumento)**; palco → artistas → plateia emocionada (mãos levantadas, crianças) | Narrativa de emoção crescente |
| **Fala-âncora** (C) | ~4–7 s | Trecho do pastor falando, com **legenda palavra a palavra gigante** ("VEM", "SE"…) centralizada, branca, sem caixa | Dá "voz" ao vídeo sem narrador |
| **Clímax** | ~80–90% | Planos mais largos, fogos frios/faíscas, chuva de papel, plateia de pé | Pico emocional |
| **Fechamento** | últimos 5–10 s | **Flash branco/creme** → arte-chave do evento (pôster / logo dourado) → logo da igreja em fundo preto → **cartão final com ícone do Instagram + @perfil** (ícone alterna branco ↔ gradiente) | Assinatura + CTA de seguir |

## 3. Elementos de edição, um a um

### Ritmo e cortes
- **Abertura em rajada** de 4–5 quadros por plano (B e C): ~12 planos em 2 s.
- Corpo: A ≈ 3 s por plano; B ≈ 1,2 s (e trechos longos de 2,4 s = 4 tempos a ~100 BPM); C ≈ 0,9 s, muito regular — **cut on beat**.
- Um ou dois planos "respiro" longos (5–9 s) para um solo ou um momento-chave.

### Transições
- **Corte seco** na maioria (no tempo).
- **Flash branco/creme** de ~0,2–0,3 s marcando viradas de bloco (A em 7,0 s; B antes do encerramento; A antes do pôster).
- **Light leak** laranja/amarelo (A: 0,6 s, 1,8 s, 2,7–3,0 s) por cima dos cortes — dá o tom "quente" e esconde a emenda.
- **Fade para escuro** sobre a arte final (C) antes do cartão do Instagram.

### Movimento
- Câmera na mão (celular), com **estabilização** e leve **push-in/drift**; aparentemente sem tremido forte.
- Possível câmera lenta leve em planos de plateia (não confirmado por medição).

### Cor
- Contraste alto, pretos profundos, realces de palco preservados; a cor **é a da luz do palco** (vermelho, azul, verde)
  — não há LUT uniforme forte, há **realce de saturação e contraste**.
- B: abertura inteira em **P&B de alto contraste** → passa para cor quando a música "abre" (~4 s).
- A: realce quente com light leaks.

### Tipografia e grafismos
- **Marca d'água fixa** do perfil: ícone do Instagram (branco, às vezes com animação para o gradiente) + **@perfil em caixa-alta,
  fonte condensada** (estilo Bebas/Anton), pequena, alinhada à direita.
  - A posição **muda conforme o plano** (canto superior direito ↔ meio-esquerda ↔ terço inferior) para não cobrir rostos.
  - Em A, abaixo do @, **letreiro rolante (marquee) com os créditos das músicas** (artista · faixa), cinza claro, com
    máscara de fade nas bordas.
- **Título de abertura** (A): "Cantata" condensada + "de Natal" em **script/manuscrita**, branca, centro-inferior.
- **Legenda da fala** (C): uma palavra por vez, sans bold caixa-alta, branca, grande, centralizada no peito do orador.
- Arte-chave final (pôster / logo dourado) segurada ~1–2 s.

### Sobreposições (overlays)
- **Neve/partículas brancas** (C), **faíscas** e chuva de papel (reais do palco, realçadas).
- Light leaks (A).

### Áudio
- **Trilha única** (ou medley) do louvor do próprio evento em primeiro plano; voz do pastor entra por cima em C.
- Masterizado alto e muito comprimido (LRA 2,6–3,2 LU em A e C).
- **Problema técnico:** pico +0,1 dBTP (clipa na conversão do Instagram). **Não copiar:** usar −14 LUFS / −1,5 dBTP.

## 4. Como recriar no estúdio (com o estado real de cada recurso)

| Técnica da referência | Recurso do catálogo | Estado | Comando / componente |
|---|---|---|---|
| Estilo geral | `estilos.event-aftermovie` / `estilos.religious-worship` | 📋 catalogado | orquestração manual pelos itens abaixo (esta ficha é a especificação) |
| Cortes no tempo da música | `montagem.beat-cut`, `audio.beat-detection` | ✅ | `estudio.py batidas trilha.mp3` · `estudio.py montagem-ritmo saida.mp4 trilha.mp3 clipes/*.mp4 --a-cada 2` (A/B) ou `--a-cada 1` (C) |
| Abertura em rajada (4–5 quadros/plano) | `montagem.beat-cut` | ✅ (montagem manual) | `estudio.py cortar` em trechos de 0,15 s + `juntar` (o `montagem-ritmo` corta só em batidas inteiras: `--a-cada` é inteiro) |
| Abertura em P&B → cor | `color_grading.black-and-white` | ✅ | `estudio.py cor --preset pb` só no trecho do gancho |
| Flash branco | `transicoes.flash-cut` | ✅ | `estudio.py transicao a b out --tipo flash --duracao 0.3` |
| Light leak | `transicoes.light-leak-transition` | ✅ | `estudio.py transicao-shader a b out --shader light-leak --duracao 0.8` |
| Neve / partículas | `vfx.snow-effect` | ✅ | `blocos.py sobrepor video.mp4 snow saida.mp4 --inicio 1` |
| Legenda gigante palavra a palavra | `legendas_tipografia.word-by-word-captions` / `kinetic-typography` | ✅ (transcrição ainda sem modelo Whisper neste ambiente) | `LegendaDinamica estilo="gigante"` ou `"palavra"` |
| Título de abertura (condensada + script) | `legendas_tipografia.cinematic-titles` / `title-card` | ✅ | `TituloCinematico` (trocar fontes em `marca.ts` só para a peça) |
| Câmera lenta em plateia | `montagem.slow-motion` | ✅ | `estudio.py velocidade in out --fator 0.5 --suave` |
| Push-in leve | `vfx zoom-in` | ✅ | `estudio.py vfx in out --efeito zoom-in` |
| Marca d'água @perfil com ícone, reposicionável | — | ❌ não existe | **a desenvolver** (componente Remotion `MarcaPerfil` com posição por cena) |
| Letreiro de créditos musicais (marquee) | — | ❌ não existe | **a desenvolver** (junto com `MarcaPerfil`) |
| Cartão final "siga @perfil" | `templates.youtube-outro` (adaptar) / `interfaces_mockups.comment-cta` | ✅ (adaptação 9:16) | `EncerramentoYoutube` como base |
| Template completo de aftermovie | `templates.event-aftermovie-template` | ✅ implementado | Remotion `Aftermovie` + `projetos/aftermovie/normalizar.py`; exemplo real: `projetos/aftermovie/cantata-natal-2026.py` |
| Áudio final | `audio` / `exportar` | ✅ | `estudio.py audio --lufs -14` · `exportar --plataforma reels` (1080×1920; a referência é só 720p) |

## 5. Adaptação para o escritório (Arthur Pires Advocacia)

Usos naturais: palestra/aula ministrada pelo Dr. Arthur, evento da OAB, inauguração ou aniversário do escritório,
confraternização de fim de ano, participação em congresso.

- **Manter:** gancho-rajada de 2 s, corte no tempo, alternância aberto/fechado, flash branco entre blocos,
  fala-âncora com legenda palavra a palavra (um trecho forte da palestra), arte-chave + logo no fim.
- **Trocar:** cores de palco pelas da marca (`marca.ts`: azul-marinho + dourado; o logo dourado do vídeo C
  combina naturalmente com o dourado do escritório); tipografia Playfair Display + Inter no lugar de condensada/script;
  ritmo do vídeo A/B (mais sóbrio) em vez do C para conteúdo institucional.
- **Evitar:** pico acima de −1,5 dBTP; música sem licença (usar trilha licenciada, não a da referência);
  rostos de clientes, crianças ou terceiros sem autorização (LGPD); promessa de resultado ou ostentação de êxitos
  na legenda (Provimento CFOAB 205/2021).
- **Duração-alvo:** 40–60 s (as referências têm 44–69 s).

## 6. Como a análise foi feita (para repetir em novas referências)

```bash
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of compact v.mp4
ffmpeg -hide_banner -i v.mp4 -filter:v "select='gt(scene,0.2)',showinfo" -an -f null - 2>&1 | grep -o "pts_time:[0-9.]*"
ffmpeg -i v.mp4 -af loudnorm=print_format=summary -f null - 2>&1 | tail -12
ffmpeg -i v.mp4 -vf "fps=2,signalstats,metadata=print:file=-" -an -f null -   # YAVG / SATAVG
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 v.mp4)
ffmpeg -i v.mp4 -vf "fps=20/$D,scale=240:-1,drawtext=text='%{pts\:hms}':x=4:y=4:fontsize=14:fontcolor=yellow,tile=10x2" -frames:v 1 folha.png
ffmpeg -t 4 -i v.mp4 -vf "fps=5,scale=200:-1,tile=10x2" -frames:v 1 abertura.png   # gancho quadro a quadro
```

Limitação desta análise: sem transcrição (modelo Whisper bloqueado pela rede do ambiente) — as palavras da fala
do vídeo C foram lidas nos quadros, não no áudio; o BPM é estimativa.
