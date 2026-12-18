import { readdirSync } from 'node:fs';
import { mergeConfig } from 'vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import { docsConfig } from '../../shared/vite.config.mjs';

const config = docsConfig('restructuredtext');
const demos = readdirSync(new URL('./usage/', import.meta.url)).filter(file => file.endsWith('.html'));
export default env => mergeConfig(config(env), {
  resolve: {
    alias: {
      'https://tp-web-lab.github.io/tp-docs/restructuredtext/usage/library.js': '@tp/tp-restructuredtext',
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
