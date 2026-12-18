Extensions
==========

.. tp-toc::
   :expand-all:
   :position: end

**tp-restructuredtext** extends Docutils with direct directives and interpreted-text roles for HTML custom elements, including TP components. These extensions are enabled by default and do not require HTML passthroughs.

.. tp-callout::
   :variant: info
   :heading: Experiment with the examples

   The examples use `tp-restructuredtext-viewer <https://tp-web-lab.github.io/tp-components/#/components/restructuredtext-viewer/index.md>`_ in lite mode. Modify the source to experiment. For the native language, see the `Demonstration <base.rst>`_ and `Interpreted Text Roles <roles.rst>`_.


Embedded viewer
---------------

The ``rstviewer`` directive keeps an example's source beside its rendered output. See the `Usage guide <usage.rst>`_ for an executable example without TP components.

.. list-table::
   :header-rows: 1

   * - Option
     - Values and default
   * - ``layout``
     - ``both`` (default), ``source`` or ``output``.
   * - ``label``
     - Optional text label. Defaults to an empty string.
   * - ``allow-script``
     - Flag, off by default. Enable only for trusted scripts.
   * - ``data-tp-source``
     - Optional source context for the viewer.

Use ``.. example:: Title`` inside the viewer to offer a choice of named snippets.

Block elements
--------------

Write a directive named after the element, such as ``.. tp-callout::``. Indent its options and content consistently (three spaces in these examples). Leave a blank line between the options and the body. Content is parsed as RST, including emphasis, lists and nested components.

.. p::
   :id: ex-block
   :class: tp-example
   :data-numbering: example

   **Write a callout as a block directive**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/block.rst


Use ``.. html-header::`` and ``.. html-footer::`` for in-place HTML containers; the native ``header`` and ``footer`` directives retain their Docutils page-decoration meaning. Paragraph directives preserve one paragraph without nesting a second ``p`` inside it.

Inline elements
---------------

Use an interpreted-text role such as ``:tp-badge:`Ready``` inside a paragraph. To configure attributes, define a named role derived from the component using ``.. role:: success-badge(tp-badge)`` and place its options below the definition. A custom role name must be defined in the same example document that uses it.

.. p::
   :id: ex-inline
   :class: tp-example
   :data-numbering: example

   **Use an inline component role**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/inline.rst


Inline component content is plain text, escaped for HTML; it is not recursively parsed as RST. Use the block form when the content needs lists, formatting or nested elements.

Attributes, identifiers and classes
-----------------------------------

Each ``:name: value`` option becomes an HTML attribute. Use ``:id:`` for an identifier and ``:class:`` for CSS classes. Values do not need quotes, including values with spaces. An empty option such as ``:disabled:`` becomes a boolean attribute; omit it to disable the flag. ``:disabled: false`` still adds the HTML boolean attribute and does not enable the button. Available attributes depend on the component.

.. p::
   :id: ex-attributes
   :class: tp-example
   :data-numbering: example

   **Set element attributes, IDs and classes**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/attributes.rst


Nested elements
---------------

RST uses indentation, not delimiter lengths, to express nesting. The following example nests three TP elements. Each inner directive is indented within its parent; dedenting returns to the parent level. Keep a blank line before a nested directive and before returning to an outer level.

.. p::
   :id: ex-nested
   :class: tp-example
   :data-numbering: example

   **Nest custom elements**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/nested.rst


Elements without content
------------------------

An empty directive can consist of its element name and options alone. If a component supports inline placement, such as ``tp-icon``, a configured role is also possible. RST inline roles require text between backticks; in the inline example, ``TP`` is supplied as content, while the icon's appearance is selected by its ``name`` attribute. Use the empty block form when the element must have no content.

.. p::
   :id: ex-empty
   :class: tp-example
   :data-numbering: example

   **Insert an element without content**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/empty.rst


Standard HTML and CSS roles
---------------------------

Standard HTML elements such as ``section``, ``div`` and ``mark`` use the same syntax. Native Docutils directives and roles keep their established meaning when names overlap: for example, ``figure``, ``table``, ``meta``, ``code`` and ``title-reference`` are not redefined as generic HTML elements. Use the standard directive for these structures.

A role defined without a component base adds CSS classes to inline text. It does not register a custom element; its appearance depends on the page's styles.

.. p::
   :id: ex-html
   :class: tp-example
   :data-numbering: example

   **Combine HTML elements and CSS classes**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/html.rst


Loading another component library
---------------------------------

The syntax creates an HTML element, but the element's JavaScript implementation must also be loaded. TP's documentation and viewers load TP components automatically. In your own page, use the TP autoloader or import individual modules. For another library, load its module and any required styles in the document containing the element.

