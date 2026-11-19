/* Schrift, Seitenfolge und Bildquelle werden von der aktiven Leseprobenvariante geliefert. */
window.FLWReader = (() => {
  'use strict';

  function render(pages) {
    const pageList = document.getElementById('samplePages');
    const index = document.querySelector('#leseprobe-index .reader-index-pages');
    const template = document.getElementById('reader-page-template');
    pageList.closest('.reader-layout').hidden = false;
    pages.forEach((original, offset) => {
      const number = offset + 1;
      const id = 'vorschauseite-' + number;
      const label = 'Vorschauseite ' + number + ' von ' + pages.length;
      const jump = document.createElement('a');
      jump.href = '#' + id;
      jump.textContent = number;
      jump.setAttribute('aria-label', label);
      const item = document.createElement('li');
      item.append(jump);
      index.append(item);

      const figure = template.content.firstElementChild.cloneNode(true);
      figure.id = id;
      figure.querySelector('.reader-page-label').textContent = label;
      const open = figure.querySelector('.reader-open');
      open.setAttribute('href', original);
      open.setAttribute('aria-label', label + ' vergrößern');
      const image = figure.querySelector('.sample-page-image');
      const pagePath = original.slice('../assets/samples/'.length);
      const fitted = 'bilder/' + pagePath;
      // Gleiche Geometrie wie .sample-shell, .reader-layout und der Innenrand der Seite.
      image.sizes = [
        '(max-width: 34rem) calc(100vw - 2.8rem - 2px)',
        '(max-width: 50rem) min(43rem, calc(96vw - 2.5rem - 2px))',
        'min(43rem, calc(92vw - 14.5rem - 2px))'
      ].join(', ');
      image.srcset = [
        'bilder/384/' + pagePath + ' 384w',
        'bilder/704/' + pagePath + ' 704w',
        fitted + ' 1080w',
        'bilder/1600/' + pagePath + ' 1600w'
      ].join(', ');
      image.alt = 'Leseprobe Seite ' + number;
      image.loading = offset === 0 ? 'eager' : 'lazy';
      if (offset === 0) image.fetchPriority = 'high';
      image.src = fitted;
      pageList.append(figure);
    });
    const dialog = document.querySelector('.reader-dialog');
    if (typeof dialog.showModal === 'function') bindDialog(pageList, dialog);
  }

  function bindDialog(pageList, dialog) {
    const title = dialog.querySelector('.reader-dialog-title');
    const viewport = dialog.querySelector('.reader-dialog-viewport');
    const picture = viewport.querySelector('img');
    const file = dialog.querySelector('.reader-file');
    const size = dialog.querySelector('.reader-size');
    const close = dialog.querySelector('.reader-close');
    let trigger;

    function setDetail(large) {
      viewport.classList.toggle('reader-detail', large);
      size.textContent = large ? 'Bild einpassen' : 'Vergrößern';
      if (large && picture.src !== file.href) picture.src = file.href;
      viewport.scrollTo(0, 0);
    }

    pageList.addEventListener('click', event => {
      const link = event.target.closest('.reader-open');
      if (!link || event.ctrlKey || event.shiftKey || event.altKey || event.metaKey || event.button !== 0) return;
      event.preventDefault();
      trigger = link;
      const figure = link.closest('figure');
      title.textContent = figure.querySelector('.reader-page-label').textContent;
      const thumbnail = figure.querySelector('img');
      picture.src = thumbnail.currentSrc || thumbnail.src;
      picture.alt = thumbnail.alt;
      file.href = link.href;
      dialog.showModal();
      document.documentElement.classList.add('reader-modal-open');
      setDetail(false);
      close.focus();
    });
    close.addEventListener('click', () => dialog.close());
    size.addEventListener('click', () => setDetail(!viewport.classList.contains('reader-detail')));
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const controls = Array.from(dialog.querySelectorAll('button, a[href], [tabindex="0"]'));
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    });
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('reader-modal-open');
      picture.removeAttribute('src');
      trigger?.focus({ preventScroll: true });
    });
  }

  return { render };
})();
