# 📖 CONTEXT.md - Códice

Documento vivo de arquitetura, domínio editorial e glossário ubíquo (*Ubiquitous Language*) do projeto **Códice** (*Bíblia direto do Hebraico, Aramaico e Grego*).

---

## 🎯 Visão do Projeto & Público-Alvo

O **Códice** é uma plataforma digital de estudo e leitura bíblica em português (PT-BR) focada em fidelidade linguística, contexto histórico-cultural e transparência acadêmica. O projeto traduz passagens diretamente de fontes críticas abertas em hebraico, aramaico e grego — contornando camadas de traduções mediadas (como a Vulgata Latina ou versões europeias antigas) e vieses dogmáticos que historicamente alimentaram leituras preconceituosas.

### Público-Alvo
- **Cristãos em busca de profundidade ou desconstrução:** leitores com fé que se sentem desconfortáveis com discursos fundamentalistas e buscam compreender o texto original sem manipulação doutrinária.
- **Estudantes e curiosos:** interessados em história antiga, filologia, linguística, arqueologia e literatura clássica do Oriente Próximo e mundo greco-romano.
- **Público cético ou ex-religioso:** pessoas que se afastaram de instituições religiosas devido a interpretações preconceituosas, mas mantêm interesse intelectual, histórico ou cultural pelos textos bíblicos.

---

## 🗣️ Glossário Ubíquo (Ubiquitous Language)

