# FASE 5 — CLASSIFICAÇÃO, NOMENCLATURA E MENSURAÇÃO

**Arthur Pires Nascimento Sociedade Individual de Advocacia, Patrocínio/MG**
Data: 27/11/2026 · Documento 05 de 07 · Campanhas: `GADS_TRAB_BUSCA_ANELB_202612` (R$ 60) e `GADS_CRIM_BUSCA_PTC_202612` (R$ 40)

> **O princípio desta fase:** o Google Ads só enxerga até o clique no WhatsApp. **O contrato acontece dentro da conversa**, e quem enxerga essa parte é a Marcela. A mensuração depende de três peças encaixadas:
> 1. **Código de origem** na mensagem pré-preenchida do WhatsApp.
> 2. **Pergunta "como nos conheceu?"** como reserva.
> 3. **Uma planilha simples** preenchida no mesmo dia.
>
> Sem a planilha, o "custo por contrato" (a métrica-norte) não existe.

**Arquivos desta fase**
- `05_ORGANIZACAO_E_METRICAS.md` (este documento)
- `05_PLANILHA_CONTATOS_MODELO.csv`: uma linha por contato. Importar no Google Planilhas e **apagar as 3 linhas de EXEMPLO**.
- `05_PLANILHA_RESUMO_MENSAL_MODELO.csv`: uma linha por campanha por mês, com fórmulas de CTR, CPC, custos e ROI.

---

## 1. Padrão de nomenclatura

### 1.1 Campanhas: `[CANAL]_[AREA]_[TIPO]_[GEO]_[AAAAMM]`

A sugestão original foi mantida, com dicionário fechado. O mês é o **da criação**; o nome não muda quando a campanha continua rodando, para não perder o histórico.

| Campo | Valores permitidos |
|---|---|
| CANAL | `GADS` (Google Ads) · futuros: `META` (impulsionamento), `BING` |
| AREA | `TRAB` · `CRIM` · `PREV` · `FAM` · `CONS` · `CIV` |
| TIPO | `BUSCA` (Pesquisa) · futuros: `MARCA` (busca pelo nome do escritório) |
| GEO | `PTC` (só Patrocínio) · `ANELA` (comarca: 4 municípios) · `ANELB` (Vara do Trabalho: 9 municípios) · `ANELC` (+ Patos de Minas) · `BR` (nacional) |
| AAAAMM | Ano e mês de criação |

**Campanhas atuais:** `GADS_TRAB_BUSCA_ANELB_202612` · `GADS_CRIM_BUSCA_PTC_202612`
**Próxima (março):** `GADS_PREV_BUSCA_ANELA_202703`

### 1.2 Grupos de anúncio: `[AREA]_[INTENCAO]`

`TRAB_ADVOGADO-LOCAL` · `TRAB_DISPENSA-ACERTO` · `TRAB_VINCULO-HORAEXTRA` · `CRIM_PLANTAO-24H` · `CRIM_FLAGRANTE` · `CRIM_ADVOGADO-LOCAL` · futuros: `PREV_RURAL`, `PREV_BENEFICIO-NEGADO`, `PREV_BPC`, `PREV_AUXILIO-DOENCA`

### 1.3 Anúncios: `[GRUPO]_RSA[n]_[ANGULO]_[AAAAMM]`

Ângulos: `LOCAL` (cidade e OAB em destaque) · `PERGUNTA` (título em pergunta) · `PLANTAO` · `DOCUMENTOS`.
Ex.: `TRAB_DISPENSA-ACERTO_RSA2_PERGUNTA_202612`

### 1.4 Outros objetos

