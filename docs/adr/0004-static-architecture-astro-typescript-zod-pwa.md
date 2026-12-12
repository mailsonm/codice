# 4. Static Architecture: Astro + TypeScript + Zod + Vitest + PWA (Capacitor Path)

Date: 2026-12-11
Status: Accepted (Amended 2026-12-11)

## Context
Phase 1 launches on GitHub Pages with zero backend cost, targeting 7 dossiers (29 canonical passages) and 20 glossary entries. Key technical requirements include:
1. **Per-Route Open Graph Metadata:** Sharing a specific passage or glossary term on WhatsApp or social media requires distinct static HTML `<meta>` tags per URL, which a pure client-side SPA on GitHub Pages cannot provide without brittle prerendering hacks.
2. **Referential & Editorial Integrity:** Cross-links between passages, dossiers, glossary terms, and bibliographic sources must never ship broken or incomplete.
3. **Offline Mobile Experience & Phase 3 APK:** Readers need an installable PWA in Phase 1 and a clean path to an Android APK in Phase 3 without rewriting the application.

## Decision
We adopt **Astro + TypeScript + Zod-validated Content Collections + Vitest + PWA**:
1. **Static Site Generation (SSG):** Astro generates zero-JS-by-default static HTML pages for every dossier, canonical passage, and glossary term, ensuring fast loading and native per-route Open Graph tags on GitHub Pages.
2. **Type-Safe Content Collections (Zod):** All passages, dossiers, glossary entries, and normalized bibliographic records are stored as structured JSON/Markdown validated by strict Zod schemas at build time.
3. **TDD on Public Seams (Vitest):** Core domain logic (USFM 3.0 canonical reference parsing/sorting, search indexing, cross-reference integrity, critical-citation length caps, and comparison formatting) is developed in TypeScript modules tested via Vitest.
4. **Phased PWA & Capacitor Path:** Initial Phase 1 deployment ships `manifest.json` (installability) and static per-route Open Graph `<meta>` tags. Service Worker offline caching (when enabled) must enforce explicit cache invalidation (`NetworkFirst` or versioned precache) so retracted errata are never trapped in stale caches. Subpath `base` URL parameterization (`/<repo>/` on GitHub Pages vs. custom domain vs. Capacitor `localhost`) and Markdown/XSS sanitization are specified in `SPEC.md`. Static `dist/` maps directly into **Capacitor** for Android APK packaging in Phase 3.

## Alternatives Considered
- **Vite + React SPA:** Rejected for Phase 1 because per-route Open Graph previews on GitHub Pages require prerendering workarounds and ship heavier client JS.
- **Next.js / Hugo:** Next.js adds React runtime overhead for mostly static reading pages; Hugo lacks TypeScript + Zod schema enforcement in the same toolchain.
- **Custom Sharded Search (`ContentPackProvider`):** Rejected for Phase 1 as premature optimization for ~49 small documents; Phase 1 uses a single build-time static JSON index (or standard Pagefind).

## Consequences
### Positive
- Native SEO and rich social link previews for every verse study and glossary term on GitHub Pages.
- Compile-time and build-time guarantees against missing citations, invalid USFM IDs, oversized quotes, or broken glossary links.
- Minimal client-side JavaScript footprint with direct migration to Capacitor in Phase 3.

### Negative / Trade-offs
- Dynamic user-generated features (comments, accounts, server-side search) are intentionally excluded from Phase 1; search runs client-side over a static index.
- Adding new passages requires a build/deploy cycle (automated via GitHub Actions).
