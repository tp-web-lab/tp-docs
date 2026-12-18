import '../../../shared/navigation.js';

// Keep the editable examples and their results in the page's scroll area.
document.addEventListener('load', ({ target }) => {
  if (!(target instanceof HTMLIFrameElement) || !target.matches('.usage-auto-height')) return;
  const body = target.contentDocument?.body;
  if (!body) return;

  const observer = new ResizeObserver(() => {
    target.style.height = Math.ceil(body.getBoundingClientRect().height) + 'px';
  });
  observer.observe(body);
  target.contentWindow.addEventListener('pagehide', () => observer.disconnect(), { once: true });
}, true);
