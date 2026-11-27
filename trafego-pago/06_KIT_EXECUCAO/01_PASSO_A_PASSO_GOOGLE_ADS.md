# 01 — PASSO A PASSO: CONTA E CAMPANHAS NO GOOGLE ADS

**Para quem executa:** Dr. Arthur ou a Otimiza. Tempo estimado: 3 a 4 horas, mais a espera pela verificação do anunciante.
**Os nomes dos menus podem variar um pouco**, porque o Google muda a interface com frequência. Se um item não aparecer onde está descrito, use a busca (lupa) dentro do Google Ads com o nome do recurso.

---

## ETAPA 0 — Pré-requisitos (não pule)

Só crie campanhas quando estes itens estiverem prontos (Fase 1, Blocos A, B e C):

- [ ] Depoimentos fictícios **removidos** do site e frases de resultado corrigidas (arquivo `09_TEXTOS_PERFIL_E_SITE.md`)
- [ ] Páginas `/advogado-trabalhista-patrocinio/` e `/plantao-criminal-24h-patrocinio/` **no ar** (arquivo `05_PAGINAS_DE_DESTINO.md`)
- [ ] Script de origem do WhatsApp instalado nas páginas (`05b_SCRIPT_WHATSAPP_ORIGEM.html`)
- [ ] Google Tag Manager instalado, com o GA4 migrado e o Consent Mode v2 ativo (banner em português)
- [ ] Telefone clicável (`tel:+5534999444659`) nas páginas
- [ ] Escala do plantão criminal definida, com tempo de resposta
- [ ] Helena configurada para ler o código `(ref. X-AAA)` e etiquetar (`06_ROTEIRO_QUALIFICACAO.md`)

---

## ETAPA 1 — Criar a conta (30 min)

1. Acesse **ads.google.com** com o Google do escritório (o mesmo do Perfil da Empresa, se possível).
2. Quando o Google oferecer a criação guiada de campanha ("campanha inteligente"), procure **"Mudar para o Modo Especialista"** ou **"Criar conta sem campanha"**. **Não crie a campanha inteligente**: ela não permite escolher palavras nem desligar redes.
3. Dados de faturamento:
   - País **Brasil**, moeda **Real (BRL)**, fuso **(GMT-03:00) Brasília**. ⚠️ **Moeda e fuso não podem ser alterados depois.**
   - Titular: a **sociedade** (Arthur Pires Nascimento Sociedade Individual de Advocacia, CNPJ 54.932.920/0001-77).
4. Forma de pagamento: se disponível, prefira **pagamento manual (pré-pago, PIX ou boleto)**, porque o gasto fica limitado ao valor depositado. Comece depositando **R$ 100**.
5. Vá em **Ferramentas → Faturamento → Promoções** e anote se há crédito promocional e qual é o gasto mínimo exigido (Fase 2, 5.2).

## ETAPA 2 — Verificação do anunciante (inicie no dia 1; pode levar dias)

1. **Faturamento → Configurações → Verificação do anunciante** (ou siga o aviso que o Google mostrar).
2. Tenha em mãos: cartão CNPJ, documento do Dr. Arthur (representante) e comprovante de endereço da sede.
3. Responda às perguntas sobre o negócio com a verdade: "serviços jurídicos", "Arthur Pires Nascimento Advocacia".
4. Enquanto a verificação não é concluída, os anúncios podem ficar limitados. Por isso ela começa antes de tudo.

## ETAPA 3 — Configurações da conta (15 min) ⚠️ essenciais para a ética

1. **Administrador → Configurações da conta → Marcação automática:** **ATIVADA**.
2. **Sufixo do URL final** (no nível da conta):
   `utm_source=google&utm_medium=cpc&utm_campaign={_campanha}&utm_content={adgroupid}&utm_term={keyword}`
3. **Recomendações → Aplicar recomendações automaticamente:** **desative TODAS**. Sem isso, o Google pode adicionar palavras amplas, mudar o lance ou criar textos sem pedir.
4. **Recursos criados automaticamente** (títulos, descrições e sitelinks gerados pelo Google): **DESATIVAR** no nível da conta e, de novo, em cada campanha. O Google pode escrever "Consulta grátis" ou "Resolva agora", o que é vedado pelo Provimento 205/2021.
5. **Acesso e segurança:** convide a Otimiza como **"Somente leitura"** ou **"Padrão"**, conforme o combinado. Ative a verificação em duas etapas.

