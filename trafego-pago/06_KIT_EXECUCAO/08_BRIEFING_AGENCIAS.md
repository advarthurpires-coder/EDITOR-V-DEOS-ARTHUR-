# 08 — BRIEFING DE 1 PÁGINA: OTIMIZA + SEE HARLEY

**Cliente:** Arthur Pires Nascimento Advocacia (Dr. Arthur Pires Nascimento, OAB/MG 212.111), Patrocínio/MG
**Data:** 27/11/2026 · **Responsável pela aprovação:** Dr. Arthur

## Objetivo
Iniciar o tráfego pago no Google Ads (Pesquisa) com **R$ 100/mês** e fortalecer a presença orgânica (Perfil no Google, páginas e IAs). O objetivo é gerar **conversas qualificadas no WhatsApp que viram contrato**. A métrica principal é o **custo por contrato**, não curtidas nem cliques.

## Regra inegociável
Tudo segue o **Provimento 205/2021** e o **Manual de Marca v1.0**: sem promessa de resultado, depoimentos, "consulta grátis", preços, superlativos ("melhor", "referência"), "especialista" em área sem título, logo da OAB ou anúncio em vídeo. **Nada é publicado sem passar pelo `07_CHECKLIST_QA_ETICO_OAB.md`.**

## Quem faz o quê

| # | Entrega | Responsável | Prazo | Arquivo de referência |
|---|---|---|---|---|
| 1 | Correções éticas do site (**depoimentos fora**, frases de resultado) | **See Harley** | 3 dias | `09_TEXTOS_PERFIL_E_SITE.md` (B) |
| 2 | Segurança: esconder o login do admin, desativar o arquivo de autor, 2FA | **See Harley** | 3 dias | `09` (B) |
| 3 | GTM + GA4 migrado + Consent Mode v2 + banner em português + `tel:` | **See Harley** | 1 semana | `01_PASSO_A_PASSO_GOOGLE_ADS.md` (Etapa 5) |
| 4 | Páginas **trabalhista** e **plantão criminal** (template leve, LCP < 2,5 s) | **See Harley** (textos prontos) | 2 semanas | `05_PAGINAS_DE_DESTINO.md` |
| 5 | Script de origem do WhatsApp em todas as páginas + atributo `data-wa-area` nos botões | **See Harley** | Com o item 4 | `05b_SCRIPT_WHATSAPP_ORIGEM.html` |
| 6 | Schema `LegalService` + `FAQPage` | **See Harley** | Com o item 4 | `05c_SCHEMA_JSONLD.html` |
| 7 | Páginas **aposentadoria rural** e **benefício negado** | **See Harley** | 4 semanas | `05_PAGINAS_DE_DESTINO.md` |
| 8 | Perfil no Google: nome, descrição, serviços, fotos, post fixo do plantão, perguntas e respostas | **Otimiza** (ou Dr. Arthur) | 2 semanas | `09` (A) |
| 9 | 1 post por semana no Perfil do Google, reaproveitando o conteúdo educativo do Instagram | **Otimiza** | Contínuo | Manual, territórios 1.3 |
| 10 | Bio do Instagram oficial (Manual 2.4) com link UTM `?utm_source=instagram&utm_medium=bio` | **Otimiza** | 1 semana | Fase 5, 1.5 |
| 11 | Perfis gratuitos no **Jusbrasil**, **Previdenciarista**, **Bing Places** e **Apple Business Connect**, com nome, endereço e telefone idênticos | **Otimiza** | 3 semanas | Fase 4, 0.4 |
| 12 | Conta Google Ads, conversões, campanhas e importação | **Dr. Arthur** (+ Otimiza, se combinado) | Após os itens 1 a 5 | `01_PASSO_A_PASSO_GOOGLE_ADS.md` |
| 13 | Rotina semanal do Google Ads e consolidação da planilha | **Dr. Arthur** | Toda segunda-feira | Fase 5, 5.2 |

## Critérios de aceite (o que é "pronto")
- Print de cada página no celular, com os botões **WhatsApp + Ligar visíveis sem rolar** e sem o banner de cookies por cima.
- Teste de velocidade (pagespeed.web.dev, celular): **LCP < 2,5 s** nas páginas de destino.
- Teste do WhatsApp: com `?gclid=teste` o texto termina em `(ref. A-TRB)`; sem ele, em `(ref. O-TRB)` ou `(ref. S-TRB)`.
- GTM em modo de visualização: as tags `CONV_WHATSAPP_CLIQUE` e `CONV_TEL_CLIQUE_SITE` disparam.
- Nenhum item reprovado no checklist ético.

## O que as agências recebem e o que não recebem
- **Recebem:** este kit, o Manual de Marca e o **resumo mensal** de resultados.
- **Não recebem:** a planilha de contatos (dados de pessoas, LGPD e sigilo profissional).

**Contato para dúvidas e aprovação:** Dr. Arthur, (34) 99944-4659.
