# FASE 1 — DIAGNÓSTICO DA MARCA E DOS ATIVOS

**Arthur Pires Nascimento Sociedade Individual de Advocacia, Patrocínio/MG**
Data da auditoria: 27/11/2026 · Plano de tráfego pago (Google Ads + ChatGPT Ads) · Documento 01 de 07

> **Veredito:** **não anunciar ainda.** A prontidão geral é de **3/10**. A marca está pronta: o Manual v1.0 foi validado e o posicionamento é claro. O que não está pronto é a parte que recebe o clique. Faltam páginas por área. O site exibe depoimentos que falam de resultado, o que é incompatível com o Provimento 205/2021. Também não há rastreamento de conversão. Se gastar hoje, o dinheiro compra cliques que não serão medidos, levados para uma página genérica e expostos a risco ético.

---

## 0. O que foi analisado e como

| Fonte | Situação | Observação |
|---|---|---|
| Manual de Marca v1.0 (validado em 07/10/2026) | ✅ Lido na íntegra | Skill `manual-marca-escritorio`. É a base de tom, paleta e vedações deste plano |
| Site advarthurpires.com.br | ✅ Auditado | 12 URLs (todo o sitemap): HTML, CTAs, tags, schema e teste de velocidade no celular |
| Perfil da Empresa no Google | ⚠️ Parcial | Confirmei que o perfil existe (link no site). Avaliações, categorias, fotos e posts não puderam ser vistos, porque o Google Maps está bloqueado na rede deste ambiente |
| Instagram @adv.arthurpiresnascimento | ⚠️ Indireto | Dados do Manual (81 posts, 1.241 seguidores, verificado). Não foi auditado ao vivo |
| Conta Google Ads / GA4 / Search Console | ❌ Sem acesso | Encontrei a tag GA4 no site. O painel não foi visto |
| Pasta do repositório | — | É o estúdio de vídeo. Não há material de tráfego, contratos ou métricas do escritório |
| Google Drive | ⚠️ Busca | Pasta `marca` com logotipos em PNG (nome, nome-claro, ícone, favicon). Não há vetores (SVG/PDF), o que confirma a pendência nº 1 do Manual |

**Método de velocidade.** O PageSpeed oficial recusou a consulta (cota esgotada) e o servidor do site bloqueou o Lighthouse automatizado (HTTP 403). Por isso medi com o Chromium emulando um Pixel 7, com rede de 1,6 Mbps e 150 ms de latência e CPU 4× mais lenta. É a mesma condição usada pelo teste "mobile" do Lighthouse. Os números são estimativa técnica, não a nota oficial. **Confirme em https://pagespeed.web.dev** (1 minuto).

---

## 1. Notas de prontidão por ativo (0–10)

| # | Ativo | Nota | Bloqueia anúncio? | Motivo principal |
|---|---|:-:|:-:|---|
| 1 | Marca (manual, tom, identidade) | **9** | Não | Validada, coerente e com vedações OAB já escritas. Faltam só os vetores do logo |
| 2 | Conformidade OAB do site | **3** | **SIM** | Depoimentos que falam de resultado, frases de resultado e "referência nacional" |
| 3 | Página de destino: Previdenciário | **2** | **SIM** | Não existe página própria. Há só uma seção na home e um card de 1 linha |
| 4 | Página de destino: Trabalhista | **1** | **SIM** | Só um card de 1 linha. Nada sobre safra, café ou trabalhador rural |
| 5 | Página de destino: Criminal 24h | **0** | **SIM** | Não há página. O "plantão 24h" nem aparece no site, que informa horário de seg a sex, 9h às 17h30 |
| 6 | Rastreamento de conversão | **2** | **SIM** | Só há GA4. Não há tag do Google Ads, GTM, conversões, identificação de origem no WhatsApp nem modo de consentimento |
| 7 | Velocidade e experiência no celular | **3** | Parcial | LCP ≈ 8,6 s (a meta é ≤ 2,5 s). O banner de cookies em inglês cobre ⅓ da tela |
| 8 | WhatsApp e atendimento | **5** | Parcial | Número único e correto. Os links por área existem, mas não há telefone clicável e a "Helena" ainda não está pronta |
| 9 | Perfil da Empresa no Google | **4\*** | Parcial | Existe, mas o nome traz o descritor "- ADVOGADO" e a auditoria ficou incompleta (\*nota provisória) |
| 10 | Dados estruturados / GEO (ser citado por IAs) | **2** | Não | Schema mínimo, sem endereço, telefone, horário ou tipo "LegalService" |
| 11 | Conteúdo (blog) | **5** | Não | 4 posts bons e no tom certo (aposentadoria rural, auxílio-doença), mas poucos e parados desde 20/07/2026 |
| | **Média ponderada (prontidão para anunciar)** | **3** | | |

