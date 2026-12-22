import {
  DEFAULT_PREFERENCES,
  PREFERENCES_STORAGE_KEY,
  type ReadingPreferences,
  parseReadingPreferences,
} from '../domain/preferences.js';
import {
  applyPreferencesToDocument,
  savePreferences,
  syncHeaderThemeButton,
} from './preferences-dom.js';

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

        current = parseReadingPreferences(
          JSON.stringify({ ...current, [group]: value }),
        );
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
        if (!key) return;
        current = parseReadingPreferences(
          JSON.stringify({ ...current, [key]: checkbox.checked }),
        );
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
