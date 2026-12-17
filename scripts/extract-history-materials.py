"""Extract the author's published Appendix B/C, preserving the PDF's column order.

Manual authoring utility, not a build dependency. Requires PyMuPDF.
Usage: python scripts/extract-history-materials.py path/to/we_have_a_history.pdf
PDF line wraps, ligatures and embedded TIPA encodings are repaired, never paraphrased.
The generated file includes provenance and the independently checked Appendix A IDs.
"""
import hashlib
import json
import re
import sys
from pathlib import Path
import pymupdf

SOURCE = Path(sys.argv[1])
OUTPUT = Path('studio-site/assets/history-research-data.js')
doc = pymupdf.open(SOURCE)


def clean_span(span):
    text = span['text']
    if 'tipa' in span['font']:
        text = text.replace('W', 'ɯ').replace('U', 'ʊ')
    for ligature, plain in {'ﬀ': 'ff', 'ﬁ': 'fi', 'ﬂ': 'fl', 'ﬃ': 'ffi', 'ﬄ': 'ffl'}.items():
        text = text.replace(ligature, plain)
    return text.replace('\u00ad', '')


def page_rows(page_index):
    page = doc[page_index]
    boxes = [drawing['rect'] for drawing in page.get_drawings()
             if drawing['fill'] and drawing['rect'].width > 200 and drawing['rect'].height > 15]
    columns = [[], []]
    for block_index, block in enumerate(page.get_text('dict')['blocks']):
        for line in block.get('lines', []):
            if not 80 < line['bbox'][1] < 707:
                continue
            spans = line['spans']
            column = int(line['bbox'][0] > 305)
            baseline = spans[0]['origin'][1]
            row = next((row for row in columns[column] if abs(row['baseline'] - baseline) < 2), None)
            if row is None:
                row = {'baseline': baseline, 'spans': [], 'page': page_index + 1, 'column': column}
                columns[column].append(row)
            row['spans'].extend(spans)
    result = []
    for column in columns:
        for row in sorted(column, key=lambda row: row['baseline']):
            spans = sorted(row.pop('spans'), key=lambda span: span['bbox'][0])
            text, previous = '', None
            for span in spans:
                value = clean_span(span)
                if previous and span['bbox'][0] - previous['bbox'][2] > 1.5 and text and not text.endswith(' ') and not value.startswith(' '):
                    text += ' '
                text += value
                previous = span
            row.update(text=text.strip(), x=min(s['bbox'][0] for s in spans),
                       right=max(s['bbox'][2] for s in spans),
                       bold=all(s['flags'] & 16 for s in spans if s['text'].strip()),
                       italic=bool(spans[0]['flags'] & 2),
                       box=any(rect.x0 - 1 <= spans[0]['bbox'][0] <= rect.x1 and rect.y0 <= row['baseline'] - 3 <= rect.y1 for rect in boxes))
            if row['text']:
                result.append(row)
    return result


rows = [row for page in range(3, 12) for row in page_rows(page)]
bold_ids = []
for row in rows:
    if row['page'] <= 5 and re.match(r'^E\d\d\s*\|', row['text']):
        # The ID alone is bold; other parts of the line are normal weight.
        page = doc[row['page'] - 1]
        for block in page.get_text('dict')['blocks']:
            for line in block.get('lines', []):
                for span in line['spans']:
                    if re.fullmatch(r'E\d\d', span['text'].strip()) and span['flags'] & 16 and span['text'].strip() == row['text'][:3]:
                        bold_ids.append(span['text'].strip())
bold_ids = list(dict.fromkeys(bold_ids))
assert len(bold_ids) == 12, bold_ids

# Keep intentional compounds when a PDF line happens to break at their hyphen.
intentional_compounds = {'in-person', 'long-term', 'short-term', 'co-researcher', 'self-mockery',
                         'self-description', 'first-person', 'first-year', 'second-author',
                         'memory-update', 'music-related', 'teacher-model', 'would-be', 'end-of'}


def join_lines(lines):
    output = ''
    for line in lines:
        text = line['text'] if isinstance(line, dict) else line
        if output.endswith('-'):
            word = re.search(r'([^\s]+)-$', output).group(1)
            next_word = re.match(r'\w+', text)
            combined = word + '-' + (next_word.group(0) if next_word else '')
            if combined not in intentional_compounds and '-' not in word:
                output = output[:-1] + text
            else:
                output += text
        else:
            output += (' ' if output else '') + text
    return output


