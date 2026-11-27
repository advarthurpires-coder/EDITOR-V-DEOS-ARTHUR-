# 07 — CHECKLIST DE QA ÉTICO OAB (aplicado ao kit)

**Método:** skill `marketing-juridico:qa-etico-oab` (blocos 1 a 6) + texto oficial do **Provimento 205/2021** (lido em oab.org.br em 27/11/2026) + Manual de Marca v1.0.
**Regra:** um único "sim" no bloco bloqueante = **REPROVADO**. Nada é publicado sem passar.

---

## 1. Checklist-padrão (usar em toda peça nova ou alterada)

**Classificação da peça:** anúncio pago (risco **alto**) · página de destino (risco **alto**) · post orgânico (baixo) · mensagem de WhatsApp (médio).

### Bloco bloqueante (qualquer SIM = REPROVADO)
| # | Pergunta | Base |
|---|---|---|
| B1 | Promete ou sugere resultado? ("vai ganhar", "conseguimos", "reverta", "garantimos", "liberdade em X horas") | Prov. 205, art. 6º, p.u. |
| B2 | Usa caso concreto, depoimento, valor obtido ou número de processos? | Art. 6º, p.u.; art. 5º, § 3º |
| B3 | Menciona honorários, preço, gratuidade, desconto ou forma de pagamento? | Art. 3º, I |
| B4 | Usa superlativo, autoengrandecimento ou comparação? ("melhor", "referência", "líder", "o mais") | Art. 3º, IV |
| B5 | Anuncia especialidade sem título? ("especialista em criminal", "criminalista especializado") | Art. 3º, III |
| B6 | Usa urgência mercantil ou CTA de venda? ("contrate já", "só hoje", "fale já com o especialista") | Art. 3º, § 1º; Manual 2.3 |
| B7 | Usa apelo emocional abusivo ou sensacionalismo? ("O INSS vai CORTAR…", "não deixe seu filho preso") | Art. 3º, II; Manual 4.1 |
| B8 | Usa logo ou símbolo da OAB? | Art. 5º, § 2º |
| B9 | Contém informação que não é verdadeira ou não pode ser comprovada? (ex.: plantão que não funciona, equipe que não existe) | Art. 1º, §§ 1º e 2º |
| B10 | Expõe cliente, processo ou dado pessoal? | Sigilo e LGPD |
| B11 | É anúncio em plataforma de vídeo (YouTube in-stream etc.)? | Anexo Único |

### Bloco de forma (obrigatórios)
| # | Item |
|---|---|
| F1 | Nome do advogado responsável visível (página) |
| F2 | OAB/MG 212.111 visível (página; no anúncio, pelo menos em um título ou descrição) |
| F3 | Nome da sociedade identificável (rodapé da página) |
| F4 | Sem balança, martelo ou símbolos oficiais como imagem principal |
| F5 | Linguagem orientativa ("entenda", "saiba", "fale"), não imperativa de venda |

### Bloco de tom (amarelos: acumulados geram risco)
Mais de 3 emojis · CAIXA ALTA agressiva · "você merece" / "direito sagrado" · número exato de sucesso · pergunta que sugere culpa ou medo.

---

## 2. Relatório: ANÚNCIOS (`04_ANUNCIOS_RSA_EDITOR.csv`, 18 RSAs)

### 2.1 Trabalhista (`GADS_TRAB_BUSCA_ANELB_202612`, 9 anúncios, 3 grupos)
| Item | Resultado |
|---|---|
| B1 Resultado | ✅ Não. "Entenda seus direitos", "se o seu acerto foi pago corretamente" são frases informativas |
| B2 Casos | ✅ Não |
| B3 Gratuidade/preço | ✅ Não |
| B4 Superlativo | ✅ Não |
| B5 Especialidade | ✅ "Advogado Trabalhista", "Advocacia Trabalhista" e "Direito do Trabalho" indicam **área de atuação**, não título de especialista |
| B6 CTA mercantil | ✅ "Fale no WhatsApp" está aceito pelo Manual (2.4) |
| B7 Sensacionalismo | ✅ Perguntas factuais ("Foi Dispensado do Emprego?", "Horas Extras Não Pagas?") |
| B9 Veracidade | ✅ "Há Prazo Para Reclamar" (CF, art. 7º, XXIX); "Vara do Trabalho… 9 cidades" (ata TRT3 2026) |
| F2 OAB | ✅ Título "OAB/MG 212.111" + descrição 2 |
| Amarelos | Nenhum |
| **Status** | ✅ **APROVADO** |

