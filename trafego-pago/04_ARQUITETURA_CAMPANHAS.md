# FASE 4 — ARQUITETURA DO TRÁFEGO

**Arthur Pires Nascimento Sociedade Individual de Advocacia, Patrocínio/MG**
Data: 27/11/2026 · Documento 04 de 07 · Verba real: **R$ 100/mês** · Aprovado em 27/11/2026: trabalhista (pago) + criminal 24h (teste) + previdenciário (Camada 0 → pago em março); teto de mídia de 15% do honorário por contrato

> **Arquitetura em uma linha:** **Camada 0** (grátis: Perfil no Google, avaliações, páginas, GEO e diretórios) é o alicerce. A **Camada 1** tem duas campanhas de Pesquisa, uma trabalhista (R$ 60) e uma criminal 24h (R$ 40). A **Camada 2 (ChatGPT Ads) está descartada**, porque a política oficial da OpenAI proíbe advocacia fora dos EUA. A **Camada 3 (remarketing) está descartada** por risco ético e por volume insuficiente.
>
> **Nada aqui é ligado antes do checklist da Fase 1** (Blocos A e B: ética do site, conversões e WhatsApp com origem, páginas de destino).

---

## CAMADA 0 — ORGÂNICO QUE SUSTENTA O PAGO (custo zero)

Com R$ 100/mês, esta camada é o **motor principal** da captação previdenciária, e é o que faz o anúncio pago converter (nota e avaliações aparecem ao lado do anúncio pela extensão de local).

### 0.1 Perfil da Empresa no Google: otimização (prazo de 2 semanas, Marcela ou Otimiza)

| Item | O que fazer | Por quê |
|---|---|---|
| **Nome** | Usar o nome da fachada e dos documentos, sem descritor. Sugestão: **"Arthur Pires Nascimento Advocacia"**, que tem de ser igual à placa e ao site. Tirar o "- ADVOGADO" | As diretrizes do Google proíbem palavras-chave no nome, e isso pode suspender o perfil. Nome igual em toda a web (NAP) é sinal de confiança para o Google e para IAs |
| **Categoria principal** | "Advogado" (ou a mais próxima da área-mãe disponível no painel) | A categoria pesa no ranqueamento local |
| **Categorias secundárias** | As que existirem no painel para **direito do trabalho, criminal e previdenciário / seguridade social**. **Conferir os rótulos exatos no painel**, porque mudam com o tempo | Aparecer em "advogado trabalhista perto de mim" etc. |
| **Horário** | Igual ao do site (seg a sex, 9h às 17h30) | Coerência entre canais |
| **Plantão 24h** | Na **descrição** e num **post fixo**: "Plantão criminal 24 horas pelo (34) 99944-4659". **Não** marcar o escritório como "aberto 24h" | O escritório não fica aberto 24h; o plantão é telefônico. Informação verdadeira (art. 1º, § 1º, do Provimento) |
| **Descrição** (750 caracteres) | Texto informativo: quem é, OAB, áreas, cidades atendidas (Anel B), atendimento presencial e online, plantão criminal. Sem "melhor", "referência" ou "consulta grátis". **Texto final na Fase 6** | — |
| **Áreas de serviço** | Os 9 municípios da Vara do Trabalho + Perdizes e Patos de Minas | Aparecer em buscas dessas cidades |
| **Serviços** | Cadastrar um por nicho: aposentadoria rural, benefício negado pelo INSS, BPC/LOAS, auxílio-doença, rescisão trabalhista, reconhecimento de vínculo, prisão em flagrante, inventário… **sem preço** | Cada serviço é texto indexável. Sem preço por causa do art. 3º, I |
| **Fotos** | 10+ fotos reais: fachada (para quem chega encontrar), recepção, sala de atendimento, Dr. Arthur, Dra. Janaína, Marcela. Sem processo ou tela de sistema à vista (Manual 3.5) | Perfil com fotos recebe mais cliques e pedidos de rota |
| **Posts** | 1 por semana, reaproveitando o conteúdo educativo da Otimiza (os 5 territórios do Manual) | Sinal de perfil ativo |
| **Perguntas e respostas** | Responder as perguntas reais que chegam no WhatsApp ("Precisa marcar horário?", "Atende online?", "Onde estacionar?") | Matéria-prima para o GEO |
| **Mensagens / WhatsApp** | Botão de WhatsApp no perfil com mensagem de origem própria ("Vi o perfil no Google…") | Medir o que vem do mapa (Fase 5) |

