Base
====

.. tp-toc::
   :expand-all:
   :position: end

**tp-restructuredtext** adapts `Docutils <https://docutils.sourceforge.io/>`_ for the web through Pyodide, with support for TP components and standard HTML elements. This page covers reStructuredText syntax. Continue with `Interpreted Text Roles <roles.rst>`_ for the native role reference; component syntax is described separately in `Extensions <extensions.rst>`_.

.. tp-callout::
   :variant: info
   :heading: About this adaptation

   This guide adapts David Goodger's `Demonstration of most reStructuredText features <https://docutils.sourceforge.io/docs/user/rst/demo.html>`_ and its `RST source <https://docutils.sourceforge.io/docs/user/rst/demo.rst>`_. The original document explicitly places itself in the public domain. The preserved source has revision 10266, dated 2025-11-28; it is retained with its copyright statement in this repository.

   Examples use `tp-restructuredtext-viewer <https://tp-web-lab.github.io/tp-components/#/components/restructuredtext-viewer/index.md>`_ from ``@tp/tp-components`` in lite mode. Edit their RST source directly to experiment and see the result.

   The demonstration has been divided into self-contained examples. Referenced targets, notes and substitutions are supplied locally, and the original images are bundled. Python prompts use Python 3 syntax. Short original TP texts replace the quoted song and comedy extracts. Intentional errors are grouped in the final example instead of appearing throughout the guide. TP styling and fragment rendering may differ from the standalone Docutils page; metadata is not promoted to the surrounding page's head.


Document title and bibliographic fields
---------------------------------------

.. p::
   :id: ex-base-1
   :class: tp-example
   :data-numbering: example

   **Document title and bibliographic fields**

The title, subtitle, author fields, dedication and abstract belong to the example document, not to this guide.

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/document-title-and-bibliographic-fields.rst

Structural Elements
-------------------

Section Title
~~~~~~~~~~~~~

.. p::
   :id: ex-base-2
   :class: tp-example
   :data-numbering: example

   **Section Title**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/section-title.rst

Transitions
~~~~~~~~~~~

.. p::
   :id: ex-base-3
   :class: tp-example
   :data-numbering: example

   **Transitions**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/transitions.rst

Body Elements
-------------

Paragraphs
~~~~~~~~~~

.. p::
   :id: ex-base-4
   :class: tp-example
   :data-numbering: example

   **Paragraphs**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/paragraphs.rst

Inline Markup
^^^^^^^^^^^^^

.. p::
   :id: ex-base-5
   :class: tp-example
   :data-numbering: example

   **Inline Markup**

This isolated example supplies its own target, substitution, citation and footnote definitions. The intentionally undefined substitution from the original is shown under Error handling.

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/inline-markup.rst

Bullet Lists
~~~~~~~~~~~~

.. p::
   :id: ex-base-6
   :class: tp-example
   :data-numbering: example

   **Bullet Lists**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/bullet-lists.rst

Enumerated Lists
~~~~~~~~~~~~~~~~

.. p::
   :id: ex-base-7
   :class: tp-example
   :data-numbering: example

   **Enumerated Lists**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/enumerated-lists.rst

Definition Lists
~~~~~~~~~~~~~~~~

.. p::
   :id: ex-base-8
   :class: tp-example
   :data-numbering: example

   **Definition Lists**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/definition-lists.rst

Field Lists
~~~~~~~~~~~

.. p::
   :id: ex-base-9
   :class: tp-example
   :data-numbering: example

   **Field Lists**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/field-lists.rst

Option Lists
~~~~~~~~~~~~

.. p::
   :id: ex-base-10
   :class: tp-example
   :data-numbering: example

   **Option Lists**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/option-lists.rst

Literal Blocks
~~~~~~~~~~~~~~

.. p::
   :id: ex-base-11
   :class: tp-example
   :data-numbering: example

   **Literal Blocks**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/literal-blocks.rst

Line Blocks
~~~~~~~~~~~

.. p::
   :id: ex-base-12
   :class: tp-example
   :data-numbering: example

   **Line Blocks**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/line-blocks.rst

Block Quotes
~~~~~~~~~~~~

.. p::
   :id: ex-base-13
   :class: tp-example
   :data-numbering: example

   **Block Quotes**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/block-quotes.rst

Doctest Blocks
~~~~~~~~~~~~~~

