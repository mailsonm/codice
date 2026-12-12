# 📋 SPEC.md - Contrato de Especificação do Códice

> **Bíblia direto do Hebraico, Aramaico e Grego — Contrato técnico, editorial e de verificação para a Fase 1 (Beta Público).**

**Documentos de Referência:** [`CONTEXT.md`](CONTEXT.md) · [ADR-0001](docs/adr/0001-hybrid-content-model-dossiers-canonical-index.md) · [ADR-0002](docs/adr/0002-open-source-texts-and-copyright-compliance.md) · [ADR-0003](docs/adr/0003-academic-transparent-editorial-method.md) · [ADR-0004](docs/adr/0004-static-architecture-astro-typescript-zod-pwa.md) · [ADR-0005](docs/adr/0005-editorial-ux-reading-experience-and-feedback-channels.md) · [`LICENSE`](LICENSE) · [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)

---

## Resumo Executivo

O **Códice** (*Bíblia direto do Hebraico, Aramaico e Grego*) é uma plataforma estática de leitura e estudo bíblico em português (PT-BR) construída com **Astro + TypeScript + Zod + Vitest + PWA** e hospedada no GitHub Pages. A Fase 1 (Beta Público) tem como meta **7 Dossiês Temáticos (29 Passagens Críticas indexadas em USFM 3.0)** e **20 Verbetes no Dicionário de Equívocos**, entregues de forma incremental a partir de uma **fatia vertical mínima** (Onda 1: 2 dossiês / 9 passagens / 8 verbetes) para validar UX, schemas e canal de feedback antes da conclusão do acervo completo nas Ondas 2 e 3.

---

## 🎯 1. Declaração do Problema, Objetivos, Alternativas e Restrições

### Problem Statement
1. **Traduções mediadas:** Versões tradicionais em português carregam camadas de traduções intermediárias (como a Vulgata Latina e edições europeias antigas), preservando arcaísmos e deslocamentos lexicais.
2. **Viés confessional sem transparência:** Escolhas tradutórias ligadas a dogmas institucionais (especialmente em gênero, sexualidade, raça, escravidão, violência e prosperidade) são apresentadas ao leitor sem expor o termo original nem o consenso acadêmico.
3. **Ausência de contexto histórico-filológico acessível em PT-BR:** O leitor não-especialista dificilmente tem acesso organizado a léxicos padrão (**BDB**, **HALOT**, **BDAG**), transliteração fonética adaptada ao PT-BR e bibliografia verificável em um único lugar.
4. **Barreiras de copyright em projetos digitais abertos:** Edições críticas comerciais (*BHS*, *NA28*) e traduções modernas protegidas (*NVI*, *ARA*, *NTLH*, *NAA*) não podem ser redistribuídas integralmente em repositórios públicos estáticos.

### Goals
- **Fidelidade às fontes abertas:** Traduzir diretamente de **WLC / OSHB** (Hebraico/Aramaico) e **SR GNT** (`CC BY 4.0`, Grego), com linha de base comparativa em **Almeida Clássica (1911)** (Domínio Público).
- **Transparência epistêmica:** Separar fatos filológicos verificáveis de interpretações acadêmicas, explicitar `Nível de Consenso` (`consenso-amplo`, `leitura-majoritaria`, `debate-ativo`) e exigir bibliografia normalizada.
- **Integridade garantida em build:** Validar referências USFM 3.0, ligações cruzadas entre dossiês/passagens/verbetes/bibliografia e limites de citação crítica via **Zod** e **Vitest** antes de gerar o HTML estático.
- **Entrega estática offline-ready:** Gerar HTML por rota com metadados Open Graph, fontes `WOFF2` auto-hospedadas para Hebraico `RTL` e Grego politônico, busca client-side e `manifest.webmanifest`.
- **Evolução incremental:** Lançar primeiro a fatia vertical da Onda 1 no GitHub Pages e expandir nas Ondas 2 e 3 até fechar os 7 dossiês, 29 passagens e 20 verbetes.

### Alternatives Considered
As decisões rejeitadas e seus trade-offs estão registrados nos ADRs [0001](docs/adr/0001-hybrid-content-model-dossiers-canonical-index.md)–[0005](docs/adr/0005-editorial-ux-reading-experience-and-feedback-channels.md):
- **SBLGNT como fonte grega** (rejeitado no [ADR-0002](docs/adr/0002-open-source-texts-and-copyright-compliance.md)): O EULA do SBLGNT restringe redistribuição/relicenciamento e conflita com `CC BY-SA 4.0`; adotado **SR GNT** (`CC BY 4.0`).
- **Decomposição atômica versículo-a-versículo na Fase 1** (rejeitado no [ADR-0001](docs/adr/0001-hybrid-content-model-dossiers-canonical-index.md)): Estudos em prosa cruzam limites de versículo; a Fase 1 indexa estudos por `book/chapter/verseRange` em USFM 3.0 com `companionRefs` para pares entre livros.
- **Vite + React SPA / Next.js / Hugo** (rejeitado no [ADR-0004](docs/adr/0004-static-architecture-astro-typescript-zod-pwa.md)): Astro SSG entrega HTML estático por rota com Open Graph nativo no GitHub Pages e zero JS por padrão, mantendo Zod + TypeScript na mesma toolchain.
- **Sharding customizado (`ContentPackProvider`) e webhook `repository_dispatch`** (rejeitados nos ADRs [0004](docs/adr/0004-static-architecture-astro-typescript-zod-pwa.md) e [0005](docs/adr/0005-editorial-ux-reading-experience-and-feedback-channels.md)): Otimização prematura para 49–56 documentos na Fase 1; substituídos por índice JSON estático único e triagem manual do canal duplo de feedback.
- **Widget *Term Shift Timeline* e gerador de imagens share-card** (rejeitados no [ADR-0005](docs/adr/0005-editorial-ux-reading-experience-and-feedback-channels.md)): Citações modernas são exibidas nas notas analíticas e o compartilhamento usa Open Graph estático + cópia de texto/link.

