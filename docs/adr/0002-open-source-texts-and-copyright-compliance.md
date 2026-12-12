# 2. Open-Access Source Texts, Copyright Compliance, and Dual Licensing

Date: 2026-12-11
Status: Accepted

## Context
Publishing a public GitHub repository and static web application containing biblical texts poses two distinct copyright risks:
1. **Commercial Critical Editions:** Standard academic editions such as *Biblia Hebraica Stuttgartensia* (BHS) and *Nestle-Aland 28* (NA28) are commercially copyrighted by the *Deutsche Bibelgesellschaft* and cannot be redistributed in public JSON/Markdown datasets without licensing.
2. **Modern Portuguese Translations:** Popular Brazilian translations (e.g., NVI, ARA, NTLH, NAA) are protected by copyright (SBB / Biblica) and prohibit bulk reproduction, whereas relying solely on 1911 Public Domain Portuguese sometimes obscures modern doctrinal translation biases introduced in the 20th century (such as the 1946/modern rendering of *arsenokoitai*).

Additionally, the project needs a clear licensing boundary between its open-source software and its original editorial research.

## Decision
1. **Open Original-Language Sources:**
   - **Hebrew & Aramaic:** Use the **Westminster Leningrad Codex (WLC)** / **Open Scriptures Hebrew Bible (OSHB)** (Public Domain text / CC BY 4.0 morphology), which shares the exact Leningrad Codex (B19A) manuscript base as BHS.
   - **Greek New Testament:** Use the **SBL Greek New Testament (SBLGNT)** and/or **Statistical Restoration Greek New Testament (SR GNT)**, which are open-access critical academic editions equivalent in scholarly rigor to NA28.
2. **Comparative Baseline & Statutory Critical Citations:**
   - Use **Almeida Clássica (1911)** (Public Domain) as the full-text traditional Portuguese parallel baseline.
   - Reference modern copyrighted translations only via brief, strictly delimited, and explicitly attributed quotations inside analytical/critical notes for linguistic comparison and criticism, grounded in **Brazilian Copyright Law (Lei nº 9.610/1998, Art. 46, III)**.
3. **Dual Project Licensing:**
   - **Source Code:** Licensed under **MIT** (`LICENSE`).
   - **Original Editorial Content:** Licensed under **CC BY-SA 4.0** (`LICENSE-CONTENT.md`).

## Consequences
### Positive
- Eliminates copyright infringement and DMCA takedown risks on GitHub Pages and open-source forks.
- Maintains academic equivalence to BHS/NA28 without licensing fees.
- Enables educational reuse and remixing of Códice's original translations and notes while requiring attribution and ShareAlike reciprocity.

### Negative / Trade-offs
- Cannot display full parallel verses of modern copyrighted translations (NVI/ARA/NTLH) side-by-side; comparative highlights must rely on Almeida Clássica (1911) plus short, targeted critical citations in notes.
- Requires editorial discipline to ensure every modern translation mention remains brief, attributed, and strictly analytical.