---

## 2. Site: achados detalhados

### 2.1 Estrutura (sitemap completo)

O site roda em WordPress 6.9 com Elementor Pro, tema Hello, Yoast SEO, CookieYes, MonsterInsights e WP WhatsApp Chat. O desenvolvedor é a **See Harley Agency** (rodapé), não a Otimiza.

| Tipo | URLs |
|---|---|
| Páginas (6) | `/` · `/sobre/` · `/areas-de-atuacao/` · `/contato/` · `/localizacao/` · `/politica-de-privacidade/` |
| Posts (4) | Auxílio-doença (dor nas costas e ansiedade) · Aposentadoria rural sem carteira · Golpe usando o nome do advogado · Direito de arrependimento |
| Outros | `/blog/`, 2 categorias e 1 página de autor (ver 2.7) |

**Não existe nenhuma página por área ou por problema.** `/areas-de-atuacao/` tem 396 palavras para 9 áreas, cerca de 40 palavras por área. Para o Google Ads isso significa:
- **Índice de Qualidade baixo.** A relevância da página de destino pesa no índice, e um anúncio "BPC negado" que leva a uma página genérica paga mais por clique e aparece menos.
- **Conversão baixa.** Quem buscou "auxílio-doença negado" precisa ver isso na primeira tela.

### 2.2 Proposta e primeira dobra (celular)

Print: `trafego-pago/evidencias/01_HOME_CELULAR.png`

- O título é "Atuação jurídica em Patrocínio/MG e todo Brasil: Seriedade, clareza e compromisso ético." Ele está no tom da marca, mas **não diz o que o escritório resolve**. Para quem chega por anúncio, a primeira tela precisa responder "aqui cuidam do meu problema?".
- O selo "ATENDIMENTO EM TODO BRASIL" fica acima do título. Para campanha local, a mensagem principal tem que ser Patrocínio e região.
- **Na primeira tela do celular não aparece nenhum botão de ação.** O "Fale pelo WhatsApp" fica abaixo de um parágrafo longo e **o banner de cookies cobre a parte de baixo da tela**.
- O banner de cookies está **em inglês** ("We use cookies to enhance…") e menciona "personalised ads". Para um público de baixa escolaridade isso é uma barreira, e na LGPD o consentimento precisa ser informado. O botão flutuante do WhatsApp **fica em cima do "Rejeitar Tudo"**.

### 2.3 Canais de contato (CTA)

| Item | Situação | Impacto no tráfego pago |
|---|---|---|
| Botões de WhatsApp | 10 links `wa.link/cnqhih` (geral) e 9 links `wa.link/…` diferentes, um por área (bom sinal) | O `wa.link` é um **encurtador de terceiros**: soma um redirecionamento e tempo, e não consegui ler a mensagem de cada um (domínio bloqueado aqui) |
| Botão flutuante | Plugin WP WhatsApp Chat, mensagem "Olá, vim pelo site e preciso de ajuda…" | A mesma mensagem vale para todas as origens, então **não dá para saber de qual campanha veio a conversa** |
| Telefone clicável (`tel:`) | ❌ **Não existe** | Perde-se a extensão de ligação como conversão e o público idoso que prefere ligar |
| Formulário | ❌ Não existe | Aceitável, porque WhatsApp é o canal-alvo. Mas não há alternativa para quem não quer abrir o WhatsApp |
| E-mail | `mailto:` presente | Ok |
| Horário | "Segunda a Sexta: 09h00 – 17h30" | **Conflita com o "Plantão 24 hrs"** do Instagram. Precisa harmonizar o site, o perfil no Google e o Instagram |

### 2.4 Rastreamento

| Tag | Encontrado? |
|---|---|
| GA4 `G-FCJ52MF9QP` (via MonsterInsights e Site Kit) | ✅ Sim |
| Google Tag Manager (GTM-…) | ❌ Não |
| Tag do Google Ads (AW-…) / conversões | ❌ Não |
| Meta Pixel, Clarity, Hotjar | ❌ Não |
| Consentimento (Consent Mode v2) | ❌ Não. **O GA4 dispara antes de o visitante aceitar os cookies**, o que é risco na LGPD |
| Evento de clique no WhatsApp | ⚠️ Não verificado. O MonsterInsights rastreia links externos por padrão, mas o evento não está marcado como conversão nem chega ao Google Ads |

