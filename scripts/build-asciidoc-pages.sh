#!/usr/bin/env bash
# Build into a fresh directory. Leave the other sites in the Pages artifact intact.
set -euo pipefail
cd "$(dirname "$0")/.."
site=$(cd "${1:?Pass an existing staging directory}" && pwd)
package=${2:-asciidoc}
case "$package" in
  asciidoc|restructuredtext) ;;
  *) echo "Unsupported guide: $package" >&2; exit 1 ;;
esac
out="$site/$package"
mkdir "$out"
pnpm exec typedoc --options "config/api/$package.json" --treatWarningsAsErrors
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
pnpm --dir "packages/$package" exec vite build --outDir "$stage"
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
package = site.name
rst = package == 'restructuredtext'
ext = 'rst' if rst else 'adoc'
prefix = f'/tp-docs/{package}/'
required = ['index.html', f'docs/sidebar.{ext}', 'api/index.html', 'api/modules.html',
            '@tp/tp-components/tp-loader.js', f'@tp/tp-components/components/{package}-multi-pages/{package}-multi-pages.js']
if rst:
    if not any("class Lorem(Directive)" in f.read_text() for f in (site / "@tp/tp-components/chunks").glob("restructuredtext*.js")):
        sys.exit("The component runtime is missing the lorem directive")
    required += ['api/classes/TpRestructuredTextParser.html', 'usage/library.js', 'usage/list.rst']
else:
    required += ['api/classes/TpAdocViewer.html', 'src/api-adocviewer.js', 'docs/usage-examples/list.adoc']
sidebar = (site / f'docs/sidebar.{ext}').read_text()
pattern = r'<([^>]+\.rst)>' if rst else r'xref:([^\[]+)\['
required += ['docs/' + name for name in re.findall(pattern, sidebar)]
for page in (Path('packages') / package / 'usage').glob('*.html'):
    required.extend(['usage/' + page.name, 'docs/usage/' + page.name + '.txt'])
for path in (site / 'docs').rglob('*.' + ext):
    text = path.read_text()
    updated = re.sub(r'(?<![\w/])/docs/(adaptation-assets|cheatsheet-examples)/',
                     prefix + r'docs/\1/', text)
    if updated != text:
        path.write_text(updated)
    required.extend(re.findall(re.escape(prefix) + r'(docs/[\w./-]+)', updated))
    if rst and path.parent == site / 'docs':
        # The RST viewer and code editor resolve src relative to the chapter.
        # A literal directive in a syntax table does not load its placeholder URL.
        markup = re.sub(r'^([ ]*)(?:\* - )?\.\. code-block::[^\n]*\n(?:\1 +[^\n]*\n|\n)*', '', updated, flags=re.M)
        for src in re.findall(r'^ *\.\. tp-(?:restructuredtext-viewer|code-editor)::\n(?: +:.*\n)*? +:src: (\S+)', markup, re.M):
            required.append('docs/' + src)
for name in required:
    if not (site / name).is_file() or not (site / name).stat().st_size:
        sys.exit(f'Missing publication file: {name}')
for page in site.rglob('*.html'):
    for url in re.findall(r'(?:href|src)="(\.\.?/[^"#?]+)', page.read_text()):
        if not (page.parent / url).exists():
            sys.exit(f'Missing local target in {page}: {url}')
PY

git -C "../tp-$package" rev-parse HEAD > "$out/revision.txt"
touch "$site/.nojekyll"
