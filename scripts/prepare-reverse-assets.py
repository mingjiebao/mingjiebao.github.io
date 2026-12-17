"""Read-only import of TWO public artifact examples; never generates/modifies audio.
Manual provenance/plot utility, not a website build dependency.
Requires numpy, scipy, Pillow and PyMuPDF. Run from repository root.
"""
import hashlib
import json
import re
import shutil
from pathlib import Path

import numpy as np
import pymupdf
from PIL import Image
from scipy.io import wavfile
from scipy.signal import stft

ROOT = Path('F:/Projects/Research/Shepard-Tone-Audio-CAPTCHA')
ARTIFACT = ROOT / 'artifacts'
PAPER = Path('D:/2026/2026_Fall/MS Application/MIT Media Lab MAS/Mingjie_Bao_Reverse_Capability.pdf')
OUT = Path('studio-site/assets/reverse-capability')
OUT.mkdir(parents=True, exist_ok=True)


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def spectrogram(audio, sr, destination, width=1600, height=420):
    # Display-only FFT: no writes or processing in the playback signal path.
    f, t, z = stft(audio, fs=sr, nperseg=4096, noverlap=3072, boundary=None)
    db = 20 * np.log10(np.maximum(np.abs(z), 1e-9))
    hz = np.geomspace(40, 20000, height)
    times = np.linspace(0, audio.size / sr, width)
    rows = np.array([np.interp(hz, f, column) for column in db.T]).T
    values = np.array([np.interp(times, t, row) for row in rows])
    strength = np.clip((values + 100) / 80, 0, 1)[::-1]
    light, dark = np.array([220, 210, 245]), np.array([77, 54, 115])
    pixels = light + strength[..., None] * (dark - light)
    Image.fromarray(pixels.astype('uint8')).save(destination)


records = {}
provenance = {
    'paper': str(PAPER), 'paper_sha256': sha(PAPER),
    'artifact': str(ARTIFACT),
    'version': 'schema_version 1; public reproducibility artifact; HIPI seed 314159 / YINGCHEN seed 161803',
    'version_evidence': [
        'Repository README and artifacts/01_generation/README.md describe the public artifact.',
        'git log: bc501eef Remove retrospective artifact wording; e287c690 Prepare anonymized reproducibility artifact.',
        'Task definitions, six HIPI classes, four YINGCHEN classes, four/ten stimuli, gaps and answer mappings match supplied paper Section 5.2 and Table 2.',
        'The duplicate reverse-capability-artifact manifests match the selected public records.',
        'Earlier pre_final/frozen attack datasets are not substituted for these public reproducible examples.',
    ],
    'audio_processing': 'None. WAV files copied byte-for-byte; SHA-256 verified. STFT is visualization only.',
    'selection': {},
    'figures': {
        'framework': 'Original Figure 1 rendered from supplied PDF page 4; no redrawing.',
        'screening': 'Original Figure 2 rendered from supplied PDF page 5; also used as the Gallery cover. Table 1 / Section 5.1: 9 base designs → 13 classes → 11 stable → 9 retained.',
        'acceptance': 'PDF Abstract, Figure 3, Table 3 and Table 4: HAR 78/90/76; maximum observed MAR 19/17/3.',
        'security': 'Unmodified rendered crop of supplied PDF page 11 Figure 3; no values inferred from pixels.',
        'usability': 'Supplied PDF page 12 Table 4; composite satisfaction not measured.',
        'spectrogram': 'Selected original HIPI WAV; Hann STFT 4096 samples, hop 1024, logarithmic 40–20000 Hz; display −100 to −20 dBFS (STFT amplitude reference).',
        'timeline': 'Selected YINGCHEN original sample boundaries and gap samples; physical event counts and human-reference contributions from original manifest.',
    },
}
for task, number in [('hipi', 4), ('yingchen', 5)]:
    manifest_path = ARTIFACT / '03_evaluation_data' / task / 'manifest.json'
    manifest = json.loads(manifest_path.read_text(encoding='utf-8'))
    record = manifest['challenges'][number - 1]
    source = manifest_path.parent / record['file']
    assert sha(source) == record['sha256']
    mirror = ROOT / 'reverse-capability-artifact/03_evaluation_data' / task
    assert json.loads((mirror / 'manifest.json').read_text())['challenges'][number - 1] == record
    assert sha(mirror / record['file']) == record['sha256']
    assert len(record['stimuli']) == (4 if task == 'hipi' else 10)
    if task == 'hipi':
        assert ''.join(s['human_reference_label'] for s in record['stimuli']) == record['human_reference_answer']
        assert ''.join(s['physical_ground_truth_label'] for s in record['stimuli']) == record['physical_ground_truth_answer']
    else:
        assert sum(s['human_reference_contribution'] for s in record['stimuli']) == record['human_reference_answer']
        assert sum(s['physical_event_count'] for s in record['stimuli']) == record['physical_ground_truth_answer']
    destination = OUT / record['file']
    shutil.copyfile(source, destination)
    assert sha(destination) == record['sha256']
    sr, data = wavfile.read(source)
    assert sr == record['sample_rate'] and data.ndim == 1
    assert abs(len(data) / sr - record['duration_seconds']) < 1 / sr
    assert all(0 <= s['start_sample'] < s['end_sample_exclusive'] <= len(data) for s in record['stimuli'])
    records[task] = {**record, 'src': 'assets/reverse-capability/' + record['file']}
    provenance['selection'][task] = {
        'source': str(source), 'manifest': str(manifest_path),
        'manifest_sha256': sha(manifest_path), 'wav_sha256': record['sha256'],
        'challenge_id': record['challenge_id'], 'sample_rate': sr, 'subtype': record['subtype'],
        'human_reference_answer': record['human_reference_answer'],
        'physical_ground_truth_answer': record['physical_ground_truth_answer'],
        'answer_sources': [
            'Original public manifest fields (not model responses).',
            f'artifacts/01_generation/challenge_generation/{task}.py',
            'Supplied paper Table 2 and Section 5.2.',
        ],
    }
    if task == 'hipi':
        signal = data.astype(np.float64) / 2**31  # scipy left-justifies PCM_24 into int32
        start = record['stimulus_start_sample']
        spectrogram(signal[start:], sr, OUT / 'hipi-spectrogram.png')
        s = record['stimuli'][0]  # actual downward Shepard–Risset stimulus, no answer labels on cover
        spectrogram(signal[s['start_sample']:s['end_sample_exclusive']], sr, OUT / 'hipi-cover.png', 1000, 540)

