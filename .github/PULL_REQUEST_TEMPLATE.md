## Resumo
Descreva a mudança (código, correção editorial, nova passagem/verbete ou revisão `scholar-reviewed`).

## Checklist
- [ ] `npx tsc --noEmit` passou sem erros
- [ ] `npm test` passou integralmente
- [ ] `npm run build` gerou `dist/` sem erros
- [ ] Novas fontes bibliográficas foram registradas em `src/content/bibliography.json`
- [ ] Citações modernas (`criticalCitations`) respeitam `<= 180` chars e `<= 25` palavras com `attribution`
- [ ] Se `editorialStatus: "scholar-reviewed"`, há ao menos 1 entrada válida em `reviewers`
- [ ] Zero `set:html`, `innerHTML` ou URLs de CDN externo
