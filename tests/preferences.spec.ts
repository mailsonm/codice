import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PREFERENCES,
  parseReadingPreferences,
  serializeReadingPreferences,
} from '../src/domain/preferences';

describe('ReadingPreferences (codice_prefs)', () => {
  it('returns defaults when storage is null or corrupt JSON', () => {
    expect(parseReadingPreferences(null)).toEqual(DEFAULT_PREFERENCES);
    expect(parseReadingPreferences('{bad-json')).toEqual(DEFAULT_PREFERENCES);
  });

  it('merges valid partial preferences and falls back on invalid enum fields', () => {
    const parsed = parseReadingPreferences(
      JSON.stringify({
        theme: 'sepia',
        sheetLayout: 'single',
        fontSize: 'invalid-size',
        scriptureFont: 'sans',
        showTransliteration: false,
      }),
    );

    expect(parsed).toEqual({
      theme: 'sepia',
      sheetLayout: 'single',
      fontSize: 'md',
      scriptureFont: 'sans',
      highlightTerms: true,
      showTransliteration: false,
      highlightTraditionalShifts: true,
    });
  });

  it('round-trips serialized preferences cleanly', () => {
    const custom = {
      ...DEFAULT_PREFERENCES,
      theme: 'dark' as const,
      fontSize: 'lg' as const,
      highlightTerms: false,
    };

    const raw = serializeReadingPreferences(custom);
    expect(parseReadingPreferences(raw)).toEqual(custom);
  });
});
