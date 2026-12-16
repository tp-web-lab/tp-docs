import { capitals } from './eu-capitals.js';

export function setupEuropeMap(page) {
  const members = new Set(Object.keys(capitals));
  page.addEventListener('tp-map-features-load', ({ target: map }) => {
    const card = map.closest('.eu-map');
    if (!card) return;
    const output = card.querySelector('output');
    const solution = card.querySelector('details');
    const lang = document.documentElement.lang || 'en';
    const names = new Intl.DisplayNames([lang, 'en'], { type: 'region' });
    const country = id => names.of(id);
    const collator = new Intl.Collator(lang);
    const ids = [...members].sort((a, b) => collator.compare(country(a), country(b)));
    map.querySelector(':scope > dl')?.remove();
    const locations = document.createElement('dl');
    const legend = solution.querySelector('.eu-countries');
    legend.replaceChildren();
    for (const [index, id] of ids.entries()) {
      const { names, lat, lon, color } = capitals[id];
      const label = `${country(id)} — ${names[lang] ?? names.en}`;
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = `${lat}, ${lon}`;
      locations.append(dt, dd);

      const button = document.createElement('tp-button');
      button.setAttribute('size', 's');
      button.setAttribute('outlined', '');
      button.style.setProperty('--country-color', `var(--eu-color-${color})`);
      button.textContent = label;
      button.addEventListener('click', () => {
        map.openMarker(index);
        map.scrollIntoView({ block: 'nearest' });
      });
      legend.append(button);
    }
    const title = card.querySelector('strong').textContent;
    map.setAttribute('aria-label', title);
    map.querySelector('.tp-map-viewport').setAttribute('aria-label', title);
    function toggleSolution() {
      map.selectable = !solution.open;
      if (solution.open) map.append(locations);
      else locations.remove();
    }
    solution.ontoggle = toggleSolution;
    toggleSolution();
    for (const path of map.querySelectorAll('[data-feature-id]')) {
      const id = path.dataset.featureId;
      path.setAttribute('aria-label', country(id));
      path.classList.toggle('eu-member', members.has(id));
      if (members.has(id)) path.style.setProperty('--country-color', `var(--eu-color-${capitals[id].color})`);
    }
    output.textContent = '0 / 27';
  });
  page.addEventListener('tp-map-feature-select', ({ target: map, detail }) => {
    const card = map.closest('.eu-map');
    if (!card) return;
    const selected = map.selectedFeatures;
    const count = selected.filter(id => members.has(id)).length;
    const errors = selected.length - count;
    const name = map.querySelector(`[data-feature-id="${CSS.escape(detail.id)}"]`).getAttribute('aria-label');
    const mark = !detail.selected ? '' : members.has(detail.id) ? '✓' : '✗';
    const score = errors ? `${count} / 27   (✗ ${errors})` : `${count} / 27`;
    card.querySelector('output').textContent = selected.length ? `${score}   ${mark} ${name}` : '0 / 27';
  });
}