### 0.2 Rotina de avaliações [RISCO OAB BAIXO, desenhada para ficar passiva]

O Provimento não proíbe o cliente de avaliar. A OAB-SP orienta que depoimentos sejam **espontâneos e no perfil do próprio cliente**. Regras da rotina:

1. **Quando:** ao **concluir o atendimento** (entrega de documento, protocolo, fim do caso), **nunca condicionado a resultado** e nunca durante a negociação de honorários.
2. **Como:** uma mensagem neutra, igual para todos, enviada pela Marcela: *"Se quiser, você pode deixar sua opinião sobre o nosso atendimento no Google. Sua avaliação ajuda outras pessoas a encontrar o escritório. Link: …"*
3. **Proibido:** oferecer qualquer coisa em troca (desconto, brinde), sugerir texto ou nota, pedir que mencione resultado, pedir só aos satisfeitos (seleção), avaliar com perfis de familiares ou funcionários.
4. **Resposta a toda avaliação** em até 48h, **sem confirmar que a pessoa é cliente** e sem citar o caso (sigilo). Modelo: *"Obrigado pelo seu comentário. Ficamos à disposição."* Para avaliação negativa: *"Lamentamos a sua experiência. Pedimos que entre em contato pelo telefone do escritório para conversarmos."*
5. **Meta realista:** de 3 a 5 avaliações novas por mês. **Indicador:** número total e nota média, medidos mensalmente (Fase 5).

### 0.3 Páginas do site (base do pago e do orgânico)

| Página | Uso | Prioridade |
|---|---|---|
| `/advogado-trabalhista-patrocinio/` | Destino da campanha trabalhista + SEO | 🔴 Antes de ligar o pago |
| `/plantao-criminal-24h-patrocinio/` | Destino da campanha criminal + SEO | 🔴 Antes de ligar o pago |
| `/aposentadoria-rural-patrocinio/` | SEO e GEO agora; destino do pago em março | 🔴 Primeira da Camada 0 |
| `/beneficio-negado-inss-patrocinio/` (auxílio-doença, BPC, segunda análise do Atestmed) | SEO e GEO agora; pago depois | 🟡 |
| Cada página | FAQ com 6 a 10 perguntas reais + `FAQPage` no schema, Patrocínio e cidades do anel no texto, endereço, OAB, botão WhatsApp e botão ligar no topo, LCP < 2,5 s | — |

Estrutura e textos completos: **Fase 6**.

### 0.4 GEO: ser citado pelo ChatGPT e por outras IAs sem pagar

As IAs com busca na web (ChatGPT, Gemini, Perplexity, Copilot) montam respostas locais a partir de **páginas que respondem a pergunta de forma direta**, de **dados estruturados** e de **fontes que confirmam umas às outras** (diretórios, mapas, imprensa). Hoje o escritório não aparece em nenhuma busca por área (Fase 2), então parte do zero.

| Ação | Detalhe | Custo |
|---|---|---|
| **Responder perguntas, não "vender"** | Em cada página, a primeira frase de cada bloco responde a pergunta literal: *"Quem trabalhou na roça sem carteira pode se aposentar? Sim, se comprovar…"*. As IAs extraem esse formato pergunta e resposta | 0 |
| **Schema completo** | `LegalService` + `Attorney` (nome, OAB, endereço, geolocalização, telefone, horário, `areaServed` com os 9 municípios, `sameAs` com Instagram, Perfil no Google e Jusbrasil) + `FAQPage` em cada página de área | 0 (Yoast/See Harley) |
| **NAP idêntico** | O mesmo nome, endereço e telefone em: site, Perfil no Google, Instagram, Facebook, **Bing Places**, **Apple Business Connect**, Jusbrasil, Previdenciarista e cadastro OAB/MG. Bing e Apple porque assistentes e mapas fora do Google também usam essas bases | 0 |
| **Diretórios informativos** | Completar os perfis gratuitos no **Jusbrasil** e no **Previdenciarista**, onde todos os concorrentes locais estão (Fase 2, 7.1). Nada de plano pago de "receber contatos" | 0 |
| **Página "Sobre" como entidade** | Dados verificáveis: OAB/MG 212.111, pós-graduações, ex-conciliador do CEJUSC/TJMG, mestrando PROFIAP/UFV, Dra. Janaína com OAB. Isso ajuda a IA a "entender quem é" | 0 |
| **Menções locais** | Entrevistas informativas em rádio, jornal ou portal de Patrocínio sobre temas do território ("aposentadoria rural", "direitos do safrista"). O Provimento permite (art. 5º, § 3º), desde que sem caso concreto nem resultado | 0 |
| **Medição** | Repetir **mensalmente** as 5 perguntas no ChatGPT (Fase 2, 7.3) e registrar se o escritório é citado | 0 |
| **Opcional** | Arquivo `llms.txt` no site com o resumo do escritório e as páginas-chave. O efeito ainda é incerto; prioridade baixa | 0 |

