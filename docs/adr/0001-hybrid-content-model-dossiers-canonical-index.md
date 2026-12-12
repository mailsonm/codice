# 1. Hybrid Content Model: Thematic Dossiers with Canonical Book/Chapter/Verse Indexing

Date: 2026-12-11
Status: Accepted

## Context
The Códice project aims to deliver direct Portuguese translations from Hebrew, Aramaic, and Greek manuscripts accompanied by academic critical notes. There is a natural tension between two product formats:
- **Continuous Bible Reader:** Translating and annotating an entire book (or all 66 books) takes years before delivering broad thematic impact and creates an "empty library" impression during early Beta releases.
- **Thematic Dossiers Only:** Grouping studies solely by theme (e.g., Sexuality, Race, Gender) delivers immediate value and social impact, but risks locking the data schema into an ad-hoc blog/article structure that would require breaking migrations if continuous book/chapter reading is added in Phase 2 or Phase 3.

## Decision
We adopt a **Hybrid Content Model**:
1. **Phase 1 Beta UX centers on Thematic Dossiers and the Glossary of Misconceptions (*Dicionário de Equívocos*)**, organized into 7 curated dossiers (~24–28 key passages) and ~20 interlinked glossary entries.
2. **Canonical Underlying Data Index:** Every passage record is modeled and indexed canonically by `book` (standardized USFM/OSIS code), `chapter`, and `verseRange` (e.g., `1CO/6/9`, `GEN/2/18`), with thematic dossier memberships declared as references/tags.
3. **Zero-Migration Evolution:** When Phase 2 or Phase 3 introduces continuous chapter/book reading, existing passages automatically surface in canonical reading order without refactoring data schemas or breaking per-passage URLs.

## Consequences
### Positive
- Delivers high-impact, cohesive content in Phase 1 without waiting years to translate an entire canon.
- Sets clear user expectations (curated critical dossiers) rather than presenting an incomplete 66-book reader.
- Preserves clean canonical URLs and data structures for future expansion into full books.

### Negative / Trade-offs
- Users looking for arbitrary chapters outside the curated dossiers will not find full-book reading in Phase 1; the UI must clearly communicate the dossier-first Beta scope and link to the feedback form for passage requests.
- Cross-referencing between canonical passage IDs and dossier collections requires build-time referential integrity validation.
