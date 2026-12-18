.. h1::
   :data-appendix: true

   Cheat sheet

.. tp-toc::
   :expand-all:
   :position: end

For standard syntax, see `Base <base.rst>`_ and `Interpreted Text Roles <roles.rst>`_. For editable examples, see `Extensions <extensions.rst>`_.

Custom elements
---------------

.. code-block:: rst
   :class: tp-dark

   .. component-name::
      :attribute: value
      :boolean-attribute:

      Content

   :component-name:`text`

   .. role:: alias(component-name)
      :attribute: value

   :alias:`text`

Viewer and mathematics
----------------------

.. code-block:: rst
   :class: tp-dark

   .. rstviewer::
      :layout: both
      :label: Title

      .. example:: Label

         Content

   :latexmath:`expression`
   :asciimath:`expression`

   .. asciimath::

      expression

Native block attributes
-----------------------

.. code-block:: rst
   :class: tp-dark

   .. heading-level:: 2

   .. attributes::
      :id: identifier
      :class: role
      :lang: language

   .. list-options::
      :list-start: 1
      :list-label: @1.

Automatic numbering
-------------------

.. code-block:: rst
   :class: tp-dark

   .. figure-numbering::
      :start: 1
      :label: Figure
      :prefix: ""

   .. table-numbering::
   .. code-numbering::
   .. example-numbering::
   .. exercise-numbering::

   .. role:: caption(html-strong)
      :data-numbering: example
