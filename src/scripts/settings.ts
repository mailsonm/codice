import {
  DEFAULT_PREFERENCES,
  PREFERENCES_STORAGE_KEY,
  THEME_STORAGE_KEY,
  type ReadingPreferences,
  parseReadingPreferences,
  serializeReadingPreferences,
} from '../domain/preferences';

function applyPreferencesToDocument(prefs: ReadingPreferences): void {
  const root = document.documentElement;
  root.dataset.theme = prefs.theme;
  root.dataset.layout = prefs.sheetLayout;
  root.dataset.fontSize = prefs.fontSize;
  root.dataset.scriptureFont = prefs.scriptureFont;
  root.dataset.highlightTerms = String(prefs.highlightTerms);
  root.dataset.showTranslit = String(prefs.showTransliteration);
  root.dataset.highlightShifts = String(prefs.highlightTraditionalShifts);
}

function savePreferences(prefs: ReadingPreferences): void {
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

function syncHeaderThemeButton(theme: ReadingPreferences['theme']): void {
  const btn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!btn) return;
  const isDark = theme === 'dark';
  btn.setAttribute('aria-pressed', String(isDark));
  btn.textContent = isDark ? 'Tema claro' : 'Tema escuro';
}

function syncControls(prefs: ReadingPreferences): void {
  document
    .querySelectorAll<HTMLButtonElement>('[data-pref-group]')
    .forEach((button) => {
      const group = button.dataset.prefGroup as keyof ReadingPreferences | undefined;
      const value = button.dataset.prefValue;
      if (!group || !value) return;
      button.setAttribute('aria-pressed', String(prefs[group] === value));
    });

  document
    .querySelectorAll<HTMLInputElement>('[data-pref-toggle]')
    .forEach((checkbox) => {
      const key = checkbox.dataset.prefToggle as
        | 'highlightTerms'
        | 'showTransliteration'
        | 'highlightTraditionalShifts'
        | undefined;
      if (!key) return;
      checkbox.checked = Boolean(prefs[key]);
    });

  const layoutBadge = document.querySelector<HTMLElement>(
    '[data-preview-layout-badge]',
  );
  if (layoutBadge) {
    layoutBadge.textContent =
      prefs.sheetLayout === 'spread' ? 'Folha dupla' : 'Folha única';
  }

  syncHeaderThemeButton(prefs.theme);
}

export function initSettingsPage(): void {
  let current: ReadingPreferences;
  try {
    current = parseReadingPreferences(
      localStorage.getItem(PREFERENCES_STORAGE_KEY),
    );
  } catch {
    current = { ...DEFAULT_PREFERENCES };
  }

  const domTheme = document.documentElement.dataset.theme;
  if (domTheme === 'light' || domTheme === 'sepia' || domTheme === 'dark') {
    current.theme = domTheme;
  }

  applyPreferencesToDocument(current);
  syncControls(current);

  document
    .querySelectorAll<HTMLButtonElement>('[data-pref-group]')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const group = button.dataset.prefGroup;
        const value = button.dataset.prefValue;
        if (!group || !value) return;

        if (
          group === 'theme' &&
          (value === 'light' || value === 'sepia' || value === 'dark')
        ) {
          current.theme = value;
        } else if (
          group === 'sheetLayout' &&
          (value === 'spread' || value === 'single')
        ) {
          current.sheetLayout = value;
        } else if (
          group === 'fontSize' &&
          (value === 'sm' || value === 'md' || value === 'lg')
        ) {
          current.fontSize = value;
        } else if (
          group === 'scriptureFont' &&
          (value === 'serif' || value === 'sans')
        ) {
          current.scriptureFont = value;
        }

        applyPreferencesToDocument(current);
        savePreferences(current);
        syncControls(current);
      });
    });

  document
    .querySelectorAll<HTMLInputElement>('[data-pref-toggle]')
    .forEach((checkbox) => {
      checkbox.addEventListener('change', () => {
        const key = checkbox.dataset.prefToggle;
        if (key === 'highlightTerms') {
          current.highlightTerms = checkbox.checked;
        } else if (key === 'showTransliteration') {
          current.showTransliteration = checkbox.checked;
        } else if (key === 'highlightTraditionalShifts') {
          current.highlightTraditionalShifts = checkbox.checked;
        }

        applyPreferencesToDocument(current);
        savePreferences(current);
        syncControls(current);
      });
    });

  document
    .querySelector<HTMLButtonElement>('[data-test-page-turn]')
    ?.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('codice:test-page-turn'));
    });

  document
    .querySelector<HTMLButtonElement>('[data-reset-prefs]')
    ?.addEventListener('click', () => {
      current = { ...DEFAULT_PREFERENCES };
      applyPreferencesToDocument(current);
      savePreferences(current);
      syncControls(current);
    });
}

if (typeof document !== 'undefined') {
  initSettingsPage();
}
