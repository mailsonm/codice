# 📜 Códice

> **Bíblia direto do Hebraico, Aramaico e Grego — Fidelidade linguística, contexto histórico e transparência acadêmica.**

---

## 🌍 Languages / Idiomas / Idiomas
- [🇺🇸 English](#-english)
- [🇧🇷 Português (Brasil)](#-português-brasil)
- [🇪🇸 Español](#-español)

---

## 🇺🇸 English

### Overview
**Códice** (*Códice: Bíblia nos Originais*) is a digital biblical reading and critical study platform in Brazilian Portuguese (PT-BR) focused on linguistic fidelity, historical-cultural context, and academic transparency. It translates passages directly from open-access critical texts in **Hebrew, Aramaic, and Greek**, bypassing intermediate translations (such as the Latin Vulgate or older European versions) and dogmatic biases that have historically fueled prejudiced interpretations.

### Core Features (Phase 1 Beta)
- **Direct Reading (*Leitura Direta*):** PT-BR translations rendered directly from open original-language editions, prioritizing the lexical and cultural sense of the ancient world.
- **Comparative Mode (*Modo Comparativo*):** Side-by-side comparison between a Public Domain traditional translation (Almeida Clássica 1911) and Códice's direct translation, visually highlighting semantic shifts.
- **Transliterated Original Block & Clickable Key Terms:** Displays original Hebrew (`RTL` with niqqud) and polytonic Greek with accessible PT-BR phonetic transliteration. Tapping highlighted key terms opens **Researcher Cards** (*Camada de Pesquisadores*) with etymology, historical context, scholarly consensus/divergences, and verifiable bibliography.
- **Glossary of Misconceptions (*Dicionário de Equívocos*):** Dedicated entries unpacking frequently distorted terms (e.g., *Sheol*, *Hades*, *Geena*, *Arsenokoitai*, *Ezer kenegdo*).
- **Instant Search, Rich Sharing & Offline PWA:** Client-side search, per-passage Open Graph previews, light/dark reading themes (*Contemporary Classical Editorial* aesthetic), and installable PWA support.

### Phase 1 Editorial Scope
- **7 Thematic Dossiers (28 Critical Passages):**
  1. Sexuality & Same-Sex Relationships (`1CO/6/9`, `GEN/19/1-11` + `EZK/16/49`, `LEV/18/22`, `ROM/1/26-27`)
  2. Race, Ethnicity & Racism (`GEN/9/25`, `NUM/12/1-15`, `SNG/1/5`, `GAL/3/28`)
  3. Gender & Role of Women (`GEN/2/18`, `ROM/16/7`, `ROM/16/1`, `1TI/2/11-12`)
  4. Hell, Judgment & Afterlife (`PSA/16/10`, `LUK/16/23`, `MAT/5/22`, `2PE/2/4`)
  5. Slavery, Power & Submission (`EXO/21/2-11`, `PHM/1/15-16`, `EPH/6/5-9`, `ROM/13/1-7`)
  6. Violence, War & Retaliation (`EXO/21/24`, `JOS/6/17-21`, `PSA/137/9`, `MAT/10/34`)
  7. Money, Tithing & Prosperity (`MAL/3/10`, `1TI/6/10`, `MAT/19/24`, `JHN/10/10`)
- **20 Interlinked Glossary Entries** (canonically indexed under `book/chapter/verse` for seamless expansion into continuous book reading in Phases 2–3).

### Academic Transparency & Open Sources
- **Hebrew & Aramaic:** Westminster Leningrad Codex (WLC) / Open Scriptures Hebrew Bible (OSHB).
- **Greek:** SBL Greek New Testament (SBLGNT) / Statistical Restoration GNT (SR GNT).
- **Traditional Baseline:** Almeida Clássica (1911, Public Domain), with brief, attributed critical quotations of modern translations strictly inside analytical notes under Brazilian Copyright Law (Lei nº 9.610/1998, Art. 46, III).
- **Editorial Standard:** Separates verifiable philological facts from scholarly interpretations, records serious academic divergences, and displays review badges (`curated-bibliography` vs. `scholar-reviewed`).

### Tech Stack & Roadmap
- **Stack:** Astro + TypeScript + Zod Content Collections + Vitest + PWA (GitHub Pages).
- **Roadmap:** Phase 1 (GitHub Pages Beta + PWA) → Phase 2 (Reader-driven dossier expansion & specialist reviews) → Phase 3 (Android APK via Capacitor + full offline package + optional interlinear layer).

### Contributing & Feedback
- **General Readers:** Use the no-login feedback form (configured in the app) to suggest verses or themes.
- **Scholars & Developers:** Open a GitHub Issue or Pull Request with verifiable academic sources for peer review and errata.

### Documentation & Licensing
- **Living Architecture & Glossary:** [`CONTEXT.md`](CONTEXT.md)
- **Architecture Decision Records:** [`docs/adr/`](docs/adr/0001-hybrid-content-model-dossiers-canonical-index.md)
- **Dual License:** Source code under **MIT** ([`LICENSE`](LICENSE)); original editorial content under **CC BY-SA 4.0** ([`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)).

---

## 🇧🇷 Português (Brasil)

### Visão Geral
O **Códice** (*Bíblia direto do Hebraico, Aramaico e Grego*) é uma plataforma digital de leitura e estudo bíblico em português (PT-BR) focada em fidelidade linguística, contexto histórico-cultural e transparência acadêmica. O projeto traduz passagens diretamente de fontes críticas abertas em **hebraico, aramaico e grego**, removendo camadas de traduções intermediárias (como a Vulgata Latina ou versões europeias antigas) e vieses dogmáticos que historicamente alimentaram interpretações preconceituosas.

### Funcionalidades Principais (Beta — Fase 1)
- **Leitura Direta:** Tradução em PT-BR feita diretamente dos textos originais abertos, priorizando o sentido lexical e cultural da época.
- **Modo Comparativo (*"O que dizem vs. O que está escrito"*):** Comparação lado a lado entre uma tradução tradicional em domínio público (Almeida Clássica 1911) e a leitura direta do Códice, destacando visualmente deslocamentos de sentido.
- **Bloco Original Transliterado & Termos-Chave Interativos:** Exibe o texto em Hebraico (`RTL` com *niqqud*) e Grego politônico com transliteração fonética acessível para PT-BR. Ao tocar nos termos-chave destacados, abre-se a **Camada de Pesquisadores** com etimologia, contexto histórico, consenso/divergências acadêmicas e bibliografia verificável.
- **Dicionário de Equívocos Comuns:** Verbetes dedicados a termos frequentemente distorcidos ou amalgamados (ex.: *Sheol*, *Hades*, *Geena*, *Arsenokoitai*, *Ezer kenegdo*).
- **Busca Instantânea, Compartilhamento Rico & PWA Offline:** Busca no cliente, previews Open Graph por passagem/verbete, modo claro/escuro (*Estética Editorial Clássica Contemporânea*) e instalação como PWA.

### Escopo Editorial da Fase 1
- **7 Dossiês Temáticos (28 Passagens Críticas):**
  1. Sexualidade e Relações Homoafetivas (`1CO/6/9`, `GEN/19/1-11` + `EZK/16/49`, `LEV/18/22`, `ROM/1/26-27`)
  2. Raça, Etnia e Racismo (`GEN/9/25`, `NUM/12/1-15`, `SNG/1/5`, `GAL/3/28`)
  3. Gênero e Papel da Mulher (`GEN/2/18`, `ROM/16/7`, `ROM/16/1`, `1TI/2/11-12`)
  4. Inferno, Julgamento e Pós-Vida (`PSA/16/10`, `LUK/16/23`, `MAT/5/22`, `2PE/2/4`)
  5. Escravidão, Poder e Submissão (`EXO/21/2-11`, `PHM/1/15-16`, `EPH/6/5-9`, `ROM/13/1-7`)
  6. Violência, Guerra e Retaliação (`EXO/21/24`, `JOS/6/17-21`, `PSA/137/9`, `MAT/10/34`)
  7. Dinheiro, Dízimo e Prosperidade (`MAL/3/10`, `1TI/6/10`, `MAT/19/24`, `JHN/10/10`)
- **20 Verbetes Interligados no Dicionário** (com indexação canônica `livro/capítulo/versículo` para evoluir sem migração para leitura contínua de livros nas Fases 2–3).

### Transparência Acadêmica e Fontes Abertas
- **Hebraico e Aramaico:** Westminster Leningrad Codex (WLC) / Open Scriptures Hebrew Bible (OSHB).
- **Grego:** SBL Greek New Testament (SBLGNT) / Statistical Restoration GNT (SR GNT).
- **Base Comparativa:** Almeida Clássica (1911, Domínio Público), com citações curtas e atribuídas de traduções modernas estritamente em notas críticas (Lei nº 9.610/1998, Art. 46, III).
- **Método Editorial:** Separa fatos filológicos verificáveis de interpretações acadêmicas, registra divergências sérias e exibe selos de revisão (`curated-bibliography` vs. `scholar-reviewed`).

### Stack Técnica e Roadmap
- **Stack:** Astro + TypeScript + Content Collections (Zod) + Vitest + PWA (GitHub Pages).
- **Roadmap:** Fase 1 (Beta no GitHub Pages + PWA) → Fase 2 (Expansão orientada pelos leitores e revisão por especialistas) → Fase 3 (APK Android via Capacitor + pacote offline completo + camada interlinear opcional).

### Contribuição e Feedback
- **Leitores Gerais:** Formulário externo sem necessidade de login para sugerir versículos ou temas.
- **Estudiosos e Desenvolvedores:** GitHub Issues e Pull Requests com fontes bibliográficas verificáveis para auditoria e erratas.

### Documentação e Licenciamento
- **Arquitetura Viva e Glossário:** [`CONTEXT.md`](CONTEXT.md)
- **Registros de Decisões de Arquitetura (ADRs):** [`docs/adr/`](docs/adr/0001-hybrid-content-model-dossiers-canonical-index.md)
- **Licença Dupla:** Código-fonte sob **MIT** ([`LICENSE`](LICENSE)); conteúdo editorial original sob **CC BY-SA 4.0** ([`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)).

---

## 🇪🇸 Español

### Visión General
**Códice** (*Biblia directo del Hebreo, Arameo y Griego*) es una plataforma digital de lectura y estudio bíblico en portugués (PT-BR) enfocada en la fidelidad lingüística, el contexto histórico-cultural y la transparencia académica. Traduce pasajes directamente desde fuentes críticas abiertas en **hebreo, arameo y griego**, evitando traducciones intermediarias y sesgos dogmáticos que históricamente alimentaron interpretaciones prejuiciosas.

### Funcionalidades Principales (Beta — Fase 1)
- **Lectura Directa:** Traducción directa al portugués desde ediciones críticas abiertas, priorizando el sentido léxico y cultural de la época.
- **Modo Comparativo (*"Lo que dicen vs. Lo que está escrito"*):** Comparación paralela entre una traducción tradicional de dominio público (Almeida Clássica 1911) y la lectura directa de Códice, resaltando cambios de sentido.
- **Bloque Original Transliterado y Términos Clave Interactivos:** Muestra hebreo (`RTL` con *niqqud*) y griego politónico con transliteración fonética accesible. Al tocar términos clave se abren **Tarjetas de Investigadores** con etimología, contexto histórico, consenso/divergencias y bibliografía verificable.
- **Diccionario de Equívocos Comunes:** Entradas dedicadas a términos frecuentemente distorsionados (p. ej., *Sheol*, *Hades*, *Gehena*, *Arsenokoitai*, *Ezer kenegdo*).
- **Búsqueda Instantánea, Compartición Rica y PWA Offline:** Búsqueda en cliente, vistas previas Open Graph por ruta, temas claro/oscuro y soporte instalable como PWA.

### Alcance Editorial de la Fase 1
- **7 Dossiers Temáticos (28 Pasajes Críticos):** Sexualidad, Raza y Racismo, Género y Papel de la Mujer, Infierno y Más Allá, Esclavitud y Poder, Violencia y Guerra, y Dinero y Prosperidad.
- **20 Entradas de Diccionario** (indexadas canónicamente por `libro/capítulo/versículo` para evolucionar hacia lectura continua de libros en las Fases 2–3).

### Transparencia Académica y Fuentes Abiertas
- **Fuentes Primarias:** WLC / OSHB (Hebreo/Arameo) y SBLGNT / SR GNT (Griego), más Almeida Clássica (1911, Dominio Público) y citas breves atribuidas bajo la Ley Brasileña 9.610/1998, Art. 46, III.
- **Método Editorial:** Distingue hechos filológicos de interpretaciones, registra debates académicos serios y muestra insignias de revisión (`curated-bibliography` / `scholar-reviewed`).

### Stack Técnico y Hoja de Ruta
- **Stack:** Astro + TypeScript + Zod + Vitest + PWA (GitHub Pages), con ruta a APK Android mediante Capacitor en la Fase 3.

### Documentación y Licencias
- **Contexto y Glosario:** [`CONTEXT.md`](CONTEXT.md)
- **ADRs:** [`docs/adr/`](docs/adr/0001-hybrid-content-model-dossiers-canonical-index.md)
- **Licencia Dual:** Código bajo **MIT** ([`LICENSE`](LICENSE)); contenido editorial bajo **CC BY-SA 4.0** ([`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)).
