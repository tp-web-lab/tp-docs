Usage
=====

.. tp-toc::
   :expand-all:
   :position: end

**tp-restructuredtext** is an adaptation of `Docutils <https://docutils.sourceforge.io/>`_ for the browser. It runs Python through `Pyodide <https://pyodide.org/>`_ and generates `semantic HTML <https://developer.mozilla.org/en-US/curriculum/core/semantic-html/>`_.

**tp-restructuredtext** is CSS-agnostic. Keep the browser defaults, write your own CSS or use `Water.css <https://watercss.kognise.dev/>`_, `Simple.css <https://simplecss.org/>`_ or `matcha.css <https://matcha.mizu.sh/>`_. TP components use an adaptation of matcha.css.

**tp-restructuredtext** supports `standard HTML custom elements <https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements>`_. They can render in the light DOM :tp-note:`The ordinary document tree, styled by the page’s CSS.` or a shadow DOM :tp-note:`A separate tree attached to a host element, with its own style scope.`. If a component exists only in a framework’s virtual DOM :tp-note:`A JavaScript representation used to update the browser DOM.`, expose it as a custom element first.

The first conversion downloads the Python runtime, Docutils and Pygments. Further conversions in the same page reuse the runtime.

Importing tp-restructuredtext
-----------------------------

Choose the tab that matches your project. Each example renders the same paragraph in an element with ``id="output"``.

.. tp-tabs::
   :selected: 1

   script
      In a regular HTML script, use the asynchronous ``import()`` function to load the module from the CDN.

      .. code-block:: html
         :class: tp-dark

         <main id="output"></main>
         <script>
           import('https://cdn.jsdelivr.net/npm/@tp/tp-restructuredtext@1.0.0/+esm')
             .then(async ({ convert }) => {
               document.querySelector('#output').innerHTML = await convert('Hello, ``tp-restructuredtext``!');
             });
         </script>

      The version is optional. Without ``@1.0.0``, jsDelivr serves the latest release. Pinning the version keeps your application on the release you tested, even after an update.

      The ``/+esm`` suffix tells jsDelivr to serve an ECMAScript module and turn dependency names into URLs the browser can load. You can omit it if you provide a browser-ready module or an import map that resolves those names.

   import
      In a JavaScript module, import ``convert`` directly from the CDN. You can also use this code inside a ``<script type="module">`` block.

      .. code-block:: javascript
         :class: tp-dark

         import { convert } from 'https://cdn.jsdelivr.net/npm/@tp/tp-restructuredtext@1.0.0/+esm';

         document.querySelector('#output').innerHTML = await convert('Hello, ``tp-restructuredtext``!');

      The version is optional. Without ``@1.0.0``, jsDelivr serves the latest release. Pinning the version keeps your application on the release you tested, even after an update.

      The ``/+esm`` suffix tells jsDelivr to serve an ECMAScript module and turn dependency names into URLs the browser can load. You can omit it if you provide a browser-ready module or an import map that resolves those names.

   bundle
      Add the package to your project with ``pnpm add @tp/tp-restructuredtext`` or ``npm install @tp/tp-restructuredtext``. Your bundler resolves the package name when it builds your application.

      .. code-block:: javascript
         :class: tp-dark

         import { convert } from '@tp/tp-restructuredtext';

         document.querySelector('#output').innerHTML = await convert('Hello, ``tp-restructuredtext``!');

Simplified API
--------------

parse(source)
~~~~~~~~~~~~~

``await parse(source)`` returns the root of the Docutils abstract syntax tree (AST). Each node has a ``type``. Inspect ``children`` to traverse the tree and ``source`` for leaf text.

.. code-block:: javascript
   :class: tp-dark

   const ast = await parse('Hello, **tp-restructuredtext**!');

convert(source)
~~~~~~~~~~~~~~~

``await convert(source)`` returns an HTML fragment. The ``render()`` function produces the same result. When you need both outputs, call ``await parser.renderDocument(source)`` once as shown below.

.. code-block:: javascript
   :class: tp-dark

   const html = await convert('Hello, **tp-restructuredtext**!');

Compare the AST and HTML
~~~~~~~~~~~~~~~~~~~~~~~~

Edit the source and select **Convert** to inspect both outputs. The preview uses a sandboxed frame with scripting disabled.

.. p::
   :id: ex-usage-parse-convert
   :class: tp-example
   :data-numbering: example

   **Compare the document tree and the HTML fragment**

