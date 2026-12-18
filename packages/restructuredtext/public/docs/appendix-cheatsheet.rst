.. h1::
   :data-appendix: true

   Cheat sheet

.. tp-toc::
   :expand-all:
   :position: end

For standard syntax, see `Base <base.rst>`_. For editable examples, see `Extensions <extensions.rst>`_.

Semantic HTML
-------------

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          paragraph

          * item
          * item

See example `58 <extensions.rst#ex-semantic-html>`__.

Lorem Ipsum extension
---------------------

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. lorem:: p | dl | ol | ul | sentence | title
             :type: type
             :length: n | min-max
             :words-per-sentence: n | min-max
             :sentences-per-paragraph: n | min-max
             :seed: integer

See examples `59 <extensions.rst#ex-lorem-default>`__, `60 <extensions.rst#ex-lorem-dl>`__, `61 <extensions.rst#ex-lorem-counts>`__, `62 <extensions.rst#ex-lorem-ranges>`__.

reStructuredText viewer extension
---------------------------------

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. rstviewer::
             :layout: both | source | output
             :label: text
             :allow-script:

             .. example:: label

                content

See example `63 <extensions.rst#ex-rstviewer>`__.

Web component extension
-----------------------

Block elements
~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. component-name::

             content

See example `64 <extensions.rst#ex-block>`__.

Inline elements
~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          :component-name:`text`

          .. role:: alias(component-name)
             :attribute: value

          :alias:`text`

See example `65 <extensions.rst#ex-inline>`__.

Attributes, identifiers and classes
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. component-name::
             :id: identifier
             :class: classes
             :attribute: value
             :boolean-attribute:

             content

See example `66 <extensions.rst#ex-attributes>`__.

Nested elements
~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. outer-component::

             .. inner-component::

                content

See example `67 <extensions.rst#ex-nested>`__.

Elements without content
~~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. component-name::
             :attribute: value

See example `68 <extensions.rst#ex-empty>`__.

Standard HTML and CSS roles
~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. section::
             :class: classes

             :mark:`text`

          .. role:: role-name
             :class: classes

See example `69 <extensions.rst#ex-html>`__.

Loading another component library
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. link::
             :rel: stylesheet
             :href: url

          .. script::
             :type: module
             :src: url

          .. component-name::

See examples `70 <extensions.rst#ex-shoelace>`__, `71 <extensions.rst#ex-react>`__, `72 <extensions.rst#ex-vue>`__.

Native reStructuredText extensions
----------------------------------

Tables
~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. list-table:: caption
             :column-widths: widths
             :table-width: width
             :table-layout: auto | fixed
             :cell-alignments: row,column=horizontal/vertical
             :cell-borders: row,column/border-side=style

See examples `73 <extensions.rst#ex-column-widths>`__, `74 <extensions.rst#ex-cell-alignments>`__, `75 <extensions.rst#ex-cell-borders>`__.

Lists
~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. list-options::
             :list-label: pattern
             :list-item-labels: index=label
             :list-start: integer
             :list-itemsep: length
             :list-topsep: length

             1. item

See example `76 <extensions.rst#ex-list-options>`__.

Figures and images
~~~~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. figure:: url
             :figure-layout: layout
             :image-angle: degrees
             :image-origin: origin
             :image-scale: factor
             :image-trim: lengths
             :image-clip: true | false
             :image-transform: transform
             :image-attributes: encoded-json

             caption

See examples `77 <extensions.rst#ex-native-complex>`__, `78 <extensions.rst#ex-native-nested>`__, `79 <extensions.rst#ex-native-general>`__, `80 <extensions.rst#ex-image-options>`__.

Audio and video
~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. media:: audio | video
             :src: url
             :controls: true | false
             :preload: none | metadata | auto
             :sources: json-array
             :tracks: json-array

See example `81 <extensions.rst#ex-native-media>`__.

Code blocks
~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. code:: language
             :number-lines: integer
             :literal-indent: integer
             :literal-lines: integer

             code

See example `82 <extensions.rst#ex-literal-code>`__.

HTML attributes
~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. attributes::
             :id: identifier
             :class: classes
             :lang: language

          content

          .. role:: name
             :tp-empty: true

See example `83 <extensions.rst#ex-native-metadata>`__.

Mathematics
~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          :latexmath:`expression`
          :asciimath:`expression`

          .. latexmath::

             expression

          .. asciimath::

             expression

See example `84 <extensions.rst#ex-math>`__.

Executing doctests
~~~~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. tp-restructuredtext-viewer::
             :doctest:
             :src: url

See example `85 <extensions.rst#ex-doctest>`__.

Automatic numbering extension
-----------------------------

Sections
~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. sectnum::
             :depth: integer
             :start-at: section.subsection

          .. heading-level:: level
          .. heading-levels:: level,level,level

See examples `86 <extensions.rst#ex-heading-level>`__, `87 <extensions.rst#ex-heading-levels>`__.

Figures, tables and code
~~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. figure-numbering::
             :start: integer
             :label: text
             :prefix: text

          .. table-numbering::
          .. code-numbering::

See example `88 <extensions.rst#ex-automatic-numbering>`__.

Exercises and examples
~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1

   * - Syntax
   * - .. code-block:: rst
          :class: tp-dark

          .. exercise-numbering::
             :start: integer
             :label: text
             :prefix: text

          .. example-numbering::

          .. role:: caption(html-strong)
             :data-numbering: example | exercise

See example `89 <extensions.rst#ex-exercises-examples-numbering>`__.
