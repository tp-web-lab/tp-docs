import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
const require = createRequire(new URL('../../tp-latex/package.json', import.meta.url));
const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!doctype html><html><body></body></html>');
globalThis.window = dom.window;
globalThis.document = dom.window.document;
const { renderLatexToFragment, loadLatexListingFiles } = await import('../../tp-latex/dist/tp-latex.js');
const root = new URL('../packages/latex/public/', import.meta.url);
let count = 0, inlineExamples = 0;
for (const folder of ['docs/', 'docs/examples/']) {
 for (const file of await readdir(new URL(folder, root))) {
  if (!file.endsWith('.tex')) continue;
  const path = `${folder}${file}`;
  try {
   const source = await readFile(new URL(path, root), 'utf8');
   const listingFiles = await loadLatexListingFiles(source, file => readFile(new URL(file, new URL(path, root)), 'utf8'));
   const fragment = renderLatexToFragment(source, { listingFiles });
   assert.ok(fragment.textContent.trim(), 'Empty document');
   for (const viewer of fragment.querySelectorAll('tp-latex-viewer[src]')) {
    assert.ok(viewer.hasAttribute('lite'));
    await readFile(new URL(viewer.getAttribute('src'), new URL(folder, root)));
   }
   for (const viewer of fragment.querySelectorAll('tp-latex-viewer:not([src])')) {
    assert.ok(viewer.hasAttribute('lite'));
    const script = viewer.querySelector('script[type="tp/latex"]');
    assert.ok(script?.textContent.trim(), 'Missing inline LaTeX example');
    const result = renderLatexToFragment(script.textContent);
    assert.ok(result.childNodes.length, 'Empty inline example');
    inlineExamples++;
   }
   for (const link of fragment.querySelectorAll('a[href$=".tex"]')) {
    const href = link.getAttribute('href');
    if (!/^https?:/.test(href)) await readFile(new URL(href, new URL(folder, root)));
   }
   for (const reference of fragment.querySelectorAll('tp-ref[href]')) {
    const href = reference.getAttribute('href');
    const tag = {'^':'tp-note','@':'tp-biblio','%':'tp-glossary'}[href[0]];
    if (tag) assert.ok([...fragment.querySelectorAll(tag)].some(target => target.getAttribute('ref') === href.slice(1)), `Missing ${href}`);
   }
   count++;
  } catch (error) { throw new Error(`${path}: ${error.message}`, {cause:error}); }
 }
}
console.log(`Parsed ${count} LaTeX guide pages and examples; ${inlineExamples} inline viewer examples parsed; local viewer sources and navigation links exist.`);