| Objeto | Nome |
|---|---|
| Lista de negativas (geral) | `NEG_GERAL` |
| Lista de negativas (criminal) | `NEG_CRIM` |
| Conversão: clique no WhatsApp | `CONV_WHATSAPP_CLIQUE` |
| Conversão: clique em "ligar" no site | `CONV_TEL_CLIQUE_SITE` |
| Conversão: ligação pelo anúncio | `CONV_LIGACAO_ANUNCIO` |
| Página de destino | `/advogado-trabalhista-patrocinio/` · `/plantao-criminal-24h-patrocinio/` · `/aposentadoria-rural-patrocinio/` · `/beneficio-negado-inss-patrocinio/` |

### 1.5 UTMs (padrão único para todos os links)

| Origem | Parâmetros |
|---|---|
| **Google Ads** (no "sufixo do URL final" da **conta**, para valer em tudo) | `utm_source=google&utm_medium=cpc&utm_campaign={_campanha}&utm_content={adgroupid}&utm_term={keyword}` + **marcação automática (gclid) ligada**. Em cada campanha, criar o parâmetro personalizado `{_campanha}` com o nome da campanha em minúsculas (ex.: `gads_trab_busca_anelb_202612`) |
| Perfil da Empresa no Google (link do site) | `?utm_source=google&utm_medium=organico_perfil&utm_campaign=perfil_empresa` |
| Instagram (link da bio) | `?utm_source=instagram&utm_medium=bio&utm_campaign=perfil` |
| Instagram (ManyChat → WhatsApp) | Sem UTM (vai direto ao WhatsApp): usa o código `I-GER` (seção 2.2) |
| Jusbrasil / Previdenciarista | `?utm_source=jusbrasil&utm_medium=diretorio` · `?utm_source=previdenciarista&utm_medium=diretorio` |
| Assinatura de e-mail | `?utm_source=email&utm_medium=assinatura` |

**Regras:** sempre minúsculas, sem acento e sem espaço. O nome da campanha na UTM é o mesmo do Google Ads.

---

## 2. Rastreamento

### 2.1 Arquitetura (instalação pela See Harley; especificação abaixo)

```
Busca no Google → clique no anúncio (gclid + UTM)
      → página de destino (GTM + Consent Mode v2)
            → clique no botão WhatsApp ──► tag de conversão do Google Ads (CONV_WHATSAPP_CLIQUE)
            │                          └─► evento GA4 "whatsapp_click" {area, origem}
            │                          └─► abre o WhatsApp com texto + código (ref. A-TRB)
            → clique em "ligar"         ──► CONV_TEL_CLIQUE_SITE + GA4 "tel_click"
Anúncio → botão de ligação no próprio anúncio ──► CONV_LIGACAO_ANUNCIO
WhatsApp → Marcela/Helena lê o código → planilha (seção 3) → contrato
```

| Item | Especificação |
|---|---|
| **Google Tag Manager** | Um contêiner para o site. Migrar o GA4 (`G-FCJ52MF9QP`) para dentro dele e **desligar o rastreamento do MonsterInsights e do Site Kit**, para não contar em dobro |
| **Consent Mode v2** | Banner do CookieYes em português, integrado ao GTM. Sem consentimento, as tags rodam em modo restrito (sem cookies). Isso atende a LGPD e mantém a modelagem de conversões do Google |
| **Vinculador de conversões** | Tag "Conversion Linker" em todas as páginas (preserva o gclid) |
| **Gatilho WhatsApp** | Clique em link cujo URL contenha `wa.me` **ou** `api.whatsapp.com`, em **todas** as páginas. Os `wa.link` atuais serão substituídos (Fase 1, B4) |
| **Gatilho telefone** | Clique em link que começa com `tel:` |
| **Conversões no Google Ads** | `CONV_WHATSAPP_CLIQUE` (**principal**), `CONV_TEL_CLIQUE_SITE` (**principal**), `CONV_LIGACAO_ANUNCIO` (**principal**; duração mínima de 30 s, **se** a conta oferecer número de encaminhamento do Google para o Brasil; se não oferecer, acompanhar a métrica "ligações / cliques para ligar" do recurso de ligação). Contagem: **"Uma"** por clique. Janela: 30 dias |
| **GA4** | Eventos `whatsapp_click` e `tel_click`, com parâmetros `area` (trab, crim, prev, geral) e `origem` (A, O, M, I, S). Marcar como eventos-chave. Vincular GA4 ↔ Google Ads ↔ Search Console |
| **Teste antes de ligar a campanha** | Modo de visualização do GTM + "Diagnóstico de tags" do Google Ads + clique real no celular. **A campanha só liga com as 3 conversões registrando** |

