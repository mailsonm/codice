# Contribuindo com o Códice

Obrigado pelo interesse em contribuir com o **Códice** (*Bíblia direto do Hebraico, Aramaico e Grego*).

## 1. Princípios Editoriais
- **Fontes Abertas Obrigatórias:** Hebraico/Aramaico exclusivamente via **WLC/OSHB**; Grego exclusivamente via **SR GNT (`CC BY 4.0`)**; paralelo tradicional via **Almeida Clássica (1911)**.
- **Citações Críticas Delimitadas:** Qualquer menção a traduções modernas protegidas (`NVI`, `ARA`, `NTLH`, `NAA`) deve estar em `criticalCitations`, com limite estrito de **<= 180 caracteres e <= 25 palavras**, acompanhada de `attribution` (Lei nº 9.610/1998, Art. 46, III).
- **Bibliografia Verificável:** Nenhuma afirmação crítica deve ser publicada sem referência registrada em `src/content/bibliography.json`.

## 2. Governança do selo `scholar-reviewed`
Todas as passagens e verbetes iniciam com `editorialStatus: "curated-bibliography"`.
A promoção para `editorialStatus: "scholar-reviewed"` **exige obrigatoriamente** ao menos 1 entrada no array `reviewers` com:
- `name`: nome completo do revisor;
- `affiliation`: instituição acadêmica ou vínculo de pesquisa verificável;
- `credentials`: titulação/especialidade (ex.: *Doutor em Estudos Bíblicos / Filologia Semítica*);
- `reviewedAt`: data no formato `YYYY-MM-DD`.

O build falha automaticamente (`validateCorpusIntegrity`) caso `editorialStatus === "scholar-reviewed"` não possua revisores declarados.

## 3. Fluxo Técnico (Pull Requests)
```bash
npm ci
npx tsc --noEmit
npm test
npm run build
```
- Não use `set:html`, `innerHTML` ou CDNs externos.
- Siga a licença dupla: código em **MIT** ([`LICENSE`](LICENSE)) e conteúdo editorial em **CC BY-SA 4.0** ([`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)).