### 0.5 Higiene de reputação

- **JurídicoCerto:** reavaliar a manutenção (Fase 2, 7.1).
- **Facebook:** criar página profissional ou retirar o link do perfil pessoal do site.
- **Instagram:** aplicar a bio oficial do Manual (2.4), com o link do site apontando para uma página de links com origem marcada (UTM, Fase 5).

---

## CAMADA 1 — GOOGLE ADS, REDE DE PESQUISA (toda a verba)

**Base ética:** Provimento 205/2021, Anexo Único, *"Aquisição de palavra-chave a exemplo do Google Ads: Permitida (…) quando responsivo a uma busca iniciada pelo potencial cliente e desde que as palavras selecionadas estejam em consonância com ditames éticos. Proibido o uso de anúncios ostensivos em plataformas de vídeo."* Por isso: **só Pesquisa**, nada de vídeo, e palavras escolhidas com filtro ético (1.6).

### 1.1 Configurações comuns às duas campanhas

| Configuração | Valor | Justificativa |
|---|---|---|
| Tipo | **Pesquisa** | Publicidade passiva (Provimento, art. 2º, VII) |
| Redes | **Desmarcar "Parceiros de pesquisa" e "Rede de Display"** | Com R$ 100, cada real tem de ir para a busca do Google. Display é publicidade ativa |
| Performance Max / Demand Gen / vídeo | **Não usar** | PMax mistura Display e YouTube (anúncio em vídeo é vedado pelo Anexo Único) e não deixa controlar onde aparece |
| **Recursos criados automaticamente**, AI Max, expansão de URL final, personalização de texto | **Desativar** (se a conta oferecer) | O Google gera títulos sozinho e pode criar frases que violam o Provimento ("Consulta grátis", "Resolva já"). **Todo texto precisa ser aprovado por um humano** |
| Local | Anel B (trabalhista) / somente Patrocínio (criminal), por município | Fase 2 |
| **Opção de local** | **"Presença: pessoas que estão ou costumam estar nos seus locais"** (e não "interesse") | Evita pagar clique de quem mora em outro estado e pesquisou "Patrocínio" |
| Idioma | Português | — |
| Dispositivo | Todos; revisar após 30 dias | O público é majoritariamente de celular |
| Rotação de anúncios | "Otimizar" | Padrão |
| Rastreamento | Conversões da Fase 5 (clique no WhatsApp, clique em ligar, ligação pelo anúncio) | Sem conversão rastreada a campanha não liga (Fase 1, Bloco B) |
| Modelo de atribuição | Baseado em dados (padrão) | — |

### 1.2 Estratégia de lance (conta nova, verba mínima)

| Etapa | Estratégia | Por quê |
|---|---|---|
| **Dias 1–30** | **Maximizar cliques com limite de CPC**: **R$ 6** no trabalhista e **R$ 12** no criminal (CPC estimado da Fase 2 com folga) | É simples e não depende de conversões. O limite impede que um único clique consuma o orçamento do dia |
| **Dias 31–90** | Migrar para **CPC manual por palavra**, subindo o lance das palavras que geraram conversa e baixando ou pausando as que só geram clique | Dá controle fino com pouco dado |
| **Não usar** | "Maximizar conversões", "CPA desejado", "ROAS" | Os lances automáticos por conversão precisam de volume (na prática, dezenas de conversões por mês) que R$ 100 nunca vão gerar. Com pouco dado, o algoritmo "aprende errado" e gasta mal |
| Revisão do teto | Se o relatório mostrar **"parcela de impressões perdida (classificação)" > 50%**, o CPC teto está baixo e deve subir em R$ 1–2. Se for "perdida (orçamento)", está tudo certo: é a verba que acaba | Diagnóstico com dado real |