episodes, notes, notes_intro = [], [], []
active = None
section = None
all_rows = []
for row in rows:
    text = row['text']
    if re.match(r'^B\s+Interactional Episodes$', text):
        section = 'episodes'
        continue
    if re.match(r'^C\s+Reflective Notes$', text):
        section = 'notes'
        active = None
        continue
    if re.match(r'^D\s+Dialogical Analysis$', text):
        break
    if section == 'episodes':
        if re.match(r'^B\.\d\b', text) or (active is None and not re.match(r'^E\d\d\.', text)):
            continue
        heading = re.match(r'^(E\d\d)\. ', text)
        if heading and not row['box'] and row['italic']:
            active = {'id': heading[1].lower(), 'headerRows': [row], 'rows': [], 'noteIds': []}
            episodes.append(active)
        elif active is not None:
            # Framework-level subsection introductions are not part of an episode.
            if not row['box'] and row['italic'] and not active['headerRows'][-1]['text'].endswith('-') and re.match(r'^The following (episodes|excerpts)', text) and not active['rows']:
                active['rows'].append(row)
            elif not active['rows'] and (text.startswith('|') or row['italic']):
                active['headerRows'].append(row)
            else:
                active['rows'].append(row)
    elif section == 'notes':
        match = re.match(r'^Note (\d\d) \((E\d\d)\)\. (.+)$', text)
        if match:
            active = {'id': 'note-' + match[1], 'number': match[1], 'episodeId': match[2].lower(), 'title': match[3], 'rows': []}
            notes.append(active)
        elif active is not None:
            active['rows'].append(row)
        else:
            notes_intro.append(row)


def paragraphs(rows, dialogue=False):
    groups = []
    for row in rows:
        prev = groups[-1][-1] if groups else None
        same_area = prev and prev['column'] == row['column'] and prev['page'] == row['page']
        base = 63 if dialogue else 54
        base += row['column'] * 264
        # Printed paragraph indentation is retained for commentary / notes.
        new = not prev or (not dialogue and row['x'] > base + 7 and same_area)
        if dialogue and prev:
            new = (row['text'] == '[...]' or prev['text'] == '[...]' or
                   bool(re.search(r'[.:?!][”’\"]?$', prev['text'])) or
                   (same_area and prev['right'] < 283 + row['column'] * 264))
            if prev['text'].endswith('-'):
                new = False
        if new:
            groups.append([row])
        else:
            groups[-1].append(row)
    return [join_lines(group) for group in groups]


for episode in episodes:
    header = join_lines(episode.pop('headerRows'))
    match = re.match(r'^E\d\d\. (.+?)(?:\. |(?<=\?) )(.+?)\s*\|\s*(.+?)\s*\|\s*(.+)$', header)
    assert match, header
    episode.update(title=match[1], date=match[2], contextLabel=match[3], dimensions=[value.strip() for value in match[4].split(',')])
    episode['context'], episode['commentary'], episode['conversations'] = [], [], []
    narrative, conversation, turn = [], None, None
    phase = 'context'

    def flush_narrative():
        if narrative:
            episode[phase].extend(paragraphs(narrative))
            narrative.clear()

    source_rows = episode.pop('rows')
    used_pages = set()
    for row in source_rows:
        text = row['text']
        if re.match(r'^B\.\d\b', text):
            break
        used_pages.add(row['page'])
        if not row['box']:
            if row['italic'] and phase == 'commentary' and text.startswith('The following'):
                break
            if conversation:
                phase = 'commentary'
            narrative.append(row)
            continue
        flush_narrative()
        phase = 'commentary'
        if re.match(r'^E\d\d\.', text):
            continue  # The box repeats the already retained episode title.
        if text.startswith('Conversation '):
            conversation = {'title': text, 'turns': []}
            episode['conversations'].append(conversation)
            turn = None
        elif text in ['USER', 'CHATGPT']:
            if conversation is None:
                conversation = {'title': '', 'turns': []}
                episode['conversations'].append(conversation)
            turn = {'speaker': text, 'rows': []}
            conversation['turns'].append(turn)
        elif turn is not None:
            turn['rows'].append(row)
        else:
            raise ValueError(f'Unassigned dialogue: {episode["id"]}: {text}')
    flush_narrative()
    for conversation in episode['conversations']:
        for turn in conversation['turns']:
            turn['paragraphs'] = paragraphs(turn.pop('rows'), dialogue=True)
    episode['sourcePages'] = sorted(used_pages)

for note in notes:
    note['paragraphs'] = paragraphs(note.pop('rows'))
    episode = next(episode for episode in episodes if episode['id'] == note['episodeId'])
    episode['noteIds'].append(note['id'])

assert {episode['id'].upper() for episode in episodes} == set(bold_ids), (bold_ids, [e['id'] for e in episodes])
assert len(notes) == 6
data = {'source': {'file': SOURCE.name, 'sha256': hashlib.sha256(SOURCE.read_bytes()).hexdigest(),
                   'appendixASelectedIds': bold_ids, 'appendixBPages': [5, 6, 7, 8, 9, 10, 11], 'appendixCPages': [12]},
        'episodes': episodes, 'notesIntroduction': paragraphs(notes_intro), 'notes': notes}
OUTPUT.write_text('/* Published, anonymised Appendix B/C. Generated from the author-supplied PDF.\n'
                  '   Font mappings and column order are corrected by scripts/extract-history-materials.py. */\n'
                  'const historyResearch = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
print(json.dumps({'episodes': [e['id'] for e in episodes], 'notes': [n['id'] for n in notes], 'bytes': OUTPUT.stat().st_size}))
