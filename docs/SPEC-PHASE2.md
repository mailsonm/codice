# 📋 SPEC-PHASE2.md - Contrato de Especificação da Fase 2 do Códice

> Extensão formal do [`SPEC.md`](../SPEC.md) para a **Fase 2 (Comunidade, Profundidade e Expansão)**.

## 1. Escopo da Fase 2
1. **Refinamentos Técnicos (Eixos 1 e 2 do `/ave-code-review`):**
   - Extração de helpers compartilhados (`src/lib/presentation.ts`, `src/scripts/preferences-dom.ts`), memoização de `loadValidatedCorpus()`, simplificação de `playTurn()` e padronização de `SearchFilter`.
   - Service Worker gerado em build (`src/pages/sw.js.ts`, substituindo `public/sw.js` estático) com `CACHE_VERSION` dinâmico vinculado ao build.
   - Fallback `<noscript>` no `PassageReader.astro` exibindo *Almeida Clássica (1911)* quando JavaScript estiver desabilitado.
2. **Busca Avançada & Governança `scholar-reviewed`:**
   - Filtros combináveis em `querySearchIndex` (`kind`, `language`, `consensusLevel`, `dossierSlug`) e na UI de `/busca/`.
   - Campo opcional `reviewers: Reviewer[]` em `PassageSchema` e `GlossaryEntrySchema`, obrigatório (`min(1)`) quando `editorialStatus === 'scholar-reviewed'`.
   - Documentação de governança: `CONTRIBUTING.md`, `.github/ISSUE_TEMPLATE/{errata,sugestao-passagem}.md` e `.github/PULL_REQUEST_TEMPLATE.md`.
3. **Leitura Contínua (Estreia: Carta a Filemom `PHM 1:1–25`):**
   - Nova coleção `src/content/chapters/*.json` validada por `ChapterSchema` (`SEAM-09`) e `validateCorpusIntegrity`.
   - Rotas `/leitura/` e `/leitura/[slug]/` (estreando `/leitura/phm-1/` com todos os 25 versículos em Grego `SR GNT`, transliteração PT-BR, *Almeida Clássica 1911*, Leitura Direta e link para o estudo crítico `PHM/1/15-16`).
4. **Expansão Editorial (+2 Dossiês, +8 Passagens, +6 Verbetes):**
   - **Dossiê 8 (`ciencia-criacao-e-cosmologia-antiga`):** `GEN/1/1-2`, `JOS/10/12-13`, `PSA/93/1`, `JOB/38/4-7` + verbetes `tohu-wabohu`, `raqia`, `tevel`.
   - **Dossiê 9 (`saude-mental-demonios-e-doencas`):** `MAT/4/24`, `MRK/5/1-15`, `JHN/9/1-3`, `2CO/12/7` + verbetes `seleniazomenous`, `legiao`, `skolops`.
   - **Meta final da Fase 2:** **9 Dossiês · 37 Passagens Críticas · 26 Verbetes · 1 Capítulo Contínuo (25 versículos)**.

## 2. Declaração Nyquist (Fase 2)
- `npx tsc --noEmit`
- `npm test` (incluindo `tests/chapters.spec.ts`, `tests/search.spec.ts`, `tests/schemas.spec.ts`, `tests/integrity.spec.ts`, `tests/corpus.spec.ts`)
- `SITE_URL=https://mailsonm.github.io BASE_PATH=/codice npm run build`
