:::::: tp-stack
**Can you make this triangle bigger?**

Slide the top point along the dotted line. Watch the area.

:::: tp-graph-geometry {canvas-only grid zoom-steps="2"}
::: script {type="tp/geometry"}
point A = (0, 0) hidden
point B = (6, 0) hidden
point C = (6, 4) hidden
point D = (0, 4) hidden
segment AD = segment(A, D) style=dotted label-hidden
segment BC = segment(B, C) style=dotted label-hidden
segment rail = segment(D, C) style=dotted label-hidden
point P = on(rail, t=0.33) label-hidden
polygon T = polygon(A, B, P) label-hidden
comment S = area(T)
:::
::::

Triangle with a fixed base of 6 units and a height of 4 units

[:tp-icon:{library="components" name="graph-geometry" size="1.25em" aria-hidden="true"} `<tp-graph-geometry>`](../components/#/components/graph-geometry/index.md){data-doc-site="components" data-doc-path="#/components/graph-geometry/index.md"}

::: details
<summary>Why does the area stay the same?</summary>

The triangle takes up half the dotted rectangle. The two gaps above its sides are each half of a smaller rectangle. Move the point and one gap grows as the other shrinks. The base and height stay fixed, so the area is always 6 × 4 ÷ 2 = 12.

:tp-badge:Area 12 units²{variant=brand}
:::
::::::