### 1.3 Campanha 1 — `GADS_TRAB_BUSCA_ANELB_202612`

| Item | Configuração |
|---|---|
| Orçamento | **R$ 60/mês → R$ 1,97/dia** (o Google pode gastar até 2× num dia, mas nunca mais que 30,4× a diária no mês) |
| Local | Patrocínio, Guimarânia, Cruzeiro da Fortaleza, Serra do Salitre, Iraí de Minas, Monte Carmelo, Coromandel, Abadia dos Dourados, Douradoquara (presença) |
| **Programação** | **Seg a sex, 7h às 21h + sábado, 8h às 14h** |
| Por que fora do expediente | O trabalhador pesquisa **antes e depois do trabalho**. O WhatsApp recebe a mensagem e a Marcela responde no início do expediente seguinte (a saudação automática avisa). **A extensão de ligação só aparece das 9h às 17h30** |
| Página de destino | `/advogado-trabalhista-patrocinio/` |

**Grupos de anúncio e palavras-chave**

Correspondência: `[exata]` · `"frase"`. **Sem correspondência ampla.**

| Grupo | Palavras-chave | Lance relativo |
|---|---|---|
| `TRAB_ADVOGADO-LOCAL` | [advogado trabalhista] · "advogado trabalhista patrocínio" · [advogado trabalhista patrocinio mg] · [advogado direito do trabalho] · [advocacia trabalhista] · "advogado trabalhista perto de mim" · "advogado trabalhista monte carmelo" · "advogado trabalhista coromandel" · "escritório advocacia trabalhista" | **Maior** (intenção clara de contratar) |
| `TRAB_DISPENSA-ACERTO` | "fui demitido o que fazer" · "fui mandado embora" · "não recebi o acerto" · "acerto trabalhista errado" · "empresa não pagou rescisão" · "empresa não pagou o acerto" · "multa do fgts não paga" · "advogado rescisão" · "verbas rescisórias não pagas" | Médio |
| `TRAB_VINCULO-HORAEXTRA` | "trabalhei sem carteira assinada" · "trabalho sem registro" · "reconhecimento de vínculo" · "horas extras não pagas" · "empresa não paga hora extra" · "trabalhei na colheita sem registro" | Médio (volume baixo; teste) |

> Por que não "rescisão", "direitos trabalhistas" ou "FGTS" sozinhos: são buscas **informativas** (a pessoa quer ler ou calcular), não de contratação. Com R$ 60 elas consumiriam a verba. Podem entrar com verba maior, num grupo de lance baixo.

### 1.4 Campanha 2 (teste) — `GADS_CRIM_BUSCA_PTC_202612`

| Item | Configuração |
|---|---|
| Orçamento | **R$ 40/mês → R$ 1,32/dia** |
| Local | **Somente o município de Patrocínio** (presença). Decisão de 27/11/2026: o plantão criminal atende apenas Patrocínio. Quem está em Guimarânia, Cruzeiro da Fortaleza ou Serra do Salitre e tem um familiar detido em Patrocínio não verá o anúncio. Reavaliar só se o plantão ampliar |
| **Programação** | **24 horas, 7 dias** (exceção autorizada: plantão real) |
| Ajuste de lance por horário | **+30% das 19h às 7h e nos fins de semana, a partir do dia 31** (quando a campanha migra para CPC manual). Na fase de "Maximizar cliques" (dias 1–30) o Google **ignora** ajustes de lance por horário; até lá, o horário noturno é garantido só pela programação 24h |
| **Ligação** | Recurso de ligação **24h** + botão "ligar" no topo da página. No criminal, **a ligação é a conversão principal** |
| Página de destino | `/plantao-criminal-24h-patrocinio/` (curta: plantão, telefone, WhatsApp, OAB, endereço, o que fazer enquanto o advogado não chega) |
| **Condição para ligar** | Escala de plantão definida, com tempo de resposta (meta: atender na hora ou retornar em ≤ 15 min). **Clique pago sem atendimento = verba jogada fora e frustração de quem precisa** |

