# 📜 Códice

> **Bíblia direto do Hebraico, Aramaico e Grego — Fidelidade linguística, contexto histórico e transparência acadêmica.**

---

## Visão Geral
O **Códice** (*Bíblia direto do Hebraico, Aramaico e Grego*) é uma plataforma digital de leitura e estudo bíblico em português (PT-BR) focada em fidelidade linguística, contexto histórico-cultural e transparência acadêmica. O projeto traduz passagens diretamente de fontes críticas abertas em **hebraico, aramaico e grego**, removendo camadas de traduções intermediárias (como a Vulgata Latina ou versões europeias antigas) e leituras confessionais que historicamente alimentaram interpretações preconceituosas.

> **Estado atual:** Repositório em fase inicial de arquitetura e documentação (`CONTEXT.md` e ADRs `0001`–`0005`), antes da especificação formal (`SPEC.md`) e implementação do código.

---

## Funcionalidades Principais (Beta Público — Fase 1)
- **Leitura Direta:** Tradução em PT-BR feita diretamente dos textos originais abertos, priorizando o sentido lexical e cultural da época.
- **Modo Comparativo (*"Tradicional vs. Original"*):** Comparação lado a lado entre uma tradução tradicional em domínio público (Almeida Clássica 1911) e a leitura direta do Códice, destacando deslocamentos de sentido.
- **Bloco Original Transliterado & Termos-Chave Interativos:** Exibe o texto em Hebraico/Aramaico (`RTL` com *niqqud*) e Grego politônico com transliteração fonética adaptada à ortografia do PT-BR. Ao tocar nos termos-chave destacados, abre-se a **Camada de Pesquisadores** com etimologia, contexto histórico, `Nível de Consenso` e bibliografia verificável.
- **Dicionário de Equívocos:** Verbetes dedicados indexados por slug lexical (ex.: *Sheol*, *Hades*, *Geena*, *Arsenokoitai*, *Ezer kenegdo*) interligados às passagens críticas.
- **Busca Client-Side, Compartilhamento & PWA:** Busca client-side sobre índice estático, previews Open Graph por rota, cópia de texto/link, modo claro/escuro (*Estética Editorial Clássica Contemporânea*) e suporte instalável (`manifest.json`).

---

## Escopo Editorial Atual (Fase 1 + Fase 2)
- **9 Dossiês Temáticos (37 Passagens Críticas indexadas canonicamente em USFM 3.0 `livro/capítulo/versículo`):**
  1. Sexualidade e Relações Homoafetivas (`1CO/6/9`, `GEN/19/1-11`, `EZK/16/49`, `LEV/18/22`, `ROM/1/26-27`)
  2. Raça, Etnia e Racismo (`GEN/9/25`, `NUM/12/1-15`, `SNG/1/5`, `GAL/3/28`)
  3. Gênero e Papel da Mulher (`GEN/2/18`, `ROM/16/7`, `ROM/16/1`, `1TI/2/11-12`)
  4. Inferno, Julgamento e Pós-Vida (`PSA/16/10`, `LUK/16/23`, `MAT/5/22`, `2PE/2/4`)
  5. Escravidão, Poder e Submissão (`EXO/21/2-11`, `PHM/1/15-16`, `EPH/6/5-9`, `ROM/13/1-7`)
  6. Violência, Guerra e Retaliação (`EXO/21/24`, `JOS/6/17-21`, `PSA/137/9`, `MAT/10/34`)
  7. Dinheiro, Dízimo e Prosperidade (`MAL/3/10`, `1TI/6/10`, `MAT/19/24`, `JHN/10/10`)
  8. Ciência, Criação e Cosmologia Antiga (`GEN/1/1-2`, `JOS/10/12-13`, `PSA/93/1`, `JOB/38/4-7`)
  9. Saúde Mental, Demônios e Doenças (`MAT/4/24`, `MRK/5/1-15`, `JHN/9/1-3`, `2CO/12/7`)
- **26 Verbetes no Dicionário de Equívocos**, indexados por slug lexical e interligados às passagens críticas.
- **Leitura Contínua (`/leitura/`):** estreia com a **Carta a Filemom completa (`PHM 1:1–25`)** ligada ao estudo crítico `PHM/1/15-16`.
- **Busca Avançada & Governança:** filtros por tipo, idioma e nível de consenso em `/busca/`, `CONTRIBUTING.md`, templates de Issues/PRs e schema `reviewers` obrigatório para o selo `scholar-reviewed`.

---

## Transparência Acadêmica e Fontes Abertas
- **Hebraico e Aramaico:** *Westminster Leningrad Codex* (**WLC**) / *Open Scriptures Hebrew Bible* (**OSHB**).
- **Grego:** *Statistical Restoration Greek New Testament* (**SR GNT**, licença **CC BY 4.0**, equivalente em rigor filológico ao NA28).
- **Base Comparativa:** Almeida Clássica (1911, Domínio Público), com citações curtas e atribuídas de traduções modernas (NVI, ARA, NTLH, NAA) restritas às notas analíticas com limite validado em build (Lei nº 9.610/1998, Art. 46, III).
- **Método Editorial:** Separa fatos filológicos verificáveis de interpretações acadêmicas, explicita o `Nível de Consenso` (`consenso-amplo`, `leitura-majoritaria`, `debate-ativo`) e exibe selos de revisão (`curated-bibliography` na Fase 1; `scholar-reviewed` na Fase 2).

---

## Stack Técnica e Roadmap
- **Stack:** Astro + TypeScript + Content Collections (Zod) + Vitest + PWA (GitHub Pages).
- **Roadmap:**
  - **Fase 1:** Beta Público no GitHub Pages + PWA (fatia vertical inicial → 7 dossiês / 29 passagens / 20 verbetes).
  - **Fase 2:** Expansão orientada pelos leitores, governança de revisão por especialistas (`scholar-reviewed`) e capítulos completos graduais.
  - **Fase 3:** APK Android via Capacitor + pacote offline integral do acervo publicado + camada interlinear opcional.

---

## Contribuição e Feedback
- **Leitores Gerais:** Formulário externo configurável sem necessidade de login para sugerir versículos ou temas.
- **Estudiosos e Desenvolvedores:** GitHub Issues e Pull Requests com fontes bibliográficas verificáveis para auditoria e erratas.

---

## Documentação e Licenciamento
- **Arquitetura Viva e Glossário:** [`CONTEXT.md`](CONTEXT.md)
- **Registros de Decisões de Arquitetura (ADRs):**
  - [ADR-0001: Modelo Híbrido e Índice Canônico USFM 3.0](docs/adr/0001-hybrid-content-model-dossiers-canonical-index.md)
  - [ADR-0002: Fontes Abertas, Direitos Autorais e Licenciamento Duplo](docs/adr/0002-open-source-texts-and-copyright-compliance.md)
  - [ADR-0003: Método Editorial Acadêmico-Transparente](docs/adr/0003-academic-transparent-editorial-method.md)
  - [ADR-0004: Arquitetura Estática (Astro, TypeScript, Zod, Vitest, PWA)](docs/adr/0004-static-architecture-astro-typescript-zod-pwa.md)
  - [ADR-0005: UX Editorial, Termos-Chave e Canal Duplo de Feedback](docs/adr/0005-editorial-ux-reading-experience-and-feedback-channels.md)
- **Licença Dupla:** Código-fonte sob **MIT** ([`LICENSE`](LICENSE)); conteúdo editorial original sob **CC BY-SA 4.0** ([`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)).