.. p::
   :id: ex-base-14
   :class: tp-example
   :data-numbering: example

   **Doctest Blocks**

These prompts are rendered as documentation. They are not executed by this lite viewer; the optional TP doctest feature is described in Extensions.

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/doctest-blocks.rst

Tables
~~~~~~

.. p::
   :id: ex-base-15
   :class: tp-example
   :data-numbering: example

   **Tables**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/tables.rst

Footnotes
~~~~~~~~~

.. p::
   :id: ex-base-16
   :class: tp-example
   :data-numbering: example

   **Footnotes**

References and definitions are in the same example. The deliberately missing note from the original is reserved for Error handling.

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/footnotes.rst

Citations
~~~~~~~~~

.. p::
   :id: ex-base-17
   :class: tp-example
   :data-numbering: example

   **Citations**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/citations.rst

Targets
~~~~~~~

.. p::
   :id: ex-base-18
   :class: tp-example
   :data-numbering: example

   **Targets**

All internal destinations live in this example. Duplicate and missing targets are demonstrated in Error handling.

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/targets.rst

Directives
~~~~~~~~~~

Directives introduce specialized content. The examples below cover the directives used in the original demonstration. See the `complete directive reference <https://docutils.sourceforge.io/docs/ref/rst/directives.html>`_.

Document Parts
^^^^^^^^^^^^^^

.. p::
   :id: ex-base-19
   :class: tp-example
   :data-numbering: example

   **Document Parts**

Contents and numbering operate on each isolated document. The guide itself uses tp-toc.

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/document-parts.rst

Images
^^^^^^

.. p::
   :id: ex-base-20
   :class: tp-example
   :data-numbering: example

   **Images**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/images.rst

Admonitions
^^^^^^^^^^^

.. p::
   :id: ex-base-21
   :class: tp-example
   :data-numbering: example

   **Admonitions**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/admonitions.rst

Topics, Sidebars, and Rubrics
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. p::
   :id: ex-base-22
   :class: tp-example
   :data-numbering: example

   **Topics, Sidebars, and Rubrics**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/topics-sidebars-and-rubrics.rst

Target Footnotes
^^^^^^^^^^^^^^^^

.. p::
   :id: ex-base-23
   :class: tp-example
   :data-numbering: example

   **Target Footnotes**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/target-footnotes.rst

Replacement Text
^^^^^^^^^^^^^^^^

.. p::
   :id: ex-base-24
   :class: tp-example
   :data-numbering: example

   **Replacement Text**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/replacement-text.rst

Compound Paragraph
^^^^^^^^^^^^^^^^^^

.. p::
   :id: ex-base-25
   :class: tp-example
   :data-numbering: example

   **Compound Paragraph**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/compound-paragraph.rst

Meta
^^^^

.. p::
   :id: ex-base-26
   :class: tp-example
   :data-numbering: example

   **Meta**

The meta directive describes document metadata. The TP renderer returns a body fragment, so these tags do not update the browser tab title or the parent document head. The visible result is the explanatory paragraph.

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/meta.rst

Substitution Definitions
~~~~~~~~~~~~~~~~~~~~~~~~

.. p::
   :id: ex-base-27
   :class: tp-example
   :data-numbering: example

   **Substitution Definitions**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/substitution-definitions.rst

Comments
~~~~~~~~

.. p::
   :id: ex-base-28
   :class: tp-example
   :data-numbering: example

   **Comments**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/comments.rst

Error handling
--------------

.. p::
   :id: ex-base-29
   :class: tp-example
   :data-numbering: example

   **Intentional diagnostics**

This example intentionally contains six errors inherited from the demonstration. Docutils reports missing substitutions, notes, citations and targets, including an ambiguous duplicate heading. These messages are the expected result, not failures of the other examples. Duplicate headings may also produce informational diagnostics depending on the Docutils settings.

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/demo-examples/intentional-diagnostics.rst

For the complete language description, see the `reStructuredText reference <https://docutils.sourceforge.io/docs/ref/rst/restructuredtext.html>`_ and `directive reference <https://docutils.sourceforge.io/docs/ref/rst/directives.html>`_. Continue with `Extensions <extensions.rst>`_ for TP components and HTML elements.

List of examples
----------------

.. tp-listof::
   :selector: .tp-example