| Grupo | Palavras-chave | Observação |
|---|---|---|
| `CRIM_PLANTAO-24H` | [advogado 24 horas] · "advogado plantão" · "advogado criminal 24 horas" · "advogado criminalista 24 horas" · "advogado de plantão agora" · "advogado plantão patrocínio" | Núcleo do teste |
| `CRIM_FLAGRANTE` | "advogado preso em flagrante" · "preso em flagrante o que fazer" · "advogado para preso" · "advogado audiência de custódia" · "advogado delegacia" · "foi preso o que fazer" | **Não usar "preso em flagrante" sozinho**: o termo é dominado por buscas de notícia ("fulano preso em flagrante hoje") |
| `CRIM_ADVOGADO-LOCAL` | [advogado criminal patrocínio] · "advogado criminalista patrocínio" · [advogado criminalista] · [advogado criminal] · "defesa criminal patrocínio" | "Criminalista" pode ser **palavra-chave** (é como a pessoa busca), mas **não** entra no texto do anúncio como qualificação. Ver 1.6 |

### 1.5 Lista de palavras negativas (lista compartilhada, aplicada às duas campanhas)

**Gratuidade e assistência pública (fora do perfil e ligado ao art. 3º, I):** grátis · gratuito · gratuita · de graça · defensoria · defensor público · assistência judiciária · núcleo de prática jurídica

**Estudantes, profissionais e conteúdo:** curso · cursos · faculdade · concurso · exame da oab · estágio · estagiário · vaga · vagas · salário de advogado · quanto ganha · oab · apostila · livro · resumo · tcc · monografia · artigo · jurisprudência · stf · stj · tst · doutrina · lei seca · vade mecum

**Documentos e "faça você mesmo":** modelo · modelos · petição · pdf · download · como fazer · sozinho · word · formulário

**Informativo ou institucional:** o que é · significado · wikipedia · notícia · notícias · jornal · g1 · vídeo · youtube · série · filme · música

**Ferramentas (trabalhista):** calcular · calculadora · simulador · planilha · seguro desemprego · saque · carteira digital · esocial · app

**Lado empresa (a campanha é do reclamante):** para empresa · para empresas · defesa da empresa · empresa processada · contador · contabilidade · rh · departamento pessoal

**Outros canais ou marcas:** jusbrasil · reclame aqui · telefone do inss · 135 · meu inss · gov.br

**Criminal (lista própria):** delegado · policial · concurso polícia · pena de · artigo 157 · código penal · quantos anos de prisão · tornozeleira como funciona · presídio visita horário · notícia · preso hoje · nome de presos

> ⚠️ **Não negativar "emprego"**, que bloquearia "perdi o emprego" e "fui demitido do emprego". **Nem "hoje"**, que bloquearia "advogado plantão hoje", uma busca típica de urgência criminal; por isso a lista criminal usa a frase "preso hoje". Revisar o **relatório de termos de pesquisa** toda semana (Fase 5) e acrescentar negativas a partir dele. Esse é o principal trabalho dos 30 primeiros dias.

### 1.6 Filtro ético das palavras-chave (exigência do Anexo Único)

| Situação | Regra |
|---|---|
| Nomes de concorrentes ou de outros advogados | **Não comprar.** Seria comparação ou aproveitamento de terceiro (art. 3º, IV) e captação indevida |
| Termos de sofrimento ("meu filho foi preso", "fui demitido") | **Permitidos como palavra-chave**, porque a busca é iniciada pela pessoa. **O anúncio responde de forma sóbria**, sem explorar o medo |
| "Especialista", "criminalista" no **texto** do anúncio | **Não usar** para áreas sem título (criminal, trabalhista). O art. 3º, III, veda *"anúncio de especialidades para as quais não possua título"*. Pós-graduação **em Direito Previdenciário** (área com título) pode ser citada como formação, sem a palavra "especialista" no título do anúncio |
| "Grátis", "sem custo", "só paga se ganhar" | Nunca, nem como palavra-chave positiva (art. 3º, I) |
| Termos de "garantia" ("ganhar causa", "100%") | Negativar se aparecerem nos termos de pesquisa |

### 1.7 Anúncios responsivos (rascunho para aprovação; versão final e QA na Fase 6)

São 3 anúncios por grupo, com os títulos e descrições abaixo combinados de formas diferentes. Os tamanhos já foram validados (títulos ≤ 30 caracteres, descrições ≤ 90).

