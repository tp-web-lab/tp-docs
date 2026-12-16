:::::: tp-stack
**Do you code in TypeScript?**

::::: tp-typescript-interpreter-question {open="input" query="shuffle([1, 2, 3, 4, 5])" dir=ltr}
Title
:
  `shuffle<T>`

Prompt
:
  Define the function
  `shuffle<T>(array: readonly T[]): T[];`

Feedback
:
  [shuffle.test.ts](./shuffle.test.ts)

Solution
:
  :::: tp-code-editor {language="typescript" readonly}
  ::: script {type="tp/typescript"}
  function shuffle<T>(array: readonly T[]): T[] {
    const result = array.slice();
    for (let i = result.length - 1; i >= 1; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  :::
  ::::

::: script {type="tp/typescript"}
function shuffle<T>(array: readonly T[]): T[] {
  const result = array.slice();
  // your code here
  return result;
}
:::
:::::

[:tp-icon:{library="components" name="typescript-interpreter-question" size="1.25em" aria-hidden="true"} `<tp-typescript-interpreter-question>`](../components/#/components/typescript-interpreter-question/index.md){data-doc-site="components" data-doc-path="#/components/typescript-interpreter-question/index.md"}
::::::