**Consequência:** hoje é impossível saber o custo por conversa, e muito menos o custo por contrato. Sem isso, os lances inteligentes do Google não funcionam e a decisão de cortar ou ampliar vira chute.

### 2.5 Velocidade (celular, estimativa, ver método na seção 0)

| Métrica | Medido | Meta Google ("bom") |
|---|---|---|
| TTFB (resposta do servidor) | 0,7 s | ≤ 0,8 s ✅ |
| FCP (primeira pintura) | 3,5 s | ≤ 1,8 s ❌ |
| **LCP (maior elemento visível)** | **8,6 s** | **≤ 2,5 s ❌** |
| CLS (estabilidade) | 0,01 | ≤ 0,1 ✅ |
| Peso / requisições | 927 KB · 83 requisições (**38 CSS, 31 JS**, 7 fontes) | — |

O servidor responde bem. **O peso vem do Elementor com muitos addons** (Elementor Pro, Essential Addons, ElementsKit, CookieYes, MonsterInsights e Site Kit duplicando o Analytics). No 4G do interior, parte de quem clicar vai desistir antes de a página aparecer, **e esse clique é cobrado do mesmo jeito**. As páginas de destino dos anúncios precisam ser leves, com uma meta de LCP abaixo de 2,5 s.

### 2.6 SEO on-page

| Item | Situação |
|---|---|
| Títulos (title) | Ok nas páginas. Citam "Patrocínio MG" em home, sobre, localização e áreas |
| Meta description | Ok nas páginas, **ausente nos 3 posts mais recentes** |
| H1 | Um por página (ok). O H1 da home não tem palavra-chave de serviço |
| H2 | O nome "Arthur Pires Nascimento" é H2 em todas as páginas (cabeçalho). Isso dilui a hierarquia; o certo seria texto comum |
| Cidades da região | Só aparece Patrocínio. **Nenhuma menção** a Coromandel, Serra do Salitre, Guimarânia, Cruzeiro da Fortaleza, Iraí de Minas, Monte Carmelo ou Patos de Minas |
| Schema (dados estruturados) | Só WebSite + Organization (nome e URL). Faltam `LegalService`/`Attorney`, endereço, telefone, geolocalização, horário, `sameAs` e `FAQPage` |
| Robots / sitemap | Ok (Yoast, nada bloqueado) |
| FAQ | ❌ Nenhuma página tem perguntas frequentes. Isso é importante para o Google e principalmente para ser citado por IAs (GEO) |

### 2.7 Segurança e privacidade (corrigir já, custo zero)

- **A página de autor expõe o login do administrador do WordPress.** O título e o H1 de `/author/advarthurpireswpadmingmail-com/` mostram o e-mail de acesso do painel. Isso entrega metade da credencial para ataques de força bruta. **Correção:** trocar o "nome de exibição" do usuário, desativar o arquivo de autor no Yoast (Aparência da busca → Arquivos → Autor: desativado) e ligar a autenticação em 2 fatores.
- O link do Facebook no site aponta para o **perfil pessoal** (`facebook.com/arthur.pires.56`), não para uma página profissional.

---

## 3. Conformidade OAB do site [BLOQUEANTE]

O Google Ads leva tráfego pago para o site. **Na prática, a página de destino vira parte do anúncio**, e o que está nela passa a ser publicidade custeada pelo escritório.

**Base normativa (texto oficial do Provimento 205/2021, lido em oab.org.br em 27/11/2026):**
- **Art. 1º, § 1º:** *"As informações veiculadas deverão ser objetivas e verdadeiras…"*; o § 2º obriga a comprovar a veracidade quando a OAB pedir.
- **Art. 3º, I:** veda *"referência, direta ou indireta, a valores de honorários, forma de pagamento, gratuidade ou descontos e reduções de preços como forma de captação de clientes"*.
- **Art. 3º, III:** veda *"anúncio de especialidades para as quais não possua título certificado ou notória especialização"*.
- **Art. 3º, IV:** veda *"orações ou expressões persuasivas, de autoengrandecimento ou de comparação"*.
- **Art. 6º, parágrafo único:** veda, **em qualquer publicidade**, *"a menção à promessa de resultados ou a utilização de casos concretos para oferta de atuação profissional"*.
- **Anexo Único, "Aquisição de palavra-chave a exemplo do Google Ads":** *"Permitida (…) quando responsivo a uma busca iniciada pelo potencial cliente e desde que as palavras selecionadas estejam em consonância com ditames éticos. Proibido o uso de anúncios ostensivos em plataformas de vídeo."*
- Complementam: CED (arts. 39 a 47, publicidade profissional) e o Manual de Marca (4.4).