**Trabalhista: banco de títulos**

| # | Título | Car. | Fixar? |
|---|---|:-:|---|
| 1 | Advogado Trabalhista | 20 | Posição 1 (no grupo LOCAL) |
| 2 | Advogado em Patrocínio/MG | 25 | Posição 2 |
| 3 | Dr. Arthur Pires Nascimento | 27 | — |
| 4 | OAB/MG 212.111 | 14 | — |
| 5 | Foi Dispensado do Emprego? | 26 | Posição 1 (no grupo DISPENSA) |
| 6 | Dúvida no Seu Acerto? | 21 | — |
| 7 | Entenda Seus Direitos | 21 | — |
| 8 | Rescisão e Verbas Trabalhistas | 30 | — |
| 9 | Horas Extras Não Pagas? | 23 | Posição 1 (no grupo VÍNCULO) |
| 10 | Trabalhou Sem Carteira? | 23 | — |
| 11 | Atendimento Presencial | 22 | — |
| 12 | Atendimento pelo WhatsApp | 25 | — |
| 13 | Escritório no Centro | 20 | — |
| 14 | Conversa com Sigilo | 19 | — |
| 15 | Há Prazo Para Reclamar | 22 | — (verdadeiro: 2 anos após o fim do contrato, CF, art. 7º, XXIX) |

**Trabalhista: descrições**
1. Entenda, em linguagem simples, se o seu acerto foi pago corretamente. Fale no WhatsApp. *(87)*
2. Atendimento pessoal do advogado no Centro de Patrocínio e online. OAB/MG 212.111. *(81)*
3. Leve a carteira de trabalho, o termo de rescisão e os holerites. Cada caso é um caso. *(85)*
4. Atuação na Vara do Trabalho de Patrocínio, que atende 9 cidades da região. *(74)*

**Criminal: banco de títulos**

| # | Título | Car. | Fixar? |
|---|---|:-:|---|
| 1 | Plantão Criminal 24 Horas | 25 | **Posição 1** |
| 2 | Advogado em Patrocínio/MG | 25 | Posição 2 |
| 3 | Advocacia Criminal | 18 | — |
| 4 | Prisão em Flagrante? | 20 | — |
| 5 | Audiência de Custódia | 21 | — |
| 6 | Dr. Arthur Pires Nascimento | 27 | — |
| 7 | OAB/MG 212.111 | 14 | — |
| 8 | Atendimento Dia e Noite | 23 | — |
| 9 | Inclusive Fins de Semana | 24 | — |
| 10 | Telefone do Plantão 24h | 23 | — |
| 11 | Delegacia e Flagrante | 21 | — |
| 12 | Defesa Criminal | 15 | — |
| 13 | Escritório no Centro | 20 | — |
| 14 | Atendimento com Sigilo | 22 | — |
| 15 | Patrocínio e Região | 19 | — |

**Criminal: descrições**
1. Plantão 24 horas para prisão em flagrante e delegacia em Patrocínio e região. *(77)*
2. Quem é preso tem direito à assistência de advogado. Ligue ou chame no WhatsApp. *(79)* (informação constitucional: CF, art. 5º, LXIII)
3. Dr. Arthur Pires Nascimento, OAB/MG 212.111. Escritório no Centro de Patrocínio. *(80)*
4. Atendimento com sigilo, inclusive à noite, nos fins de semana e feriados. *(73)*

**O que ficou de fora de propósito:** "o melhor", "referência", "especialista", "garantia", "resolva", "conseguimos", "consulta grátis", "+1.000 clientes", "+6 anos", "contrate", "fale já".

### 1.8 Recursos (extensões)

| Recurso | Trabalhista | Criminal |
|---|---|---|
| **Sitelinks** (4) | Documentos para levar · Onde fica o escritório · Sobre o advogado · Dúvidas frequentes | Plantão 24 horas · O que fazer na prisão · Onde fica o escritório · Sobre o advogado |
| **Frases de destaque** (4–6) | Atendimento presencial · Atendimento online · OAB/MG 212.111 · Centro de Patrocínio · Conversa com sigilo | Plantão 24 horas · Inclusive fins de semana · OAB/MG 212.111 · Atendimento com sigilo |
| **Snippets estruturados** | Serviços: Rescisão, Horas extras, Vínculo de emprego, Acidente de trabalho, FGTS | Serviços: Prisão em flagrante, Audiência de custódia, Inquérito policial, Defesa no processo |
| **Local** | Vinculado ao Perfil no Google (após a correção do nome) | Idem |
| **Ligação** | (34) 99944-4659, **seg a sex, 9h às 17h30** | (34) 99944-4659, **24h** |
| **Mensagem / WhatsApp** | Se o recurso de mensagem estiver disponível na conta, apontar para o WhatsApp com texto de origem | Idem |
| **Proibido em qualquer recurso** | "Consulta gratuita", "Sem custo inicial", "Resultado garantido", superlativos | — |