### 2.2 WhatsApp com origem identificada: códigos de referência

Cada botão de WhatsApp abre a conversa com uma **mensagem pré-preenchida terminando num código curto**. A Marcela e a Helena leem o código e registram na planilha.

**Formato:** `(ref. X-AAA)` → **X = origem**, **AAA = área**

| Origem (X) | Significado |
|---|---|
| **A** | Anúncio do Google (a página detectou `gclid` ou `utm_medium=cpc`) |
| **O** | Google orgânico (veio da busca do Google sem anúncio) |
| **M** | Perfil da Empresa no Google / Maps |
| **I** | Instagram (bio ou ManyChat) |
| **S** | Site ou outra origem (direto, diretório, e-mail) |

| Área (AAA) | `TRB` trabalhista · `CRM` criminal · `PRV` previdenciário · `GER` geral |
|---|---|

**Mensagens pré-preenchidas (linguagem simples):**

| Onde está o botão | Texto que abre no WhatsApp |
|---|---|
| Página trabalhista | *Olá! Vi a página sobre direitos trabalhistas e quero falar com o escritório.* (ref. **A-TRB** ou **O-TRB**) |
| Página do plantão criminal | *Olá! Preciso falar com o plantão criminal.* (ref. **A-CRM** / **O-CRM**) |
| Página previdenciária | *Olá! Vi a página sobre o INSS e quero falar com o escritório.* (ref. **A-PRV** / **O-PRV**) |
| Botão do Perfil no Google | *Olá! Encontrei o escritório no Google Maps.* (ref. **M-GER**) |
| ManyChat / bio do Instagram | *Olá! Vim pelo Instagram.* (ref. **I-GER**) |
| Demais páginas e botão flutuante | *Olá! Vim pelo site do escritório.* (ref. **S-GER**) |

**Como a página sabe se é "A" ou "O":** um pequeno script na página de destino. Se o endereço tem `gclid` ou `utm_medium=cpc`, ele guarda "A" na sessão; se não, "O". O texto do botão é reescrito na hora. **Código pronto no kit da Fase 6.**

**Limitações (honestas):**
- A pessoa **pode apagar o texto**. Por isso existe a reserva da seção 2.3.
- **Ligação não carrega código.** Quem atende pergunta a origem (2.3), e o Google Ads mostra quantas ligações vieram do anúncio.
- O **contrato não volta para o Google Ads** automaticamente, porque o WhatsApp não carrega o gclid. A ligação "contrato ↔ campanha" é feita **na planilha** (seção 3), o que basta para essa escala.

### 2.3 "Como nos conheceu?": a reserva obrigatória

| Quem | Quando | Como |
|---|---|---|
| **Helena** (IA, novos contatos) | Logo após a saudação, **se a mensagem não trouxer código** | Pergunta com botões: *"Para nos ajudar: como você conheceu o escritório?"* → **Pesquisa no Google** · **Google Maps** · **Instagram** · **Indicação de alguém** · **Outro** |
| **Marcela** (WhatsApp e balcão) | No primeiro contato, se não houver código, e **sempre** na recepção presencial | A mesma pergunta, com as mesmas 5 opções |
| **Plantão criminal** (ligação) | Ao fim da ligação, **depois** de resolver a urgência, nunca antes | *"Só para nosso controle: como encontrou o telefone do plantão?"* |