Shoelace
~~~~~~~~

This example imports only the `Shoelace button <https://shoelace.style/components/button>`_ and its light theme. The ``link`` directive creates the stylesheet link. The ``script`` directive preserves the module source as JavaScript, without parsing it as RST.

.. p::
   :id: ex-shoelace
   :class: tp-example
   :data-numbering: example

   **Load a Shoelace component**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/shoelace.rst


Change ``:variant: primary`` to ``:variant: success``, or add an empty ``:disabled:`` option to the button.

React: mount a library component in a container
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

React and Vue components are not automatically custom elements. Loading their module and declaring an RST element does not mount an application; TP does not compile JSX or Vue files. This example mounts the ``HexColorPicker`` from `react-colorful <https://github.com/omgovich/react-colorful>`_ in an empty ``div`` with React's `createRoot <https://react.dev/reference/react-dom/client/createRoot>`_. It uses ``React.createElement`` instead of JSX so it runs directly in the browser.

.. p::
   :id: ex-react
   :class: tp-example
   :data-numbering: example

   **Mount a React color picker**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/react.rst


Move the picker or change the initial color in ``useState``. The module shares a pinned React version with its dependencies. It unmounts the React root when leaving the example document; if removing just the container in your application, call ``root.unmount()`` before removing it.

Vue: expose a component as a custom element
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Vue's `defineCustomElement <https://vuejs.org/guide/extras/web-components.html>`_ returns a constructor that can be registered with ``customElements.define()``. The following counter then uses an ordinary RST custom-element directive. Its numeric ``start`` prop is supplied by an HTML attribute.

.. p::
   :id: ex-vue
   :class: tp-example
   :data-numbering: example

   **Create a Vue counter**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/vue.rst


Click the counter or change ``:start: 3``. The render function uses ``h()`` without a Vue file compiler. Vue manages the custom element's mount/unmount lifecycle; a new definition requires a new document, as provided when refreshing the viewer result.

These external-library examples require an internet connection. Their modules and styles load inside each result iframe, not just in the parent documentation page.

Mathematics
-----------

The native ``math`` role and directive accept LaTeX math syntax. TP also provides ``latexmath`` as an alias and ``asciimath`` for AsciiMath. The viewer handles the shared MathJax renderer automatically. These names are available without enabling an extra extension.

.. p::
   :id: ex-math
   :class: tp-example
   :data-numbering: example

   **Typeset TeX and AsciiMath**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/math.rst


Executing doctests
------------------

The native RST doctest syntax normally displays Python prompts and expected output. Adding the boolean ``doctest`` attribute to ``tp-restructuredtext-viewer`` executes these blocks through Python/Pyodide and shows the test results. This example has ``:doctest:`` enabled on its surrounding viewer; change an expected value to see a failed test.

.. p::
   :id: ex-doctest
   :class: tp-example
   :data-numbering: example

   **Run a Python doctest**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/doctest.rst
   :doctest:


Browser rendering
-----------------

TP returns an embeddable HTML body fragment rather than a standalone Docutils document. Document titles and bibliographic fields are preserved, but document-head metadata does not modify the surrounding page. Filesystem includes are disabled by default; native directives that require local files need an explicitly configured runtime and available files.

For component-specific attributes and methods, see the `TP component documentation <https://tp-web-lab.github.io/tp-components/>`_. For parser options, see the `API <appendix-api.rst>`_.

Explicit table column widths
----------------------------

The native ``list-table`` and ``table`` directives accept the TP options ``:column-widths:``, ``:table-width:`` and ``:table-layout:``. The latter also applies to a grid table inside ``.. table::``. Native ``:widths:`` remains available for ordinary proportions.

Supply one width per logical column: ``px``, ``pt``, ``em``, ``rem``, ``ex``, ``cm``, ``mm``, ``in``, ``%``, ``auto``, ``*`` or a positive weighted share such as ``2*``. Percentages refer to the table width. Flexible columns share the remaining space after the other columns; the TP host updates them when their container changes. ``table-width`` specifies the total width, defaulting to ``100%`` for flexible tables. ``table-layout`` accepts ``auto`` or ``fixed``. Absolute lengths follow HTML table layout and may expand when the total table width exceeds their sum.

These options extend Docutils; they do not turn the table into a custom element. Cell alignment and custom borders use the options described below. Unsupported border images, rounded corners and arbitrary CSS can still require an explicit representation.

.. p::
   :id: ex-column-widths
   :class: tp-example
   :data-numbering: example

   **Set table column widths**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/column-widths.rst

