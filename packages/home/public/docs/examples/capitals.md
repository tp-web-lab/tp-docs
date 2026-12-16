:::::: tp-stack
**Do you know the European Union?**

Write an SQL query to sort the countries alphabetically.

`capitals(country, city)`

::: tp-sql-viewer {mode="simple" query-first src="./capitals.json" dir=ltr}
:::

[:tp-icon:{library="components" name="sql-viewer" size="1.25em" aria-hidden="true"} `<tp-sql-viewer>`](../components/#/components/sql-viewer/index.md){data-doc-site="components" data-doc-path="#/components/sql-viewer/index.md"}

::::: details
<summary>Solution</summary>

:::: tp-code-editor {readonly language="sql" dir=ltr}
::: script {type="tp/sql"}
SELECT country, city
FROM capitals
ORDER BY country;
:::
::::
:::::
::::::
