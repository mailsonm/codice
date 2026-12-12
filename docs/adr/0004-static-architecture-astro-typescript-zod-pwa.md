# 4. Static Architecture: Astro + TypeScript + Zod + Vitest + PWA (Capacitor Path)

Date: 2026-12-11
Status: Accepted

## Context
Phase 1 launches on GitHub Pages with zero backend cost, hosting 7 dossiers (~24–28 passages) and ~20 glossary entries. Key technical requirements include:
1. **Per-Route Open Graph Metadata:** Sharing a specific passage or glossary term on WhatsApp or social media requires distinct static HTML `<meta>` tags per URL, which a pure client-side SPA on GitHub Pages cannot provide without brittle prerendering hacks.
2. **Referential & Editorial Integrity:** Cross-links between passages, dossiers, glossary terms, and bibliographic sources must never ship broken or incomplete.
3. **Offline Mobile Experience & Phase 3 APK:** Readers need an installable PWA in Phase 1 and a clean path to an Android APK in Phase 3 without rewriting the application.

## Decision
We adopt **Astro + TypeScript + Zod-validated Content Collections + Vitest + PWA**:
1. **Static Site Generation (SSG):** Astro generates zero-JS-by-default static HTML pages for every dossier, canonical passage, and glossary term, ensuring instant loading and native per-route Open Graph tags on GitHub Pages.
2. **Type-Safe Content Collections (Zod):** All passages, dossiers, glossary entries, and bibliographic records are stored as structured JSON/Markdown validated by strict Zod schemas at build time.
3. **TDD on Public Seams (Vitest):** Core domain logic (canonical reference parsing/sorting, search indexing, cross-reference integrity, and comparison formatting) is developed in TypeScript modules tested via Vitest.
4. **PWA & Phase 3 Capacitor Path:** A `manifest.json` and Service Worker provide offline caching and "Add to Home Screen" behavior in Phase 1, while the static `dist/` output maps directly into **Capacitor** for Android APK packaging in Phase 3.

## Consequences
### Positive
- Native SEO and rich social link previews for every verse and glossary term on GitHub Pages.
- Compile-time and build-time guarantees against missing citations, invalid canonical IDs, or broken glossary links.
- Minimal client-side JavaScript footprint with seamless migration to Capacitor in Phase 3.

### Negative / Trade-offs
- Dynamic user-generated features (comments, accounts, server-side search) are intentionally excluded from Phase 1; search runs client-side over a prebuilt static index.
- Adding new passages requires a build/deploy cycle (automated via GitHub Actions).
