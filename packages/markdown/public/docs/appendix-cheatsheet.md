# TP Markdown cheat sheet

A compact reference for writing documents with TP Markdown: CommonMark essentials and the most useful built-in additions. The examples are written for this guide.

Each example uses an editable [tp-markdown-viewer](https://tp-web-lab.github.io/tp-components/#/components/markdown-viewer/index.md) from `@tp/tp-components` in **lite** mode. Edit the source to experiment with the result. Each viewer is an independent document: its YAML, references and numbering do not affect the others.

Start with [Syntax](base-syntax.md), consult the [built-in extension guide](extensions-built-in.md) for details, or see [Compliance](base-compliance.md) for the differences from strict CommonMark.

::: tp-toc {position=end}
:::

## CommonMark essentials

[Full documentation](base-syntax.md)

### Headings, paragraphs and line breaks

A blank line starts a paragraph. End a line with a backslash to force a line break.

::: tp-markdown-viewer {lite src="cheatsheet-examples/headings-paragraphs-and-line-breaks.md"}
:::

### Emphasis, inline code and literal characters

Use backticks for literal code and a backslash to escape punctuation.

::: tp-markdown-viewer {lite src="cheatsheet-examples/emphasis-inline-code-and-literal-characters.md"}
:::

### Links and heading anchors

TP accepts explicit heading IDs. Keep a link and its target in the same example.

::: tp-markdown-viewer {lite src="cheatsheet-examples/links-and-heading-anchors.md"}
:::

### Unordered, ordered and nested lists

Indent nested items under their parent. A numeric list can start at a number other than one.

::: tp-markdown-viewer {lite src="cheatsheet-examples/unordered-ordered-and-nested-lists.md"}
:::

### Block quotations

Prefix quoted lines with `>`. Add another `>` for a nested quotation.

::: tp-markdown-viewer {lite src="cheatsheet-examples/block-quotations.md"}
:::

### Fenced code

The fence language enables highlighting. Code inside the fence remains literal.

::: tp-markdown-viewer {lite src="cheatsheet-examples/fenced-code.md"}
:::

## Text and lists

[Full documentation](extensions-built-in.md#text-and-typography)

### Additional text formats

Mark, insertion, strikethrough, superscript and subscript.

::: tp-markdown-viewer {lite src="cheatsheet-examples/additional-text-formats.md"}
:::

### Inline spans and attributes

Attach attributes directly to a span or place them after a block.

::: tp-markdown-viewer {lite src="cheatsheet-examples/inline-spans-and-attributes.md"}
:::

### Alphabetic, Roman and choice lists

Task lists allow several choices; radio lists allow one choice per list.

::: tp-markdown-viewer {lite src="cheatsheet-examples/alphabetic-roman-and-choice-lists.md"}
:::

### Definition lists

Introduce a definition with `:` or `~`; a blank line after the term is optional.

::: tp-markdown-viewer {lite src="cheatsheet-examples/definition-lists.md"}
:::

### Line blocks

A leading pipe preserves each line and its indentation.

::: tp-markdown-viewer {lite src="cheatsheet-examples/line-blocks.md"}
:::

## Tables

[Full documentation](extensions-built-in.md#tables)

### Pipe tables and captions

Colons select left, right or centered alignment. Put the caption below the table.

::: tp-markdown-viewer {lite src="cheatsheet-examples/pipe-tables-and-captions.md"}
:::

### Merged cells

An empty adjacent cell extends the preceding cell horizontally; `^^` continues a cell from the preceding row.

::: tp-markdown-viewer {lite src="cheatsheet-examples/merged-cells.md"}
:::

### Vertical alignment

Use `[^]`, `[=]` and `[v]` for top, middle and bottom cell alignment.

::: tp-markdown-viewer {lite src="cheatsheet-examples/vertical-alignment.md"}
:::

### Column widths

Combine absolute widths and weighted flexible columns with TP table options.

::: tp-markdown-viewer {lite src="cheatsheet-examples/column-widths.md"}
:::

## Notes and references

[Full documentation](extensions-built-in.md#references)

### Footnotes

Define the note and choose where the notes list appears.

::: tp-markdown-viewer {lite src="cheatsheet-examples/footnotes.md"}
:::

### Bibliography

Use `@` to cite and define a bibliographic entry.

::: tp-markdown-viewer {lite src="cheatsheet-examples/bibliography.md"}
:::

### Glossary

Use `%` to reference and define a glossary entry.

::: tp-markdown-viewer {lite src="cheatsheet-examples/glossary.md"}
:::

## Sections and document settings

[Full documentation](extensions-built-in.md#sections-and-headings)

### Table of contents

The contents list follows the headings in this example.

::: tp-markdown-viewer {lite src="cheatsheet-examples/table-of-contents.md"}
:::

### Section numbering

Enable numbering in YAML; `{-}` or `{.unnumbered}` excludes a heading.

::: tp-markdown-viewer {lite src="cheatsheet-examples/section-numbering.md"}
:::

### Metadata and expressions

YAML belongs at the start of the document. Insert its values with double braces.

::: tp-markdown-viewer {lite src="cheatsheet-examples/metadata-and-expressions.md"}
:::

## Code and mathematics

[Full documentation](extensions-built-in.md#code-math-and-previews)

### Code theme and local override

Choose the default theme in YAML and override it on a fence when needed.

::: tp-markdown-viewer {lite src="cheatsheet-examples/code-theme-and-local-override.md"}
:::

### Numbered code

`numbers=left` and `firstnumber` display code in a read-only code editor.

::: tp-markdown-viewer {lite src="cheatsheet-examples/numbered-code.md"}
:::

### LaTeX mathematics

Use an inline role inside a sentence and a fence for a displayed formula. MathJax loads when mathematics is used.

::: tp-markdown-viewer {lite src="cheatsheet-examples/latex-mathematics.md"}
:::

### AsciiMath and the document default

`math: asciimath` sets the generic math notation; an explicit local syntax still takes precedence.

::: tp-markdown-viewer {lite src="cheatsheet-examples/asciimath-and-the-document-default.md"}
:::

## Images, elements and layout

[Full documentation](extensions-built-in.md#custom-elements)

### Images and captions

Put the caption immediately after a standalone image. Inline images remain inside their paragraph.

::: tp-markdown-viewer {lite src="cheatsheet-examples/images-and-captions.md"}
:::

### HTML and custom elements

Use colon blocks for elements containing Markdown and inline roles for inline elements. Different fence lengths keep nested blocks distinct.

::: tp-markdown-viewer {lite src="cheatsheet-examples/html-and-custom-elements.md"}
:::

### A compact layout

Apply the built-in layout classes to HTML elements.

::: tp-markdown-viewer {lite src="cheatsheet-examples/a-compact-layout.md"}
:::

### Tabbed content

Each definition in a `tabs` fence creates a tab and its content.

::: tp-markdown-viewer {lite src="cheatsheet-examples/tabbed-content.md"}
:::

## Including content

[Full documentation](extensions-built-in.md#content-and-data)

### Include a document

The included content is interpreted as Markdown.

::: tp-markdown-viewer {lite src="cheatsheet-examples/include-a-document.md"}
:::

### Include literal code

Use `mode=raw` inside a fence to include the file as literal code.

::: tp-markdown-viewer {lite src="cheatsheet-examples/include-literal-code.md"}
:::

## Optional extensions and Pandoc

Built-in features above require no `extensions:` list. Optional modules are enabled by name in YAML at the beginning of the document, for example:

```yaml
---
extensions: [diagram, music]
---
```

See [Optional extensions](extensions-optional.md) for their syntax and rendering requirements.

Pandoc compatibility is a separate document mode:

```yaml
---
pandoc: true
---
```

Its syntax rules apply to the whole document, including colon containers. Do not assume that standard TP notation and Pandoc notation can be mixed unchanged. See the [Pandoc compatibility guide](pandoc-markdown.md) for supported features and alternatives.