> **Decisão registrada (27/11/2026):** o Dr. Arthur confirmou que **os três depoimentos são fictícios**. Os três saem do site, inclusive o da "Ana Paula". Depoimento inventado viola o art. 1º, § 1º (informação verdadeira) independentemente do conteúdo, e no Google Ads se enquadra em "declarações enganosas", que pode suspender a conta.

| # | Trecho literal no site | Onde | Problema | Ação |
|---|---|---|---|---|
| 1 | *"Em poucos meses conseguiram meu benefício."* (Maria das Graças, 62 anos, Aposentadoria por Idade Rural) | Home, depoimentos | **[RISCO OAB ALTO]** Depoimento que relata resultado obtido, com tipo de caso, funciona como caso concreto usado para captação | **Remover** |
| 2 | *"…no final recebi bem mais do que esperava. Recomendo demais."* (João Carlos, 44 anos) | Home | **[RISCO OAB ALTO]** Resultado financeiro implícito | **Remover** |
| 3 | *"O Dr. Arthur tratou a gente com muito respeito…"* (Ana Paula, 38 anos) | Home | **[RISCO OAB MÉDIO]** Fala só do atendimento, que é o formato admitido pelo Manual, **desde que** haja autorização escrita e a cliente seja real | Manter **só** com autorização escrita arquivada. Sem ela, remover |
| — | **Se os três depoimentos forem fictícios** (nomes e idades com cara de modelo de site) | | Além da OAB, viola a política do Google Ads de **declarações enganosas** e pode **suspender a conta** | Remover todos |
| 4 | *"Resultados reais / Mais de 1.000 clientes atendidos em todo o Brasil."* + contadores "+1000 clientes", "+6 anos", "+12 áreas" | Home | **[RISCO OAB MÉDIO]** Bloco intitulado "Resultados reais" e números como argumento de venda são autopromoção quantitativa | Tirar o título "Resultados reais". Nas páginas de anúncio, **não usar contadores**. Se mantiver no institucional, só números verificáveis |
| 5 | *"acompanhamos você… desde a primeira consulta até o resultado final"* | Home, topo | **[RISCO OAB BAIXO]** Sugere resultado | Trocar por "acompanhamos cada etapa do seu caso" |
| 6 | *"total comprometimento com prazos e resultados"* · *"estratégias focadas em resultados reais"* | Home | **[RISCO OAB MÉDIO]** | Trocar por "compromisso com prazos e com a clareza em cada etapa" |
| 7 | *"O INSS nega o que é seu direito e a maioria dos trabalhadores rurais não sabe como lutar. Nossa equipe tem experiência consolidada… na reversão de negativas"* | Home, previdenciário rural | **[RISCO OAB MÉDIO]** Tom alarmista e "reversão" como argumento de êxito | Usar o "on-brand" do Manual: "O INSS negou? Isso não quer dizer que você não tem direito. Muitas vezes falta um documento…" |
| 8 | *"Visão: Ser referência nacional em advocacia especializada"* | Home | **[RISCO OAB BAIXO]** O próprio Manual (4.4, item 4) diz que "referência" não pode ser autodescrição publicitária | Tirar a seção Visão das páginas públicas ou reescrever ("Queremos levar acesso à Justiça…") |
| 9 | *"Tribunal do Júri — Defesa técnica especializada… para garantir a justiça plena"* · *"Advogados especializados"* | Home, áreas | **[RISCO OAB MÉDIO]** "Especializada" em criminal **sem título de especialização correspondente** (Manual 4.4, item 3), e "garantir" | "Atuação em defesa criminal…" sem "especializada" e sem "garantir" |
| 10 | *"Uma equipe completa… Advogados especializados, assistentes jurídicos experientes e estagiários"* | Home | **[CONFIRMAR]** A informação precisa ser verdadeira. Pelo que você me passou, a equipe é você, a Dra. Janaína e a Marcela | Ajustar para a equipe real, com nome e OAB das advogadas e advogados |
| 11 | Schema do site: *"…sempre com foco na excelência, segurança jurídica e **melhor resultado para o cliente**"* | Código (invisível, mas lido pelo Google e por IAs) | **[RISCO OAB BAIXO]** | Reescrever a descrição |

