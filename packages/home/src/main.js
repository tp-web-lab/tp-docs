import { setupEuropeMap } from './eu-map.js';
import { linkDocumentationSites } from '../../../shared/navigation.js';

const page = document.querySelector('tp-markup-single-page');
const params = new URLSearchParams(location.search);
const intro = params.get('intro');
if (intro === 'classic') {
  page.setAttribute('src', './docs/cover.md');
} else if (intro === 'compare') {
  setupIntroduction('compare');
  let selectedTab;
  page.addEventListener('tp-tabs-select', ({ target, detail }) => {
    if (target.matches('tp-tabs[data-converter-formats]')) selectedTab = detail.selected;
  });
  page.addEventListener('tp-markup-converter-change', ({ target }) => {
    if (selectedTab !== undefined) target.querySelector('tp-tabs[data-converter-formats]')?.select(selectedTab);
  });
  const examples = new Map();
  // Each converter tab renders the document in its own iframe.
  page.addEventListener('load', ({ target }) => {
    if (!(target instanceof HTMLIFrameElement) || !target.matches('tp-markup-converter iframe[srcdoc]')) return;
    const preview = target.contentDocument;
    if (preview?.URL !== 'about:srcdoc') return;
    const style = preview.createElement('link');
    style.rel = 'stylesheet';
    style.href = document.getElementById('intro-style').href;
    preview.head.append(style);
    preview.querySelector('base')?.setAttribute('target', '_top');

    // A renderer can finish after the iframe's load event.
    function preparePreview() {
      const article = preview.querySelector('.tp-intro');
      if (!article) return;
      observer.disconnect();
      linkDocumentationSites(article);
      preview.documentElement.lang = page.documentLanguage || 'en';
      const format = target.closest('[data-converter-format]')?.dataset.converterFormat;
      if (!format) return;
      const converter = target.closest('tp-markup-converter');
      trackExamples(article, number => examples.set(format, number), async () => {
        const template = preview.createElement('template');
        const moduleUrl = new URL('./@tp/tp-components/utilities/markup-includes.js', document.baseURI);
        const { expandMarkupIncludes } = await import(/* @vite-ignore */ moduleUrl.href);
        template.innerHTML = await expandMarkupIncludes(await converter.getMarkup('html'), 'html', preview.baseURI);
        return template.content;
      });
      const card = article.querySelector('tp-flip-card.intro-lab');
      if (card && examples.has(format)) {
        preview.defaultView.customElements.whenDefined('tp-flip-card').then(() => {
          if (card.isConnected) card.showFace(examples.get(format));
        });
      }
    }
    const observer = new MutationObserver(preparePreview);
    observer.observe(preview.body, { childList: true, subtree: true });
    preparePreview();
  }, true);
} else {
  setupIntroduction('intro');
}

// Keep an inert copy of the authored examples, never a clone of a running editor.
function trackExamples(root, remember, readSource) {
  const cards = new WeakMap();
  root.addEventListener('tp-flip-card-change', ({ target: card }) => {
    if (!card.matches('tp-flip-card.intro-lab')) return;
    const active = card.querySelector('.tp-flip-card-face[aria-hidden="false"]');
    if (!active) return;
    const number = Number(active.dataset.side);
    remember(number);

    const state = cards.get(card) ?? { current: 1 };
    const previous = state.current;
    state.current = number;
    cards.set(card, state);
    const face = card.querySelector(`.tp-flip-card-face[data-side="${previous}"]`);
    if (!face || face === active) return;
    face.scrollTop = 0;
    for (const details of face.querySelectorAll('details[open]')) details.open = false;

    state.source ??= readSource(card);
    state.source.then(source => {
      if (!face.isConnected || face.getAttribute('aria-hidden') !== 'true') return;
      const item = source.querySelectorAll('tp-flip-card.intro-lab > ol > li')[previous - 1];
      if (!item) return;
      const fresh = item.cloneNode(true);
      face.replaceChildren(...fresh.childNodes);
      linkDocumentationSites(face);
    }).catch(error => {
      state.source = undefined;
      console.warn('Unable to restore the introduction example.', error);
    });
  });
}

async function introductionSource(card) {
  const source = card.closest('[data-tp-markdown-source]').dataset.tpMarkdownSource;
  const moduleUrl = new URL('./@tp/tp-components/components/markdown/markdown.js', document.baseURI);
  const [{ renderMarkdownFragment }, response] = await Promise.all([
    import(/* @vite-ignore */ moduleUrl.href),
    fetch(source),
  ]);
  if (!response.ok) throw new Error(`Cannot read ${source}`);
  return renderMarkdownFragment(await response.text(), source);
}

function setupIntroduction(name) {
  const languages = __INTRO_LANGUAGES__;
  const requested = params.get('lang')?.toLowerCase();
  const code = requested === 'bzh' ? 'br' : requested;
  const collator = new Intl.Collator('en', { sensitivity: 'base' });
  const translations = Object.keys(languages).filter(lang => lang !== 'en')
    .sort((a, b) => collator.compare(languages[a], languages[b]));
  const directory = translations.includes(code) ? `${code}/` : '';
  page.setAttribute('src', `./docs/${directory}${name}.md`);
  page.setAttribute('langs', ['en', ...translations].join(','));

  // Use endonyms rather than country flags (e.g. br is Breton, not Brazil).
  function configureLanguageMenu() {
    const menu = page.querySelector('tp-lang');
    if (!menu) return;
    toolbarObserver.disconnect();
    function labelLanguages() {
      const trigger = menu.querySelector(':scope > tp-icon-button');
      trigger?.setAttribute('library', 'tp');
      trigger?.setAttribute('name', 'language');
      for (const item of menu.querySelectorAll('[data-lang]')) {
        const lang = item.dataset.lang;
        const label = item.querySelector(':scope > span');
        if (label && languages[lang]) {
          label.lang = lang;
          label.textContent = languages[lang];
        }
      }
    }
    new MutationObserver(labelLanguages).observe(menu, { attributes: true, attributeFilter: ['langs'] });
    menu.addEventListener('tp-lang-change', labelLanguages);
    labelLanguages();
  }
  const toolbarObserver = new MutationObserver(configureLanguageMenu);
  toolbarObserver.observe(page, { childList: true });
  configureLanguageMenu();

  page.addEventListener('tp-lang-change', ({ detail }) => {
    const url = new URL(location.href);
    if (detail.lang === 'en') url.searchParams.delete('lang');
    else url.searchParams.set('lang', detail.lang);
    history.replaceState(history.state, '', url);
  });

  // Every translation uses the same ordered examples. Rendering replaces the card.
  let example = 1;
  if (name === 'intro') trackExamples(page, number => { example = number; }, introductionSource);

  function prepareIntroduction() {
    document.documentElement.lang = page.documentLanguage || (translations.includes(code) ? code : 'en');
    if (example > 1) page.querySelector('tp-flip-card.intro-lab')?.showFace(example);
  }
  page.addEventListener('tp-markup-single-page-rendered', prepareIntroduction);
  if (page.hasAttribute('data-tp-markup-single-page-rendered')) prepareIntroduction();
}

// Keep EU membership and scoring in this exercise, independent of the map component.
setupEuropeMap(page);
