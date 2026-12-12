# 5. Editorial UX, Key-Term Interactivity, and Dual Feedback Channels

Date: 2026-12-11
Status: Accepted

## Context
Códice serves both non-specialist Brazilian readers and academically curious users. Two UX risks must be balanced:
1. **Linguistic Intimidation vs. Depth:** Full word-by-word interlinear morphology on every article and preposition increases curation effort exponentially and overwhelms casual readers, whereas hiding original scripts completely undermines transparency.
2. **Visual Tone & Feedback Accessibility:** The interface must avoid looking like either a sectarian church app or a partisan blog, and non-technical readers on mobile cannot be expected to have GitHub accounts just to suggest a verse for analysis.

## Decision
1. **Key-Term Interactivity + Transliterated Original Block:**
   - Each passage presents the direct Portuguese translation prominently, paired with a toggleable **Comparative Mode** (*Tradicional vs. Original*) highlighting semantic shifts.
   - The original Hebrew (RTL with niqqud) or polytonic Greek text is displayed with accessible **PT-BR phonetic transliteration**.
   - Only **key analytical terms** are interactive/clickable, opening researcher cards with etymology, historical context, bibliography, and links to the Glossary (deferring full word-by-word interlinear to Phase 2/3).
   - Built-in client-side search and one-click comparison sharing (copy/share card + Open Graph URL).
2. **Contemporary Classical Editorial Design:**
   - Warm paper light mode and soft slate dark mode; serif typography for biblical text; clean sans-serif for UI and critical notes; dedicated web fonts for Hebrew RTL/niqqud and polytonic Greek; calm ink-blue and terracotta semantic accents.
3. **Dual Feedback Channels:**
   - **Reader Channel:** A configurable no-login external form (e.g., Google Forms / Tally) for suggesting verses, themes, or reporting UX issues.
   - **Academic/Technical Channel:** GitHub Issues and PR templates linked from the Methodology page for source auditing and peer errata.

## Consequences
### Positive
- Keeps Phase 1 curation velocity realistic while delivering genuine original-language transparency.
- Maximizes reader accessibility across technical and non-technical audiences.
- Reinforces editorial neutrality and scholarly authority through calm, book-like visual design.

### Negative / Trade-offs
- Readers wanting Strong's numbers on every single word in a verse must wait until Phase 2/3 interlinear expansion.
- Maintaining an external form alongside GitHub Issues requires periodic triage across two channels.
