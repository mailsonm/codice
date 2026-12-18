async function copyPlainText(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea fallback.
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', 'true');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(textarea);
  return ok;
}

export function initPassageReader(): void {
  const compareToggle = document.querySelector<HTMLButtonElement>('[data-compare-toggle]');
  const comparePanel = document.querySelector<HTMLElement>('[data-compare-panel]');
  const directPanel = document.querySelector<HTMLElement>('[data-direct-panel]');

  if (compareToggle && comparePanel) {
    compareToggle.addEventListener('click', () => {
      const nextPressed = compareToggle.getAttribute('aria-pressed') !== 'true';
      compareToggle.setAttribute('aria-pressed', String(nextPressed));
      comparePanel.hidden = !nextPressed;
      if (directPanel) {
        directPanel.hidden = nextPressed;
      }
    });
  }

  const copyBtn = document.querySelector<HTMLButtonElement>('[data-copy-comparison]');
  if (copyBtn) {
    const defaultLabel = copyBtn.textContent ?? 'Copiar comparativo';
    copyBtn.addEventListener('click', async () => {
      const shareText = copyBtn.getAttribute('data-share-text') ?? '';
      if (!shareText) return;
      const copied = await copyPlainText(shareText);
      copyBtn.textContent = copied ? 'Comparativo copiado!' : 'Falha ao copiar';
      window.setTimeout(() => {
        copyBtn.textContent = defaultLabel;
      }, 2200);
    });
  }

  const triggers = document.querySelectorAll<HTMLButtonElement>('[data-key-term-trigger]');
  triggers.forEach((trigger) => {
    const termId = trigger.getAttribute('data-key-term-trigger');
    if (!termId) return;
    const dialog = document.querySelector<HTMLDialogElement>(
      `dialog[data-term-dialog="${CSS.escape(termId)}"]`,
    );
    if (!dialog) return;

    trigger.addEventListener('click', () => {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', 'true');
      }
    });
  });

  const dialogs = document.querySelectorAll<HTMLDialogElement>('dialog[data-term-dialog]');
  dialogs.forEach((dialog) => {
    const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-dialog-close]');
    closeBtn?.addEventListener('click', () => {
      dialog.close();
    });

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });
}

if (typeof document !== 'undefined') {
  initPassageReader();
}
