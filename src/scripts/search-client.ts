import {
  querySearchIndex,
  type SearchDocumentKind,
  type SearchIndexEntry,
} from '../domain/search.js';

const KIND_LABELS: Record<SearchDocumentKind, string> = {
  dossier: 'Dossiê',
  passage: 'Passagem',
  glossary: 'Dicionário',
};

function renderResults(
  container: HTMLElement,
  results: SearchIndexEntry[],
  hasQuery: boolean,
  emptyState: HTMLElement | null,
  countEl: HTMLElement | null,
): void {
  container.replaceChildren();

  if (countEl) {
    countEl.textContent =
      results.length === 1
        ? '1 resultado encontrado'
        : `${results.length} resultados encontrados`;
  }

  if (emptyState) {
    emptyState.hidden = !hasQuery || results.length > 0;
  }

  for (const entry of results) {
    const article = document.createElement('article');
    article.className = 'card';

    const badge = document.createElement('span');
    badge.className = 'pill pill--status';
    badge.textContent = KIND_LABELS[entry.kind];

    const heading = document.createElement('h3');
    const link = document.createElement('a');
    link.href = entry.urlPath;
    link.textContent = entry.title;
    heading.appendChild(link);

    const subtitle = document.createElement('p');
    subtitle.className = 'muted';
    subtitle.textContent = entry.subtitle;

    article.append(badge, heading, subtitle);
    container.appendChild(article);
  }
}

export async function initSearchClient(): Promise<void> {
  const root = document.querySelector<HTMLElement>('[data-search-widget]');
  if (!root) return;

  const indexUrl = root.getAttribute('data-index-url');
  const input = root.querySelector<HTMLInputElement>('[data-search-input]');
  const kindSelect = root.querySelector<HTMLSelectElement>('[data-search-kind]');
  const resultsEl = root.querySelector<HTMLElement>('[data-search-results]');
  const countEl = root.querySelector<HTMLElement>('[data-search-count]');
  const emptyState = root.querySelector<HTMLElement>('[data-search-empty]');

  if (!indexUrl || !input || !kindSelect || !resultsEl) return;

  let entries: SearchIndexEntry[] = [];
  try {
    const response = await fetch(indexUrl);
    if (response.ok) {
      entries = (await response.json()) as SearchIndexEntry[];
    }
  } catch {
    if (countEl) {
      countEl.textContent = 'Não foi possível carregar o índice de busca.';
    }
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q') ?? '';
  const initialKind = params.get('tipo') ?? '';
  input.value = initialQuery;
  if (initialKind === 'dossier' || initialKind === 'passage' || initialKind === 'glossary') {
    kindSelect.value = initialKind;
  }

  const update = () => {
    const query = input.value;
    const rawKind = kindSelect.value;
    const filter =
      rawKind === 'dossier' || rawKind === 'passage' || rawKind === 'glossary'
        ? { kind: rawKind as SearchDocumentKind }
        : undefined;

    const nextParams = new URLSearchParams();
    if (query.trim()) nextParams.set('q', query.trim());
    if (filter?.kind) nextParams.set('tipo', filter.kind);
    const qs = nextParams.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);

    const results = query.trim()
      ? querySearchIndex(entries, query, filter)
      : filter?.kind
        ? entries.filter((e) => e.kind === filter.kind)
        : entries;

    renderResults(resultsEl, results, query.trim().length > 0, emptyState, countEl);
  };

  input.addEventListener('input', update);
  kindSelect.addEventListener('change', update);
  update();
}

if (typeof document !== 'undefined') {
  void initSearchClient();
}