**O que está correto e deve ser mantido:** OAB/MG 212.111 visível; endereço completo; linguagem informativa nos posts; o CTA "Fale pelo WhatsApp" e "Falar sobre este caso" (o Manual aceita); o post sobre golpe com o nome do advogado (Protetor, excelente para a reputação); a política de privacidade.

### 3.1 Primeira análise gratuita (prev/trab): posição preliminar

**Recomendação: não mencionar nem no anúncio nem na página de destino.** A informação deve ser dada **só na conversa individual**, depois que a pessoa já procurou o escritório.

Por quê:
1. O **art. 3º, I, do Provimento 205/2021** veda a referência *"direta ou indireta"* a *"gratuidade"* *"como forma de captação de clientes"*. O Anexo Único repete a regra para conteúdo (*"sem divulgação de resultados concretos obtidos, clientes, valores ou gratuidade"*). Uma página paga que diz "primeira análise sem custo" é exatamente isso, mesmo escrita de forma "informativa".
2. A gratuidade vale só para duas áreas e só para um lado (empregado). Na página isso gera confusão e expectativa em quem busca outras áreas.
3. No atendimento individual (Marcela/Helena), responder "a primeira análise do seu caso de INSS não é cobrada" a quem **já perguntou** é informação ao interessado, não publicidade dirigida a público indeterminado.

Ficará documentado no roteiro de qualificação (Fase 6).

---

## 4. Perfil da Empresa no Google (Google Meu Negócio)

| Item | Situação |
|---|---|
| Existe? | ✅ Sim. O site linka o perfil "**ARTHUR PIRES NASCIMENTO - ADVOGADO**" (CID 17449885353636798084) na Rua Joaquim Otávio de Brito, 75 |
| Nome | ⚠️ O sufixo "- ADVOGADO" é descritor. As diretrizes do Google pedem o nome real usado na fachada e nos documentos, e **descritor no nome pode levar à suspensão do perfil**. Além disso, o nome é diferente do site ("Arthur Pires Nascimento \| Advocacia Especializada") e da razão social ("Arthur Pires Nascimento Sociedade Individual de Advocacia", CNPJ 54.932.920/0001-77, situação ativa conforme Econodata) |
| Avaliações, nota, categorias, fotos, posts, horário, áreas atendidas, perguntas e respostas | ❓ **Não verificado.** O Maps está bloqueado neste ambiente. Preciso de **prints ou de acesso de "Gerente"** (ver seção 7) |
| Horário | Precisa ser igual ao do site. Defina se o plantão 24h é criminal-only (o Google aceita "horário especial" ou descrição) |

**Por que isso importa para o pago:** o anúncio de Pesquisa usa a **extensão de local**, que puxa endereço, nota e avaliações do perfil. Um perfil com 3 avaliações ao lado de um concorrente com 80 perde o clique, e a página de resultados local ("pacote de 3 no mapa") costuma receber mais cliques que o anúncio em buscas como "advogado INSS Patrocínio".

**Avaliações e OAB:** pedir avaliação ao cliente satisfeito, sem oferecer nada em troca e sem sugerir o texto, é a prática de mercado. Responder sem citar o caso (sigilo) é obrigatório. Ainda não localizei parecer do Conselho Federal específico sobre "solicitar" avaliação no Google. A OAB-SP orienta que depoimentos sejam espontâneos e no perfil do próprio cliente. **Isso ficará como [RISCO OAB BAIXO] na Fase 4, com rotina desenhada para ser passiva e sem incentivo.**

---

## 5. O que IMPEDE de anunciar hoje (em ordem de gravidade)

| # | Impedimento | Tipo | Consequência se anunciar assim |
|---|---|---|---|
| 1 | Depoimentos com resultado e frases de resultado no site | Ético-disciplinar | Representação na OAB/MG; possível reprovação e suspensão no Google Ads (declarações enganosas) |
| 2 | Não há página de destino por área | Performance | CPC mais caro (índice de qualidade baixo) e conversão baixa |
| 3 | Não há conversão rastreada (tag Ads, GTM, eventos) | Mensuração | Impossível calcular custo por conversa ou por contrato; sem lance inteligente |
| 4 | WhatsApp sem identificação de origem | Mensuração | A Marcela não sabe se o contato veio do Google, do Instagram ou de indicação |
| 5 | Criminal 24h sem página e com horário conflitante | Operacional e ético | Anunciar um plantão que o site nega gera desconfiança. Se o plantão não for cumprido, vira publicidade enganosa |
| 6 | Página pesada (LCP ≈ 8,6 s) e banner de cookies cobrindo o CTA | Performance | Cliques pagos que nunca veem a página |
| 7 | GA4 sem consentimento e banner em inglês | LGPD | Risco regulatório; e, sem Consent Mode, a medição fica imprecisa quando se ajustar o banner |
| 8 | Perfil no Google com nome fora das diretrizes e sem auditoria | Local | Risco de suspensão justamente quando o tráfego começar |

