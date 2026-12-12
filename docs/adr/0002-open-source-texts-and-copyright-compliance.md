# 2. Open-Access Source Texts, Copyright Compliance, and Dual Licensing

Date: 2026-12-11
Status: Accepted (Amended 2026-12-11)

## Context
Publishing a public GitHub repository and static web application containing biblical texts poses two distinct copyright risks:
1. **Commercial Critical Editions:** Standard academic editions such as *Biblia Hebraica Stuttgartensia* (BHS) and *Nestle-Aland 28* (NA28) are commercially copyrighted by the *Deutsche Bibelgesellschaft* and cannot be redistributed in public JSON/Markdown datasets without licensing.
2. **Modern Portuguese Translations:** Popular Brazilian translations (e.g., NVI, ARA, NTLH, NAA) are protected by copyright (SBB / Biblica) and prohibit bulk reproduction, whereas relying solely on 1911 Public Domain Portuguese sometimes obscures modern doctrinal translation shifts introduced in the 20th century (such as the 1946/modern rendering of *arsenokoitai*).

Additionally, the project needs a clear licensing boundary between its open-source software and its original editorial research, and must remain resilient against both Brazilian copyright rules and US DMCA takedown claims on GitHub Pages.

## Decision
1. **Single Primary Open-Access Edition per Testament:**
   - **Hebrew & Aramaic:** Use **WLC / OSHB** (*Westminster Leningrad Codex* / *Open Scriptures Hebrew Bible* — Public Domain text / CC BY 4.0 morphology), which shares the exact Leningrad Codex (B19A) manuscript base as BHS.
   - **Greek New Testament:** Use **SR GNT** (*Statistical Restoration Greek New Testament* — **CC BY 4.0**), an open-access critical academic edition equivalent in scholarly rigor to NA28 and fully compatible with CC BY-SA 4.0 editorial content and Phase 3 Capacitor APK bundling.
2. **Comparative Baseline & Schema-Enforced Critical Citations:**
   - Use **Almeida Clássica (1911)** (Public Domain) as the full-text traditional Portuguese parallel baseline.
   - Reference modern copyrighted translations only via a structured `criticalCitations` array inside analytical notes, with build-time Zod/Vitest guardrails enforcing strict character/word length caps and mandatory `sourceEdition` and `attribution` fields — supporting both **Brazilian Copyright Law (Lei nº 9.610/1998, Art. 46, III)** and US Fair Use principles.
3. **Dual Project Licensing:**
   - **Source Code:** Licensed under **MIT** (`LICENSE`).
   - **Original Editorial Content:** Licensed under **CC BY-SA 4.0** (`LICENSE-CONTENT.md`).

## Alternatives Considered
- **SBLGNT (Society of Biblical Literature Greek New Testament):** Rejected as primary Greek source because the SBLGNT EULA restricts standalone redistribution/relicensing and conflicts with CC BY-SA 4.0 editorial bundling.
- **Unstructured Free-Form Prose Citations:** Rejected because manual editorial discipline alone cannot reliably enforce quote-length caps or mandatory attribution across growing content collections.

## Consequences
### Positive
- Eliminates SBLGNT EULA vs. CC BY-SA 4.0 licensing conflicts and DMCA exposure on GitHub Pages.
- Maintains scholarly rigor comparable to BHS/NA28 without licensing fees.
- Enforces quote-length limits and attribution automatically at build time rather than relying on manual checks.

### Negative / Trade-offs
- Cannot display full parallel verses of modern copyrighted translations (NVI/ARA/NTLH/NAA) side-by-side; comparative highlights must rely on Almeida Clássica (1911) plus short, targeted critical citations in analytical notes.
- Build-time length caps serve as a technical guardrail and do not replace periodic editorial review of edge-case quotations.
