import { mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';

const directory = new URL('./', import.meta.url);
const docs = new URL('../public/docs/', directory);

// Translate the introduction and its Markdown fragments. Keep all component options and links in one place.
const slots = {
  ecosystem: /^:tp-icon:.*?} (TP Web Ecosystem)$/m,
  title: /^# (.+)$/m,
  description: /^:tp-icon:.*?} (is a collection .+)$/m,
  experiment: /^# (Experiment to understand)$/m,
  browser: /^(Everything runs .+)$/m,
  explore: /^:tp-button:(Explore .+?)\{/m,
  challenge: /^\*\*(Can you make this triangle bigger\?)\*\*$/m,
  instructions: /^(Slide .+)$/m,
  triangle: /^(Triangle with .+)$/m,
  area: /:tp-badge:([^{}]+)\{/,
  why: /<summary>(Why does the area stay the same\?)<\/summary>/,
  explanation: /^(The triangle .+)$/m,
  musicTitle: /^\*\*(Do you know “Frère Jacques”\?)\*\*$/m,
  music: /^(Listen to the tune, .+)$/m,
  solution: /<summary>(Solution)<\/summary>/g,
  polygon: /^\*\*(Can you draw .+)\*\*$/m,
  magnifier: /^\*\*(Where should you place .+)\*\*$/m,
  french: /^\*\*(Do you understand French\?)\*\*$/m,
  typescript: /^\*\*(Do you code in TypeScript\?)\*\*$/m,
  findEurope: /^\*\*(Can you find the 27 .+)\*\*$/m,
  europe: /^\*\*(Do you know the European Union\?)\*\*$/m,
  sortCountries: /^(Write an SQL query .+)$/m,
  defineFunction: /^  (Define the function)$/m,
  write: /^## (.+) \{#markup-languages\}/m,
  compare: /^:tp-button:(Compare .+?)\{/m,
  wysiwyg: /^\*\*(or if you prefer a WYSIWYG editor)\*\*$/m,
  openEditor: /^:tp-button:(Open the editor)\{/m,
  program: /^## (.+) \{#programming-languages\}/m,
  examples: /^:tp-button:(Try [^{]+)\{/m,
  books: /^:tp-button:(Browse [^{]+)\{/m,
  docs: /^:tp-button:(Read [^{]+)\{/m,
  classic: /^\[(Classic introduction)\]/m,
};

function comparison(template, code, messages) {
  const { compare, compareBack, comparePreview, compareCode, direction } = messages;
  const label = compareCode?.match(/\*\*(.+?)\*\*/)?.[1];
  if (!compareBack || !comparePreview?.includes('{formats}') || !compareCode?.includes('{code}') || !label) {
    throw new Error(`Incomplete comparison translation for ${code}`);
  }
  const rtl = direction === 'rtl';
  const formats = 'Markdown, HTML, AsciiDoc, LaTeX, reStructuredText';
  const list = rtl ? `<bdi dir="ltr">(${formats})</bdi>` : `(${formats})`;
  const icon = `:tp-icon-button:{name="code" label="${label}" size="s" inert}`;
  const back = `[${rtl ? '→' : '←'} ${compareBack}](../../?lang=${code}){data-doc-site="home" data-doc-path="?lang=${code}"}`;
  const instructions = [
    back,
    `# ${compare}`,
    comparePreview.replace('{formats}', list),
    compareCode.replace('{code}', icon),
  ].join('\n\n');
  // Keep the converter outside the RTL section so code stays left-to-right.
  const body = rtl ? `::: section {dir="rtl"}\n${instructions}\n:::` : instructions;
  const converter = template.indexOf('::: tp-markup-converter');
  if (converter < 0) throw new Error('Missing converter in compare.md');
  return `${body}\n\n${template.slice(converter)}`;
}

function writePage(path, content) {
  const target = new URL(path, docs);
  mkdirSync(new URL('.', target), { recursive: true });
  if (!existsSync(target) || readFileSync(target, 'utf8') !== content) writeFileSync(target, content);
}

export function generateIntroductions() {
  const compareTemplate = readFileSync(new URL('compare.md', docs), 'utf8');
  const template = readFileSync(new URL('intro.md', docs), 'utf8');
  const pages = new Map([['intro.md', template]]);
  for (const [, path] of template.matchAll(/^ +::include\{\.\/(examples\/[\w-]+\.md)\}$/gm)) {
    pages.set(path, readFileSync(new URL(path, docs), 'utf8'));
  }
  const languages = { en: 'English' };
  for (const file of readdirSync(directory).filter(name => /^[a-z]{2,3}\.json$/.test(name))) {
    const code = file.split('.')[0];
    const messages = JSON.parse(readFileSync(new URL(file, directory), 'utf8'));
    languages[code] = messages.language;
    const missing = new Set(Object.keys(slots));
    for (const [path, original] of pages) {
      let markdown = original;
      for (const [key, pattern] of Object.entries(slots)) {
        if (original.search(pattern) === -1) continue;
        if (!messages[key]?.trim()) throw new Error(`Missing translation for ${file}: ${key}`);
        missing.delete(key);
        const text = messages[key]
          .replace('{play}', ':tp-icon-button:{name="play" label="Run" size="s" inert}')
          .replace('{run}', '<kbd>Shift</kbd>+<kbd>Enter</kbd>');
        markdown = markdown.replace(pattern, (match, slot) => match.replace(slot, () => text));
      }
      // Included Markdown inherits the URL of the containing introduction.
      markdown = markdown.replace('src="./frere-jacques.mid"', 'src="../frere-jacques.mid"')
        .replace('src="./capitals.json"', 'src="../capitals.json"')
        .replaceAll('href="../', 'href="../../').replaceAll('](../', '](../../')
        .replaceAll('?intro=compare"', `?intro=compare&lang=${code}"`)
        .replace('(./shuffle.test.ts)', '(../shuffle.test.ts)');
      if (messages.direction === 'rtl') {
        markdown = markdown.replace('{.tp-intro}', '{.tp-intro dir="rtl"}')
          .replace('6 × 4 ÷ 2 = 12', '<bdi dir="ltr">$&</bdi>');
      }
      writePage(`${code}/${path}`, markdown);
    }
    if (missing.size) throw new Error(`Missing Markdown slots: ${[...missing].join(', ')}`);
    writePage(`${code}/compare.md`, comparison(compareTemplate, code, messages));
  }
  return languages;
}