---

## 6. CHECKLIST: corrigir ANTES de gastar R$ 1

**Legenda:** 🔴 bloqueante · 🟡 importante · 🟢 desejável. A coluna "Quem" sugere responsável; o custo é estimado e só vale se a agência cobrar à parte.

### 🔴 Bloco A: Ética (1–2 dias, custo zero; feito no Elementor)
- [ ] A1. Remover os depoimentos 1 e 2. Manter o 3 só com autorização escrita arquivada. — *See Harley ou você*
- [ ] A2. Reescrever as frases 4 a 9 da tabela da seção 3 (texto substituto já sugerido). — *See Harley ou você*
- [ ] A3. Ajustar a seção "equipe" à equipe real (nomes e OAB). — *você*
- [ ] A4. Corrigir a descrição do schema ("melhor resultado"). — *See Harley*
- [ ] A5. Passar todo o site pelo checklist `qa-etico-oab` depois das mudanças. — *eu, na Fase 6*

### 🔴 Bloco B: Mensuração (2–4 h técnicas)
- [ ] B1. Criar a conta Google Ads **e verificar o anunciante** (identidade e empresa) já no início, porque a verificação pode levar dias. — *você*
- [ ] B2. Instalar o **Google Tag Manager** e migrar o GA4 para ele (desligar a duplicidade entre MonsterInsights e Site Kit). — *See Harley*
- [ ] B3. Conversões no Google Ads: **clique no WhatsApp** (principal), **clique no telefone** e **ligação pela extensão do anúncio**. — *See Harley + eu (especificação na Fase 5)*
- [ ] B4. Trocar os `wa.link` por **links próprios com mensagem pré-preenchida por campanha** (ex.: "Olá! Vi o site sobre INSS…"), ou por redirecionamentos no próprio domínio (`/whatsapp/prev`). Assim se identifica a origem sem depender de terceiro. — *See Harley*
- [ ] B5. Incluir **telefone clicável** (`tel:+5534999444659`) em todas as páginas. — *See Harley*
- [ ] B6. **Consent Mode v2** + banner de cookies **em português**, menor, sem cobrir o CTA nem conflitar com o botão do WhatsApp. — *See Harley*
- [ ] B7. Criar o campo **"Como nos conheceu?"** na recepção (planilha ou CRM), com as opções Google anúncio / Google mapa / Instagram / indicação / outro. — *Marcela (estrutura na Fase 5)*

### 🔴 Bloco C: Páginas de destino (Fase 6 entrega a estrutura e os textos)
- [ ] C1. Página **Previdenciário**: "Benefício do INSS negado" (BPC/LOAS, auxílio-doença, aposentadoria rural), com FAQ, documentos, Patrocínio e região, WhatsApp no topo. — *eu escrevo, See Harley monta*
- [ ] C2. Página **Trabalhista (empregado)**: rescisão, horas extras, trabalho rural/safra sem registro. — *idem*
- [ ] C3. Página **Criminal / plantão** (só se o plantão 24h for real e houver escala). — *idem*
- [ ] C4. Páginas leves: um modelo enxuto no Elementor (sem addons) ou HTML estático, com **meta de LCP < 2,5 s**. — *See Harley*

### 🟡 Bloco D: Local e confiança
- [ ] D1. Perfil no Google: nome conforme a fachada e os documentos (sem "- ADVOGADO"), categoria principal correta, horário igual ao do site, fotos reais, descrição informativa. — *você ou Otimiza (detalhe na Fase 4)*
- [ ] D2. Padronizar o **NAP** (nome, endereço, telefone) igual em site, perfil no Google, Instagram, Facebook e diretórios.
- [ ] D3. Decidir o horário oficial e o plantão (ver decisões abaixo).
- [ ] D4. Página profissional no Facebook, ou remover o link do perfil pessoal.

