# 5. Editorial UX, Key-Term Interactivity, and Dual Feedback Channels

Date: 2026-12-11
Status: Accepted (Amended 2026-12-11)

## Context
Códice serves non-specialist Brazilian Portuguese (PT-BR) readers as well as students and researchers. Two UX and operational tensions must be balanced:
1. **Linguistic Precision vs. Reading Friction:** Full word-by-word interlinear morphology on every article and preposition increases curation effort exponentially and overwhelms casual readers, whereas hiding original scripts undermines transparency.
2. **Visual Tone, Offline Typography & Feedback Access:** The interface must avoid looking like either a sectarian church app or a partisan blog, Hebrew/Greek scripts must render offline without external CDNs, and non-technical mobile readers cannot be expected to hold GitHub accounts just to suggest a verse.

## Decision
1. **Key-Term Interactivity + Transliterated Original Block:**
   - Each passage presents the direct Portuguese translation prominently, paired with a toggleable **Comparative Mode** (*"Tradicional vs. Original"*) highlighting semantic shifts.
   - The original Hebrew/Aramaic (RTL with niqqud) or polytonic Greek text is displayed with phonetic transliteration adapted to PT-BR orthography.
   - Only **key analytical terms** are interactive/clickable, opening Researcher Cards (*Camada de Pesquisadores*) with etymology, historical context, bibliography, and links to the Glossary (deferring full word-by-word interlinear to Phase 2/3).
   - Client-side search over a static index and one-click sharing via per-route Open Graph URLs + copy-text/link (no custom image share-card generator or dedicated Term Shift Timeline widget in Phase 1).
2. **Contemporary Classical Editorial Design & Self-Hosted Fonts:**
   - Warm paper light mode and soft slate dark mode; serif typography for biblical text; clean sans-serif for UI and critical notes; self-hosted, subsetted `WOFF2` fonts for Hebrew RTL/niqqud and polytonic Greek (preventing offline CDN breakage); sober ink-blue and terracotta semantic accents.
3. **Dual Feedback Channels (Manual Triage in Phase 1):**
   - **Reader Channel:** A configurable no-login external form (e.g., Tally or Google Forms) for suggesting verses, themes, or reporting UX issues.
   - **Academic/Technical Channel:** GitHub Issues and PR templates linked from the Methodology page for source auditing and peer errata.
   - Triage across both channels remains manual in Phase 1 (webhook/`repository_dispatch` automation is deferred until submission volume justifies it).

## Alternatives Considered
- **Full Word-by-Word Interlinear in Phase 1:** Rejected due to high curation cost per passage and cognitive overload for general readers.
- **GitHub Discussions / Giscus Only:** Rejected because requiring a GitHub login excludes most Brazilian readers.
- **Webhook Relay (`repository_dispatch`) in Phase 1:** Rejected to avoid CI glue, secrets management, and spam exposure before reader traffic exists.
- **Trilingual Project Documentation (`EN / PT-BR / ES`):** Rejected for this PT-BR-focused repository to avoid translation drift and maintenance overhead; additional languages can be added later if concrete non-PT-BR demand arises.

## Consequences
### Positive
- Keeps Phase 1 curation velocity realistic while delivering genuine original-language transparency.
- Guarantees offline Hebrew/Greek rendering via self-hosted subsetted WOFF2 fonts.
- Maximizes reader accessibility without requiring GitHub accounts or exposing the issue tracker to unmoderated form spam.

### Negative / Trade-offs
- Readers wanting Strong's numbers on every word in a verse must wait until Phase 2/3 interlinear expansion.
- Maintaining an external form alongside GitHub Issues requires periodic manual triage across two channels.