## ETAPA 4 — Vincular contas (10 min)

1. **Ferramentas → Contas vinculadas:** **Google Analytics (GA4)** `G-FCJ52MF9QP` (importar métricas do site), **Search Console** e **Perfil da Empresa** (necessário para o recurso de local).
2. O Perfil da Empresa precisa estar com o nome corrigido ("Arthur Pires Nascimento Advocacia") **antes** de vincular.

## ETAPA 5 — Conversões (45 min, com a See Harley)

### 5.1 No Google Ads: criar 3 ações de conversão
**Metas → Conversões → Resumo → + Nova ação de conversão**

| Nome | Tipo | Categoria | Valor | Contagem | Janela | Meta |
|---|---|---|---|---|---|---|
| `CONV_WHATSAPP_CLIQUE` | Site (configuração manual com o GTM) | Contato | Não usar valor | **Uma** | 30 dias | **Principal** |
| `CONV_TEL_CLIQUE_SITE` | Site (manual, GTM) | Contato | Não usar valor | **Uma** | 30 dias | **Principal** |
| `CONV_LIGACAO_ANUNCIO` | Ligações dos anúncios (se a conta oferecer número de encaminhamento do Google no Brasil; duração mínima de **30 s**) | Ligação telefônica | Não usar valor | **Uma** | 30 dias | **Principal** |

Anote o **ID de conversão** e o **rótulo** de cada ação do tipo site.

### 5.2 No Google Tag Manager (See Harley)

| Tag | Gatilho |
|---|---|
| **Vinculador de conversões** (Conversion Linker) | All Pages |
| Google Ads: `CONV_WHATSAPP_CLIQUE` (ID + rótulo) | Clique em link · *Click URL* **contém** `wa.me` **OU** `api.whatsapp.com` |
| Google Ads: `CONV_TEL_CLIQUE_SITE` | Clique em link · *Click URL* **começa com** `tel:` |
| GA4 evento `whatsapp_click` (parâmetros `area` e `origem`) | O mesmo do WhatsApp |
| GA4 evento `tel_click` | O mesmo do telefone |
| **Consent Mode v2** (CookieYes) | Configuração de consentimento padrão antes de qualquer tag |

### 5.3 Testar (obrigatório)
1. GTM → **Visualizar** → abrir a página trabalhista com `?gclid=teste123` no fim do endereço → clicar no WhatsApp. A tag de conversão precisa disparar, e o texto do WhatsApp precisa terminar em `(ref. A-TRB)`.
2. Abrir **sem** o `?gclid` → o texto precisa terminar em `(ref. O-TRB)` ou `(ref. S-TRB)`.
3. Google Ads → **Conversões**: depois de algumas horas, o status deve mudar para "Registrando conversões".

## ETAPA 6 — Listas de palavras negativas (10 min)

**Ferramentas → Biblioteca compartilhada → Listas de palavras-chave negativas → +**
1. Lista `NEG_GERAL`: cole o conteúdo de `03_NEGATIVAS_NEG_GERAL.txt` (uma por linha, entre aspas = correspondência de frase).
2. Lista `NEG_CRIM`: cole o conteúdo de `03_NEGATIVAS_NEG_CRIM.txt`.
3. Depois de criar as campanhas, aplique `NEG_GERAL` às duas e `NEG_CRIM` só à criminal.

## ETAPA 7 — Campanha trabalhista (30 min)

**Campanhas → + → Nova campanha**
1. Objetivo: **"Leads"** (ou "Criar uma campanha sem a orientação de um objetivo"). Marque como metas **só** as 3 conversões da Etapa 5.
2. Tipo: **Pesquisa**.
3. Nome: `GADS_TRAB_BUSCA_ANELB_202612`
4. **Lances:** foco em **"Cliques"** → marque **"Definir um limite máximo de lance de CPC" = R$ 6,00**.
5. **Redes:** **DESMARCAR** "Incluir parceiros de pesquisa do Google" e **DESMARCAR** "Incluir a Rede de Display do Google".
6. **Locais:** "Inserir outro local" → adicione um a um: Patrocínio, Guimarânia, Cruzeiro da Fortaleza, Serra do Salitre, Iraí de Minas, Monte Carmelo, Coromandel, Abadia dos Dourados, Douradoquara (todos de **Minas Gerais**, confira o estado).
7. **Opções de local → Segmentar:** **"Presença: pessoas que estão ou costumam estar nos locais segmentados"**.
8. Idioma: **Português**. Públicos: nenhum.
9. **AI Max / expansão de URL final / personalização de texto:** **DESATIVADO**, se aparecer.
10. **Programação:** Seg a Sex 07:00–21:00 · Sáb 08:00–14:00.
11. **Orçamento diário:** **R$ 1,97**.
12. Recursos (extensões):
    - **Sitelinks**, **frases de destaque** e **snippets** conforme a Fase 4, 1.8.
    - **Ligação** (34) 99944-4659 com **programação seg–sex 09:00–17:30**.
    - **Local** vinculado ao Perfil da Empresa.
