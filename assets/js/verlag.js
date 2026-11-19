/* Native disclosure and direct image links also work without JavaScript. */
(() => {
  const toggle = document.querySelector('.mast-toggle');
  const header = document.querySelector('.masthead');
  const compact = matchMedia('(max-width:820px)');
  function menuOpen() {
    return toggle?.getAttribute('aria-expanded') === 'true';
  }
  function closeMenu(restoreFocus) {
    if (!menuOpen()) return;
    toggle.setAttribute('aria-expanded','false');
    if (restoreFocus) toggle.focus();
  }
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', String(!menuOpen())));
    compact.addEventListener('change', () => closeMenu(false));
  }
  document.addEventListener('click', event => {
    if (!menuOpen()) return;
    if (!header.contains(event.target) || event.target.closest('a')) closeMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (menuOpen() && !header.contains(event.target)) closeMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuOpen()) closeMenu(true);
  });
  const current = new URL(location.href);
  document.querySelectorAll('.mast-navigation a').forEach(link => {
    const target = new URL(link.href);
    if (target.origin === current.origin && target.pathname === current.pathname && !target.hash) link.setAttribute('aria-current','page');
  });
  const index = document.querySelector('.reading-index');
  if (index) {
    const narrow = matchMedia('(max-width:820px)');
    index.open = !narrow.matches;
    narrow.addEventListener('change', () => { index.open = !narrow.matches; });
  }
  if (!document.querySelector('[data-zoom]') || !window.HTMLDialogElement) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'art-dialog';
  dialog.setAttribute('aria-labelledby','verlag-zoom-title');
  dialog.innerHTML = '<div class="art-bar"><strong id="verlag-zoom-title"></strong><button class="art-size" type="button" aria-pressed="false">Vergrößern</button><a class="art-original">Bilddatei öffnen</a><button class="art-close" type="button" autofocus>Schließen</button></div><div class="art-viewport" tabindex="0" role="region" aria-label="Bildansicht"><img alt=""></div>';
  document.body.append(dialog);
  const title = dialog.querySelector('strong');
  const original = dialog.querySelector('a');
  const image = dialog.querySelector('img');
  const close = dialog.querySelector('.art-close');
  const size = dialog.querySelector('.art-size');
  const viewport = dialog.querySelector('.art-viewport');
  let opener;
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-zoom]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    opener = link;
    title.textContent = link.dataset.zoom;
    original.href = link.href;
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    viewport.classList.remove('art-detail');
    size.setAttribute('aria-pressed','false');
    size.textContent = 'Vergrößern';
    dialog.showModal();
    viewport.scrollTo(0,0);
    close.focus();
  });
  close.addEventListener('click', () => dialog.close());
  size.addEventListener('click', () => {
    const enlarged = viewport.classList.toggle('art-detail');
    size.setAttribute('aria-pressed', String(enlarged));
    size.textContent = enlarged ? 'Bild einpassen' : 'Vergrößern';
    viewport.scrollTo(0,0);
  });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    if (event.shiftKey && document.activeElement === size) {
      event.preventDefault();
      viewport.focus();
    } else if (!event.shiftKey && document.activeElement === viewport) {
      event.preventDefault();
      size.focus();
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    opener?.focus({preventScroll:true});
  });
})();
