"""Combine the two public-domain Docutils references into one numbered Base chapter."""
import re
from pathlib import Path
from runpy import run_path

TOC = """.. tp-toc::
   :expand-all:
   :position: end"""


def guide_page(source, chapter):
    def caption(match):
        indent, number, label = match.groups()
        return (f'{indent}.. p::\n{indent}   :id: ex-{chapter}-{number}\n'
                f'{indent}   :class: tp-example\n{indent}   :data-numbering: example\n\n'
                f'{indent}   **{label}**')

    source = re.sub(r'^( *)\*\*Example (\d+)\. (.*)\*\*$', caption, source, flags=re.M)
    return source.replace(':src: docs/', ':src: ').replace(TOC, '').strip()


def build_base(docs):
    def generate(name):
        return run_path(str(Path(__file__).with_name(f'build-restructuredtext-{name}.py')))['chapter']

    demo = generate('demo')
    roles = generate('roles')
    attribution = roles.split(':heading: About this reference')[1].strip().split('\n\n')[0]
    intro = demo.split(':heading: About this adaptation')[1].strip()
    intro = intro.replace('   Examples use', f'   {attribution}\n\n   Examples use', 1)
    body = roles[roles.index('Interpreted text uses backquotes'):]
    # Preserve the distinction between underlined and overlined role headings.
    body = re.sub(r'^([-=]{3,})$', lambda m: '~' * len(m[1]), body, flags=re.M)
    body = re.sub(r"^(~{3,})\n([^\n]+)\n\1$", lambda m: f"``{m[2]}``\n" + "^" * (len(m[2]) + 4), body, flags=re.M)
    (docs / 'base.rst').write_text(f"""Base
====

{TOC}

This chapter covers standard reStructuredText syntax, including `Interpreted Text Roles`_. See `Extensions <extensions.rst>`_ for the additions provided by **tp-restructuredtext**.

.. details::

   .. summary::

      Source, license and how to use the examples

   {intro}

Interpreted Text Roles
----------------------

{body}

List of examples
----------------

.. tp-listof::
   :selector: .tp-example
""")