### Constraints & Mitigations
| Restrição | Impacto | Mitigação |
| :--- | :--- | :--- |
| **Copyright e exposição DMCA no GitHub Pages** | Citações longas de traduções modernas (*NVI*, *ARA*, *NTLH*, *NAA*) podem gerar remoção DMCA nos EUA mesmo sob a Lei nº 9.610/1998, Art. 46, III. | Usar Almeida Clássica (1911) como paralelo integral; restringir traduções modernas a `criticalCitations` com trava Zod (`<= 180` caracteres e `<= 25` palavras) e atribuição obrigatória. |
| **Risco de XSS em contribuições via PR** | HTML bruto ou scripts em arquivos JSON/Markdown de notas críticas poderiam executar código no cliente. | Todos os campos editoriais são texto plano (sem `set:html` no Astro); `assertSafePlainText` em Zod rejeita tags HTML, `<script` e URIs `javascript:`. |
| **Cache obsoleto em Service Worker (PWA)** | Cache agressivo (`CacheFirst`) em HTML ou índice de busca prenderia leitores em erratas já corrigidas. | Onda 1 publica `manifest.webmanifest` primeiro; na Onda 3, o Service Worker usa `NetworkFirst` para HTML e `/search-index.json`, `CacheFirst` apenas para assets com hash (`_astro/*`) e nome de cache versionado. |
| **Subpath do GitHub Pages vs. domínio customizado vs. Capacitor** | Caminhos absolutos `/...` quebram quando publicados em `https://<user>.github.io/codice/`. | Helper único `withBase(path, base)` parametrizado por `SITE_URL` e `BASE_PATH` em rotas, links, `<meta>` Open Graph, manifest e busca. |
| **Renderização offline de Hebraico RTL e Grego politônico** | Fontes via CDN externo falham offline no PWA/Capacitor e quebram sinais massoréticos (*niqqud*) ou diacríticos. | Pacotes `@fontsource` auto-hospedados em `WOFF2` (`Newsreader`, `Inter`, `Noto Serif Hebrew`, `Gentium Plus`), sem chamadas externas em runtime. |

---

## 💡 2. Visão da Solução & Arquitetura

O sistema opera como um pipeline de geração estática (SSG) em tempo de build, sem servidor de aplicação em produção:

```mermaid
flowchart TD
    Content["src/content/ (JSON: bibliography, dossiers, passages, glossary)"] --> Loader["src/lib/content-loader.ts"]
    Loader --> Domain["src/domain/ (canonical, schemas Zod, integrity, search, url, sanitize)"]
    Domain -->|"Build Gate falha se houver erro"| Tests["Vitest Public Seams (tests/*.spec.ts)"]
    Domain --> Astro["Astro SSG (src/pages/** + src/components/**)"]
    Astro --> Dist["dist/ (HTML por rota + OG + WOFF2 + search-index.json + manifest.webmanifest)"]
    Dist --> GHPages["GitHub Pages (Fase 1 PWA)"]
    Dist -->|"Fase 3"| Capacitor["Capacitor Android APK"]
```

### Stack & Dependências Fixadas
- **Runtime / Linguagem:** Node.js 20+ LTS, TypeScript (`strict: true`).
- **Framework SSG:** Astro 5 (`output: 'static'`, zero framework UI de cliente).
- **Validação & Testes:** `zod` (validação de schema em build) + `vitest` (TDD nas costuras públicas).
- **Tipografia Auto-Hospedada (`WOFF2`):** `@fontsource-variable/newsreader` (texto bíblico), `@fontsource-variable/inter` (UI e notas), `@fontsource/noto-serif-hebrew` (Hebraico/Aramaico `RTL` com *niqqud*) e `@fontsource/gentium-plus` (Grego politônico).
- **Interatividade Cliente:** TypeScript vanilla mínimo + `<dialog>` nativo para a **Camada de Pesquisadores**, alternância do **Modo Comparativo**, tema claro/escuro e filtro de busca.

### Mapa de Rotas Estáticas
| Rota | Propósito | Fonte de Dados |
| :--- | :--- | :--- |
| `/` | Página inicial: apresentação editorial, grade dos dossiês disponíveis e destaques do dicionário | `dossiers` + `glossary` |
| `/dossies/[slug]/` | Página do Dossiê Temático com introdução e lista ordenada de Passagens Críticas | `dossiers` + `passages` |
| `/passagens/[id]/` | Estudo completo da Passagem Crítica (ex.: `/passagens/1co-6-9/`, `/passagens/gen-19-1-11/`, `/passagens/ezk-16-49/`) | `passages` + `bibliography` + `glossary` |
| `/dicionario/` | Índice do Dicionário de Equívocos com filtro por idioma (`hebraico`, `aramaico`, `grego`) | `glossary` |
| `/dicionario/[slug]/` | Verbete detalhado do Dicionário de Equívocos com ligações para passagens relacionadas | `glossary` + `passages` + `bibliography` |
| `/metodologia/` | Transparência metodológica, fontes abertas, rubrica de consenso, licenciamento e Canal Duplo de Feedback | Estático + `bibliography` |
| `/busca/` | Busca client-side sobre título, referência USFM, transliteração, termos-chave e verbetes | `/search-index.json` |
| `/search-index.json` | Endpoint estático gerado no build com todos os documentos normalizados para busca | `buildSearchIndex` |
| `/manifest.webmanifest` | Manifesto PWA gerado no build respeitando `BASE_PATH` | Config do site |