> **Regra ética da Helena** (Provimento 205/2021, Anexo Único, "Chatbot" e "Aplicativos para responder consultas jurídicas"): ela pode **saudar, perguntar a origem, coletar dados e documentos, explicar como funciona o atendimento e agendar**. Ela **não pode** dizer se a pessoa "tem direito", estimar valores, prazos de êxito ou chances. Toda dúvida jurídica vai para o advogado. Isso estará escrito no roteiro da Fase 6.

### 2.4 Integração com a Helena / JuriChat

| Configuração | Por quê |
|---|---|
| A Helena **lê o texto da primeira mensagem** e, se encontrar `(ref. X-AAA)`, grava como **etiqueta do contato** (ex.: "A-TRB") | Origem registrada sem esforço humano |
| Etiquetas de estágio: `novo` → `qualificado` / `desqualificado` → `consulta agendada` → `contrato` | O funil fica visível no próprio painel |
| Exportar a lista de contatos com etiquetas **uma vez por semana** para conferir com a planilha | Até haver integração automática, a planilha é a fonte oficial |
| Se o JuriChat não tiver etiquetas, a Marcela registra direto na planilha | — |

---

## 3. Funil e planilha de controle

### 3.1 Definições (todos contam igual)

| Etapa | Definição | Quem marca |
|---|---|---|
| **Contato** (lead) | Qualquer conversa ou ligação nova de alguém que ainda não é cliente | Marcela / Helena / plantão |
| **Qualificado** | (1) assunto de uma área atendida, **e** (2) mora no Anel B ou aceita atendimento online, **e** (3) há um problema concreto (não é só curiosidade, cálculo ou pedido de modelo), **e** (4) quer atendimento | Marcela, com as perguntas do roteiro (Fase 6) |
| **Consulta agendada** | Data e hora marcadas (presencial ou online) | Marcela |
| **Compareceu** | A consulta aconteceu | Marcela |
| **Contrato** | Contrato de honorários assinado | Dr. Arthur / Dra. Janaína |

### 3.2 Colunas da planilha de contatos (`05_PLANILHA_CONTATOS_MODELO.csv`)

| Coluna | Preenchimento |
|---|---|
| `id` | Sequencial (C-0001…), **sem nome do cliente** |
| `data_contato` / `hora` | AAAA-MM-DD / HH:MM (a hora mostra o valor do plantão e do horário estendido) |
| `canal_entrada` | WhatsApp · Ligação · Presencial · Instagram Direct |
| `codigo_ref` | O código da mensagem (A-TRB etc.) ou vazio |
| `origem_declarada` | Resposta do "como nos conheceu?" |
| `campanha` | Nome da campanha (quando `A-…`) ou ORGANICO / PERFIL / INSTAGRAM / INDICACAO |
| `area` / `subtema` | TRAB / CRIM / PREV… + 2 a 4 palavras ("rescisão não paga", "BPC negado") |
| `cidade` | Município de residência |
| `qualificado` / `motivo_desqualificacao` | S/N + motivo da lista: fora da área · fora da região · sem caso · só curiosidade ou cálculo · procura gratuidade (defensoria) · outro |
| `consulta_agendada` / `data_consulta` / `compareceu` | S/N / data / S/N |
| `contrato_fechado` / `data_contrato` | S/N / data |
| `honorario_previsto_rs` / `tipo_honorario` | Valor estimado do contrato / fixo · êxito · fixo+êxito |
| `tempo_1a_resposta_min` | Minutos até a primeira resposta humana |
| `responsavel` / `observacoes` | Quem atendeu / sem detalhes do caso |

**LGPD e sigilo:**
- A planilha **não guarda nome, CPF, telefone nem fatos do caso**. Esses dados ficam no sistema de atendimento ou de processos.
- O acesso é restrito: Dr. Arthur, Dra. Janaína e Marcela. A Otimiza vê **só o resumo mensal**, sem a planilha de contatos.
- Base legal: procedimentos preliminares a contrato a pedido do titular (LGPD, art. 7º, V), além do sigilo profissional.

