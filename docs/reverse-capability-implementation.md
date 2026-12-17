# When Being Wrong Is Right — Studio implementation

Local only. No commit, deployment, analytics or response collection. Existing unrelated local changes retained.

## Files

- `studio-site/assets/project-reverse.js`: project metadata, two independent listening tasks, input validation, answer reveal, spectrogram/timeline markup, segment selection/replay, framework SVG, paper sections and lifecycle.
- `studio-site/assets/project-reverse.css`: work-local responsive styles; existing font roles, lavender tokens and light field retained.
- `studio-site/assets/reverse-research-data.js`: only two selected public challenge records, verbatim abstract/discussion (PDF wrapping repaired), Table 4 and acceptance data.
- `studio-site/assets/reverse-capability/`: two byte-identical WAV files; two calculated HIPI spectrograms; original Figure 3 and Table 1 crops.
- `studio-site/studio.js`: replace the existing `reverse-capability` registry entry with the rich project; add optional corresponding-author rendering.
- `studio-site/index.html`: load the work-local module, data and stylesheet.
- `studio-site/assets/thought-graph-data.js`: four concept metadata entries; work relationships use the shared registry and existing edge deduplication.
- `scripts/prepare-reverse-assets.py`: optional, manual read-only research import and scientific plotting utility; not a build dependency.
- `scripts/check-reverse.mjs`: source/hash, media, interaction, lifecycle and responsive checks.
- `scripts/check-studio.mjs`: expected graph size changes from 33 to 37.
- `scripts/serve.mjs`: standard Content-Length, HEAD and byte-range responses for accurate local audio duration and seeking.
- `docs/reverse-capability-provenance.json`: full original paths, versions, hashes, answer sources and figure provenance.

## Research asset selection

Source root: `F:/Projects/Research/Shepard-Tone-Audio-CAPTCHA/` (read only).

Public reproducibility artifact, manifest schema 1:

| Task | Original relative path under source root | Version | Human reference | Physical truth |
| --- | --- | --- | --- | --- |
| HIPI | `artifacts/03_evaluation_data/hipi/hipi_004.wav` | seed 314159, challenge hipi_004 | FLNR | LRRL |
| YINGCHEN | `artifacts/03_evaluation_data/yingchen/yingchen_005.wav` | seed 161803, challenge yingchen_005 | 5 | 13 |

The public artifact is documented by the repository README, generation README and history (`e287c690`, `bc501eef`); it is not selected by modification time. The duplicate `reverse-capability-artifact` records and WAV hashes agree. Challenge definitions, class mappings, four/ten stimulus assembly and gaps match the supplied paper Section 5.2 / Table 2. Earlier pre-final/frozen evaluation collections are not silently substituted.

HIPI contains downward Shepard–Risset, upward small-span high-frequency glide, upward moving spectral-ridge noise and upward Shepard–Risset. YINGCHEN contains all four classes: LF, SS, A, SA, LF, SS, SS, SA, LF, A. Its ten generated stimuli contain thirteen physical events and contribute five human-reference events.

Answers come directly from each original public manifest and are cross-checked against `artifacts/01_generation/challenge_generation/hipi.py`, `yingchen.py`, and paper Table 2. Model outputs are not used.

The site copies the original mono 48 kHz, 24-bit PCM WAV bytes. SHA-256 verification is performed during import and tests. There is no regeneration, normalization, resampling, compression, EQ or gain processing. Browser playback remains at the visitor's system volume. Only scientific plots analyze the samples; this never touches playback.

## Figures and research data

- Abstract: full original PDF abstract, repairing only PDF wrapping/hyphenation.
- Framework: original Figure 1 from PDF page 4 replaces the redrawn toggle diagram; MathML definitions and the verifier's acceptance condition remain below it.
- Design: original Figure 2 from PDF page 5 precedes the design principles and screening flow (9 base → 13 candidate → 11 stable → 9 retained). This full framework/pipeline figure also serves as the Gallery cover. Original Table 1 remains available in a disclosure. Both figures preserve original colors and open at full resolution in a new tab.
- Spectrogram: selected original HIPI signal after the instruction, Hann STFT 4096 / hop 1024, log frequency 40–20000 Hz; display −100 to −20 dBFS relative to full-scale STFT amplitude. The spectrogram remains in the post-answer analysis; it is no longer the Gallery cover.
- YINGCHEN: two rows share original WAV sample time. SS is split at original silent-gap boundaries; gap markers locate intervals too small to resolve at the whole-clip scale. Detail reports exact samples and milliseconds. Reference row is expected perception, never a visitor measurement.
- Paired bars: HAR 78/90/76%, maximum observed MAR 19/17/3%, common 0–100% scale. No complementary-probability interpretation.
- Security: original Figure 3, page 11 of the supplied PDF, rendered as a crop. No numeric values inferred from pixels. Caption identifies seven LALMs, eight attack strategies and nine baselines; baseline overall maximum MAR 45–100%.
- Usability: all twelve Table 4 rows; composite satisfaction remains missing.
- LMR/OCR: Section 6.4 definitions; OCR explicitly does not measure exact physical-count recovery.
- Discussion: three original Section 7 paragraphs; full-paper reference link. Device/sample/attack-scope caveats retained without future security claims.

## Interaction and accessibility

Both tasks can be used independently and do not gate reading. No autoplay. Original audio loads on first playback/seek; charts use lazy images. The HIPI table/spectrogram and YINGCHEN timeline/answers are not inserted until submission.

HIPI: four radio groups plus four-letter keyboard entry; case and permitted separators normalize before submission. YINGCHEN: a nonnegative integer with no hint of the physical stimulus count before answering. Incomplete/invalid submissions are disabled. Three answers fade in sequentially; reduced motion removes the animation.

Playback, progress and chart cursor read actual `audio.currentTime`. Segment replay uses original sample boundaries. Changing tabs pauses audio; other media playback is exclusive. Leaving the route stops playback, cancels animation frames and removes document listeners. Opening a different project disposes old component listeners. Reset clears the selected task only.

On narrow screens the four response positions stack with at least 44px targets. Data tables/plots scroll within their own regions; the page does not overflow horizontally. Tabs support arrows/Home/End, native inputs support keyboard entry, focus is visible, and all reference links open in a new tab.

## Verification

Passed Chromium checks:

- `node scripts/check-reverse.mjs`: WAV SHA-256, class answers/counts, range responses, finite duration, seeking, precise segment endpoints, progressive reveal/reduced motion, input validation, tabs/keyboard, route cleanup, ten canonical connections, zero page errors/failed responses; 320/390/768/1440px.
- `node scripts/check-studio.mjs`: global navigation, legacy research URL, fonts, Appearance, other project interactions and mobile layout.
- `node scripts/check-history.mjs`: existing history source archive, four interactions, keyboard, replay, anchors and responsive layouts.

Preview: `http://localhost:4193/#project-reverse-capability`.

Screenshots: `output/playwright/reverse-desktop.png`, `reverse-320.png`, `reverse-390.png`, `reverse-768.png`, `reverse-gallery.png`, `reverse-mobile-controls.png`, `reverse-mobile-reveal.png`, `reverse-evaluation-1440.png`.
