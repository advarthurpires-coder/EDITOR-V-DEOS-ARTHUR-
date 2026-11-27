# 05 — PÁGINAS DE DESTINO (estrutura + textos finais)

**Para:** See Harley (montagem no Elementor) · **Aprovação:** Dr. Arthur · **QA:** `07_CHECKLIST_QA_ETICO_OAB.md`

## Regras comuns às 4 páginas

| Item | Especificação |
|---|---|
| Identidade visual | Registro **digital** do Manual: azul-noite `#0D1F3C`, dourado `#B8975A`, off-white `#F7F5F0`; títulos em **Cormorant Garamond**, texto em **Outfit**. Colunata branca no topo |
| **Velocidade** | Meta **LCP < 2,5 s** no celular. Template **enxuto**: sem Essential Addons, ElementsKit nem animações de contador; no máximo 1 imagem acima da dobra (WebP, < 120 KB); fontes com `font-display: swap` |
| Primeira dobra (celular) | Título + 1 frase + **botão WhatsApp** + **botão Ligar** visíveis **sem rolar**. O banner de cookies **não pode cobrir os botões** |
| Botões WhatsApp | Atributo `data-wa-area` (TRB, CRM, PRV) para o script `05b_SCRIPT_WHATSAPP_ORIGEM.html` |
| Botão Ligar | `tel:+5534999444659` |
| Menu | **Sem menu completo** (só logo + "Voltar ao site"), para manter o foco |
| Rodapé obrigatório | *Dr. Arthur Pires Nascimento, OAB/MG 212.111 · Arthur Pires Nascimento Sociedade Individual de Advocacia · Rua Joaquim Otávio de Brito, 75, Centro, Patrocínio/MG, CEP 38740-070 · (34) 99944-4659 · Política de Privacidade* |
| **Proibido** em qualquer página | Depoimentos, contadores ("+1.000 clientes", "+6 anos"), "resultados", "especialista" em área sem título, "consulta grátis" ou "primeira análise gratuita", valores e honorários, logo ou símbolo da OAB, foto de processo ou documento |
| SEO | `title` e `meta description` abaixo; um único H1; Patrocínio e as cidades do anel no texto; schema `FAQPage` + `LegalService` (arquivo `05c_SCHEMA_JSONLD.html`) |
| Indexação | Páginas **indexáveis** (servem ao pago e ao orgânico/GEO) |

---

## PÁGINA 1 — `/advogado-trabalhista-patrocinio/`

**Title (≤ 60):** Advogado Trabalhista em Patrocínio/MG | Arthur Pires Nascimento
**Meta description (≤ 155):** Foi dispensado ou tem dúvida no acerto? Entenda seus direitos com atendimento pessoal em Patrocínio e região. OAB/MG 212.111.

### Seção 1 — Primeira dobra
- **H1:** Foi dispensado? Entenda se o seu acerto está certo.
- **Subtítulo:** Atendimento trabalhista em Patrocínio e região, com explicação clara de cada passo e conversa com sigilo.
- **Botões:** [📲 Falar pelo WhatsApp] `data-wa-area="TRB"` · [📞 Ligar]
- **Microtexto:** Atendimento presencial no Centro de Patrocínio e online · Seg a sex, 9h às 17h30 · Mensagens fora do horário são respondidas no próximo expediente.

### Seção 2 — "Situações em que vale a pena conversar com um advogado"
Cartões com ícone de traço dourado:
- **O acerto veio menor do que você esperava** ou não foi pago no prazo.
- **Fez hora extra** e ela não apareceu no holerite.
- **Trabalhou sem carteira assinada**, inclusive na roça ou na colheita do café.
- **Não recebeu o FGTS** ou a multa de 40% na dispensa sem justa causa.
- **Sofreu acidente** ou adoeceu por causa do trabalho.
- **Foi dispensado por justa causa** e não concorda com o motivo.