### 🟢 Bloco E: Base para GEO e SEO (sem custo de mídia)
- [ ] E1. Schema `LegalService` + `Attorney` completo (endereço, geolocalização, telefone, horário, áreas, `sameAs` Instagram/Google) e `FAQPage` nas páginas de área.
- [ ] E2. Meta description nos 3 posts que não têm.
- [ ] E3. Tirar o "Arthur Pires Nascimento" do H2 do cabeçalho.
- [ ] E4. **Segurança:** esconder o login de administrador exposto, desativar o arquivo de autor e ligar 2FA.
- [ ] E5. Pedir à Otimiza os vetores do logo (pendência do Manual).

**Ordem de execução sugerida:** A e E4 (esta semana) → B1 em paralelo → B2–B6 + C1–C2 (2 a 3 semanas) → D → só então ligar as campanhas.

---

## 7. Achados de contexto que já afetam as fases seguintes

1. **ChatGPT Ads: CONFIRMADO na fonte oficial.** A página *OpenAI Ads Policies* (https://openai.com/policies/ad-policies/, versão 1.7, novembro/2026) diz: *"Ads for legal services outside of the US are currently prohibited."* A mesma página exclui da exibição de anúncios conversas sobre *"urgent legal jeopardy"* (situação jurídica urgente). **A Camada 2 (ChatGPT Ads) sai do plano.** O esforço vai para GEO orgânico (ser citado pelo ChatGPT sem pagar), que custa zero.
2. **Provimento 205/2021.** O texto vigente foi lido na íntegra no site oficial do Conselho Federal. A revisão está em andamento: há a apresentação de propostas de outubro/2025 e um grupo de trabalho desde maio/2025. Até novembro/2026 as fontes consultadas não registram texto novo publicado. **O texto de 2021 segue em vigor** e é a régua deste plano.
2-A. **Agente "Helena" (IA no WhatsApp).** O Anexo Único do Provimento admite chatbot para *"responder as primeiras dúvidas"*, *"encaminhar as primeiras informações"* e *"coletar dados"*. Ele **não admite** *"aplicativos (…) para responder automaticamente consultas jurídicas a não clientes"*. A Helena pode triar e agendar, **mas não pode dizer à pessoa se ela tem ou não direito**. Isso será regra escrita no roteiro da Fase 6.
3. **Google Ads.** Não encontrei política específica que restrinja anúncios de serviços jurídicos no Brasil. Valem a verificação de anunciante e as regras gerais (declarações enganosas, depoimentos). Para referência, a OAB consta como registro pertinente apenas no programa de verificação de **serviços financeiros**, que não se aplica aqui. Vou confirmar na Central de Políticas na Fase 4.
4. **Quem mexe no site é a See Harley, não a Otimiza.** O briefing da Fase 6 precisará envolver as duas agências, ou definir uma responsável pelas páginas de destino.

---

## 8. Fontes

- Manual de Marca v1.0 (skill `manual-marca-escritorio`, validado em 07/10/2026)
- Site auditado: https://advarthurpires.com.br/ e sitemap https://advarthurpires.com.br/sitemap_index.xml (coletado em 27/11/2026)
- Metas de Core Web Vitals: https://web.dev/articles/vitals
- Status da revisão do Provimento 205: https://desmistificando.com.br/novo-provimento-publicidade-oab-como-se-preparar/ · propostas OAB (out/2025): https://s.oab.org.br/arquivos/2025/10/b0a81d83-3467-41bf-8eed-083a117267cb.pdf · texto oficial: https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021
- Provimento 205/2021, texto oficial: https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021 (lido em 27/11/2026)
- OpenAI Ads Policies v1.7 (oficial): https://openai.com/policies/ad-policies/
- ChatGPT Ads e serviços jurídicos (fontes secundárias, já superadas pela fonte oficial): https://chatjuridico.com.br/chatgpt-ads-para-advogados/ · https://casadoads.com.br/11389-2/ · https://agenciacapta.com.br/blog/quem-pode-anunciar-no-chatgpt-e-quanto-custa-comecar
- Google Ads, políticas: https://support.google.com/adspolicy/answer/6008942?hl=pt-BR · verificação de serviços financeiros: https://support.google.com/adspolicy/answer/12390454?hl=pt-BR
- Depoimentos e avaliações (OAB-SP): https://www.oabsp.org.br/noticia/25-07-24-1612-marketing-juridico-sem-riscos-um-guia-da-publicidade-etica-na-advocacia
- Razão social e CNPJ: https://www.econodata.com.br/consulta-empresa/54932920000177-ARTHUR-PIRES-NASCIMENTO-SOCIEDADE-INDIVIDUAL-DE-ADVOCACIA

---

## 9. Resumo da Fase 1 (5 linhas)

1. A marca está pronta (9/10). O que não está pronto é o "destino do clique": prontidão geral **3/10**.
2. **Bloqueante ético:** a home tem depoimentos que relatam resultado e frases de resultado. É preciso remover antes de qualquer anúncio.
3. **Bloqueante técnico:** não há página por área, conversão rastreada, origem identificada no WhatsApp nem telefone clicável.
4. O site é lento no celular (LCP ≈ 8,6 s), e o banner de cookies em inglês cobre o botão de contato.
5. O ChatGPT Ads **não aceita** advocacia fora dos EUA (confirmado na política oficial v1.7). A verba vai para o Google + GEO.

## 10-A. Decisões tomadas pelo Dr. Arthur (27/11/2026)

| # | Pergunta | Resposta | Efeito no plano |
|---|---|---|---|
| 1 | Os depoimentos são reais? | **Não** | Remover os três (Bloco A1 passa a ser "remover tudo") |
| 2 | O plantão criminal 24h é real? | **Sim** | A campanha criminal fica elegível. Site, Perfil no Google e Instagram precisam informar o plantão de forma igual |
| 3 | Orçamento de mídia | **R$ 100/mês no início** | Plano refeito para microverba: 1 campanha, 1 área, correspondência exata, raio curto. A Camada 0 (grátis) vira o motor principal. Os cenários de R$ 500 / 1.000 / 1.500 ficam como degraus de escala |
| 4 | "+1.000 clientes" e "+6 anos" são verificáveis? | **Sim** | Podem ficar no institucional (art. 1º, § 2º), **sem** o título "Resultados reais" e **fora** das páginas de anúncio (art. 3º, IV, autoengrandecimento) |
| 5 | A sociedade tem número próprio na OAB/MG? | **Não** | Nos anúncios e nas páginas usar "Dr. Arthur Pires Nascimento, OAB/MG 212.111" + o nome da sociedade. Recomendado conferir na certidão da OAB/MG o número de registro da sociedade: o registro dos atos constitutivos no Conselho Seccional é o que dá personalidade jurídica à sociedade (EAOAB, art. 15, § 1º) |

**Ainda pendentes:** acesso de administrador (WordPress, GA4, Perfil no Google); se já existe conta Google Ads; números do funil por área; prints do Perfil no Google.

## 10. Decisões e informações que dependiam de você (lista original)

| # | Pergunta | Por que importa |
|---|---|---|
| 1 | Os 3 depoimentos da home são de clientes reais? Há autorização escrita? | Define se apenas ajustamos ou removemos tudo (e o risco no Google Ads) |
| 2 | O **plantão criminal 24h** é real hoje? Quem atende de madrugada e no fim de semana? | Sem escala real, a campanha criminal 24h não pode existir |
| 3 | Quem tem o **acesso de administrador** ao WordPress e ao GA4 (você, See Harley)? E ao Perfil da Empresa no Google? | Define quem executa o Bloco B e o D1 |
| 4 | Já existe **conta Google Ads**? Já foi usada? | Conta antiga com histórico ruim muda a estratégia de lance |
| 5 | Os números "+1.000 clientes" e "+6 anos" são verificáveis? | Só mantemos no institucional o que puder ser comprovado |
| 6 | A sociedade tem **número de registro próprio na OAB/MG**? | Vai no rodapé das páginas de destino junto com a OAB/MG 212.111 |
| 7 | **Números do funil (essenciais para a Fase 3):** contratos fechados por mês por área; ticket médio (honorário esperado) por área; % de quem chega no WhatsApp e vira consulta, e de consulta que vira contrato; quantos casos novos por semana o escritório consegue absorver | É o que permite calcular o **custo por contrato aceitável**, a métrica-norte do plano |
| 8 | **Orçamento mensal de mídia** (ou sigo com os cenários de R$ 500 / 1.000 / 1.500) | Necessário antes da Fase 3 |
| 9 | **Prints do Perfil no Google:** tela principal (nota e nº de avaliações), "Desempenho" (pesquisas e termos dos últimos 6 meses), categorias e horário | Completa a auditoria do ativo 9 e dá os termos de busca reais da região (ouro para a Fase 2) |
