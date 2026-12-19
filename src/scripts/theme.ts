import {
  PREFERENCES_STORAGE_KEY,
  THEME_STORAGE_KEY,
  type ThemePaper,
  parseReadingPreferences,
  serializeReadingPreferences,
} from '../domain/preferences';

function getCurrentTheme(): ThemePaper {
  const value = document.documentElement.dataset.theme;
  if (value === 'dark' || value === 'sepia' || value === 'light') {
    return value;
  }
  return 'light';
}

export function applyTheme(
  theme: ThemePaper,
  button: HTMLButtonElement | null,
): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    const prefs = parseReadingPreferences(
      localStorage.getItem(PREFERENCES_STORAGE_KEY),
    );
    prefs.theme = theme;
    localStorage.setItem(
      PREFERENCES_STORAGE_KEY,
      serializeReadingPreferences(prefs),
    );
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
  if (button) {
    const isDark = theme === 'dark';
    button.setAttribute('aria-pressed', String(isDark));
    button.textContent = isDark ? 'Tema claro' : 'Tema escuro';
  }
}

export function initThemeToggle(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!button) return;

  applyTheme(getCurrentTheme(), button);

  button.addEventListener('click', () => {
    const nextTheme: ThemePaper =
      getCurrentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme, button);
  });
}

if (typeof document !== 'undefined') {
  initThemeToggle();
}
