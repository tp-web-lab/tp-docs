Usage
=====

.. tp-toc::
   :expand-all:
   :position: end

**tp-restructuredtext** runs `Docutils <https://docutils.sourceforge.io/>`_ in your browser through `Pyodide <https://pyodide.org/>`_. It generates semantic HTML and gives you access to the document tree. Use your own CSS and combine reStructuredText with standard HTML custom elements.

The first conversion downloads the Python runtime, Docutils and Pygments. Further conversions in the same page reuse the runtime. Open one example at a time to keep memory use low.

Importing tp-restructuredtext
-----------------------------

.. tp-tabs::
   :selected: 1

   script
      Use dynamic import in a regular script.

      .. code-block:: html
         :class: tp-dark

         <script>
           import('https://tp-web-lab.github.io/tp-docs/restructuredtext/usage/library.js').then(async ({ convert }) => {
             console.log(await convert('Hello, **Docutils**!'));
           });
         </script>

   import
      Use a module script for top-level await. The downloadable examples import the browser bundle hosted with this guide.

      .. code-block:: html
         :class: tp-dark

         <script type="module">
           import { convert } from 'https://tp-web-lab.github.io/tp-docs/restructuredtext/usage/library.js';
           console.log(await convert('Hello, **Docutils**!'));
         </script>

   bundle
      If your project resolves the TP workspace packages, import the package by name.

      .. code-block:: javascript
         :class: tp-dark

         import { convert } from '@tp/tp-restructuredtext';

Simplified API
--------------

parse(source)
~~~~~~~~~~~~~

``await parse(source)`` returns the root of the Docutils abstract syntax tree (AST). Each node has a ``type``. Inspect ``children`` to traverse the tree and ``source`` for leaf text.

convert(source)
~~~~~~~~~~~~~~~

``await convert(source)`` returns an HTML fragment. The ``render()`` function produces the same result. When you need both outputs, call ``await parser.renderDocument(source)`` once as shown below.

Create a ``TpRestructuredTextParser`` to set options. Use ``configure()`` to change them for subsequent calls. See the `complete API <appendix-api.rst>`_ for details.

.. list-table::
   :header-rows: 1

   * - Option
     - Purpose
   * - ``settings``
     - Docutils settings. File insertion is disabled and raw HTML is enabled by default.
   * - ``webComponents``
     - Recognize element directives and roles. Enabled by default.
   * - ``doctest``
     - Execute Python tests and include a report. Enable only for trusted input.
   * - ``equationNumbering``
     - Set default display equation numbering for a document.
   * - ``pyodideUrl``, ``indexURL``
     - Choose the Python loader and asset directory before the first conversion.
   * - ``packages``
     - Load additional Python packages.
   * - ``initializationTimeout``, ``packageTimeout``
     - Set the two loading timeouts in milliseconds. Each defaults to 60000.

Compare the AST and HTML
~~~~~~~~~~~~~~~~~~~~~~~~

Edit the source and select **Convert** to inspect both outputs. The preview uses a sandboxed frame with scripting disabled.

.. p::
   :id: ex-usage-parse-convert
   :class: tp-example
   :data-numbering: example

   **Compare the document tree and the HTML fragment**

.. details::

   .. summary::

      View the complete HTML source

   .. tp-code-editor::
      :class: tp-dark
      :id: parse-convert-source
      :readonly:
      :line-numbers:
      :word-wrap:
      :language: html
      :filename: parse-convert.html
      :src: docs/usage/parse-convert.html.txt

   .. tp-code-comment::
      :for: parse-convert-source

      1. One conversion supplies both panels and the rendered preview.

   `Download parse-convert.html <docs/usage/parse-convert.html.txt>`_

.. details::

   .. summary::

      Run the example

   .. iframe::
      :title: Compare the document tree and the HTML fragment
      :src: usage/parse-convert.html
      :loading: lazy
      :style: display:block;width:100%;height:50rem;border:0

Examples
--------