---

## 👤 3. Histórias de Usuário & Critérios de Aceite

### **US-01: Navegação por Dossiês Temáticos e Ordenação Canônica**
> **Como** leitor interessado em temas específicos,  
> **Quero** navegar pelos Dossiês Temáticos e acessar cada Passagem Crítica com URL canônica estável,  
> **Para** estudar os textos mais distorcidos sem me perder em uma biblioteca vazia.

- **AC-01.1:** A página `/` lista os dossiês publicados em ordem (`order`), exibindo título, subtítulo e contagem real de passagens publicadas no build atual.
- **AC-01.2:** `/dossies/[slug]/` lista suas passagens ordenadas canonicamente por `compareCanonicalIds` (ordem bíblica padrão USFM 3.0), com links para `/passagens/[id]/`.
- **AC-01.3:** Pares entre livros distintos (como `GEN/19/1-11` e `EZK/16/49`) possuem rotas próprias (`/passagens/gen-19-1-11/` e `/passagens/ezk-16-49/`) e exibem navegação cruzada explícita via `companionRefs`.

### **US-02: Leitura Direta e Modo Comparativo (*"Tradicional vs. Original"*)**
> **Como** leitor brasileiro habituado a Bíblias tradicionais,  
> **Quero** alternar entre a leitura direta do original e a comparação com a tradução tradicional em domínio público,  
> **Para** visualizar exatamente onde houve deslocamento de sentido.

- **AC-02.1:** `/passagens/[id]/` exibe a **Leitura Direta** em destaque por padrão e oferece botão acessível (`aria-pressed`) para ativar o **Modo Comparativo** (*"Tradicional vs. Original"*), exibindo lado a lado `Almeida Clássica (1911)` e a `Leitura Direta`.
- **AC-02.2:** Quando a passagem possuir `criticalCitations` de traduções modernas (*NVI*, *ARA*, *NTLH*, *NAA*), elas são renderizadas exclusivamente dentro da seção de notas analíticas com atribuição explícita (`sourceEdition`, `editionYear` opcional) e dentro do limite de tamanho validado em build.
- **AC-02.3:** O bloco comparativo mantém leitura funcional mesmo sem JavaScript (com fallback CSS ou estado inicial legível) e preserva contraste WCAG AA nos modos claro e escuro.

### **US-03: Bloco Original Transliterado e Termos-Chave Interativos**
> **Como** estudante ou leitor curioso sem fluência em línguas antigas,  
> **Quero** ver o texto original com transliteração para o português e tocar nos termos-chave destacados,  
> **Para** consultar a análise dos pesquisadores sem enfrentar um interlinear intimidador.

- **AC-03.1:** Cada passagem exibe o **Bloco Original Transliterado** com `dir="rtl"` e `lang="he"` / `lang="arc"` para Hebraico/Aramaico (com fonte `Noto Serif Hebrew`) ou `lang="el"` para Grego politônico (com fonte `Gentium Plus`), acompanhado de transliteração fonética adaptada ao PT-BR.
- **AC-03.2:** Cada expressão `surfacePtBr` definida em `keyTerms` é destacada na `Leitura Direta` por `buildHighlightedSegments` e funciona como botão que abre a **Camada de Pesquisadores** (`<dialog>` nativo com fechamento por `Esc`, clique no backdrop e botão fechar).
- **AC-03.3:** A **Camada de Pesquisadores** separa explicitamente **Fatos Filológicos** (`philologicalFacts`), **Análise Acadêmica** (`scholarlyAnalysis`), **Divergências Documentadas** (`divergences`, obrigatórias quando `consensusLevel === 'debate-ativo'`), link para verbete do Dicionário (se houver `glossarySlug`) e referências bibliográficas resolvidas. O cabeçalho da passagem exibe pílulas para `Selo Editorial` (`curated-bibliography`) e `Nível de Consenso`.

### **US-04: Dicionário de Equívocos e Ligação Bidirecional**
> **Como** leitor pesquisando termos como *Sheol*, *Hades* ou *Arsenokoitai*,  
> **Quero** consultar um glossário dedicado ligado às passagens onde esses termos aparecem,  
> **Para** entender como palavras diferentes foram fundidas ou distorcidas em português.

- **AC-04.1:** `/dicionario/` lista os verbetes publicados em ordem alfabética e permite filtragem por idioma (`todos`, `hebraico`, `aramaico`, `grego`).
- **AC-04.2:** `/dicionario/[slug]/` exibe grafia original, transliteração PT-BR, tradução tradicional comum, sentido direto, fatos filológicos, histórico do equívoco, `Nível de Consenso`, `Selo Editorial`, bibliografia e links para todas as `relatedPassages`.
- **AC-04.3:** A integridade bidirecional entre `KeyTerm.glossarySlug` e `GlossaryEntry.relatedPassages` é verificada em tempo de build.