### Seção 3 — "O que levar para a conversa"
Carteira de trabalho (física ou digital) · Termo de rescisão (TRCT) · Holerites (contracheques) · Extrato do FGTS (app FGTS) · Mensagens, áudios ou fotos que mostrem horários e ordens · Nomes de colegas que presenciaram os fatos.
*Não tem tudo? Tudo bem. Cada caso é um caso, e a conversa ajuda a ver o que é possível conseguir.*

### Seção 4 — "Como funciona o atendimento"
1. **Você manda uma mensagem** contando, em poucas palavras, o que aconteceu.
2. **A equipe agenda um horário** (presencial ou online).
3. **O advogado analisa a sua situação e explica**, em linguagem simples, quais são os caminhos e os riscos.
4. **Você decide**, com calma, o que fazer.

### Seção 5 — Perguntas frequentes (FAQ, também em schema `FAQPage`)
1. **Qual é o prazo para entrar com uma ação trabalhista?**
   Até **2 anos depois que o contrato terminou**, para cobrar direitos dos últimos 5 anos (Constituição Federal, art. 7º, XXIX). Por isso não convém deixar para depois.
2. **Em quanto tempo a empresa tem de pagar o acerto?**
   Em até **10 dias** contados do fim do contrato (CLT, art. 477, § 6º). O atraso pode gerar multa a favor do trabalhador.
3. **Trabalhei sem carteira assinada. Tenho direitos?**
   Se havia trabalho com horário, subordinação, pagamento e pessoalidade, a lei pode reconhecer o vínculo de emprego (CLT, arts. 2º e 3º), mesmo sem registro. Cada situação precisa ser analisada.
4. **A empresa vai ficar sabendo que procurei um advogado?**
   Não. A conversa com o advogado é protegida pelo **sigilo profissional**.
5. **Moro em Monte Carmelo, Coromandel, Serra do Salitre…** Posso ser atendido?
   Sim. A Vara do Trabalho de Patrocínio atende **9 cidades**: Patrocínio, Abadia dos Dourados, Coromandel, Cruzeiro da Fortaleza, Douradoquara, Guimarânia, Iraí de Minas, Monte Carmelo e Serra do Salitre. O atendimento também pode ser online.
6. **Preciso ir ao escritório?**
   Não necessariamente. O primeiro contato pode ser pelo WhatsApp, e a conversa com o advogado pode ser presencial ou por vídeo.

### Seção 6 — "Quem vai cuidar da sua conversa"
Foto profissional do Dr. Arthur + texto:
*Dr. Arthur Pires Nascimento, OAB/MG 212.111. Pós-graduado em Direito Civil, Processo Civil e Direito Previdenciário. Foi conciliador do CEJUSC/TJMG, experiência que ajuda a enxergar quando um acordo é possível. Atende pessoalmente em Patrocínio, ao lado da Dra. Janaína Heloísa de Souza Santos (OAB/MG 221.239).*

### Seção 7 — CTA final
- **Título:** Tem dúvida sobre o seu caso?
- **Texto:** Conte em poucas palavras o que aconteceu. A equipe responde e agenda um horário para você conversar com o advogado.
- **Botões:** [Falar pelo WhatsApp] `data-wa-area="TRB"` · [Ligar] · **Endereço + mapa** (link do Perfil no Google)

---

## PÁGINA 2 — `/plantao-criminal-24h-patrocinio/`

**Title:** Plantão Criminal 24 Horas em Patrocínio/MG | Arthur Pires Nascimento
**Meta description:** Plantão 24 horas para prisão em flagrante e delegacia em Patrocínio. Ligue ou chame no WhatsApp. Dr. Arthur Pires Nascimento, OAB/MG 212.111.

> **Página curta.** Quem chega aqui está com pressa: telefone em destaque, pouco texto.

