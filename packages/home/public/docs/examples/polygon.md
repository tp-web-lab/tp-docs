:::::: tp-stack
**Can you draw a regular polygon with *n* sides?**

:tp-icon-button:{name="play" label="Run" size="s" inert} · <kbd>Shift</kbd>+<kbd>Enter</kbd>

:::: tp-turtle-viewer {lite show-code width="420" height="210" dir=ltr}
::: script {type="tp/turtle"}
repeat(3) {
  forward 100
  right 120
}
:::
::::

[:tp-icon:{library="components" name="turtle-viewer" size="1.25em" aria-hidden="true"} `<tp-turtle-viewer>`](../components/#/components/turtle-viewer/index.md){data-doc-site="components" data-doc-path="#/components/turtle-viewer/index.md"}

::::: details
<summary>Solution</summary>

<div dir="ltr">

*n* × (360° ÷ *n*) = 360°

:::: tp-code-editor {readonly language="tp-turtle" dir=ltr}
::: script {type="tp/tp-turtle"}
define polygon(n) {
  repeat(n) {
    forward 100
    right 360 / n
  }
}
call polygon(5)
:::
::::

</div>
:::::
::::::