### 3.3 Resumo mensal (`05_PLANILHA_RESUMO_MENSAL_MODELO.csv`)

Uma linha por campanha por mês, com as fórmulas prontas: CTR, CPC médio, custo por conversa, custo por consulta, **custo por contrato**, ROI e o **teto de custo por contrato** (15% do honorário, Fase 3). Inclui linhas para **orgânico, Perfil no Google, Instagram e indicação**, para comparar o pago com as outras fontes, já que a Camada 0 também precisa provar resultado.

---

## 4. KPIs e gatilhos de decisão

### 4.1 Indicadores, metas iniciais e alertas

As metas são **hipóteses iniciais**, a recalibrar no dia 60 com dados reais.

| KPI | Fórmula | Meta inicial | Alerta |
|---|---|---|---|
| CTR | cliques ÷ impressões | ≥ 5% (referência do setor jurídico nos EUA: 5,87%) | < 3% após 100 impressões no grupo |
| CPC médio | custo ÷ cliques | Trab ≤ R$ 6 · Crim ≤ R$ 12 (tetos) | Bater no teto **e** perder > 50% das impressões por classificação |
| Taxa de conversão do clique | conversões Ads ÷ cliques | ≥ 10% | < 5% após 50 cliques |
| Custo por conversa | custo ÷ conversas (planilha) | Trab ≤ R$ 40 · Crim ≤ R$ 80 | > 2× a meta por 30 dias |
| % qualificadas | qualificadas ÷ conversas | ≥ 50% | < 30% |
| Qualificada → consulta | consultas ÷ qualificadas | ≥ 50% | < 30% (problema no atendimento, não no anúncio) |
| Consulta → contrato | contratos ÷ consultas compareceu | Medir (hipótese de 40%) | — |
| **Custo por contrato** (métrica-norte) | custo ÷ contratos | **≤ 15% do honorário** → Trab ≈ R$ 300 · Crim ≈ R$ 225–750 | Acima do teto em 90 dias |
| ROI | (honorários contratados − mídia) ÷ mídia | > 500% | < 0 em 90 dias |
| Tempo da 1ª resposta | planilha | ≤ 15 min no expediente · plantão: atender ou retornar ≤ 15 min, 24h | Qualquer ligação do plantão não retornada |
| Perfil no Google | avaliações novas/mês · nota · ligações, rotas e cliques (painel "Desempenho") | ≥ 3 avaliações/mês · nota ≥ 4,7 | Queda de ações 2 meses seguidos |
| GEO | nº das 5 perguntas-teste em que o escritório é citado no ChatGPT | 0 hoje → ≥ 1 em 90 dias → ≥ 3 em 6 meses | — |

### 4.2 Gatilhos (o que fazer quando)

| Nível | Gatilho | Ação |
|---|---|---|
| **Termo de pesquisa** | Termo irrelevante (gratuito, notícia, curso, empresa, outra cidade) | **Negativar na hora** (rotina semanal) |
| **Palavra-chave** | ≥ 15 cliques **ou** ≥ R$ 60 gastos **sem nenhuma conversa** | Pausar a palavra |
| **Palavra-chave** | Gerou conversa qualificada com custo por conversa ≤ meta | Subir o lance em 10% a 20% (após o dia 30, no CPC manual) |
| **Grupo de anúncios** | CTR < 3% com ≥ 100 impressões | Reescrever os títulos de posição 1 (testar o ângulo PERGUNTA × LOCAL) |
| **Página** | ≥ 50 cliques e conversão do clique < 5% | Revisar a página (velocidade, botão no topo, texto). O problema está **depois** do clique |
| **Atendimento** | % qualificada → consulta < 30% | Revisar o roteiro da Marcela e da Helena e o tempo de resposta, antes de mexer no anúncio |
| **Campanha: corrigir** | Dia 30: zero conversas com ≥ 40 cliques | Auditoria completa (termos, página, conversões funcionando?) |
| **Campanha: pausar** | **Dia 90:** zero contratos **e** menos de 3 consultas qualificadas | Pausar e rodar o rodízio (Fase 3, 4.1). A verba vai para a próxima área |
| **Criminal: pausar imediatamente** | Qualquer ligação do plantão vinda do anúncio **não atendida e não retornada** | Pausar até corrigir a escala. Anunciar plantão sem atender fere a veracidade (Provimento, art. 1º, § 1º) |
| **Aumentar a verba** | Custo por contrato ≤ teto em 90 dias **e** "parcela de impressões perdida por **orçamento**" > 40% | Subir para o próximo degrau (Fase 4: R$ 500) |
| **Rodízio de março** | 01/03/2027 | Decidir: trabalhista continua × previdenciário entra (pelos números de jan–fev) |

