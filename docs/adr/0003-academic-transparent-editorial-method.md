# 3. Academic-Transparent Editorial Method and Verifiable Sourcing

Date: 2026-12-11
Status: Accepted

## Context
A platform that challenges traditional or dogmatic biblical translations—especially on sensitive topics like sexuality, race, gender, slavery, and hell—faces immediate skepticism. Without rigorous methodological transparency, readers (both religious and secular) may dismiss the work as ideological opinion rather than linguistic and historical scholarship. Furthermore, not all passages enjoy monolithic scholarly consensus on every nuance (e.g., while scholars agree *arsenokoitai* does not map to modern consensual orientation, they debate its exact Greco-Roman referent).

## Decision
We enforce an **Academic-Transparent Editorial Standard** across every passage and glossary entry:
1. **Separation of Fact and Interpretation:** Each entry explicitly separates verifiable philological/historical facts (original script, morphology, standard lexicons like BDB/HALOT/BDAG, manuscript witnesses, and historical timeline of translation shifts) from scholarly interpretation.
2. **Consensus & Divergence Recording:** Entries state the primary critical reading supported by mainstream historiography/philology while transparently noting serious academic divergences where they exist.
3. **Mandatory Verifiable Bibliography:** No critical claim may be published without traceable citations (Author, Work Title, Year, and page/section or DOI/ISBN where applicable).
4. **Editorial Status Badges:** Every passage displays a transparent review status badge (e.g., `curated-bibliography` vs. `scholar-reviewed`) so readers know the verification stage of each study.

## Consequences
### Positive
- Builds high intellectual credibility across diverse audiences (progressive Christians, students, skeptics, and researchers).
- Prevents "echo chamber" oversimplifications by acknowledging real academic debates.
- Establishes clear acceptance criteria for community PRs and future specialist reviews.

### Negative / Trade-offs
- Increases editorial research and curation time per passage compared to opinionated summaries.
- Requires structured schema fields (bibliography arrays, consensus level, status badge) enforced at build time.