13. Na etapa de grupos e anúncios, crie só um grupo provisório. Os grupos, palavras e anúncios entram por importação na Etapa 9.
14. Parâmetro personalizado da campanha: em **Opções de URL da campanha**, adicione `{_campanha}` = `gads_trab_busca_anelb_202612`.
15. **Publicar a campanha PAUSADA.**

## ETAPA 8 — Campanha criminal (30 min)

Igual à Etapa 7, com estas diferenças:

| Item | Valor |
|---|---|
| Nome | `GADS_CRIM_BUSCA_PTC_202612` |
| Limite de CPC | **R$ 12,00** |
| Local | **Somente Patrocínio (MG)**, presença |
| Programação | **Todos os dias, 00:00–24:00** |
| Orçamento diário | **R$ 1,32** |
| Ligação | (34) 99944-4659, **sem restrição de horário** |
| Sitelinks | Plantão 24 horas · O que fazer na prisão · Onde fica o escritório · Sobre o advogado |
| Parâmetro `{_campanha}` | `gads_crim_busca_ptc_202612` |
| Listas negativas | `NEG_GERAL` + `NEG_CRIM` |
| Ajuste de +30% à noite e no fim de semana | **Só a partir do dia 31**, quando mudar para CPC manual. O "Maximizar cliques" ignora ajustes de horário |

**Publicar PAUSADA.**

## ETAPA 9 — Importar grupos, palavras e anúncios (20 min)

Use o **Google Ads Editor** (programa gratuito para Windows/Mac):
1. Baixe a conta (**Conta → Baixar**).
2. **Conta → Importar → Do arquivo** → `02_PALAVRAS_CHAVE_EDITOR.csv` (cria os grupos e as palavras com correspondência exata e de frase, e a URL final).
3. Importe `04_ANUNCIOS_RSA_EDITOR.csv` (18 anúncios responsivos: 3 por grupo, com as fixações de título).
4. *(Opcional, se não usou as listas da Etapa 6)*: importe `03_NEGATIVAS_EDITOR.csv` (negativas no nível da campanha).
5. Revise as alterações pendentes. **Exclua o grupo provisório** das Etapas 7 e 8. Clique em **Postar**.

> Se o Editor não reconhecer alguma coluna (os nomes mudam entre versões), copie as linhas e use **"Fazer várias alterações"** do Editor, que aceita colar tabelas, ou cadastre manualmente pela interface web.

## ETAPA 10 — Conferência final antes de ativar (15 min)

- [ ] As duas campanhas: só **Pesquisa**, sem parceiros, sem Display
- [ ] Local por **presença**; trabalhista em 9 municípios, criminal só em Patrocínio
- [ ] Nenhuma palavra em **correspondência ampla**
- [ ] Recursos automáticos e recomendações automáticas **desativados**
- [ ] Os 18 anúncios passaram pelo `07_CHECKLIST_QA_ETICO_OAB.md`
- [ ] As 3 conversões estão em "Registrando" ou "Nenhuma conversão recente" (não "Inativa")
- [ ] O plantão sabe que a campanha vai ser ligada e quem está de escala hoje
- [ ] Data de ativação anotada na planilha → aba "Alterações"

**Ative as duas campanhas.**

## ETAPA 11 — Primeiras 72 horas

| Quando | O que fazer |
|---|---|
| Após 24 h | Anúncios aprovados? (coluna "Status"). Se houver "Qualificado (limitado)", leia o motivo |
| Após 48 h | **Termos de pesquisa** → negativar o que não serve |
| Após 72 h | Alguma conversão de teste ou real? O código chegou no WhatsApp? A Helena etiquetou? |
| Dia 7 | Primeira rotina semanal completa (Fase 5, 5.2) |
