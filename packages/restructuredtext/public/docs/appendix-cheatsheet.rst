TP reStructuredText cheat sheet
===============================

A compact reference for writing documents with TP reStructuredText: native syntax and useful TP additions. These examples are written for this guide. Each viewer is an independent document; definitions, attributes and references do not affect the other examples.

The editable examples use `tp-restructuredtext-viewer <https://tp-web-lab.github.io/tp-components/#/components/restructuredtext-viewer/index.md>`_ from ``@tp/tp-components`` in lite mode. Use Show code to edit an example and compare its result. See `Base <base.rst>`_, `Interpreted Text Roles <roles.rst>`_ and `Extensions <extensions.rst>`_ for the full guide.

Indentation is structural: leave a blank line between directive options and content, and keep continuation lines aligned.

.. tp-toc::
   :position: end

Document and text
-----------------

Headings and paragraphs
~~~~~~~~~~~~~~~~~~~~~~~

Underline headings consistently; a blank line separates paragraphs.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/headings-and-paragraphs.rst

Text formatting
~~~~~~~~~~~~~~~

Use single stars for emphasis, double stars for strong text, and double backticks for literal code.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/text-formatting.rst

Line blocks
~~~~~~~~~~~

A leading pipe preserves line breaks and indentation.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/line-blocks.rst

Links and named targets
~~~~~~~~~~~~~~~~~~~~~~~

Define a target and reference it by name. External links can be embedded inline.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/links-and-named-targets.rst

Substitutions
~~~~~~~~~~~~~

Define a replacement and reuse it with vertical bars.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/substitutions.rst

Lists and quotations
--------------------

Nested bullet lists
~~~~~~~~~~~~~~~~~~~

Separate a nested list with blank lines and indent it under its parent.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/nested-bullet-lists.rst

Enumerated lists
~~~~~~~~~~~~~~~~

Choose numbers, letters or Roman numerals. Use #. for automatic continuation.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/enumerated-lists.rst

Definition lists
~~~~~~~~~~~~~~~~

Place an indented definition after its term.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/definition-lists.rst

Field lists
~~~~~~~~~~~

Use a colon-delimited field name for labelled information.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/field-lists.rst

Block quotations
~~~~~~~~~~~~~~~~

Indent the quotation and use a double hyphen for its attribution.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/block-quotations.rst

Admonitions
~~~~~~~~~~~

Use a named admonition directive and indent its content.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/admonitions.rst

Tables
------

List table and caption
~~~~~~~~~~~~~~~~~~~~~~

Each outer list item is a row; each nested item is a cell.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/list-table-and-caption.rst

Grid table
~~~~~~~~~~

Keep the grid borders aligned with the cell boundaries.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/grid-table.rst

Column widths
~~~~~~~~~~~~~

TP options preserve absolute and weighted column widths on native tables.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/column-widths.rst

Alignment and merged cells
~~~~~~~~~~~~~~~~~~~~~~~~~~

TP cell-alignments options preserve horizontal and vertical alignment on native list and grid tables.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/alignment-and-merged-cells.rst

Code, math and references
-------------------------

Literal blocks
~~~~~~~~~~~~~~

End the introductory paragraph with :: and indent the literal block.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/literal-blocks.rst

Highlighted and numbered code
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Use code with a language; number-lines selects the first line number.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/highlighted-and-numbered-code.rst

Mathematics
~~~~~~~~~~~

Use math for LaTeX; TP also accepts latexmath and asciimath as roles and directives.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/mathematics.rst

Footnotes
~~~~~~~~~

Keep note definitions in the same document as their references.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/footnotes.rst

Citations
~~~~~~~~~

Use a citation label in brackets and define its bibliographic entry.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/citations.rst

Table of contents
~~~~~~~~~~~~~~~~~

The contents directive follows the headings of this example.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/table-of-contents.rst

Media, elements and includes
----------------------------

Images and figures
~~~~~~~~~~~~~~~~~~

Use a substitution for an inline image and figure for an image with a caption.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/images-and-figures.rst

Audio and video
~~~~~~~~~~~~~~~

The TP media directive creates native browser media elements.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/audio-and-video.rst

Nested custom elements
~~~~~~~~~~~~~~~~~~~~~~

Indent each component and its content. Leave a blank line after options.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/nested-custom-elements.rst

Inline custom elements
~~~~~~~~~~~~~~~~~~~~~~

Derive a role to configure an inline component.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/inline-custom-elements.rst

Include a document
~~~~~~~~~~~~~~~~~~

For browser loading, use ``tp-restructuredtext`` with ``src``. The native Docutils ``include`` directive is not enabled here.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/include-a-document.rst

Include source code
~~~~~~~~~~~~~~~~~~~

Use a read-only ``tp-code-editor`` to load and highlight an external source file.

.. tp-restructuredtext-viewer::
   :lite:
   :src: /docs/cheatsheet-examples/include-source-code.rst

