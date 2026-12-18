/**
 * Minimal shape required from a key term for highlighting segments in directTranslation.
 */
export interface HighlightableKeyTerm {
  id: string;
  surfacePtBr: string;
}

export type HighlightedSegment<
  T extends HighlightableKeyTerm = HighlightableKeyTerm,
> =
  | { type: 'text'; text: string }
  | { type: 'term'; text: string; term: T };

/**
 * Minimal passage shape required for formatting comparison share text.
 */
export interface ComparisonSharePassage {
  referenceLabel: string;
  traditionalBaseline: {
    edition: string;
    text: string;
  };
  directTranslation: string;
}

/**
 * Segments `directTranslation` into non-overlapping plain-text and interactive key-term
 * slices while preserving every character of the input string.
 */
export function buildHighlightedSegments<T extends HighlightableKeyTerm>(
  directTranslation: string,
  keyTerms: readonly T[],
): Array<HighlightedSegment<T>> {
  if (directTranslation.length === 0) {
    return [];
  }

  const activeTerms = keyTerms.filter((term) => term.surfacePtBr.length > 0);
  if (activeTerms.length === 0) {
    return [{ type: 'text', text: directTranslation }];
  }

  const segments: Array<HighlightedSegment<T>> = [];
  let cursor = 0;

  while (cursor < directTranslation.length) {
    let bestIndex = -1;
    let bestTerm: T | undefined;

    for (const term of activeTerms) {
      const idx = directTranslation.indexOf(term.surfacePtBr, cursor);
      if (idx === -1) continue;

      if (
        bestIndex === -1 ||
        idx < bestIndex ||
        (idx === bestIndex &&
          bestTerm !== undefined &&
          term.surfacePtBr.length > bestTerm.surfacePtBr.length)
      ) {
        bestIndex = idx;
        bestTerm = term;
      }
    }

    if (bestIndex === -1 || bestTerm === undefined) {
      segments.push({
        type: 'text',
        text: directTranslation.slice(cursor),
      });
      break;
    }

    if (bestIndex > cursor) {
      segments.push({
        type: 'text',
        text: directTranslation.slice(cursor, bestIndex),
      });
    }

    segments.push({
      type: 'term',
      text: bestTerm.surfacePtBr,
      term: bestTerm,
    });

    cursor = bestIndex + bestTerm.surfacePtBr.length;
  }

  return segments;
}

/**
 * Formats a shareable plain-text comparison snippet with reference, traditional
 * baseline, direct translation, and canonical URL.
 */
export function formatComparisonShareText(
  passage: ComparisonSharePassage,
  canonicalUrl: string,
): string {
  return [
    `${passage.referenceLabel} — Códice`,
    '',
    `${passage.traditionalBaseline.edition}: "${passage.traditionalBaseline.text}"`,
    '',
    `Leitura Direta: "${passage.directTranslation}"`,
    '',
    canonicalUrl,
  ].join('\n');
}