### **US-05: Busca Client-Side sobre Índice Estático**
> **Como** usuário procurando um tema, versículo ou palavra grega/hebraica,  
> **Quero** pesquisar instantaneamente na página de busca sem depender de servidor,  
> **Para** localizar rapidamente a passagem ou verbete desejado.

- **AC-05.1:** O build gera `/search-index.json` contendo registros normalizados para todos os dossiês, passagens e verbetes publicados.
- **AC-05.2:** `querySearchIndex` realiza busca insensível a maiúsculas e acentos/diacríticos (ex.: `"generos"` encontra `"Gênero"`, `"sheol"` encontra `"Sheol"`, `"1co 6:9"` ou `"1CO/6/9"` encontra `1CO/6/9`), suportando filtro opcional por tipo (`dossier`, `passage`, `glossary`).
- **AC-05.3:** `/busca/` lê `?q=` da URL, exibe contagem de resultados e estado vazio claro com link para o formulário de sugestão de passagens.

### **US-06: Compartilhamento Social (Open Graph por Rota + Cópia de Comparativo)**
> **Como** leitor compartilhando uma descoberta linguística no WhatsApp ou redes sociais,  
> **Quero** que o link gere preview próprio com título e resumo da passagem e que haja um botão para copiar o comparativo,  
> **Para** compartilhar o estudo com contexto fiel sem capturar telas manualmente.

- **AC-06.1:** Toda página (`/`, `/dossies/[slug]/`, `/passagens/[id]/`, `/dicionario/[slug]/`) emite `<title>`, `<meta name="description">`, `og:title`, `og:description`, `og:type`, `og:url` e `link rel="canonical"` únicos construídos por `buildOpenGraphMeta`.
- **AC-06.2:** `/passagens/[id]/` inclui botão **"Copiar comparativo"** que gera texto formatado por `formatComparisonShareText` (referência canônica, tradução tradicional, leitura direta e URL canônica) via `navigator.clipboard.writeText` com fallback seguro e feedback visual temporário.

### **US-07: Tema Claro/Escuro, Fontes Offline e PWA Instalável**
> **Como** leitor mobile usando o app em leitura prolongada,  
> **Quero** alternar entre tema papel quente (claro) e grafite suave (escuro) e instalar o Códice na tela inicial,  
> **Para** ler com conforto visual e acesso rápido no celular.

- **AC-07.1:** Script inline mínimo no `<head>` lê `localStorage.getItem('codice_theme')` (ou `prefers-color-scheme`) antes da primeira pintura para evitar flash visual (anti-FOUC), aplicando `data-theme="light" | "dark"`.
- **AC-07.2:** `/manifest.webmanifest` declara `name`, `short_name`, `start_url`, `scope`, `display: "standalone"`, `theme_color` e ícones usando `withBase`.
- **AC-07.3:** As fontes `WOFF2` de Hebraico, Grego e corpo editorial são empacotadas localmente via `@fontsource`. Quando o Service Worker for ativado na Onda 3 (`public/sw.js`), rotas HTML e `/search-index.json` devem usar estratégia `NetworkFirst` com versão de cache explícita vinculada ao build.

### **US-08: Transparência Metodológica, Compliance Jurídico e Canal Duplo de Feedback**
> **Como** leitor crítico ou pesquisador auditando o projeto,  
> **Quero** verificar as fontes textuais, critérios editoriais e enviar sugestões ou erratas facilmente,  
> **Para** confiar no método e contribuir com melhorias.

- **AC-08.1:** `/metodologia/` documenta as fontes abertas (**WLC/OSHB**, **SR GNT `CC BY 4.0`**, **Almeida Clássica 1911**), explica os três níveis de `Nível de Consenso`, esclarece o estágio `curated-bibliography` da Fase 1 e lista as licenças (`MIT` + `CC BY-SA 4.0`).
- **AC-08.2:** A página expõe o **Canal Duplo de Feedback**: link configurável (`PUBLIC_FEEDBACK_FORM_URL`) para formulário sem login (leitores gerais) e link para GitHub Issues/PRs (revisão acadêmica e erratas).
- **AC-08.3:** Qualquer tentativa de build com `criticalCitation` acima de `180` caracteres ou `25` palavras, fonte incompatível com o idioma, ou `sourceId` inexistente falha no build e nos testes Vitest.

---

## 🧵 4. Costuras Públicas & Contratos de Teste (`SEAM-01` a `SEAM-08`)

Seguindo a disciplina *Akita Way* e o modelo de costuras públicas, os testes automatizados acoplam-se exclusivamente a estes contratos exportados:

| Seam ID | Ponto de Entrada Público | Contrato / Comportamento | Módulo Implementador |
| :--- | :--- | :--- | :--- |
| **SEAM-01** | `USFM_BOOKS`, `parseCanonicalId`, `formatCanonicalPtBr`, `canonicalIdToSlug`, `slugToCanonicalId`, `compareCanonicalIds` | Valida códigos USFM 3.0 (66 livros canônicos em ordem), rejeita intervalos invertidos (`19/11-1`), converte `1CO/6/9` ↔ `1co-6-9` e ordena canonicamente. | `src/domain/canonical.ts` |
| **SEAM-02** | `BibliographySourceSchema`, `CriticalCitationSchema`, `KeyTermSchema`, `PassageSchema`, `DossierSchema`, `GlossaryEntrySchema` | Valida estrutura, enums, campos plain-text seguros, limites de `CriticalCitation` (`<= 180` chars, `<= 25` words) e regra `language` ↔ `sourceEdition`. | `src/domain/schemas.ts` |
| **SEAM-03** | `validateCorpusIntegrity(corpus)` | Garante IDs únicos, existência de todas as referências (`passageIds`, `companionRefs`, `glossarySlug`, `relatedPassages`, `sourceId`), ausência de auto-referência em `companionRefs`, presença de `surfacePtBr` em `directTranslation` e `divergences` não vazio quando `debate-ativo`. | `src/domain/integrity.ts` |
| **SEAM-04** | `buildHighlightedSegments(text, keyTerms)`, `formatComparisonShareText(passage, url)` | Segmenta `directTranslation` em trechos normais e termos interativos sem sobreposição; formata texto de compartilhamento com referência, baseline, leitura direta e URL. | `src/domain/comparison.ts` |
| **SEAM-05** | `normalizeSearchText(input)`, `buildSearchIndex(corpus)`, `querySearchIndex(index, query, filter?)` | Normaliza acentos/diacríticos NFD e pontuações; indexa dossiês, passagens e verbetes; filtra e ranqueia correspondências por relevância. | `src/domain/search.ts` |
| **SEAM-06** | `withBase(path, base)`, `getPassagePath`, `getDossierPath`, `getGlossaryPath`, `buildOpenGraphMeta` | Normaliza barras para qualquer `BASE_PATH` (`/` ou `/codice/`); gera URLs canônicas absolutas e tags Open Graph consistentes. | `src/domain/url.ts` |
| **SEAM-07** | `assertSafePlainText(value, field)`, `isSafeHttpsUrl(url)` | Rejeita tags HTML (`<...>`), `<script`, handlers inline (`on\w+=`) e esquemas `javascript:`/`data:`; aceita apenas `https://` em URLs externas opcionais. | `src/domain/sanitize.ts` |
| **SEAM-08** | `loadValidatedCorpus()`, build estático Astro (`npm run build`) | Carrega `src/content/**`, aplica Zod + `validateCorpusIntegrity` (falhando o build em qualquer violação) e emite rotas HTML + `/search-index.json` + `/manifest.webmanifest`. | `src/lib/content-loader.ts` |

---

## 📐 5. Contratos de Dados & Schemas Zod (`src/domain/schemas.ts`)

Todos os campos textuais de entrada passam por `SafePlainText` (`assertSafePlainText`).

### 5.1 `CanonicalId` (`src/domain/canonical.ts`)
- **Formato:** `^[1-3]?[A-Z]{2,3}/\d+/\d+(-\d+)?$` (ex.: `1CO/6/9`, `GEN/19/1-11`, `EZK/16/49`).
- **Regras:** `book` deve pertencer à lista ordenada dos 66 livros **USFM 3.0**; `chapter >= 1`; `verseStart >= 1`; se `verseEnd` existir, `verseEnd > verseStart`.
- **Slug de rota:** minúsculo com hífens (`1CO/6/9` ↔ `1co-6-9`, `GEN/19/1-11` ↔ `gen-19-1-11`).

### 5.2 `BibliographySource` (`src/content/bibliography.json`)
| Campo | Tipo Zod | Regra |
| :--- | :--- | :--- |
| `id` | `string` (`/^[a-z0-9-]+$/`) | Identificador único (ex.: `bdag-2000`, `martin-1995`, `baldock-2014`) |
| `authors` | `string[]` (`min(1)`) | Lista de autores/organizadores |
| `title` | `SafePlainText` (`min(2)`) | Título da obra ou artigo |
| `year` | `number` (`int().min(1500).max(2100)`) | Ano de publicação |
| `publisher` | `SafePlainText.optional()` | Editora ou periódico |
| `type` | `'lexicon' \| 'book' \| 'article' \| 'commentary' \| 'primary-edition'` | Categoria da fonte |
| `identifier` | `SafePlainText.optional()` | ISBN, DOI ou edição padrão |

### 5.3 `CriticalCitation` (sub-objeto em `Passage`)
| Campo | Tipo Zod | Regra |
| :--- | :--- | :--- |
| `sourceEdition` | `'NVI' \| 'ARA' \| 'NTLH' \| 'NAA' \| 'ARC' \| 'ACF' \| 'RSV' \| 'Outras'` | Edição citada |
| `editionYear` | `number.int().optional()` | Ano de referência (ex.: `1946` para RSV) |
| `quotedFragment` | `SafePlainText` | **Obrigatório:** `length <= 180` caracteres **E** `wordCount <= 25` palavras |
| `attribution` | `SafePlainText` (`min(3)`) | Crédito explícito da edição/detentor |
| `analyticalNote` | `SafePlainText` (`min(10)`) | Explicação linguística/histórica da escolha tradutória |

### 5.4 `BibliographyRef` (referência normalizada)
- `{ sourceId: string, locator?: SafePlainText }` (ex.: `{ sourceId: "bdag-2000", locator: "p. 135" }`).