doc = pymupdf.open(PAPER)
doc[3].get_pixmap(matrix=pymupdf.Matrix(5, 5), clip=pymupdf.Rect(313, 70, 559, 207)).save(str(OUT / 'comparison-figure-1.png'))
doc[4].get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=pymupdf.Rect(53, 70, 559, 247)).save(str(OUT / 'framework-figure-2.png'))
doc[10].get_pixmap(matrix=pymupdf.Matrix(3, 3), clip=pymupdf.Rect(50, 68, 562, 240)).save(str(OUT / 'security-figure-3.png'))
doc[5].get_pixmap(matrix=pymupdf.Matrix(2.4, 2.4), clip=pymupdf.Rect(52, 48, 560, 290)).save(str(OUT / 'selection-table-1.png'))

# Preserve original abstract wording; repair PDF line-end wrapping only.
raw = '\n'.join(page.get_text() for page in doc)
abstract = raw.split('Abstract—', 1)[1].split('1. Introduction', 1)[0]
def repair_hyphenation(text):
    compounds = {'human-easy', 'human-reference', 'reverse-capability', 'temporal-order'}
    return re.sub(r'(\w+)-\n(\w+)', lambda m: m[1] + ('-' if m[1] + '-' + m[2] in compounds else '') + m[2], text)


abstract = repair_hyphenation(abstract)
abstract = re.sub(r'\s+', ' ', abstract).strip()
records['abstract'] = abstract

# Full original discussion paragraphs, only PDF wrapping repaired. Citations remain in source data.
discussion = raw.split('7. Discussion', 1)[1].split('8. Conclusion', 1)[0]
headings = ['Individual Perceptual Variability', 'Broader Reverse-Capability Instantiations', 'Attacker-Model Scope and Stronger Adaptive Attacks']
records['discussion'] = []
for i, heading in enumerate(headings):
    if i == 2:
        part = discussion.split('Attacker-Model Scope and Stronger Adaptive Attacks.', 1)[1]
    else:
        part = discussion.split(heading + '.', 1)[1].split(headings[i + 1] + '.', 1)[0]
    part = repair_hyphenation(part)
    part = re.sub(r'\s+', ' ', part).strip().replace('y† H(x)', 'y†H(x)')
    records['discussion'].append({'title': heading, 'text': part})
records['usability'] = [
    ['HIPI',78,51.1,22,2.68], ['YINGCHEN',90,28.6,12,3.10], ['Composite',76,81.7,28,None],
    ['Control',18,24.9,48,1.96], ['Math',90,16.3,18,3.34], ['Character',84,21.3,34,3.06],
    ['Pauses',94,22.7,18,4.10], ['Categories',96,25.9,32,3.38], ['aaeCAPTCHA',12,36.6,68,1.78],
    ['Yeehaw',24,28.5,74,1.66], ['Meutzner',38,41.6,50,1.50], ['Volcano',6,31.3,66,1.70],
]
records['acceptance'] = [['HIPI',78,19], ['YINGCHEN',90,17], ['HIPI + YINGCHEN',76,3]]
# Only selected public records are shipped; no research directory paths in runtime metadata.
def browser_safe(value):
    # Preserve 64-bit seed precision in public provenance, even though playback never uses seeds.
    if isinstance(value, dict):
        return {key: browser_safe(item) for key, item in value.items()}
    if isinstance(value, list):
        return [browser_safe(item) for item in value]
    return str(value) if isinstance(value, int) and abs(value) > 2**53 - 1 else value


Path('studio-site/assets/reverse-research-data.js').write_text(
    '/* Selected public artifact records; source details: docs/reverse-capability-provenance.json. */\nconst reverseResearch = ' + json.dumps(browser_safe(records), ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
Path('docs').mkdir(exist_ok=True)
Path('docs/reverse-capability-provenance.json').write_text(json.dumps(provenance, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print('Imported HIPI 004 and YINGCHEN 005, verified byte-for-byte; generated scientific plots only.')
