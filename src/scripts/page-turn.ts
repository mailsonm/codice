(function initCodexPageTurn() {
  const sheet = document.querySelector<HTMLElement>('.codex-sheet');
  const turningLeaf = document.getElementById('turning-leaf');
  const leafShadow = document.getElementById('leaf-cast-shadow');
  if (!sheet || !turningLeaf || !leafShadow) return;

  const prefersReducedMotion = () =>
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isSpreadDesktop = () =>
    document.documentElement.dataset.layout !== 'single' &&
    window.matchMedia &&
    window.matchMedia('(min-width: 56rem)').matches;

  const resetLeaf = () => {
    turningLeaf.hidden = true;
    leafShadow.hidden = true;
    turningLeaf.classList.remove('leaf-turn-next', 'leaf-turn-prev');
    leafShadow.classList.remove('leaf-shadow-next', 'leaf-shadow-prev');
    sheet.classList.remove('sheet-slide-next', 'sheet-slide-prev');
    turningLeaf.style.left = '';
    turningLeaf.style.right = '';
  };

  const playTurn = (direction: 'next' | 'prev', onComplete?: () => void) => {
    resetLeaf();

    if (isSpreadDesktop()) {
      if (direction === 'prev') {
        turningLeaf.style.left = '0';
        turningLeaf.style.right = '';
      } else {
        turningLeaf.style.left = '50%';
        turningLeaf.style.right = '';
      }
      turningLeaf.hidden = false;
      leafShadow.hidden = false;
      void turningLeaf.offsetWidth;
      turningLeaf.classList.add(
        direction === 'prev' ? 'leaf-turn-prev' : 'leaf-turn-next',
      );
      leafShadow.classList.add(
        direction === 'prev' ? 'leaf-shadow-prev' : 'leaf-shadow-next',
      );

      window.setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          resetLeaf();
        }
      }, 320);
    } else {
      sheet.classList.add(
        direction === 'prev' ? 'sheet-slide-prev' : 'sheet-slide-next',
      );
      window.setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          resetLeaf();
        }
      }, 210);
    }
  };

  window.addEventListener('pageshow', resetLeaf);

  window.addEventListener('codice:test-page-turn', () => {
    if (prefersReducedMotion()) return;
    playTurn('next');
  });

  let navigating = false;

  document.addEventListener('click', (event) => {
    if (navigating || prefersReducedMotion()) return;
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = event.target;
    if (!(target instanceof Element)) return;

    const link = target.closest('a[href]');
    if (!(link instanceof HTMLAnchorElement)) return;
    if (!link.closest('.codex-book, .site-header')) return;
    if (link.target === '_blank' || link.hasAttribute('download')) return;

    const hrefAttr = link.getAttribute('href') ?? '';
    if (!hrefAttr || hrefAttr.startsWith('#')) return;

    let url: URL;
    try {
      url = new URL(link.href, window.location.href);
    } catch {
      return;
    }

    if (url.origin !== window.location.origin) return;
    if (
      url.pathname === window.location.pathname &&
      url.search === window.location.search
    ) {
      return;
    }

    event.preventDefault();
    navigating = true;

    const isPrev =
      link.dataset.navDir === 'prev' ||
      (link.textContent ?? '').trim().startsWith('←');

    playTurn(isPrev ? 'prev' : 'next', () => {
      window.location.href = url.href;
    });
  });
})();