Native table cell alignment
---------------------------

The TP option ``:cell-alignments:`` applies to native ``list-table`` directives and grid tables inside ``.. table::``. It preserves explicit horizontal and vertical alignment without replacing the table with HTML-element directives. This is a TP extension, not a standard Docutils option.

Each entry uses ``row,column=horizontal/vertical``; separate entries with semicolons. Horizontal values are ``left``, ``center`` and ``right``. Vertical values are ``top``, ``middle`` and ``bottom``. For example, ``2,3=right/middle`` aligns the third cell of the second logical row to the right and vertically in the middle.

Coordinates start at 1 and include header rows. For a merged cell, identify its top-left origin; covered coordinates are not separate cells. Invalid values, duplicate coordinates, missing cells and covered coordinates are rejected. Cells omitted from the option retain the shared presentation defaults. The parser emits the requested alignment on the semantic ``th`` or ``td`` element; it does not set default colours, spacing or typography.

Alignment can be combined with the width options above, rich cell content, line blocks and merged grid cells. Resize the example and compare the second and third cells of the body row.

.. p::
   :id: ex-cell-alignments
   :class: tp-example
   :data-numbering: example

   **Align individual cells**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/cell-alignments.rst


Native table cell borders
-------------------------

The TP ``:cell-borders:`` option preserves explicit borders on native ``list-table`` and grid ``table`` directives.

Coordinates are one-based row,column pairs, including header rows. Address a merged cell by its top-left origin. Separate entries with semicolons. Each entry uses row,column/property=value; properties are border, border-top/right/bottom/left and their width, style or color longhands. Supported values include lengths, solid/dashed/dotted/double/none/hidden, named and hexadecimal colors, rgb()/hsl() colors and var(--token) references without a fallback. Unspecified borders keep the shared presentation. Invalid syntax, duplicate properties and coordinates outside cell origins are rejected. Border images, rounded corners and !important declarations retain an explicit-element fallback during conversion.

.. p::
   :id: ex-cell-borders
   :class: tp-example
   :data-numbering: example

   **Draw cell borders**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/cell-borders.rst


Initial heading level
---------------------

The TP directive ``.. heading-level:: 2`` makes the first native section title an ``h2``. Child sections become ``h3``, and so on. Values from 1 to 6 are accepted. Put the directive at the beginning of the document; it disables promotion of the first section to a document title. Without it, ordinary Docutils behavior is unchanged. Native adjacent targets can provide several aliases for the same heading.

.. p::
   :id: ex-heading-level
   :class: tp-example
   :data-numbering: example

   **Choose the initial heading level**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/heading-level.rst

``.. heading-levels:: 2,4,3,6`` assigns explicit HTML levels to successive native headings and disables document-title promotion. Values must be 1–6. Use this sequence for skipped levels; use ``heading-level`` for a contiguous hierarchy.

.. p::
   :id: ex-heading-levels
   :class: tp-example
   :data-numbering: example

   **Preserve heading levels**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/heading-levels.rst

Custom list markers and spacing
-------------------------------

The TP list options preserve explicit marker templates, starting values, continuation and spacing on native list items. Use list-label with @1, @a, @A, @i or @I for counters and @@ for a literal at sign. list-start sets the first counter; list-resume=true resumes the preceding list of the same kind and nesting depth. list-itemsep, list-topsep and list-leftmargin accept nonnegative lengths.

Per-item markers use list-item-labels="1=Special; 3=!": positions start at 1 within the list, and omitted items retain their normal marker. Percent-encode semicolons, equals signs and other special characters inside a label. Rich per-item markers use list-item-markup instead of list-item-labels. Each value contains inline markup in the current language, percent-encoded when needed to protect attribute syntax (for example, Markdown bold uses 1=%2A%2AA%2A%2A). The marker is rendered by the same parser as the list. Plain labels remain literal. Positions are one-based, and nested lists have independent labels.

Wrap one native list in the ``list-options`` directive.

.. p::
   :id: ex-list-options
   :class: tp-example
   :data-numbering: example

   **Customize list markers and spacing**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/list-options.rst

Images and transformations
--------------------------

The TP image options image-angle (degrees, positive counterclockwise), image-scale (positive multiplier), image-trim (left bottom right top lengths), image-clip=true and image-fit=contain preserve explicit transformations on native images. Standard width, height and alternative text remain available. These options extend the parser; they are not standard markup syntax. Ordinary content retains the shared default presentation.

Use image-origin="left top" or image-origin="25% 75%" to retain an explicit rotation/scaling origin. These are author options; ordinary lists and images receive no additional default presentation.