### 2.2 Criminal (`GADS_CRIM_BUSCA_PTC_202612`, 9 anúncios, 3 grupos)
| Item | Resultado |
|---|---|
| B1 Resultado | ✅ Não há "liberdade", "soltura" ou prazo |
| B5 Especialidade | ✅ "Advocacia Criminal" e "Defesa Criminal" indicam área. **"Criminalista" foi usado só como palavra-chave, nunca no texto** |
| B7 Sensacionalismo | ⚠️→✅ "Alguém Foi Preso?" e "Prisão em Flagrante?" são perguntas sóbrias, que espelham a busca da pessoa. Aprovado |
| B9 Veracidade | ✅ **Condicionado:** o plantão 24h em Patrocínio existe (confirmado pelo Dr. Arthur em 27/11/2026). **Se a escala falhar, a campanha pausa** |
| Informação legal | ✅ "Quem é preso tem direito à assistência de advogado" (CF, art. 5º, LXIII): informativo |
| Amarelos | "Atendimento Dia e Noite" e "Inclusive Fins de Semana" só se o plantão cobrir de fato esses horários: **confirmado** |
| **Status** | ✅ **APROVADO** (condição: plantão ativo) |

### 2.3 Recursos (sitelinks, frases de destaque, snippets)
✅ **APROVADO.** Nenhum texto com gratuidade, resultado ou superlativo. **Proibido acrescentar** depois: "Consulta gratuita", "Sem custo inicial", "Atendimento rápido garantido".

---

## 3. Relatório: PÁGINAS DE DESTINO (`05_PAGINAS_DE_DESTINO.md`)

| Página | Bloqueantes | Forma | Observações | Status |
|---|---|---|---|---|
| Trabalhista | ✅ nenhum | ✅ F1–F5 | "Foi conciliador do CEJUSC/TJMG": fato verificável, sem comparação. FAQ com base legal citada | ✅ **APROVADO** |
| Plantão criminal | ✅ nenhum | ✅ | A lista "Proibido nesta página" deve ser respeitada na montagem | ✅ **APROVADO** (plantão ativo) |
| Aposentadoria rural | ✅ nenhum | ✅ | "Pós-graduação em Direito Previdenciário" como formação: permitido (art. 4º, § 1º). Não usar "especialista" no H1 | ✅ **APROVADO** |
| Benefício negado | ✅ nenhum | ✅ | Tom do Protetor calmo; nada de alarme sobre pente-fino | ✅ **APROVADO** (rever o texto final montado) |

**Revisão obrigatória após a montagem:** a See Harley pode inserir elementos do template (contadores, depoimentos, selos). **Revisar o print final de cada página contra este checklist antes de ligar a campanha.**

---

## 4. Relatório: SITE ATUAL (Fase 1) — **REPROVADO até a correção**

| Item | Problema | Correção |
|---|---|---|
| Depoimentos (3) | **Fictícios**, confirmado em 27/11/2026: B2 + B9 | **Remover os três** |
| "Resultados reais" + contadores | B4 (autoengrandecimento) | Remover o título; contadores só fora das páginas de anúncio |
| "até o resultado final", "prazos e resultados", "resultados reais" | B1 | Textos substitutos em `09_TEXTOS_PERFIL_E_SITE.md` |
| "reversão de negativas", "não sabe como lutar" | B1 + B7 | Idem |
| "Visão: ser referência nacional" | B4 | Idem |
| "Defesa técnica especializada" (Júri) / "Advogados especializados" | B5 | Idem |
| Equipe com "estagiários" | B9 (se não houver) | Ajustar para a equipe real |
| Schema: "melhor resultado para o cliente" | B1 | Novo schema em `05c_SCHEMA_JSONLD.html` |

---

## 5. Relatório: MENSAGENS (`06_ROTEIRO_QUALIFICACAO.md`)

| Item | Resultado |
|---|---|
| Helena não dá parecer | ✅ Regra 1 (Anexo Único: chatbot e aplicativos) |
| Gratuidade só a quem perguntou, na conversa individual | ✅ [RISCO OAB BAIXO], justificado na Fase 1, 3.1 |
| Pedido de avaliação | ✅ [RISCO OAB BAIXO]: neutro, a todos, sem contrapartida, sem ligação com resultado |
| **Status** | ✅ **APROVADO** |

---

## 6. LGPD (revisão separada da OAB)

| Item | Status |
|---|---|
| Consent Mode v2 + banner em português | Pendente (See Harley) |
| Planilha sem nome, CPF ou fatos do caso | ✅ No modelo |
| Helena não pede laudos ou exames pelo chat antes do agendamento | ✅ Regra 5 |
| Política de privacidade cita WhatsApp, Helena/JuriChat e Google Ads/Analytics | **Revisar o texto atual** (See Harley + Dr. Arthur) |
