.. heading-levels:: 2,3,4

.. role:: example-span-1
   :class: note
   :tp-attributes: %7B%22data-value%22%3A%22a%5Cr%5Cnb%22%7D

.. container::
   :figure-layout: 1:1:blocks;unwrap=1;figure.id=example

   .. code:: python
      :literal-indent: 3
      :literal-lines: 1

      print(1)

   A **listing**.

   - Detail

.. container::
   :figure-layout: 1:3:blocks;unwrap=1,3

   .. image:: /logo-tp.svg
      :alt: Boat

   Before **caption**.

   A paragraph.

   After *caption*.

.. attributes::
   :id: title
   :tp-attributes: %7B%22title%22%3A%22First%5CnSecond%22%7D


Title
-----

.. attributes::
   :tp-attributes: %7B%22title%22%3A%22Line%201%5Cn%5CnLine%203%5Cttab%22%7D

A :example-span-1:`term`.

.. attributes::
   :cite: https://example.org/

..

    .. heading-level:: 3

    .. attributes::
       :id: quoted
       :class: note


    Quoted heading
    ~~~~~~~~~~~~~~

    Explanation.

-

  .. heading-level:: 4

  .. attributes::
     :id: listed
     :class: note

  Nested heading
  ==============

  Explanation.

.. media:: video
   :src: /docs/adaptation-assets/waterfall.mp4
   :controls: true
   :tp-attributes: %7B%22class%22%3A%22sample%22%2C%22title%22%3A%22Line%201%5CnLine%202%22%7D
   :autoplay: false
   :loop: false
   :muted: false
   :fallback-inline: true

   Read the `video </docs/adaptation-assets/waterfall.mp4>`__ **transcript**.

.. media:: audio
   :controls: true
   :autoplay: false
   :loop: false
   :muted: false
   :sources: [{"src":"/docs/adaptation-assets/melody.wav","type":"audio/wav"}]

   Read the **transcript**.

   - `Download </docs/adaptation-assets/melody.wav>`__
