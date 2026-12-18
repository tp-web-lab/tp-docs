"""Apply the guide's page navigation and shared example counters to Docutils references."""
import re

TOC = """.. tp-toc::
   :expand-all:
   :position: end"""


def guide_page(source, chapter):
    source = source.replace(TOC, '')
    if chapter == 'base':
        source = 'Base\n====\n\n' + TOC + '\n\n' + source.split('\n\n', 1)[1]
    else:
        body = source[source.index('.. tp-callout::'):]
        metadata = source.split('\n\n', 1)[1].split('.. tp-callout::', 1)[0]
        metadata = re.sub(r'^:(\w+):', r'\n**\1**:', metadata, flags=re.M)
        source = 'Interpreted Text Roles\n======================\n\n' + TOC + '\n\n' + metadata.lstrip() + body

    def caption(match):
        indent, number, label = match.groups()
        return (f'{indent}.. p::\n{indent}   :id: ex-{chapter}-{number}\n'
                f'{indent}   :class: tp-example\n{indent}   :data-numbering: example\n\n'
                f'{indent}   **{label}**')

    source = re.sub(r'^( *)\*\*Example (\d+)\. (.*)\*\*$', caption, source, flags=re.M)
    return source.replace(':src: docs/', ':src: ').rstrip() + '''

List of examples
----------------

.. tp-listof::
   :selector: .tp-example
'''
