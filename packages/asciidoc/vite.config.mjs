import { defineConfig, mergeConfig } from 'vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import { docsConfig } from '../../shared/vite.config.mjs';

const config = docsConfig('asciidoc');
export default defineConfig(env => mergeConfig(config(env), {
  // Resolve the examples locally until the package is published on the CDN.
  resolve: {
    alias: {
      'https://cdn.jsdelivr.net/npm/@tp/tp-asciidoc@1.0.0/+esm': '@tp/tp-asciidoc',
      'https://cdn.jsdelivr.net/npm/highlight.js@11.11.1/lib/common.js/+esm': 'highlight.js/lib/common',
    },
  },
  build: {
    rolldownOptions: {
      input: ['index.html', 'src/api-adocviewer.js', 'usage/parse-convert.html', 'usage/string.html', 'usage/textarea.html', 'usage/fetch.html', 'usage/load-and-convert.html', 'usage/adocviewer.html', 'usage/direct-adocviewer.html'],
      output: {
        entryFileNames: chunk => chunk.name === 'api-adocviewer' ? 'src/api-adocviewer.js' : 'assets/[name]-[hash].js',
      },
    },
  },
  // Include the original HTML in the guide, before Vite bundles each demo.
  plugins: env.isPreview ? [] : [viteStaticCopy({ targets: [{
    src: 'usage/*.html',
    dest: 'docs',
    rename: name => name + '.html.txt',
  }, {
    // The editor treats HTML documents served under a .txt name as fallback pages.
    src: 'usage/*.html',
    dest: 'docs',
  }] })],
}));
