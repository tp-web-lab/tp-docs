:::::: tp-stack
**Where should you place the object to use the lens as a magnifying glass?**

<div dir="ltr">

*x* = 0 → 200 → 240 &nbsp; (*y* = 0)

</div>

:::: tp-graph-geometric-optics {grid grid-size="20" dir=ltr}
::: script {type="tp/graph"}
{
  "version": 1,
  "data": { "axisY": 240, "xRange": [0, 600] },
  "nodes": [
    { "id": "object", "type": "optics-source", "x": 0, "y": 240, "label": "AB", "data": { "height": 20, "direction": "up", "rayCount": 3, "moveAxis": "x" } },
    { "id": "lens", "type": "optics-converging-lens", "x": 300, "y": 240, "label": "L", "data": { "focalLength": 100, "locked": true } }
  ],
  "edges": []
}
:::
::::

[:tp-icon:{library="components" name="graph-geometric-optics" size="1.25em" aria-hidden="true"} `<tp-graph-geometric-optics>`](../components/#/components/graph-geometric-optics/index.md){data-doc-site="components" data-doc-path="#/components/graph-geometric-optics/index.md"}

::::: details
<summary>Solution</summary>

<div dir="ltr">

200 < *x* < 300

*x* = 240 → *γ* = +2.5 → A′B′ = 50

</div>
:::::
::::::