### Seção 1 — Primeira dobra (fundo azul-noite)
- **H1:** Plantão criminal 24 horas em Patrocínio
- **Subtítulo:** Prisão em flagrante, delegacia e audiência de custódia, inclusive à noite, nos fins de semana e feriados.
- **Botão principal (grande):** [📞 Ligar para o plantão: (34) 99944-4659]
- **Botão secundário:** [📲 WhatsApp do plantão] `data-wa-area="CRM"`

### Seção 2 — "Enquanto o advogado não chega"
- A pessoa presa **tem o direito de permanecer calada** e de ser assistida por advogado (Constituição Federal, art. 5º, LXIII).
- **Evite que ela dê declarações** antes de conversar com o advogado.
- **Anote:** em qual delegacia ela está, o horário da prisão e o nome completo e a data de nascimento dela.
- **Separe os documentos pessoais** dela (RG, CPF, comprovante de endereço e de trabalho, se houver).
- **Não publique nada nas redes sociais** sobre o caso.
- A pessoa presa deve ser apresentada a um juiz na **audiência de custódia**, em até 24 horas (CPP, art. 310).

### Seção 3 — FAQ curta
1. **O plantão atende de madrugada e no fim de semana?** Sim. O plantão criminal funciona 24 horas, todos os dias, em Patrocínio.
2. **Atende em outras cidades?** O plantão atende ocorrências em **Patrocínio**. Para outras cidades, entre em contato para verificar.
3. **O atendimento é sigiloso?** Sim. Tudo o que for conversado com o advogado é protegido pelo sigilo profissional.

### Seção 4 — Identificação
*Dr. Arthur Pires Nascimento, OAB/MG 212.111 · Escritório: Rua Joaquim Otávio de Brito, 75, Centro, Patrocínio/MG.* Botão repetido: [Ligar para o plantão].

> **Proibido nesta página:** "liberdade garantida", "soltamos em X horas", "especialista criminal", "criminalista renomado", apelo de medo ("não deixe seu filho preso"), menção a casos ou crimes específicos.

---

## PÁGINA 3 — `/aposentadoria-rural-patrocinio/` (Camada 0 agora; destino do pago em março)

**Title:** Aposentadoria Rural em Patrocínio/MG: quem trabalhou na roça
**Meta description:** Trabalhou na roça sem carteira? Entenda como o tempo no campo pode contar para a aposentadoria e quais documentos ajudam. Atendimento em Patrocínio.

### Seção 1
- **H1:** Trabalhou na roça sem carteira assinada? O tempo no campo pode contar.
- **Subtítulo:** Orientação sobre aposentadoria rural e híbrida para trabalhadores de Patrocínio e região, com explicação simples de cada passo.
- **Botões:** [WhatsApp] `data-wa-area="PRV"` · [Ligar]

### Seção 2 — "Quem pode ter direito" (respostas diretas, formato que as IAs citam)
- **Aposentadoria por idade rural:** **mulher a partir de 55 anos** e **homem a partir de 60**, com **15 anos de trabalho rural**, mesmo sem contribuição, quando o trabalho é em regime de economia familiar ou como empregado rural (Lei 8.213/1991, art. 48, § 1º).
- **Aposentadoria híbrida:** quem tem **parte do tempo na roça e parte na cidade** pode somar os dois, na idade da aposentadoria urbana (Lei 8.213/1991, art. 48, § 3º). O STJ admite contar inclusive o trabalho rural antigo, anterior a 1991 (Tema 1.007).

### Seção 3 — "Documentos que ajudam a provar o trabalho rural"
O INSS e a Justiça exigem um **começo de prova em documento**; só testemunha não basta (Súmula 149 do STJ). Servem documentos **da época**, em seu nome ou da família:
Certidão de casamento ou de nascimento dos filhos com a profissão "lavrador(a)" · ITR ou CCIR da propriedade · Notas fiscais de produtor rural · Contrato de parceria, meação ou arrendamento · Carteirinha ou fichas do sindicato rural · Ficha de matrícula escolar dos filhos com endereço rural · Registros em cooperativa (ex.: entrega de café) · Documentos de saúde com endereço rural.
*Faltam documentos de alguns anos? Isso é comum e precisa ser analisado caso a caso.*

