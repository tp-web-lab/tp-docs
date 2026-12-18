#!/usr/bin/env bash
# Build into a fresh directory. Leave the other sites in the Pages artifact intact.
set -euo pipefail
cd "$(dirname "$0")/.."
site=$(cd "${1:?Pass an existing staging directory}" && pwd)
out="$site/asciidoc"
mkdir "$out"
pnpm exec typedoc --options config/api/asciidoc.json --treatWarningsAsErrors
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
pnpm --dir packages/asciidoc exec vite build --outDir "$stage"
rsync -a --exclude='*.map' --exclude='*.d.ts' \
  --exclude='/@tp/tp-components/runtimes/' --exclude='/@tp/tp-components/api/' \
  --exclude='/@tp/tp-components/docs/' --exclude='/@tp/tp-components/demos/' \
  --exclude='/@tp/tp-components/prototypes/' --exclude='/@tp/tp-components/examples/' \
  --exclude='/@tp/tp-components/lighthouse/' --exclude='/@tp/tp-components/*.html' \
  --exclude='/@tp/tp-components/*.sqlite' --exclude='/@tp/tp-components/*.sql' "$stage/" "$out/"

# These demos run in nested frames and use paths rooted at the publication prefix.
python3 - "$out" <<'PY'
from pathlib import Path
import re, sys

site = Path(sys.argv[1])
for path in (site / 'docs').rglob('*.adoc'):
    text = path.read_text()
    updated = re.sub(r'(?<=[:"])/docs/(adaptation-assets|cheatsheet-examples)/',
                     r'/tp-docs/asciidoc/docs/\1/', text)
    if updated != text:
        path.write_text(updated)

required = ['index.html', 'docs/sidebar.adoc', 'api/index.html', 'api/modules.html',
            'api/classes/TpAdocViewer.html', 'src/api-adocviewer.js',
            '@tp/tp-components/tp-loader.js', 'docs/usage-examples/list.adoc']
required += ['docs/' + name for name in re.findall(r'xref:([^\[]+)\[', (site / 'docs/sidebar.adoc').read_text())]
for page in Path('packages/asciidoc/usage').glob('*.html'):
    required.extend(['usage/' + page.name, 'docs/usage/' + page.name + '.txt'])
for path in (site / 'docs').rglob('*.adoc'):
    required.extend(re.findall(r'/tp-docs/asciidoc/(docs/[\w./-]+)', path.read_text()))
for name in required:
    if not (site / name).is_file() or not (site / name).stat().st_size:
        sys.exit(f'Missing publication file: {name}')
for page in site.rglob('*.html'):
    for url in re.findall(r'(?:href|src)="(\.\.?/[^"#?]+)', page.read_text()):
        if not (page.parent / url).exists():
            sys.exit(f'Missing local target in {page}: {url}')
PY

git -C ../tp-asciidoc rev-parse HEAD > "$out/revision.txt"
touch "$site/.nojekyll"
