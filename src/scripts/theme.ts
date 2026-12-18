const STORAGE_KEY = 'codice_theme';

type ThemeMode = 'light' | 'dark';

function getCurrentTheme(): ThemeMode {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme: ThemeMode, button: HTMLButtonElement | null): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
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
    const nextTheme: ThemeMode = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme, button);
  });
}

if (typeof document !== 'undefined') {
  initThemeToggle();
}
