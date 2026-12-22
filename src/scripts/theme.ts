import {
  PREFERENCES_STORAGE_KEY,
  type ThemePaper,
  parseReadingPreferences,
} from '../domain/preferences.js';
import { savePreferences, syncHeaderThemeButton } from './preferences-dom.js';

function getCurrentTheme(): ThemePaper {
  const value = document.documentElement.dataset.theme;
  if (value === 'dark' || value === 'sepia' || value === 'light') {
    return value;
  }
  return 'light';
}

export function initThemeToggle(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!button) return;

  syncHeaderThemeButton(getCurrentTheme());

  button.addEventListener('click', () => {
    const nextTheme: ThemePaper =
      getCurrentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    let prefs = parseReadingPreferences(null);
    try {
      prefs = parseReadingPreferences(
        localStorage.getItem(PREFERENCES_STORAGE_KEY),
      );
    } catch {
      // Ignore storage read errors.
    }
    prefs.theme = nextTheme;
    savePreferences(prefs);
    syncHeaderThemeButton(nextTheme);
  });
}

if (typeof document !== 'undefined') {
  initThemeToggle();
}
