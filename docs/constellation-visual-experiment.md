# Constellation — typography and field experiment

Local visual iteration over V2. Only `assets/constellation-space.js`, `constellation-space.css` and the shared reader's Constellation-only transition branch in `thought-graph.js` changed. Tests extended in `scripts/check-constellation.mjs`. No content, edge, node coordinate, global light-field or Graph/Index functionality changes.

## Appearance and motion

- Strong viewing planes: current desktop overview ranges from roughly 25px to 200px, with foreground typography intentionally bleeding past the canvas edge. Size derives from existing presentation metadata/ID-stable visual planes, never degree, importance, references or text length. Near scale converges toward readable typography; the focused title is fully framed on mobile.
- Selection has no rectangle, fill, border or box shadow. Clarity, contrast, a small underline and nearby relations identify focus; the underline also provides keyboard focus feedback.
- Uniform particles removed. Cached, asymmetric open line bundles and broken surveying strokes occupy selected regions, leaving the rest empty. They are decorative, noninteractive and do not encode extra relationships.
- A Gaussian local pull plus small tangential displacement bends only rendered line samples around focus. Original node world coordinates remain unchanged. The deformation rises and subsides with interpolated focus strength; reduced-motion keeps it static/unwarped.
- Camera interpolation uses elapsed time with a 115ms smoothing constant. Typography, optical blur, relation curvature/opacity and field density vary continuously with zoom. Reader entry takes 500ms; exit takes 240ms, with cancellation/version protection against rapid reopen. Mobile resize refocuses the selected title above the bottom reader.
- Rendering settles after interaction; hidden routes stop animation. Reduced-motion disables camera/field/reader animation. No explanatory manifesto was added to the page.

## Visual research

Reference directions, not copied artwork or assets:

- [Julie Mehretu — Whitney exhibition guide](https://whitney.org/guides/66): layered spatial marks and open linework informed the sparse, interrupted line bundles.
- [Computational models for expressive dimensional typography — MIT](https://dspace.mit.edu/entities/publication/92b80182-c033-4bb1-9d1e-a03ddb039991): Peter Cho's thesis advised by John Maeda, consulted for dimensional typographic thinking.
- [Ryoji Ikeda — datamatics](https://www.ryojiikeda.com/project/datamatics/): a reference for calculated marks and changes of information density.
- [Mark Lombardi — Narrative structures, Cabinet](https://cabinetmagazine.org/issues/2/lombardi.php): a reference for restrained relational curves; only existing canonical edges are drawn as relationships.

## Verification and rollback

Chromium checks cover 320/390/768/1440px, actual touch pinch, keyboard, old/new permalinks, search, reader return, all three modes, reduced motion, transparent selection, >5× distant type scale, stable node coordinates during deformation and idle animation stop. Existing Studio regression passed. The 1,000-node fixture remains test-only; latest raw timing is in `output/playwright/constellation-performance.json` (about 1ms median / 2.8ms P95 JavaScript drawing in the local run, not an end-to-end FPS guarantee).

Previous V2 preserved in `backups/constellation-v2-20261216-visual-base/`, with file hashes. `restore.ps1` restores only the three modified presentation files and refreshes local preview output. It does not deploy or change Git. The extra graph CSS/data snapshots are retained for reference; the data source itself was not modified by this iteration.

Preview: `http://localhost:4193/#constellation`

Screenshots: `output/playwright/constellation-art-distant.png`, `constellation-art-approach.png`, `constellation-art-reader.png`, `constellation-art-mobile.png`.

No commit or deployment.
