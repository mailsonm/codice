export type ThemePaper = 'light' | 'sepia' | 'dark';
export type SheetLayout = 'spread' | 'single';
export type FontSizeScale = 'sm' | 'md' | 'lg';
export type ScriptureFont = 'serif' | 'sans';

export interface ReadingPreferences {
  theme: ThemePaper;
  sheetLayout: SheetLayout;
  fontSize: FontSizeScale;
  scriptureFont: ScriptureFont;
  highlightTerms: boolean;
  showTransliteration: boolean;
  highlightTraditionalShifts: boolean;
}

export const PREFERENCES_STORAGE_KEY = 'codice_prefs';
export const THEME_STORAGE_KEY = 'codice_theme';

export const DEFAULT_PREFERENCES: ReadingPreferences = {
  theme: 'light',
  sheetLayout: 'spread',
  fontSize: 'md',
  scriptureFont: 'serif',
  highlightTerms: true,
  showTransliteration: true,
  highlightTraditionalShifts: true,
};

function pickEnum<T extends string>(
  value: unknown,
  allowed: readonly T[],
  fallback: T,
): T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : fallback;
}

function pickBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

export function parseReadingPreferences(
  raw: string | null | undefined,
): ReadingPreferences {
  if (!raw) return { ...DEFAULT_PREFERENCES };

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return { ...DEFAULT_PREFERENCES };
    }
    const obj = parsed as Record<string, unknown>;
    return {
      theme: pickEnum(
        obj.theme,
        ['light', 'sepia', 'dark'] as const,
        DEFAULT_PREFERENCES.theme,
      ),
      sheetLayout: pickEnum(
        obj.sheetLayout,
        ['spread', 'single'] as const,
        DEFAULT_PREFERENCES.sheetLayout,
      ),
      fontSize: pickEnum(
        obj.fontSize,
        ['sm', 'md', 'lg'] as const,
        DEFAULT_PREFERENCES.fontSize,
      ),
      scriptureFont: pickEnum(
        obj.scriptureFont,
        ['serif', 'sans'] as const,
        DEFAULT_PREFERENCES.scriptureFont,
      ),
      highlightTerms: pickBoolean(
        obj.highlightTerms,
        DEFAULT_PREFERENCES.highlightTerms,
      ),
      showTransliteration: pickBoolean(
        obj.showTransliteration,
        DEFAULT_PREFERENCES.showTransliteration,
      ),
      highlightTraditionalShifts: pickBoolean(
        obj.highlightTraditionalShifts,
        DEFAULT_PREFERENCES.highlightTraditionalShifts,
      ),
    };
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

export function serializeReadingPreferences(prefs: ReadingPreferences): string {
  return JSON.stringify(prefs);
}
