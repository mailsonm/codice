import {
  PREFERENCES_STORAGE_KEY,
  THEME_STORAGE_KEY,
  type ReadingPreferences,
  type ThemePaper,
  serializeReadingPreferences,
} from '../domain/preferences.js';

export function applyPreferencesToDocument(prefs: ReadingPreferences): void {
  const root = document.documentElement;
  root.dataset.theme = prefs.theme;
  root.dataset.layout = prefs.sheetLayout;
  root.dataset.fontSize = prefs.fontSize;
  root.dataset.scriptureFont = prefs.scriptureFont;
  root.dataset.highlightTerms = String(prefs.highlightTerms);
  root.dataset.showTranslit = String(prefs.showTransliteration);
  root.dataset.highlightShifts = String(prefs.highlightTraditionalShifts);
}

export function savePreferences(prefs: ReadingPreferences): void {
  try {
    localStorage.setItem(
      PREFERENCES_STORAGE_KEY,
      serializeReadingPreferences(prefs),
    );
    localStorage.setItem(THEME_STORAGE_KEY, prefs.theme);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export function syncHeaderThemeButton(theme: ThemePaper): void {
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!button) return;
  const isDark = theme === 'dark';
  button.setAttribute('aria-pressed', String(isDark));
  button.textContent = isDark ? 'Tema claro' : 'Tema escuro';
}