---

## CAMADA 2 — ChatGPT Ads: DESCARTADA

| Ponto | Situação (verificada em 27/11/2026) |
|---|---|
| Como funciona | Anúncios contextuais exibidos abaixo das respostas do ChatGPT, com autoatendimento pelo Ads Manager da OpenAI. Fontes secundárias indicam autoatendimento para empresas com sede no Brasil desde agosto/2026 |
| **Serviços jurídicos** | **Proibidos fora dos EUA.** Política oficial *OpenAI Ads Policies*, v1.7 (nov/2026): *"Ads for legal services outside of the US are currently prohibited."* |
| Restrição de contexto | A mesma política veda anúncios em conversas sobre *"urgent legal jeopardy"*, exatamente o contexto criminal |
| Alternativa permitida? | A política admite *"general legal education or media (…) where no legal services are offered"*. Para um escritório isso seria impulsionar conteúdo sem oferta, com verba que não existe. **Não recomendado agora** |
| **Decisão** | **Verba da Camada 2 = R$ 0.** O caminho para "estar no ChatGPT" é o **GEO da Camada 0** |
| Revisão | Reler a política a cada trimestre (changelog em https://openai.com/policies/ad-policies/). Se o Brasil for liberado: só entrar com Google rastreando, custo por contrato conhecido e no máximo 10% da verba, por 30 dias, com corte se o custo por conversa superar 2× o do Google |

---

## CAMADA 3 — Remarketing e impulsionamento: DESCARTADOS (por ora)

| Ferramenta | Análise | Decisão |
|---|---|---|
| **Remarketing em Display/YouTube** (anúncio "persegue" quem visitou o site) | O art. 2º, VII, define como passiva a publicidade que atinge *"público certo que tenha buscado informações acerca do anunciante"*. Há argumento técnico para enquadrar o remarketing como passivo. **Mas:** (1) ele aparece fora do momento da busca e de forma insistente, o que se aproxima da captação ativa; (2) no YouTube, é *"anúncio ostensivo em plataforma de vídeo"*, vedado pelo Anexo Único; (3) o público é de pessoas em situação vulnerável (preso, benefício negado), e ser seguido por anúncio de advogado tende a gerar a percepção de abordagem indevida; (4) a lista exige um volume mínimo de visitantes que R$ 100 nunca vai gerar | **Descartado.** Risco ético > benefício |
| **Remarketing para Pesquisa (RLSA)** (ajustar o lance quando um ex-visitante volta a buscar) | Continua sendo resposta a uma busca iniciada pela pessoa (passiva), sem anúncio fora da busca. Mas o tamanho mínimo de lista não será atingido com esse tráfego | **Reavaliar com verba ≥ R$ 1.000** |
| **Impulsionamento no Instagram** de conteúdo educativo | Permitido pelo Anexo Único (*"desde que não se trate de publicidade contendo oferta de serviços jurídicos"*). Só posts informativos, com CTA de salvar ou compartilhar | **Fora dos R$ 100.** Entra no cenário de R$ 1.500 |

---

## DISTRIBUIÇÃO DE VERBA POR CENÁRIO

### Cenário real: R$ 100/mês

| Camada | Campanha | R$/mês | R$/dia | % |
|---|---|---:|---:|---:|
| 0 | Perfil no Google, avaliações, páginas, GEO, diretórios | 0 (tempo da equipe) | — | — |
| 1 | `GADS_TRAB_BUSCA_ANELB` | 60 | 1,97 | 60% |
| 1 | `GADS_CRIM_BUSCA_PTC` (teste) | 40 | 1,32 | 40% |
| 2 | ChatGPT Ads | 0 | — | — |
| 3 | Remarketing / impulsionamento | 0 | — | — |
| **A partir de março** | Rodízio: o trabalhista dá lugar ao `GADS_PREV_BUSCA_ANELA` (aposentadoria rural + benefício negado), salvo se os dados de jan–fev mandarem manter | (60) | | |

> **Se o criminal não gastar os R$ 40** (pouca busca), o saldo **não** passa sozinho para o trabalhista. Revisar no dia 15 de cada mês: se o criminal gastou menos de R$ 20, mover R$ 15 para o trabalhista naquele mês.

### Cenários de escala (degraus para quando houver resultado)

| Campanha | R$ 500 | R$ 1.000 | R$ 1.500 |
|---|---:|---:|---:|
| Trabalhista (Anel B) | 200 | 300 | 400 |
| Criminal 24h (Patrocínio; ampliar só se o plantão ampliar) | 100 | 150 | 200 |
| Previdenciário: rural + benefício negado (Anel A) | 200 | 300 | 400 |
| Previdenciário: auxílio-doença e BPC (Anel B) | — | 250 | 300 |
| Teste Anel C (Patos de Minas, previdenciário rural) | — | — | 100 |
| Impulsionamento de conteúdo educativo (Instagram) | — | — | 100 |
| ChatGPT Ads | 0 | 0 | 0 |
| **Total** | **500** | **1.000** | **1.500** |

**Regra para subir de degrau:** só sobe quando o degrau atual tiver **pelo menos 1 contrato atribuído a cada R$ 300 investidos** (ou custo por contrato ≤ 15% do honorário), medido em 90 dias. Subir verba sem prova é aumentar o prejuízo.

---

## RESUMO DA FASE 4 (5 linhas)

1. **Camada 0 é o motor:** Perfil no Google corrigido (nome sem "- ADVOGADO", serviços, fotos, plantão na descrição), rotina de avaliações passiva, 4 páginas de área com FAQ, schema e NAP igual em 9 bases.
2. **Camada 1:** duas campanhas só de Pesquisa: trabalhista no Anel B (R$ 60; seg a sex 7h–21h e sáb) e criminal 24h só em Patrocínio (R$ 40; +30% à noite e no fim de semana). Correspondência exata e de frase, sem ampla e sem recursos automáticos.
3. **Lance:** maximizar cliques com teto (R$ 6 / R$ 12) por 30 dias, depois CPC manual. Lance por conversão nunca, por falta de volume.
4. **Descartados:** ChatGPT Ads (proibido pela política oficial) e remarketing (risco ético e volume). Impulsionamento educativo só a partir de R$ 1.500.
5. **Escala:** degraus de R$ 500, 1.000 e 1.500, liberados só com custo por contrato comprovado.

## DECISÕES TOMADAS (27/11/2026)

| # | Pergunta | Resposta | Efeito |
|---|---|---|---|
| 1 | Nome no Perfil do Google = "Arthur Pires Nascimento Advocacia" | **Sim** | Aplicar na correção do perfil e manter igual em toda a web |
| 2 | Plantão em Monte Carmelo e Coromandel? | **Não, apenas Patrocínio** | Campanha criminal restrita a Patrocínio: `GADS_CRIM_BUSCA_PTC_202612` |
| 3 | Trabalhista fora do expediente (7h–21h + sábado) | **Sim** | Mantida a programação |
| 4 | Tom dos rascunhos dos anúncios | **Aprovado** | Base para a versão final da Fase 6 |

## DECISÕES QUE DEPENDIAM DE VOCÊ (lista original)

| # | Pergunta |
|---|---|
| 1 | **Nome no Perfil do Google:** "Arthur Pires Nascimento Advocacia" está de acordo com a placa da fachada? Se a placa diz outra coisa, o perfil segue a placa |
| 2 | **Plantão criminal:** atende flagrantes também em **Monte Carmelo e Coromandel**? (amplia o raio do teste) |
| 3 | **Programação do trabalhista** fora do expediente (7h–21h e sábado), com a Marcela respondendo na manhã seguinte: ok? Ou prefere só no horário do escritório? |
| 4 | Os rascunhos dos anúncios (1.7) estão no tom certo? Alguma frase que você não usaria? |
| 5 | **Ok para a Fase 5** (nomenclatura, UTMs, rastreamento do WhatsApp, planilha do funil, KPIs e gatilhos, rotina semanal) |