From a string
~~~~~~~~~~~~~

Keep a blank line between the paragraph and the list.

.. p::
   :id: ex-usage-string
   :class: tp-example
   :data-numbering: example

   **Convert a multiline string**

.. details::

   .. summary::

      View the complete HTML source

   .. tp-code-editor::
      :class: tp-dark
      :id: string-source
      :readonly:
      :line-numbers:
      :word-wrap:
      :language: html
      :filename: string.html
      :src: docs/usage/string.html.txt

   .. tp-code-comment::
      :for: string-source

      1. Insert the converted fragment into the main element.

   `Download string.html <docs/usage/string.html.txt>`_

.. details::

   .. summary::

      Run the example

   .. iframe::
      :title: Convert a multiline string
      :src: usage/string.html
      :loading: lazy
      :style: display:block;width:100%;height:26rem;border:0

From a text area
~~~~~~~~~~~~~~~~

Change a list item and select **Convert**. The frame displays the new result.

.. p::
   :id: ex-usage-textarea
   :class: tp-example
   :data-numbering: example

   **Render editable text**

.. details::

   .. summary::

      View the complete HTML source

   .. tp-code-editor::
      :class: tp-dark
      :id: textarea-source
      :readonly:
      :line-numbers:
      :word-wrap:
      :language: html
      :filename: textarea.html
      :src: docs/usage/textarea.html.txt

   .. tp-code-comment::
      :for: textarea-source

      1. Read the current text each time the button is pressed.

   `Download textarea.html <docs/usage/textarea.html.txt>`_

.. details::

   .. summary::

      Run the example

   .. iframe::
      :title: Render editable text
      :src: usage/textarea.html
      :loading: lazy
      :style: display:block;width:100%;height:26rem;border:0

From a file
~~~~~~~~~~~

Download `list.rst <usage/list.rst>`_ beside the HTML example and serve both files over HTTP.

.. p::
   :id: ex-usage-fetch
   :class: tp-example
   :data-numbering: example

   **Load a reStructuredText file**

.. details::

   .. summary::

      View the complete HTML source

   .. tp-code-editor::
      :class: tp-dark
      :id: fetch-source
      :readonly:
      :line-numbers:
      :word-wrap:
      :language: html
      :filename: fetch.html
      :src: docs/usage/fetch.html.txt

   .. tp-code-comment::
      :for: fetch-source

      1. Read the response as plain text before conversion.

   `Download fetch.html <docs/usage/fetch.html.txt>`_

.. details::

   .. summary::

      Run the example

   .. iframe::
      :title: Load a reStructuredText file
      :src: usage/fetch.html
      :loading: lazy
      :style: display:block;width:100%;height:26rem;border:0

reStructuredText viewer
-----------------------

Use the ``rstviewer`` directive to show a document beside its source. After inserting the converted fragment, call ``renderRstViewers()`` on its parent. The viewer can display rendered HTML or HTML code. For formulas outside viewers, call ``renderRestructuredTextMath(root)`` after inserting the HTML.

.. p::
   :id: ex-usage-rstviewer
   :class: tp-example
   :data-numbering: example

   **Display source and rendered HTML**

.. details::

   .. summary::

      View the complete HTML source

   .. tp-code-editor::
      :class: tp-dark
      :id: rstviewer-source
      :readonly:
      :line-numbers:
      :word-wrap:
      :language: html
      :filename: rstviewer.html
      :src: docs/usage/rstviewer.html.txt

   .. tp-code-comment::
      :for: rstviewer-source

      1. Initialize the viewer after its controls have been inserted into the page.

   `Download rstviewer.html <docs/usage/rstviewer.html.txt>`_

.. details::

   .. summary::

      Run the example

   .. iframe::
      :title: Display source and rendered HTML
      :src: usage/rstviewer.html
      :loading: lazy
      :style: display:block;width:100%;height:26rem;border:0

List of examples
----------------

.. tp-listof::
   :selector: .tp-example
