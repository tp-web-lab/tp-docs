.. image:: /logo-tp.svg
   :alt: TP logo
   :width: 180
   :image-angle: 15
   :image-origin: left top
   :image-scale: 0.9
   :image-trim: 1pt 2pt 3pt 4pt
   :image-clip: true

An inline |logo| between words.

.. |logo| image:: /logo-tp.svg
   :alt: TP logo
   :width: 32
   :image-angle: 15
   :image-origin: left top


.. image:: /logo-tp.svg
   :alt: TP logo
   :width: 120
   :image-transform: translate(12px, -4px) rotate(20deg) scale(0.8, 1.2) skewX(10deg)
   :image-attributes: %7B%22title%22%3A%22Compound%20transform%22%2C%22loading%22%3A%22lazy%22%7D

.. image:: /logo-tp.svg
   :alt: 3D transform
   :width: 120px
   :image-transform: perspective(600px) rotateX(calc(20deg + var(--tilt, 5deg))) translate3d(clamp(0px, 5vw, 30px), 0px, 20px)