### Seção 4 — "E se o INSS negou?"
O pedido negado **não encerra o assunto**. Há o **recurso administrativo** (prazo de 30 dias da ciência da decisão) e a **ação na Justiça Federal**. Para quem mora em **Patrocínio, Guimarânia, Cruzeiro da Fortaleza e Serra do Salitre**, a Justiça Federal tem **unidade de atendimento em Patrocínio**, onde podem acontecer **audiências por vídeo e perícias médicas**, sem precisar viajar a Patos de Minas.

### Seção 5 — FAQ
1. Nunca contribuí para o INSS. Posso me aposentar como rural? *(resposta com o art. 48, § 1º)*
2. Trabalhei na roça e depois na cidade. O tempo da roça se perde? *(híbrida, Tema 1.007)*
3. Só tenho testemunhas. Serve? *(Súmula 149: é preciso algum documento; o advogado ajuda a identificar quais)*
4. Meu pedido foi negado. Ainda dá? *(recurso em 30 dias ou ação; cada caso é um caso)*
5. Preciso ir a Patos de Minas? *(UAA em Patrocínio para os 4 municípios)*
6. Meu filho pode cuidar do contato por mim? *(sim; a procuração e a conversa com o titular vêm depois)*

### Seção 6 — Quem atende + CTA (igual à Página 1, com destaque para a **pós-graduação em Direito Previdenciário**)

---

## PÁGINA 4 — `/beneficio-negado-inss-patrocinio/` (Camada 0; pago depois)

**Title:** Benefício Negado pelo INSS em Patrocínio/MG: o que fazer
**Meta description:** Auxílio-doença, BPC/LOAS ou aposentadoria negados? Entenda a segunda análise, o recurso e a ação na Justiça. Atendimento em Patrocínio.

### Estrutura
- **H1:** O INSS negou? Isso não quer dizer que você não tem direito.
- **Seção "Por que o INSS nega"** (linguagem simples): falta de documento ou laudo, perícia que não reconheceu a incapacidade, renda da família acima do limite no BPC, falta de tempo de contribuição registrado no CNIS (o seu histórico no INSS).
- **Seção "Auxílio-doença negado pelo Atestmed"**: desde **06/11/2026** (Portaria 54/2026) existe uma **segunda análise em até 10 dias**, feita por outro perito. Depois de duas negativas por documento, o pedido vai para **perícia presencial**. O laudo médico precisa ter diagnóstico (CID), limitações para o trabalho e tempo estimado de afastamento.
- **Seção "BPC/LOAS negado ou suspenso"**: para **idoso a partir de 65 anos** ou **pessoa com deficiência** de família de baixa renda (regra geral: renda de até 1/4 do salário mínimo por pessoa, com situações que podem ser analisadas de forma diferente). **CadÚnico atualizado** é indispensável. Na revisão, quem recebe aviso deve responder **dentro do prazo**.
- **Seção "Os caminhos"**: (1) segunda análise ou novo pedido com documentos melhores; (2) **recurso administrativo** em 30 dias; (3) **ação no Juizado Especial Federal**, com atendimento, audiência e perícia na unidade de Patrocínio para os 4 municípios.
- **FAQ** (6 perguntas), **quem atende** e **CTA** `data-wa-area="PRV"`.
- **Tom:** Protetor calmo. **Nunca:** "o INSS vai cortar seu BPC!", "reverta a negativa", "garantimos o benefício".

---

## Arquivos de apoio
- `05b_SCRIPT_WHATSAPP_ORIGEM.html`: código de origem do WhatsApp (testado em navegador em 27/11/2026: A, O, M, I e S funcionando, com a origem mantida entre páginas).
- `05c_SCHEMA_JSONLD.html`: dados estruturados `LegalService` + `FAQPage` (modelo da página trabalhista).
