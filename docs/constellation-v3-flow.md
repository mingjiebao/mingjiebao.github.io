# Constellation V3 — Flow

Local-only motion iteration. Existing typography, asymmetry, world anchors, content, canonical edges, Graph/Index and global WebGL light field are retained.

## Changed files

- `studio-site/assets/constellation-space.js`: shared elapsed/delta time, pointer state, camera zoom anchor, time-correct inertia, living text offsets, evolving cached fields, multiple decaying gravity influences, progressive relation drawing and semantic fades.
- `studio-site/assets/constellation-space.css`: inline-block text spans let presentation offsets move independently from stable button hit areas.
- `scripts/check-constellation.mjs`: active ambient motion is now expected to continue while visible, and to stop on route exit.

Pre-Flow renderer/style snapshots: `backups/constellation-pre-v3-flow/`.

## Motion architecture

One JavaScript requestAnimationFrame loop owns camera, elapsed time, pointer smoothing, focus and drawing. Current camera, target camera, drag velocity, permanent world anchors and temporary span offsets are distinct. All interpolated spatial/opacity states use elapsed delta time rather than a per-frame fraction.

Camera smoothing uses a 240ms exponential time constant, reaching roughly 95% in 720ms. Pan follows the gesture directly; release velocity is time-normalized and exponentially decays over 160ms. Cursor-centred zoom couples translation to the interpolated scale through a shared world-space zoom anchor. New pan/approach input clears the old zoom anchor, preventing competing transitions. Existing reader return snapshots and search navigation remain.

Pointer response uses 140ms smoothing with decaying energy. Its local Gaussian disturbance acts on decorative samples only, with bounded velocity. Each thought's text has an ID-determined phase, up to approximately 1–2px of visual displacement and 0.25° additional rotation; hover/selection/reading settles this motion. Buttons retain stable camera-projected hit areas. Type-size and semantic-opacity interpolation are delta-time based.

Cached open line bundles evolve through coherent spatial vector displacement on a roughly 23-second time scale, without random re-generation or particle spawning. Focus gravity is stored per thought: new influence forms with a 240ms time constant, while old influence relaxes over 850ms. Different influence lifetimes overlap instead of teleporting the whole deformation centre. Nothing writes back to node coordinates or graph edges.

True relationships use existing edge records only. Their opacity evolves over 320ms and normalized cubic-curve progress reveals the path gradually; old paths fade out. Decorative lines remain finer/lower contrast and have no endpoints, hit targets or relationship semantics. Reader entry/exit continue using the established browser-native transitions; no second JavaScript animation loop is introduced.

Visible normal-motion scenes keep their ambient loop alive. Hidden routes/tabs cancel it, reset the clock and stop gestures; return resumes without a large time jump. Reduced motion disables ambient displacement and dynamic field deformation, snaps navigation, and retains static readable relations. No extra visitor-facing explanation was added.

## Browser verification

- Existing Constellation tests: desktop, 320/390/768px, keyboard, actual mobile touch pinch, cursor-centred camera math, search, three modes, old/new permalinks, reader return, reduced motion, source immutability and route cleanup.
- Additional normal-motion checks: different canvas output while idle, pointer energy/disturbance, multiple overlapping gravity influences after focus switch, identical world anchors before/after, and zero page errors.
- Studio regression: navigation, assets, Appearance and mobile passed.
- Local 1,000-node fixture: approximately 1.6ms median / 5.3ms P95 JavaScript draw in one run; fixtures are test-only. This measures drawing work, not an end-to-end frame-rate guarantee.

Preview: `http://localhost:4193/#constellation`

Screenshot: `output/playwright/constellation-v3-flow.png`.

No commit or deployment.