> **Atenção à estatística:** com R$ 60/mês, o trabalhista terá de 10 a 15 cliques por mês. **Duas ou três conversas a mais ou a menos mudam tudo.** Por isso os gatilhos de pausa usam **valores acumulados** (15 cliques, R$ 60, dia 90), e não porcentagens de uma semana.

---

## 5. Rotinas

### 5.1 Contínua: sem planilha diária (decisão de 27/11/2026: a Marcela não tem tempo para o registro diário)
- **Helena (automático):** lê o `(ref. X-AAA)` da primeira mensagem e grava como **etiqueta de origem** no JuriChat. Se não houver código, faz a pergunta "como nos conheceu?" e etiqueta a resposta.
- **Marcela (1 clique por contato, dentro do atendimento que ela já faz):** troca a **etiqueta de estágio** no JuriChat: `qualificado` / `desqualificado-[motivo]` → `consulta agendada` → `compareceu`.
- **Plantão criminal (quem atende):** manda uma mensagem a si mesmo ou ao grupo interno após cada ligação: "PLANTÃO – origem – qualificado S/N".
- **Dr. Arthur:** marca `contrato` no JuriChat ao assinar.
- **Consolidação:** na revisão semanal (5.2), o Dr. Arthur **exporta os contatos etiquetados do JuriChat** e cola na planilha de contatos (`05_PLANILHA_CONTATOS_MODELO.csv`). Isso soma cerca de 10 minutos à rotina semanal (total de cerca de 40 min).

### 5.2 Semanal: 30 minutos + 10 de consolidação (segunda-feira, 8h30; **Dr. Arthur**, decisão de 27/11/2026)

| Ordem | Min | Onde | O que olhar | Decisão |
|:-:|:-:|---|---|---|
| 1 | 3 | Planilha + celular do plantão | Ligações perdidas no plantão? Tempo de resposta da semana | Qualquer falha no plantão: corrigir a escala **antes** de olhar o Ads |
| 2 | 4 | Google Ads → Campanhas | Gasto da semana × ritmo do mês (R$ 60 + R$ 40); a campanha está veiculando? Anúncios reprovados? | Corrigir reprovações. Se o criminal gastou menos de R$ 5 na semana, é normal (pouca busca) |
| 3 | 10 | **Google Ads → Termos de pesquisa** | Cada termo que gerou clique | **Negativar o que não serve** (o trabalho mais importante da semana) |
| 4 | 5 | Google Ads → Palavras-chave | Cliques, custo, conversões, CTR, parcela de impressões perdida | Aplicar os gatilhos 4.2 (pausar ou ajustar) |
| 5 | 5 | Planilha | Conversas da semana por código; qualificadas; agendadas | Conferir se as conversões do Ads batem com a planilha (diferença grande = rastreamento quebrado) |
| 6 | 3 | Planilha → aba "Alterações" | Anotar tudo o que foi mudado e por quê | Sem esse registro, não se sabe o que causou a melhora ou a piora |

### 5.3 Mensal: 60 minutos (1ª segunda-feira do mês; Dr. Arthur)

