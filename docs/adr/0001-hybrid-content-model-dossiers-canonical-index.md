# 1. Hybrid Content Model: Thematic Dossiers with Canonical Book/Chapter/Verse Indexing

Date: 2026-12-11
Status: Accepted (Amended 2026-12-11)

## Context
The Códice project aims to deliver direct Portuguese translations from Hebrew, Aramaic, and Greek manuscripts accompanied by academic critical notes. There is a natural tension between two product formats:
- **Continuous Bible Reader:** Translating and annotating an entire book (or all 66 books) takes years before delivering broad thematic impact and creates an "empty library" impression during early Beta releases.
- **Thematic Dossiers Only:** Grouping studies solely by theme (e.g., Sexuality, Race, Gender) delivers immediate value and social impact, but risks locking the data schema into an ad-hoc blog/article structure without canonical ordering or stable verse-oriented routes.

## Decision
We adopt a **Hybrid Content Model**:
1. **Phase 1 Beta UX centers on Thematic Dossiers and the Glossary of Misconceptions (*Dicionário de Equívocos*):** The Phase 1 Public Beta target is **7 curated dossiers (29 canonical passages) and 20 interlinked glossary entries**, shipped incrementally starting with a thin vertical slice (1–2 dossiers and linked terms) to validate UX, schemas, and reader feedback before completing all 7 dossiers.
2. **Canonical Underlying Data Index (USFM 3.0):** Every passage study is modeled and indexed canonically using **USFM 3.0** 3-letter uppercase book codes (`1CO`, `GEN`, `EZK`, etc.), `chapter`, and `verseRange` (e.g., `1CO/6/9`, `GEN/19/1-11`, `EZK/16/49`), with thematic dossier memberships declared as references. Cross-book pairings (such as `GEN/19/1-11` and `EZK/16/49`) are modeled as separate canonical records linked via `companionRefs`.
3. **Pragmatic Evolution Path:** Canonical USFM 3.0 coordinates guarantee deterministic canonical ordering and stable per-study URLs today. Phase 1 keeps multi-verse studies keyed by `book/chapter/verseRange` (avoiding premature atomic verse-by-verse splitting for prose translations). When Phase 2/3 introduces continuous chapter/book reading, full-chapter views can link to range-based studies or layer verse-level text without breaking existing per-study URLs.

## Consequences
### Positive
- Delivers high-impact, cohesive content in Phase 1 incrementally without waiting years to translate an entire canon.
- Sets clear user expectations (curated critical dossiers) rather than presenting an incomplete 66-book reader.
- Eliminates book-identifier ambiguity and composite cross-book primary keys while keeping Phase 1 curation friction low.

### Negative / Trade-offs
- Users looking for arbitrary chapters outside the curated dossiers will not find full-book reading in Phase 1; the UI must communicate the dossier-first Beta scope and link to the feedback form for passage requests.
- Cross-referencing between canonical passage IDs, `companionRefs`, dossier collections, and glossary slugs requires build-time referential integrity validation.
- Multi-verse range studies will require explicit verse-level alignment if inline continuous chapter reading is introduced in Phase 2/3.