### 5.5 `KeyTerm` (sub-objeto em `Passage`)
| Campo | Tipo Zod | Regra |
| :--- | :--- | :--- |
| `id` | `string` (`/^[a-z0-9-]+$/`) | Identificador único dentro da passagem |
| `surfacePtBr` | `SafePlainText` (`min(1)`) | Trecho exato presente como substring em `directTranslation` |
| `originalScript` | `SafePlainText` (`min(1)`) | Grafia original (Hebraico/Aramaico ou Grego politônico) |
| `transliteration` | `SafePlainText` (`min(1)`) | Transliteração fonética adaptada ao PT-BR |
| `language` | `'hebraico' \| 'aramaico' \| 'grego'` | Idioma do termo |
| `literalMeaning` | `SafePlainText` (`min(2)`) | Sentido lexical direto |
| `philologicalFacts` | `SafePlainText` (`min(10)`) | Fatos verificáveis (morfologia, léxicos, testemunhos) |
| `scholarlyAnalysis` | `SafePlainText` (`min(10)`) | Síntese do contexto histórico e leitura acadêmica |
| `divergences` | `SafePlainText.optional()` | Divergências documentadas na literatura acadêmica |
| `glossarySlug` | `string.optional()` | Slug existente em `glossary` (validado em `SEAM-03`) |
| `bibliography` | `BibliographyRef[]` (`min(1)`) | Ao menos 1 fonte verificável |

### 5.6 `Passage` (`src/content/passages/*.json`)
| Campo | Tipo Zod | Regra |
| :--- | :--- | :--- |
| `id` | `CanonicalId` | Chave primária USFM 3.0 (ex.: `1CO/6/9`) |
| `dossierSlugs` | `string[]` (`min(1)`) | Slugs existentes em `dossiers` |
| `bookTitlePtBr` | `SafePlainText` | Nome do livro em PT-BR (ex.: `1 Coríntios`) |
| `referenceLabel` | `SafePlainText` | Rótulo legível (ex.: `1 Coríntios 6:9`) |
| `language` | `'hebraico' \| 'aramaico' \| 'grego'` | Idioma principal do manuscrito da passagem |
| `sourceEdition` | `'WLC/OSHB' \| 'SR GNT'` | Regra: `'hebraico' \| 'aramaico'` exige `'WLC/OSHB'`; `'grego'` exige `'SR GNT'` |
| `originalText` | `SafePlainText` (`min(1)`) | Texto no alfabeto original |
| `transliterationPtBr` | `SafePlainText` (`min(1)`) | Transliteração fonética adaptada ao PT-BR |
| `directTranslation` | `SafePlainText` (`min(5)`) | **Leitura Direta** em PT-BR |
| `traditionalBaseline` | `{ edition: z.literal('Almeida Clássica (1911)'), text: SafePlainText }` | Paralelo integral em Domínio Público |
| `comparisonSummary` | `SafePlainText` (`min(10)`) | Síntese objetiva do deslocamento de sentido |
| `historicalContext` | `SafePlainText` (`min(20)`) | Contexto social, cultural e literário |
| `consensusLevel` | `'consenso-amplo' \| 'leitura-majoritaria' \| 'debate-ativo'` | Se `'debate-ativo'`, ao menos 1 `divergences` (na passagem ou em `keyTerms`) é obrigatório |
| `divergences` | `SafePlainText.optional()` | Debate acadêmico documentado |
| `editorialStatus` | `'curated-bibliography' \| 'scholar-reviewed'` | Fase 1 usa `'curated-bibliography'` |
| `companionRefs` | `CanonicalId[]` (`default([])`) | Referências cruzadas (ex.: `GEN/19/1-11` ↔ `EZK/16/49`) |
| `criticalCitations` | `CriticalCitation[]` (`default([])`) | Citações modernas curtas limitadas por schema |
| `keyTerms` | `KeyTerm[]` (`min(1)`) | Termos clicáveis que abrem a **Camada de Pesquisadores** |
| `bibliography` | `BibliographyRef[]` (`min(1)`) | Fontes gerais da passagem |

### 5.7 `Dossier` (`src/content/dossiers/*.json`)
- `slug` (`/^[a-z0-9-]+$/`), `order` (`number.int().min(1)`), `title`, `subtitle`, `summary`, `passageIds` (`CanonicalId[]`, `min(1)`).

### 5.8 `GlossaryEntry` (`src/content/glossary/*.json`)
- `slug` (`/^[a-z0-9-]+$/`), `term`, `originalScript`, `transliteration`, `language` (`'hebraico' \| 'aramaico' \| 'grego'`), `traditionalRendering`, `directSense`, `philologicalFacts`, `misconceptionHistory`, `consensusLevel`, `editorialStatus`, `relatedPassages` (`CanonicalId[]`, `min(1)`), `bibliography` (`BibliographyRef[]`, `min(1)`).

---

## 🚫 6. Explicitamente Fora de Escopo (Fase 1)

1. **Leitura contínua de livros/capítulos completos e decomposição atômica versículo-a-versículo:** Ficam para as Fases 2 e 3.
2. **Interlinear completo palavra-por-palavra (Strong/morfologia em todas as palavras):** Fica para a Fase 2/3.
3. **Empacotamento Android APK via Capacitor, favoritos locais e marcações persistentes:** Ficam para a Fase 3.
4. **Backend dinâmico, autenticação de usuários, comentários e automação webhook (`repository_dispatch`) para feedback:** Triagem manual no Canal Duplo durante a Fase 1.
5. **Gerador de imagens customizadas de share-card e widget *Term Shift Timeline*:** Substituídos por Open Graph estático, cópia de texto/link e notas analíticas em prosa.
6. **Governança formal de credenciamento `scholar-reviewed` e interface/documentação multilíngue:** Governança entra na Fase 2; Fase 1 é estritamente PT-BR.
7. **Textos protegidos por copyright:** Proibido incluir dados de edições comerciais (*BHS*, *NA28*, *SBLGNT*) ou versículos integrais de traduções modernas (*NVI*, *ARA*, *NTLH*, *NAA*).