1. Fechar o **resumo mensal** (CSV) por campanha **e** para orgânico, Perfil, Instagram e indicação.
2. Comparar o custo por contrato com o teto. Aplicar os gatilhos de pausa, rodízio ou aumento.
3. Perfil no Google: avaliações novas, nota, ligações, rotas e cliques; responder avaliações pendentes.
4. **Teste GEO:** as 5 perguntas no ChatGPT (Fase 2, 7.3); registrar se houve citação.
5. Revisar o checklist ético (`qa-etico-oab`) dos anúncios e páginas que mudaram no mês.
6. Registrar as decisões na coluna `decisao_do_mes`.

### 5.4 Marcos de 30, 60 e 90 dias (contados da data de ativação)

| Marco | Pergunta central | Saída |
|---|---|---|
| **Dia 30** | O sistema funciona? (conversões registram, códigos chegam, termos estão limpos, plantão atende) | Correções técnicas e de palavras. **Não** julgar a área |
| **Dia 60** | Os sinais são bons? (CTR, conversão do clique, % qualificadas, custo por conversa) | Recalibrar metas com dado real; trocar o lance para CPC manual; preparar o rodízio de março |
| **Dia 90** | Deu contrato a custo aceitável? | Manter, pausar, fazer rodízio ou subir de degrau, pelas regras de 4.2 |

---

## 6. Resumo da Fase 5 (5 linhas)

1. **Nomenclatura fechada** para campanhas, grupos, anúncios, conversões e UTMs, com o sufixo de URL na conta para nunca esquecer UTM.
2. **Rastreamento:** GTM + Consent Mode v2 + 3 conversões principais (WhatsApp, ligar no site, ligação do anúncio). A campanha não liga sem as três funcionando.
3. **WhatsApp com origem:** código `(ref. X-AAA)` no texto pré-preenchido; a Helena etiqueta; "como nos conheceu?" é a reserva obrigatória. A Helena não dá parecer (Anexo Único).
4. **Planilha de contatos + resumo mensal** (modelos em CSV, com fórmulas): é ela que produz o custo por contrato, sem dados pessoais (LGPD).
5. **Gatilhos por valores acumulados** (15 cliques, R$ 60, dia 90), uma rotina semanal de 30 min com prioridade para os termos de pesquisa e marcos de 30, 60 e 90 dias.

## 7-A. Decisões tomadas (27/11/2026)

| # | Pergunta | Resposta | Efeito |
|---|---|---|---|
| 1 | Quem faz a rotina semanal? | **Dr. Arthur** | Rotina 5.2 com o Dr. Arthur. A Otimiza recebe só o resumo mensal |
| 2 | A Helena etiqueta pelo código? | **Sim** | Origem registrada automaticamente (seção 2.4) |
| 3 | A Marcela faz o registro diário de 5 min? | **Não** | Substituído por etiquetas de estágio no JuriChat + consolidação semanal pelo Dr. Arthur (5.1) |
| 4 | Ok para a Fase 6? | **Sim** | Kit em `06_KIT_EXECUCAO/` |

## 7. Decisões que dependiam de você (lista original)

| # | Pergunta |
|---|---|
| 1 | **Quem faz a rotina semanal de 30 min**: você ou a Otimiza? (A Otimiza não deve ter acesso à planilha de contatos, só ao resumo) |
| 2 | O **JuriChat/Helena** permite etiquetas e leitura do texto da primeira mensagem? (Se não, a Marcela registra manualmente) |
| 3 | A **Marcela** consegue o registro diário de 5 minutos? |
| 4 | **Ok para a Fase 6 (kit de execução)**: passo a passo da conta, CSV de palavras e negativas pronto para importar, textos finais dos anúncios, estrutura das páginas de destino, roteiro de qualificação da Marcela e da Helena, checklist ético e briefing da Otimiza e da See Harley. *(Fase de execução: o prompt exige o seu ok explícito)* |
