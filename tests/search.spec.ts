import { describe, expect, it } from 'vitest';
import {
  buildSearchIndex,
  normalizeSearchText,
  querySearchIndex,
} from '../src/domain/search';

const SAMPLE_CORPUS = {
  dossiers: [
    {
      slug: 'genero-e-papel-da-mulher',
      title: 'Gênero e Papel da Mulher',
      subtitle: 'Traduções sobre liderança e auxílio',
      summary: 'Análise de termos hebraicos e gregos sobre gênero.',
    },
  ],
  passages: [
    {
      id: '1CO/6/9',
      referenceLabel: '1 Coríntios 6:9',
      bookTitlePtBr: '1 Coríntios',
      directTranslation: 'Não se enganem sobre o reino de Deus.',
      transliterationPtBr: 'me planasthe',
      comparisonSummary: 'Deslocamento lexical em termos do catálogo de vícios.',
      keyTerms: [
        {
          surfacePtBr: 'se enganem',
          transliteration: 'planasthe',
          literalMeaning: 'ser desviado',
        },
      ],
    },
  ],
  glossary: [
    {
      slug: 'sheol',
      term: 'Sheol',
      originalScript: 'שְׁאוֹל',
      transliteration: 'sheol',
      language: 'hebraico' as const,
      traditionalRendering: 'inferno / sepultura',
      directSense: 'morada dos mortos',
    },
  ],
};

describe('SEAM-05: search domain', () => {
  describe('normalizeSearchText', () => {
    it('strips NFD diacritics, lowercases, and normalizes punctuation', () => {
      expect(normalizeSearchText('Gênero')).toBe('genero');
      expect(normalizeSearchText('1CO/6/9')).toBe('1co 6 9');
      expect(normalizeSearchText('1co 6:9')).toBe('1co 6 9');
      expect(normalizeSearchText('  Šhëól!  ')).toBe('sheol');
    });
  });

  describe('buildSearchIndex & querySearchIndex', () => {
    const index = buildSearchIndex(SAMPLE_CORPUS);

    it('matches accent-insensitive and pluralized queries like "generos" to "Gênero"', () => {
      const results = querySearchIndex(index, 'generos');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0]?.id).toBe('genero-e-papel-da-mulher');
      expect(results[0]?.kind).toBe('dossier');
    });

    it('matches glossary terms like "sheol"', () => {
      const results = querySearchIndex(index, 'sheol');
      expect(results.length).toBe(1);
      expect(results[0]?.kind).toBe('glossary');
      expect(results[0]?.id).toBe('sheol');
    });

    it('matches canonical references like "1co 6:9" to 1CO/6/9', () => {
      const results = querySearchIndex(index, '1co 6:9');
      expect(results.length).toBe(1);
      expect(results[0]?.kind).toBe('passage');
      expect(results[0]?.id).toBe('1CO/6/9');
    });

    it('filters results by kind when filter is provided', () => {
      const onlyPassages = querySearchIndex(index, 'sheol', { kind: 'passage' });
      expect(onlyPassages).toEqual([]);

      const onlyGlossary = querySearchIndex(index, 'sheol', { kind: 'glossary' });
      expect(onlyGlossary).toHaveLength(1);
      expect(onlyGlossary[0]?.id).toBe('sheol');
    });

    it('returns an empty array for unmatched or empty queries', () => {
      expect(querySearchIndex(index, 'inexistente-xyz-999')).toEqual([]);
      expect(querySearchIndex(index, '   ')).toEqual([]);
    });

    it('filters by language, consensusLevel, and dossierSlug (with or without query)', () => {
      const richIndex = buildSearchIndex({
        dossiers: SAMPLE_CORPUS.dossiers,
        passages: [
          {
            ...SAMPLE_CORPUS.passages[0]!,
            language: 'grego' as const,
            consensusLevel: 'debate-ativo' as const,
            dossierSlugs: ['sexualidade-e-relacoes-homoafetivas'],
          },
        ],
        glossary: [
          {
            ...SAMPLE_CORPUS.glossary[0]!,
            language: 'hebraico' as const,
            consensusLevel: 'consenso-amplo' as const,
          },
        ],
      });

      expect(querySearchIndex(richIndex, '', { language: 'grego' })).toHaveLength(1);
      expect(
        querySearchIndex(richIndex, '', { consensusLevel: 'debate-ativo' }),
      ).toHaveLength(1);
      expect(
        querySearchIndex(richIndex, '', {
          dossierSlug: 'sexualidade-e-relacoes-homoafetivas',
          kind: 'passage',
        }),
      ).toHaveLength(1);
      expect(
        querySearchIndex(richIndex, 'sheol', { language: 'grego' }),
      ).toEqual([]);
    });
  });
});