---

## 🔍 7. Matriz de Rastreabilidade & Declaração Nyquist

| Escopo / US | Seam ID | Módulo Implementador | Arquivo de Teste | Comando CLI de Validação |
| :--- | :--- | :--- | :--- | :--- |
| **US-01** (USFM 3.0 & Ordem) | `SEAM-01` | `src/domain/canonical.ts` | `tests/canonical.spec.ts` | `npx vitest run tests/canonical.spec.ts` |
| **US-02, US-08** (Schemas & Citações) | `SEAM-02` | `src/domain/schemas.ts` | `tests/schemas.spec.ts` | `npx vitest run tests/schemas.spec.ts` |
| **US-01, US-03, US-04** (Integridade) | `SEAM-03` | `src/domain/integrity.ts` | `tests/integrity.spec.ts` | `npx vitest run tests/integrity.spec.ts` |
| **US-02, US-03, US-06** (Comparativo & Share) | `SEAM-04` | `src/domain/comparison.ts` | `tests/comparison.spec.ts` | `npx vitest run tests/comparison.spec.ts` |
| **US-05** (Busca Client-Side) | `SEAM-05` | `src/domain/search.ts` | `tests/search.spec.ts` | `npx vitest run tests/search.spec.ts` |
| **US-06, US-07** (Base URL & Open Graph) | `SEAM-06` | `src/domain/url.ts` | `tests/url.spec.ts` | `npx vitest run tests/url.spec.ts` |
| **US-08** (Sanitização XSS) | `SEAM-07` | `src/domain/sanitize.ts` | `tests/sanitize.spec.ts` | `npx vitest run tests/sanitize.spec.ts` |
| **US-01..08** (Corpus Real + Build SSG) | `SEAM-08` | `src/lib/content-loader.ts` | `tests/corpus.spec.ts` | `npm test && npm run build` |

---

## Detailed Implementation Plan

Esta seção define a fronteira exata de arquivos, passos acionáveis e plano de testes para implementação em ondas via `/ave-to-tickets` e `/ave-execute-waves` (com zero decisões de arquitetura deixadas para o implementador).

### Target Scope & File Boundary
```text
.github/workflows/deploy.yml
package.json
tsconfig.json
astro.config.mjs
vitest.config.ts
public/
  favicon.svg
  icons/icon-192.png
  icons/icon-512.png
  sw.js                              (Onda 3)
src/
  domain/
    canonical.ts
    sanitize.ts
    schemas.ts
    integrity.ts
    comparison.ts
    search.ts
    url.ts
  lib/
    content-loader.ts
  styles/
    tokens.css
    global.css
  layouts/
    BaseLayout.astro
  components/
    Header.astro
    Footer.astro
    ConsensusBadge.astro
    PassageReader.astro
    ResearcherDrawer.astro
    SearchWidget.astro
  scripts/
    theme.ts
    passage-reader.ts
    search-client.ts
  pages/
    index.astro
    metodologia.astro
    busca.astro
    search-index.json.ts
    manifest.webmanifest.ts
    dossies/[slug].astro
    passagens/[id].astro
    dicionario/index.astro
    dicionario/[slug].astro
  content/
    bibliography.json
    dossiers/*.json                  (7 arquivos até a Onda 3)
    passages/*.json                  (29 arquivos até a Onda 3)
    glossary/*.json                  (20 arquivos até a Onda 3)
tests/
  canonical.spec.ts
  sanitize.spec.ts
  schemas.spec.ts
  integrity.spec.ts
  comparison.spec.ts
  search.spec.ts
  url.spec.ts
  corpus.spec.ts
```

### Fases Incrementais (Waves)

#### Wave 1 — Fatia Vertical Mínima (Tracer Bullet & Primeiro Deploy no GitHub Pages)
1. **Scaffold & CI (`package.json`, `tsconfig.json`, `astro.config.mjs`, `vitest.config.ts`, `.github/workflows/deploy.yml`):**
   - Configurar Astro 5 (`output: 'static'`), TypeScript `strict`, `zod`, `vitest` e `@fontsource` (`newsreader`, `inter`, `noto-serif-hebrew`, `gentium-plus`).
   - Configurar `SITE_URL` e `BASE_PATH` via variáveis de ambiente (`import.meta.env.BASE_URL` / `process.env.BASE_PATH`).
   - Workflow GitHub Actions executando `npm ci`, `npm test`, `npm run build` e deploy para GitHub Pages.
2. **Núcleo de Domínio com TDD (`src/domain/*.ts` + `tests/*.spec.ts`):**
   - Implementar `SEAM-01` a `SEAM-07` seguindo Red-Green-Refactor estrito.
3. **Design System, Componentes & Rotas (`src/styles/**`, `src/layouts/**`, `src/components/**`, `src/scripts/**`, `src/pages/**`, `src/lib/content-loader.ts`):**
   - Implementar tokens *Estética Editorial Clássica Contemporânea* (papel quente `#FAF7F2` / grafite suave `#16181D`, azul-tinta `#1F4E79` e terracota `#A84A28`), anti-FOUC `codice_theme`, `<dialog>` nativo para a **Camada de Pesquisadores**, **Modo Comparativo**, `/search-index.json`, `/manifest.webmanifest` e todas as rotas estáticas.
