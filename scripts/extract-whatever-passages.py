"""Extract and select complete paragraphs from the author's conceptual paper.
Manual utility requiring PyMuPDF; not a build dependency.
Usage: python scripts/extract-whatever-passages.py /path/to/whatever_we_are.pdf
Only PDF line wrapping, line-end hyphenation and ligatures are repaired.
"""
import hashlib
import json
import re
import sys
from pathlib import Path
import pymupdf

source = Path(sys.argv[1])
doc = pymupdf.open(source)
rows = []
for page_number, page in enumerate(doc, 1):
    columns = [[], []]
    for block in page.get_text('dict')['blocks']:
        for line in block.get('lines', []):
            if not 80 < line['bbox'][1] < 707:
                continue
            spans = line['spans']
            column = int(line['bbox'][0] > 305)
            baseline = spans[0]['origin'][1]
            row = next((row for row in columns[column] if abs(row['baseline'] - baseline) < 2), None)
            if row is None:
                row = {'baseline': baseline, 'spans': [], 'page': page_number, 'column': column}
                columns[column].append(row)
            row['spans'].extend(spans)
    for column in columns:
        for row in sorted(column, key=lambda row: row['baseline']):
            spans = sorted(row.pop('spans'), key=lambda span: span['bbox'][0])
            value, previous = '', None
            for span in spans:
                text = span['text']
                for ligature, plain in {'ﬀ': 'ff', 'ﬁ': 'fi', 'ﬂ': 'fl', 'ﬃ': 'ffi', 'ﬄ': 'ffl'}.items():
                    text = text.replace(ligature, plain)
                if previous and span['bbox'][0] - previous['bbox'][2] > 1.5 and value and not value.endswith(' ') and not text.startswith(' '):
                    value += ' '
                value += text
                previous = span
            rows.append({**row, 'text': value.strip(), 'x': min(span['bbox'][0] for span in spans)})

headings = ['What Are We Supposed to Be?', 'Whatever We Are', 'The Things We Do Together',
            'Relationships as Objects of Design', 'Evaluating Human–AI Relationships', 'Studying Without Designing', 'Conclusion']
sections = {title: [] for title in headings}
section = None
current = []


def join(lines):
    result = ''
    compounds = {'non-use', 'long-term', 'short-term', 'first-person', 'system-prompt'}
    for row in lines:
        text = row['text']
        if result.endswith('-'):
            previous = re.search(r'([^\s]+)-$', result).group(1)
            following = re.match(r'\w+', text)
            combined = previous + '-' + (following.group(0) if following else '')
            if combined not in compounds and '-' not in previous:
                result = result[:-1]
            result += text
        else:
            result += (' ' if result else '') + text
    return result


def flush():
    if section and current:
        sections[section].append({'text': join(current), 'pages': sorted({row['page'] for row in current})})
    current.clear()


for row in rows:
    text = row['text']
    if text == 'References':
        flush()
        break
    title = next((title for title in headings if re.match(r'^(?:[2-6]\s+)?' + re.escape(title) + r'(?:\.|$)', text)), None)
    if title:
        flush()
        section = title
        remainder = re.sub(r'^(?:[2-6]\s+)?' + re.escape(title) + r'\.?\s*', '', text)
        if remainder:
            current.append({**row, 'text': remainder})
        continue
    if re.match(r'^5\s+Discussion$', text):
        flush()
        section = None
        continue
    if not section:
        continue
    base = 54 + row['column'] * 264
    if current and row['x'] > base + 7:
        flush()
    current.append(row)
flush()

# Prefixes document the editorial selection; each record is a complete PDF paragraph.
selection = {
    headings[0]: ['When two close friends', 'Relationship anarchy offers'],
    headings[1]: ['Suppose the developer removes', 'In No Future, Edelman'],
    headings[2]: ['The person exchanging', 'Such improvisation can also'],
    headings[3]: ['People can already express'],
    headings[4]: ['Evaluating a conversational system'],
    headings[5]: ['Baumer and Silberman'],
    headings[6]: ['What are we? After many conversations']
}
chosen = {}
for title, prefixes in selection.items():
    chosen[title] = []
    for prefix in prefixes:
        matches = [paragraph for paragraph in sections[title] if paragraph['text'].startswith(prefix)]
        assert len(matches) == 1, (title, prefix, sections[title])
        chosen[title].append(matches[0])

data = {'source': {'file': source.name, 'sha256': hashlib.sha256(source.read_bytes()).hexdigest()},
        'selected': [{'title': title, 'paragraphs': [paragraph['text'] for paragraph in chosen[title]],
                      'pages': sorted({page for paragraph in chosen[title] for page in paragraph['pages']})} for title in headings[:3]],
        'discussion': [{'title': title, 'paragraphs': [paragraph['text'] for paragraph in chosen[title]],
                        'pages': sorted({page for paragraph in chosen[title] for page in paragraph['pages']})} for title in headings[3:6]],
        'conclusion': chosen['Conclusion'][0]['text']}
target = Path('studio-site/assets/whatever-paper-data.js')
target.write_text('/* Complete original paragraphs selected from the author-supplied PDF.\n'
                  '   Regenerate with scripts/extract-whatever-passages.py; no paraphrasing. */\n'
                  'const whateverPaper = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
print(json.dumps({'sections': {title: len(paragraphs) for title, paragraphs in sections.items()}, 'output': str(target)}))
