import { describe, expect, it } from 'vitest';
import {
  buildHighlightedSegments,
  formatComparisonShareText,
} from '../src/domain/comparison';

describe('SEAM-04: comparison domain', () => {
  describe('buildHighlightedSegments', () => {
    it('segments multiple key terms without dropping or duplicating characters', () => {
      const text =
        'Nem os afeminados nem os homens que se deitam com homens herdarão o reino.';
      const keyTerms = [
        { id: 'malakoi', surfacePtBr: 'afeminados' },
        { id: 'arsenokoitai', surfacePtBr: 'homens que se deitam com homens' },
      ];

      const segments = buildHighlightedSegments(text, keyTerms);

      expect(segments.map((s) => s.text).join('')).toBe(text);
      expect(segments).toEqual([
        { type: 'text', text: 'Nem os ' },
        { type: 'term', text: 'afeminados', term: keyTerms[0] },
        { type: 'text', text: ' nem os ' },
        {
          type: 'term',
          text: 'homens que se deitam com homens',
          term: keyTerms[1],
        },
        { type: 'text', text: ' herdarão o reino.' },
      ]);
    });

    it('handles empty keyTerms safely by returning a single text segment', () => {
      const text = 'Texto sem termos destacados.';
      expect(buildHighlightedSegments(text, [])).toEqual([
        { type: 'text', text },
      ]);
    });

    it('handles empty text safely', () => {
      expect(
        buildHighlightedSegments('', [{ id: 'a', surfacePtBr: 'algo' }]),
      ).toEqual([]);
    });

    it('prefers longest match on overlapping terms at the same position without overlap', () => {
      const text = 'O homem de Deus falou.';
      const keyTerms = [
        { id: 'short', surfacePtBr: 'homem' },
        { id: 'long', surfacePtBr: 'homem de Deus' },
      ];

      const segments = buildHighlightedSegments(text, keyTerms);

      expect(segments.map((s) => s.text).join('')).toBe(text);
      expect(segments).toEqual([
        { type: 'text', text: 'O ' },
        { type: 'term', text: 'homem de Deus', term: keyTerms[1] },
        { type: 'text', text: ' falou.' },
      ]);
    });
  });

  describe('formatComparisonShareText', () => {
    it('formats reference, Almeida 1911 baseline, direct translation, and canonical URL', () => {
      const passage = {
        referenceLabel: '1 Coríntios 6:9',
        traditionalBaseline: {
          edition: 'Almeida Clássica (1911)',
          text: 'Não erreis: nem os devassos, nem os efeminados, nem os sodomitas herdarão o reino de Deus.',
        },
        directTranslation:
          'Não se enganem: nem os que se entregam à moleza nem os exploradores sexuais herdarão o reino de Deus.',
      };
      const url = 'https://example.github.io/codice/passagens/1co-6-9/';

      const formatted = formatComparisonShareText(passage, url);

      expect(formatted).toContain('1 Coríntios 6:9');
      expect(formatted).toContain('Almeida Clássica (1911)');
      expect(formatted).toContain(passage.traditionalBaseline.text);
      expect(formatted).toContain(passage.directTranslation);
      expect(formatted).toContain(url);
    });
  });
});