4. **Fatia Editorial Piloto (2 Dossiês / 9 Passagens / 8 Verbetes):**
   - `src/content/bibliography.json` com as fontes acadêmicas verificadas.
   - **Dossiê 1 (`sexualidade-e-relacoes-homoafetivas`):** `1CO/6/9`, `GEN/19/1-11`, `EZK/16/49` (`companionRefs` mútuos), `LEV/18/22`, `ROM/1/26-27`.
   - **Dossiê 3 (`genero-e-papel-da-mulher`):** `GEN/2/18`, `ROM/16/7`, `ROM/16/1`, `1TI/2/11-12`.
   - **8 Verbetes ligados:** `arsenokoitai`, `malakoi`, `toevah`, `para-physin`, `ezer-kenegdo`, `iounian-junia`, `diakonos`, `authentein`.
   - **Checkpoint da Onda 1:** `npm test && npm run build` 100% verde, gerando `dist/` deployável no GitHub Pages.

#### Wave 2 — Expansão Editorial (Dossiês 2 e 4)
- Adicionar **Dossiê 2 (`raca-etnia-e-racismo`: 4 passagens — `GEN/9/25`, `NUM/12/1-15`, `SNG/1/5`, `GAL/3/28`)** e **Dossiê 4 (`inferno-julgamento-e-pos-vida`: 4 passagens — `PSA/16/10`, `LUK/16/23`, `MAT/5/22`, `2PE/2/4`)**.
- Adicionar **6 verbetes ligados:** `cuxe`, `waw-negra-e-formosa`, `sheol`, `hades`, `geena`, `tartaro`.
- **Checkpoint da Onda 2:** `npm test && npm run build` verde com 4 dossiês, 17 passagens e 14 verbetes.

#### Wave 3 — Fechamento do Beta Público (Dossiês 5, 6 e 7 + Service Worker `NetworkFirst`)
- Adicionar **Dossiê 5 (`escravidao-poder-e-submissao`: `EXO/21/2-11`, `PHM/1/15-16`, `EPH/6/5-9`, `ROM/13/1-7`)**, **Dossiê 6 (`violencia-guerra-e-retaliacao`: `EXO/21/24`, `JOS/6/17-21`, `PSA/137/9`, `MAT/10/34`)** e **Dossiê 7 (`dinheiro-dizimo-e-prosperidade`: `MAL/3/10`, `1TI/6/10`, `MAT/19/24`, `JHN/10/10`)**.
- Adicionar **6 verbetes restantes:** `eved`, `doulos`, `herem`, `lex-talionis`, `philargyria`, `perisson`.
- Implementar `public/sw.js` com versão de cache gerada por build, estratégia `NetworkFirst` para HTML e `/search-index.json`, e `CacheFirst` para `/_astro/*` e fontes `WOFF2`.
- **Checkpoint Final da Fase 1:** `npm test && npm run build` verde com **7 Dossiês / 29 Passagens / 20 Verbetes**, seguido de `/ave-code-review` e `/ave-uat-verify`.

### Test Plan (Happy Paths & Edge Cases)
- **`tests/canonical.spec.ts`:** Parse de `1CO/6/9` e `GEN/19/1-11`; conversão bidirecional `canonicalIdToSlug` ↔ `slugToCanonicalId`; ordenação `compareCanonicalIds` (`GEN/19/1-11` < `EZK/16/49` < `1CO/6/9`); rejeição de código não-USFM (`Gen`, `1Cor`), capítulo `0` e intervalo invertido (`GEN/19/11-1`).
- **`tests/sanitize.spec.ts`:** Aceita texto plano PT-BR/Hebraico/Grego com diacríticos; rejeita `<script>`, `<b>`, `onload=`, `javascript:alert(1)` e URLs HTTP não-HTTPS em `isSafeHttpsUrl`.
- **`tests/schemas.spec.ts`:** Aceita passagem e verbete válidos; rejeita `criticalCitation.quotedFragment` com `181` caracteres ou `26` palavras; rejeita `language: 'grego'` pareado com `sourceEdition: 'WLC/OSHB'`; rejeita `traditionalBaseline.edition` diferente de `'Almeida Clássica (1911)'`.
- **`tests/integrity.spec.ts`:** Aceita corpus mínimo coerente (`GEN/19/1-11` ↔ `EZK/16/49`); falha quando `companionRefs` aponta para si mesmo ou ID inexistente, quando `keyTerm.surfacePtBr` não ocorre em `directTranslation`, quando `consensusLevel === 'debate-ativo'` não traz `divergences`, ou quando `glossarySlug` / `sourceId` não existe.
- **`tests/comparison.spec.ts`:** Segmentação exata de múltiplos termos-chave sem perda de caracteres; tratamento seguro quando `keyTerms` está vazio; formatação de compartilhamento contendo referência, Almeida 1911, leitura direta e URL.
- **`tests/search.spec.ts`:** Busca normalizada sem acentos (`"generos"` encontra `"Gênero"`, `"sheol"` encontra `"Sheol"`, `"1co 6:9"` encontra `1CO/6/9`); filtro por `kind`; retorno vazio para consulta inexistente.
- **`tests/url.spec.ts`:** `withBase('/passagens/1co-6-9/', '/codice/')` → `'/codice/passagens/1co-6-9/'`; `withBase('/passagens/1co-6-9/', '/')` → `'/passagens/1co-6-9/'`; `buildOpenGraphMeta` gera URL absoluta válida.
- **`tests/corpus.spec.ts`:** Valida todos os arquivos reais em `src/content/**` contra `loadValidatedCorpus()`, garantindo zero regressões editoriais antes do build Astro.