.. iframe::
   :title: Compare the document tree and the HTML fragment
   :src: usage/parse-convert.html
   :loading: lazy
   :class: usage-auto-height
   :style: display:block;width:100%;height:12rem;border:0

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
      :src: usage/parse-convert.html

   .. tp-code-comment::
      :for: parse-convert-source

      1. One conversion supplies both panels and the rendered preview.

   .. a::
      :href: docs/usage/parse-convert.html.txt
      :download: parse-convert.html

      Download parse-convert.html

Loading from a URL
~~~~~~~~~~~~~~~~~~

Fetch the file and pass its text to ``parse()`` or ``convert()``. See `Loading a reStructuredText file`_ for a complete example.

Options
~~~~~~~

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

Examples
--------

A string in JavaScript
~~~~~~~~~~~~~~~~~~~~~~

Keep a blank line between the paragraph and the list.

.. p::
   :id: ex-usage-string
   :class: tp-example
   :data-numbering: example

   **Convert a multiline string**

.. tp-code-editor::
   :class: tp-dark
   :id: string-source
   :readonly:
   :line-numbers:
   :word-wrap:
   :language: html
   :filename: string.html
   :src: usage/string.html

.. tp-code-comment::
   :for: string-source

   1. Insert the converted fragment into the main element.

.. a::
   :href: docs/usage/string.html.txt
   :download: string.html

   Download string.html

.. iframe::
   :title: Convert a multiline string
   :src: usage/string.html
   :loading: lazy
   :class: usage-auto-height
   :style: display:block;width:100%;height:12rem;border:0

Text from a textarea
~~~~~~~~~~~~~~~~~~~~

Change a list item and select **Convert**. The frame displays the new result.

.. p::
   :id: ex-usage-textarea
   :class: tp-example
   :data-numbering: example

   **Render editable text**

.. tp-code-editor::
   :class: tp-dark
   :id: textarea-source
   :readonly:
   :line-numbers:
   :word-wrap:
   :language: html
   :filename: textarea.html
   :src: usage/textarea.html

.. tp-code-comment::
   :for: textarea-source

   1. Read the current text each time the button is pressed.

.. a::
   :href: docs/usage/textarea.html.txt
   :download: textarea.html

   Download textarea.html

.. iframe::
   :title: Render editable text
   :src: usage/textarea.html
   :loading: lazy
   :class: usage-auto-height
   :style: display:block;width:100%;height:12rem;border:0

Loading a reStructuredText file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Save both files in the same directory and serve them over HTTP.

.. a::
   :href: usage/list.rst
   :download: list.rst

   Download list.rst

.. p::
   :id: ex-usage-fetch
   :class: tp-example
   :data-numbering: example

   **Load a reStructuredText file**

.. tp-code-editor::
   :class: tp-dark
   :id: fetch-source
   :readonly:
   :line-numbers:
   :word-wrap:
   :language: html
   :filename: fetch.html
   :src: usage/fetch.html

.. tp-code-comment::
   :for: fetch-source

   1. Read the response as plain text before conversion.

.. a::
   :href: docs/usage/fetch.html.txt
   :download: fetch.html

   Download fetch.html

.. iframe::
   :title: Load a reStructuredText file
   :src: usage/fetch.html
   :loading: lazy
   :class: usage-auto-height
   :style: display:block;width:100%;height:12rem;border:0

reStructuredText viewer
-----------------------

Documents with rstviewer blocks
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Use the ``rstviewer`` directive to show a document beside its source. After inserting the converted fragment, call ``renderRstViewers()`` on its parent. The viewer can display rendered HTML or HTML code. For formulas outside viewers, call ``renderRestructuredTextMath(root)`` after inserting the HTML.

.. p::
   :id: ex-usage-rstviewer
   :class: tp-example
   :data-numbering: example

   **Display source and rendered HTML**

.. tp-code-editor::
   :class: tp-dark
   :id: rstviewer-source
   :readonly:
   :line-numbers:
   :word-wrap:
   :language: html
   :filename: rstviewer.html
   :src: usage/rstviewer.html

.. tp-code-comment::
   :for: rstviewer-source

   1. Initialize the viewer after its controls have been inserted into the page.

.. a::
   :href: docs/usage/rstviewer.html.txt
   :download: rstviewer.html

   Download rstviewer.html

.. iframe::
   :title: Display source and rendered HTML
   :src: usage/rstviewer.html
   :loading: lazy
   :class: usage-auto-height
   :style: display:block;width:100%;height:12rem;border:0

List of examples
----------------

.. tp-listof::
   :selector: .tp-example
