# 3. Academic-Transparent Editorial Method and Verifiable Sourcing

Date: 2026-12-11
Status: Accepted (Amended 2026-12-11)

## Context
A platform that challenges traditional or dogmatic biblical translations—especially on sensitive topics like sexuality, race, gender, slavery, and hell—faces immediate skepticism. Without rigorous methodological transparency, readers (both religious and secular) may dismiss the work as ideological opinion rather than linguistic and historical scholarship. Furthermore, not all passages enjoy monolithic scholarly consensus on every nuance (e.g., while scholars agree *arsenokoitai* does not map to modern consensual orientation, they debate its exact Greco-Roman referent).

## Decision
We enforce an **Academic-Transparent Editorial Standard** across every passage and glossary entry:
1. **Separation of Fact and Interpretation:** Each entry explicitly separates verifiable philological/historical facts (original script, morphology, standard lexicons like BDB/HALOT/BDAG, manuscript witnesses, and historical timeline of translation shifts) from scholarly interpretation.
2. **Explicit Consensus Classification (`Nível de Consenso`):** Every passage declares one of three concrete enum values: `consenso-amplo` (broad philological/historical consensus), `leitura-majoritaria` (majority scholarly reading with minor variations), or `debate-ativo` (documented scholarly divergences on key nuances), recording both the primary critical reading and documented alternative hypotheses.
3. **Normalized Verifiable Bibliography:** No critical claim may be published without traceable citations (Author, Work Title, Year, and page/section or DOI/ISBN where applicable). Bibliographic sources are normalized into a shared `bibliography` Content Collection referenced by `sourceId` + `locator` in `SPEC.md`.
4. **Phased Editorial Status Badges (`Selo Editorial`):** Every passage displays its review stage. All Phase 1 entries ship under `curated-bibliography` (curated from verifiable academic literature); formal verification criteria and PR governance for `scholar-reviewed` promotion are scoped to **Phase 2**.

## Consequences
### Positive
- Builds intellectual credibility across diverse audiences (Christians, students, skeptics, and researchers) by separating verifiable data from interpretation.
- Prevents oversimplification by surfacing `Nível de Consenso` and documented scholarly divergences.
- Avoids duplicating full bibliographic strings across 29 passages and 20 glossary entries.

### Negative / Trade-offs
- Increases editorial research and curation time per passage compared to opinionated summaries.
- Requires structured schema fields (`Nível de Consenso` enum, `bibliography` references, status badge) enforced at build time.