| Termo | Definição | Contexto de Uso |
| :--- | :--- | :--- |
| **Códice** | Nome oficial do produto e da plataforma editorial (subtítulo: *Bíblia direto do Hebraico, Aramaico e Grego*; título de loja/SEO: *Códice: Bíblia nos Originais*). | Marca / Produto |
| **Modelo Híbrido** | Estratégia de produto em que o Beta (Fase 1) apresenta **Dossiês Temáticos** e o **Dicionário de Equívocos**, enquanto o modelo de dados subjacente indexa tudo de forma canônica para evoluir sem migração para leitura contínua por livro/capítulo. | Arquitetura de Produto |
| **Índice Canônico** | Identificador estruturado de cada passagem no formato `livro/capítulo/versículo` (ex.: `1CO/6/9`, `GEN/2/18`), servindo como chave primária e rota estável independente dos dossiês. | Dados / Roteamento |
| **Dossiê Temático** | Coleção curada de **Passagens Críticas** agrupadas em torno de um tema social ou teológico historicamente distorcido (ex.: Sexualidade, Raça, Gênero, Pós-Vida, Escravidão, Violência, Dinheiro). | Conteúdo / UX |
| **Passagem Crítica** | Unidade fundamental de estudo contendo texto original, transliteração, tradução direta, comparativo tradicional, termos-chave interativos, notas acadêmicas e bibliografia verificável. | Domínio Editorial |
| **Leitura Direta** | Tradução autoral em português (PT-BR) produzida diretamente a partir dos textos originais abertos, priorizando o sentido lexical, sintático e cultural da época de composição. | Tradução / UI |
| **Modo Comparativo** | Alternância interativa (*"O que dizem vs. O que está escrito"*) que exibe lado a lado ou em paralelo a tradução tradicional em domínio público e a **Leitura Direta**, destacando onde houve deslocamento de sentido. | UX / Leitura |
| **Bloco Original Transliterado** | Exibição do texto no alfabeto original — Hebraico/Aramaico (`RTL` com sinais massoréticos/*niqqud*) ou Grego politônico — acompanhado de transliteração fonética acessível para falantes de PT-BR. | UX / Linguística |
| **Termo-Chave Interativo** | Palavra ou expressão destacada na passagem que, ao ser clicada/tocada, abre a **Camada de Pesquisadores** sem exigir um interlinear completo palavra-por-palavra na Fase 1. | UX / Estudo |
| **Camada de Pesquisadores** | Card ou painel lateral com análise filológica (léxicos BDB, HALOT, BDAG), contexto histórico-social, linha do tempo da distorção, bibliografia e links para o **Dicionário de Equívocos**. | UX / Conteúdo |
| **Nível de Consenso** | Classificação transparente que separa fatos filológicos verificáveis de interpretações acadêmicas, registrando a leitura crítica principal e eventuais divergências sérias entre estudiosos. | Método Editorial |
| **Selo Editorial** | Indicador de estágio de revisão exibido em cada passagem: `curated-bibliography` (curadoria baseada em bibliografia acadêmica verificável) ou `scholar-reviewed` (revisado por especialista da área). | Governança / UI |
| **Dicionário de Equívocos** | Seção dedicada a verbetes independentes que desconstroem termos individuais frequentemente traduzidos de forma anacrônica ou amalgamada (ex.: *Sheol*, *Hades*, *Geena*, *Arsenokoitai*, *Ezer*). | Conteúdo / UX |
| **Fontes Abertas (WLC/OSHB & SBLGNT/SR GNT)** | Edições críticas acadêmicas abertas adotadas como base textual: *Westminster Leningrad Codex* / *Open Scriptures Hebrew Bible* (mesma base do BHS) para Hebraico/Aramaico e *SBLGNT* / *SR GNT* (equivalentes ao NA28) para Grego. | Licenciamento / Fontes |
| **Texto Paralelo em Domínio Público** | Uso da tradução **Almeida Clássica (1911)** em domínio público como linha de base integral no **Modo Comparativo**, evitando violação de copyright de traduções modernas. | Licenciamento / Dados |
| **Direito de Citação Crítica** | Uso estritamente delimitado de citações curtas e atribuídas de traduções modernas (NVI, ARA, NTLH, NAA) exclusivamente dentro de notas analíticas para fins de estudo e crítica, amparado pela Lei nº 9.610/1998, Art. 46, III. | Compliance Jurídico |
| **Canal Duplo de Feedback** | Combinação de formulário externo sem login (Google Forms/Tally) para leitores gerais sugerirem temas/versículos e templates de **GitHub Issues/PRs** para revisão acadêmica e erratas. | Comunidade / Operação |
| **Estética Editorial Clássica Contemporânea** | Direção visual com fundo papel quente (modo claro) e grafite suave (modo escuro), serifa para texto bíblico, sans-serif limpa para interface/notas, fontes dedicadas para Hebraico/Grego e acentos calmos (azul-tinta e terracota). | Design / UI |

---

## 📚 Grade Editorial do Beta Amplo (Fase 1)

O escopo inaugural do Beta no GitHub Pages contempla **7 Dossiês Temáticos (28 Passagens Críticas)** e **20 Verbetes iniciais no Dicionário de Equívocos**, interligados por referências cruzadas validadas em build.

### 1. Sexualidade e Relações Homoafetivas
- `1CO/6/9` — *Arsenokoitai* e *malakoi*: a introdução anacrônica da palavra "homossexual" em 1946 (RSV) e o contexto de exploração/pederastia greco-romana.
- `GEN/19/1-11` + `EZK/16/49` — Sodoma e Gomorra: hospitalidade violada, violência de poder e a própria definição bíblica do pecado de Sodoma em Ezequiel.
- `LEV/18/22` — *To'evah* ("abominação"): fronteiras rituais/cultuais do Código de Santidade vs. ética sexual moderna.
- `ROM/1/26-27` — *Para physin* ("contra a natureza"): filosofia estoica sobre excesso/paixão desordenada e cultos idolátricos no contexto paulino.

### 2. Raça, Etnia e Racismo
- `GEN/9/25` — A chamada "Maldição de Cam": ausência de referência racial/cor de pele e o alvo real em Canaã (disputa territorial Israel vs. Canaã).
- `NUM/12/1-15` — A esposa cuxita de Moisés: repreensão divina ao preconceito étnico de Miriã e Arão contra uma mulher da Núbia/Etiópia antiga.
- `SNG/1/5` — "Negra **e** formosa" vs. "Negra, **porém** formosa": a partícula hebraica *waw* (*ו*) e a introdução de um contraste adversativo preconceituoso em traduções posteriores.
- `GAL/3/28` — "Não há judeu nem grego": dissolução das hierarquias étnicas, sociais e de gênero na comunidade primitiva.

### 3. Gênero e Papel da Mulher
- `GEN/2/18` — *Ezer kenegdo*: "socorro/aliada à altura" (palavra usada majoritariamente para o próprio Deus como protetor) vs. "ajudadora submissa".
- `ROM/16/7` — Júnia (*Iounian*): "notável entre os apóstolos" e a alteração histórica do nome feminino para o masculino ("Júnias") em manuscritos/traduções tardias.
- `ROM/16/1` — Febe (*diakonos*): liderança ministerial e diaconato feminino na igreja primitiva (vs. traduções redutoras como "serva").
- `1TI/2/11-12` — *Authentein*: verbo raro (*hapax legomenon* no NT) ligado a usurpação/domínio abusivo no contexto de Éfeso, não a exercício legítimo de ensino.

### 4. Inferno, Julgamento e Pós-Vida
- `PSA/16/10` — *Sheol*: morada sombria e neutra dos mortos no pensamento hebraico antigo, frequentemente convertida em "inferno" cristão posterior.
- `LUK/16/23` — *Hades*: termo mitológico/cosmográfico grego para o mundo dos mortos na parábola do rico e Lázaro.
- `MAT/5/22` — *Geena* (*Ge Hinnom*): o Vale de Hinom nos arredores de Jerusalém e sua carga profética histórica (Jeremias), não um submundo metafísico medieval.
- `2PE/2/4` — *Tártaro* (*tartarosas*): empréstimo direto da mitologia grega (prisão dos titãs) aplicado a anjos caídos.

### 5. Escravidão, Poder e Submissão
- `EXO/21/2-11` — *Eved*: escravidão por dívida, servidão temporária e contrastes jurídicos do Antigo Oriente Próximo vs. escravidão racial moderna.
- `PHM/1/15-16` — Carta a Filemom (Onésimo): "não mais como escravo, mas como irmão amado" e a subversão relacional dentro das estruturas do Império Romano.
- `EPH/6/5-9` — *Doulos* e os códigos domésticos (*Haustafeln*): reciprocidade e limites impostos aos senhores diante da estrutura escravista romana.
- `ROM/13/1-7` — Submissão às autoridades: contexto tributário/político sob Nero em Roma vs. absolutização autoritária de governos.

### 6. Violência, Guerra e Retaliação
- `EXO/21/24` — *Lex talionis* ("olho por olho"): princípio jurídico de limitação proporcional da vingança, não incentivo à retaliação pessoal.
- `JOS/6/17-21` — *Herem* ("anátema"/destruição total): retórica militar hiperbólica típica do Antigo Oriente Próximo e achados arqueológicos sobre Jericó.
- `PSA/137/9` — O lamento dos exilados na Babilônia: gênero literário de imprecação e trauma pós-guerra, não mandamento ético normativo.
- `MAT/10/34` — "Não vim trazer paz, mas espada": metáfora profética de ruptura familiar/social provocada pela adesão ao movimento de Jesus (ecoando Miqueias 7:6).

### 7. Dinheiro, Dízimo e Prosperidade
- `MAL/3/10` — "Trazei todos os dízimos": contexto agrário, sacerdotal e pós-exílico de sustento dos levitas/órfãos/viúvas vs. teologia da prosperidade contemporânea.
- `1TI/6/10` — *Philargyria* ("o amor ao dinheiro é a raiz de todos os males"): o erro popular de citar "o dinheiro é a raiz" e a crítica à ganância.
- `MAT/19/24` — O camelo e o fundo da agulha: hipérbole aramaica/judaica literal contra o mito tardio de um suposto "portão estreito" em Jerusalém.
- `JHN/10/10` — "Vida em abundância" (*perisson*): plenitude existencial e libertação pastoral em contraste com o acúmulo material.

### Dicionário de Equívocos (20 Verbetes Iniciais)
1. **Sheol** (שְׁאוֹל) — Hebraico
2. **Hades** (ᾍδης) — Grego
3. **Geena** (Γέεννα) — Grego / Aramaico
4. **Tártaro** (Τάρταρος) — Grego
5. **Arsenokoitai** (ἀρσενοκοῖται) — Grego
6. **Malakoi** (μαλακοί) — Grego
7. **To'evah** (תּוֹעֵבָה) — Hebraico
8. **Para physin** (παρὰ φύσιν) — Grego
9. **Ezer kenegdo** (עֵזֶר כְּנֶגְדּוֹ) — Hebraico
10. **Iounian / Júnia** (Ἰουνίαν) — Grego
11. **Diakonos** (διάκονος) — Grego
12. **Authentein** (αὐθεντεῖν) — Grego
13. **Cuxe / Cuxita** (כּוּשׁ) — Hebraico
14. **Waw (Negra e formosa)** (וְ) — Hebraico
15. **Eved** (עֶבֶד) — Hebraico
16. **Doulos** (δοῦλος) — Grego
17. **Herem** (חֵרֶם) — Hebraico
18. **Lex Talionis / Ayin Tachat Ayin** (עַיִן תַּחַת עַיִן) — Hebraico
19. **Philargyria** (φιλαργυρία) — Grego
20. **Perisson** (περισσόν) — Grego

---

## 🗺️ Roadmap Resumido

- **Fase 1 (Beta Público — GitHub Pages + PWA):**
  - Arquitetura estática com **Astro + TypeScript + Zod + Vitest**.
  - Entrega dos 7 Dossiês Temáticos (28 passagens) + 20 verbetes do Dicionário, Modo Comparativo, Termos-Chave Interativos, Busca instantânea, Open Graph por rota, tema Claro/Escuro, PWA instalável offline e Canal Duplo de Feedback.
- **Fase 2 (Comunidade, Profundidade e Expansão):**
  - Expansão de dossiês e passagens a partir das demandas enviadas pelo formulário de leitores.
  - Revisões por especialistas externos (`scholar-reviewed`), filtros avançados na busca e ampliação gradual de capítulos completos indexados canonicamente.
- **Fase 3 (Aplicativo Nativo/Híbrido — Android APK via Capacitor):**
  - Empacotamento da base estática (`dist/`) com **Capacitor** para distribuição Android.
  - Recursos extras: pacote offline completo, marcação/favoritos locais, leitura contínua por livro e camada interlinear opcional.

---

## 🏛️ Registros de Decisões de Arquitetura (ADRs)

| ADR | Título | Status |
| :--- | :--- | :--- |
| [ADR-0001](docs/adr/0001-hybrid-content-model-dossiers-canonical-index.md) | Hybrid Content Model: Thematic Dossiers with Canonical Book/Chapter/Verse Indexing | Aceito |
| [ADR-0002](docs/adr/0002-open-source-texts-and-copyright-compliance.md) | Open-Access Source Texts, Copyright Compliance, and Dual Licensing | Aceito |
| [ADR-0003](docs/adr/0003-academic-transparent-editorial-method.md) | Academic-Transparent Editorial Method and Verifiable Sourcing | Aceito |
| [ADR-0004](docs/adr/0004-static-architecture-astro-typescript-zod-pwa.md) | Static Architecture: Astro + TypeScript + Zod + Vitest + PWA (Capacitor Path) | Aceito |
| [ADR-0005](docs/adr/0005-editorial-ux-reading-experience-and-feedback-channels.md) | Editorial UX, Key-Term Interactivity, and Dual Feedback Channels | Aceito |
