import { readdirSync } from 'node:fs';
import { mergeConfig } from 'vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import { docsConfig } from '../../shared/vite.config.mjs';

import { CONVERT_PYTHON } from '../../../tp-restructuredtext/dist/python.js';

// Pages reuses a prebuilt component runtime. Keep its embedded Docutils
// program in sync with the standalone examples until it imports the parser.
const config = docsConfig('restructuredtext', {
  encoding: 'buffer',
  handler(data, path) {
    if (!/\/restructuredtext\d*\.js$/.test(path)) return data;
    const source = data.toString();
    if (source.includes('class Lorem(Directive)') || !source.includes('class RstViewerDirective')) return data;
    const program = /`\nimport html\nimport json\n[\s\S]*?tp_rst_result = json.dumps\(result_data, default=str\)\n`/;
    if (!program.test(source)) throw new Error('Review the embedded Docutils program in ' + path);
    return source.replace(program, () => JSON.stringify(CONVERT_PYTHON));
  },
});
const demos = readdirSync(new URL('./usage/', import.meta.url)).filter(file => file.endsWith('.html'));
export default env => mergeConfig(config(env), {
  // Resolve the examples locally until the package is published on the CDN.
  resolve: {
    alias: {
      'https://cdn.jsdelivr.net/npm/highlight.js@11.11.1/lib/common.js/+esm': 'highlight.js/lib/common',
      'https://cdn.jsdelivr.net/npm/@tp/tp-restructuredtext@1.0.0/+esm': '@tp/tp-restructuredtext',
    },
  },
  build: {
    rolldownOptions: {
      input: ['index.html', 'usage/library.js', ...demos.map(file => 'usage/' + file)],
      preserveEntrySignatures: 'strict',
      output: {
        entryFileNames: chunk => chunk.name === 'library' ? 'usage/library.js' : 'assets/[name]-[hash].js',
      },
    },
  },
  plugins: env.isPreview ? [] : [viteStaticCopy({ targets: [
    { src: 'usage/*.html', dest: 'docs' },
    { src: 'usage/*.html', dest: 'docs', rename: name => name + '.html.txt' },
  ] })],
});
