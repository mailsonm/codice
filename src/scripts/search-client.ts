import type { ConsensusLevel, Language } from '../domain/schemas.js';
import {
  querySearchIndex,
  type SearchDocumentKind,
  type SearchFilter,
  type SearchIndexEntry,
} from '../domain/search.js';

const KIND_LABELS: Record<SearchDocumentKind, string> = {
  dossier: 'Dossiê',
  passage: 'Passagem',
  glossary: 'Dicionário',
  chapter: 'Leitura contínua',
};

function renderResults(
  container: HTMLElement,
  results: SearchIndexEntry[],
  hasQueryOrFilter: boolean,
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
    emptyState.hidden = !hasQueryOrFilter || results.length > 0;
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
  const languageSelect = root.querySelector<HTMLSelectElement>('[data-search-language]');
  const consensusSelect = root.querySelector<HTMLSelectElement>('[data-search-consensus]');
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
  input.value = params.get('q') ?? '';
  const initialKind = params.get('tipo') ?? '';
  if (
    initialKind === 'dossier' ||
    initialKind === 'passage' ||
    initialKind === 'glossary' ||
    initialKind === 'chapter'
  ) {
    kindSelect.value = initialKind;
  }
  const initialLanguage = params.get('idioma') ?? '';
  if (
    languageSelect &&
    (initialLanguage === 'hebraico' ||
      initialLanguage === 'aramaico' ||
      initialLanguage === 'grego')
  ) {
    languageSelect.value = initialLanguage;
  }
  const initialConsensus = params.get('consenso') ?? '';
  if (
    consensusSelect &&
    (initialConsensus === 'consenso-amplo' ||
      initialConsensus === 'leitura-majoritaria' ||
      initialConsensus === 'debate-ativo')
  ) {
    consensusSelect.value = initialConsensus;
  }
  const dossierSlug = params.get('dossie') ?? '';

  const update = () => {
    const query = input.value;
    const filter: SearchFilter = {};
    if (
      kindSelect.value === 'dossier' ||
      kindSelect.value === 'passage' ||
      kindSelect.value === 'glossary' ||
      kindSelect.value === 'chapter'
    ) {
      filter.kind = kindSelect.value as SearchDocumentKind;
    }
    if (
      languageSelect &&
      (languageSelect.value === 'hebraico' ||
        languageSelect.value === 'aramaico' ||
        languageSelect.value === 'grego')
    ) {
      filter.language = languageSelect.value as Language;
    }
    if (
      consensusSelect &&
      (consensusSelect.value === 'consenso-amplo' ||
        consensusSelect.value === 'leitura-majoritaria' ||
        consensusSelect.value === 'debate-ativo')
    ) {
      filter.consensusLevel = consensusSelect.value as ConsensusLevel;
    }
    if (dossierSlug) {
      filter.dossierSlug = dossierSlug;
    }

    const nextParams = new URLSearchParams();
    if (query.trim()) nextParams.set('q', query.trim());
    if (filter.kind) nextParams.set('tipo', filter.kind);
    if (filter.language) nextParams.set('idioma', filter.language);
    if (filter.consensusLevel) nextParams.set('consenso', filter.consensusLevel);
    if (filter.dossierSlug) nextParams.set('dossie', filter.dossierSlug);
    const qs = nextParams.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);

    const hasFilter = Boolean(
      filter.kind || filter.language || filter.consensusLevel || filter.dossierSlug,
    );
    const hasQueryOrFilter = query.trim().length > 0 || hasFilter;
    const results = hasQueryOrFilter
      ? querySearchIndex(entries, query, hasFilter ? filter : undefined)
      : entries;

    renderResults(resultsEl, results, hasQueryOrFilter, emptyState, countEl);
  };

  input.addEventListener('input', update);
  kindSelect.addEventListener('change', update);
  languageSelect?.addEventListener('change', update);
  consensusSelect?.addEventListener('change', update);
  update();
}

if (typeof document !== 'undefined') {
  void initSearchClient();
}