Compound 2D image transformations use ``image-transform="translate(12px, -4px) rotate(20deg) scale(0.8, 1.2) skewX(10deg)"``. The order is preserved; ``matrix``, translate/scale/skew (including X/Y forms) and rotate are supported. Do not combine this option with image-scale or image-angle. The ``image-attributes`` option carries a URI-encoded JSON object of explicit image attributes, including title, id, class, loading, decoding, fetchpriority, srcset, sizes, ARIA and data attributes. This metadata contains attributes only. These TP options decorate native images, including inline images and images inside tables; they are not standard upstream syntax. Ordered 2D and 3D transforms are supported, including matrix3d, perspective, rotateX/Y/Z, rotate3d, translate3d and scale3d. Arguments may use balanced calc(), min(), max(), clamp() and var() expressions. Expressions are preserved, not evaluated; custom properties must exist in the destination page or provide a fallback. This is a restricted transform grammar, not arbitrary CSS: other style properties and important declarations still require an explicit representation.

Use options on native image, figure and substitution directives. Inline substitutions retain the same image options.

.. p::
   :id: ex-image-options
   :class: tp-example
   :data-numbering: example

   **Transform an image**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/image-options.rst

Semantic media
--------------

The TP ``media`` directive emits audio or video with explicit browser attributes:

.. code:: rst

   .. media:: video
      :src: clip.mp4
      :controls: true
      :preload: metadata
      :aria-label: Waterfall

Additional options include autoplay, loop, muted, poster, width, height and id. The ``sources`` and ``tracks`` options accept JSON arrays. Sources retain src/type/media; tracks retain src/kind/srclang/label/default. Omit src when providing child sources only. This semantic directive is a TP extension, not a standard Docutils directive.

Try playback and enable English subtitles; edit sources or tracks to compare their effects.

.. p::
   :id: ex-native-media
   :class: tp-example
   :data-numbering: example

   **Add audio and video**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/native-media.rst

Literal and numbered code
-------------------------

Native ``code`` and ``code-block`` directives accept ``literal-indent`` and ``literal-lines``. Only structural indentation is removed; the specified number of original lines is retained, including tabs and blank lines. ``number-lines`` sets the first displayed number; ``:class: tp-dark`` selects a local theme.

The example starts at line 20 and preserves the indentation of its first line.

.. p::
   :id: ex-literal-code
   :class: tp-example
   :data-numbering: example

   **Number lines and preserve whitespace**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/literal-code.rst


Native language scopes and attributes
-------------------------------------

The TP ``.. attributes::`` metadata directive applies its options to the next native block. It does not wrap or replace that block. A title receives the attributes on its heading element. Separate the directive from a following indented quotation with an empty comment (``..``) so the quotation is not parsed as directive content. Generic ``.. role::`` declarations accept named and boolean HTML attributes; an empty ``:class:`` suppresses the default role-name class. Explicit native targets preserve case and underscores, such as ``.. _Part_A:``. Native transitions may begin or end a rendered fragment. These are TP extensions to Docutils fragment rendering.

.. p::
   :id: ex-native-metadata
   :class: tp-example
   :data-numbering: example

   **Set language and metadata**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/native-metadata.rst


Compound image figures and exact targets
----------------------------------------

The TP figure-layout option groups native content into a semantic figure. Its value starts with caption-index:count:inline or caption-index:count:blocks. The index is zero-based among the figure children, including the leading content blocks; count is the number of caption blocks. Optional figure.NAME=VALUE and caption.NAME=VALUE entries follow, separated by semicolons. Attribute values are percent-encoded. Content stays in native image, paragraph and list syntax; the option contains no HTML. The image-led form remains available; general figures and mixed captions use the native container forms described below.

Use ``:figure-layout:`` on the native ``.. figure::`` directive.

Exact target names are retained before Docutils normalizes references: ``Part_A_`` and ``part_a_`` can point to different explicit targets. Non-exact references remain case-insensitive only if unambiguous. Duplicate exact IDs and ambiguous references are errors.

.. p::
   :id: ex-native-complex
   :class: tp-example
   :data-numbering: example

   **Combine figures and image transformations**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/native-complex.rst


General figures and replacement content
---------------------------------------

Nested and empty figures are supported, including an empty caption at its original position. In figure-layout, caption-present=true distinguishes an empty caption from no caption. Nested compound blocks retain independent caption ranges. In LaTeX, nested figure environments preserve the HTML structure; they do not implement TeX float placement.

The sources and tracks JSON options accept valid HTML attribute names with string values; track default is boolean. Attribute line breaks are preserved. The children-order option lists each source (s0, s1), track (t0, t1) and replacement-content group (b0, b1) in its original order. Indices are zero-based within each group. Every child must occur exactly once; missing, duplicate and out-of-range references are rejected when the complete body is rendered. The optional fallback-unwrap list identifies native paragraphs whose inline content belongs directly inside the media element. These options contain grouping metadata, not HTML content. The parser consumes all grouping metadata.

The following example includes nested figures, empty captions and interleaved media children. Empty figures intentionally have no visible content; inspect the source to compare their structure.

.. p::
   :id: ex-native-nested
   :class: tp-example
   :data-numbering: example

   **Nest elements and empty figures**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/native-nested.rst

General figures can start with a code block, a list or another native block instead of an image. Mixed captions retain both phrasing content and paragraphs. The figure-layout option keeps the caption range; unwrap=N,M identifies temporary paragraph positions whose phrasing content must remain directly inside the figure or caption. These are TP options on native structures, not raw HTML payloads. Default presentation remains the responsibility of the host styles.

The tp-attributes option carries a percent-encoded JSON object when an attribute contains line breaks or tabs. This preserves LF, CRLF, blank lines and tabs exactly; the option is consumed by the parser and does not remain in the HTML pivot. Ordinary single-line attributes keep their usual native notation. The same envelope preserves additional attributes on native audio/video elements. It contains attribute values only, never document content.

Native headings retain their levels and attributes inside quotations and list items. AsciiDoc uses discrete titles in these contexts. RST explicitly marked heading contexts have independent title-adornment scopes; heading-levels preserves the document-wide sequence. Duplicate exact anchors and ambiguous references remain errors.

Native audio/video can retain rich replacement content: text, links, emphasis, paragraphs and lists. The replacement body is parsed in the source language. It is not automatically used as the accessible label or poster. Source and track children keep their existing validated options.

General figures use native ``.. container::`` with ``:figure-layout:`` and indented native content. The existing ``.. media:: audio`` or ``video`` directive accepts an indented replacement body; ``:fallback-inline: true`` keeps an inline replacement body without an extra paragraph.

.. p::
   :id: ex-native-general
   :class: tp-example
   :data-numbering: example

   **Preserve captions and replacement content**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/native-general.rst


Nested interpreted roles preserve three levels of attributed quotations. Each surrounding role adds one escaping layer to the inner backslashes and backticks; the parser removes one layer before parsing its nested inline content. Literal escapes other than those nesting delimiters remain intact.

Empty attributed spans
----------------------

A native custom role with ``:tp-empty: true`` retains its attributes but discards its required placeholder text. The option is not emitted as an HTML attribute. This TP extension preserves invisible occurrence markers during conversions.

.. code-block:: rst

   .. role:: occurrence
      :id: occurrence
      :data-example: index
      :tp-empty: true
      :class:

   Text\ :occurrence:`empty` continues.

Automatic numbering
-------------------

Automatic numbering retains document-local decimal section, figure, table and code counters during conversion. Append a section and a captioned image to this example: they receive 2.4 and 2.8. Convert back to Markdown to recover editable counter settings. Object series restart under each h1 by default. In a numbering rule, set within to a heading level from 1 through 6, or to false for a continuous sequence across the page.

The native ``sectnum`` directive accepts the TP ``start-at`` option, for example ``2.3``, alongside ``depth``. The TP directives ``figure-numbering``, ``table-numbering`` and ``code-numbering`` accept ``start``, ``label`` and ``prefix``. Labels and prefixes can be quoted JSON strings, including ``""``. Use the native ``class`` directive with ``unnumbered`` to exclude a heading or object. Content remains in native headings, figures, list-tables and code blocks.

.. p::
   :id: ex-automatic-numbering
   :class: tp-example
   :data-numbering: example

   **Number sections and figures**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/automatic-numbering.rst

Exercises and examples
~~~~~~~~~~~~~~~~~~~~~~

The TP directives ``exercise-numbering`` and ``example-numbering`` accept ``start``, ``label`` and ``prefix`` options. They number targets carrying ``data-numbering="exercise"`` or ``data-numbering="example"`` independently. Defaults are start 1, no prefix and labels Exercise and Example. The ``unnumbered`` class excludes a target; ``data-number`` resumes its counter. These directives extend Docutils; the content retains native syntax and attributed roles.

.. p::
   :id: ex-exercises-examples-numbering
   :class: tp-example
   :data-numbering: example

   **Count exercises and examples independently**

.. tp-restructuredtext-viewer::
   :lite:
   :src: docs/extensions-examples/exercises-examples-numbering.rst

List of examples
----------------

.. tp-listof::
   :selector: .tp-example
