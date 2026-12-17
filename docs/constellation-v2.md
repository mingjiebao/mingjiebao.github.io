# Constellation V2 — local first version

## Name and routes

The navigation, page heading/title, accessible page label, article return link and Works connection headings now say **constellation** / **Constellation**. Internal `thoughts` keys and file names remain compatible; renaming the data keys would add migration risk without changing the interface.

- Default: `#constellation`
- Existing graph: `#constellation/graph`
- Text index: `#constellation/index`
- Node: `#constellation/node/<id>`
- Optional `?view=graph` / `?view=index` preserves the presentation of a selected node.
- Existing `#thoughts`, `#thoughts/index`, `#thoughts/node/<id>`, Vision and pronoun-article aliases remain valid.

## Modified files

- `studio-site/assets/constellation-space.js` — new independent Canvas 2D + DOM presentation engine.
- `studio-site/assets/constellation-space.css` — new presentation-local styling and mobile adaptation.
- `studio-site/assets/thought-graph.js` — three-mode integration, shared search, existing reader, selection/permalink/camera coordination. Graph and Index remain intact.
- `studio-site/assets/thought-graph-data.js` — optional presentation metadata on existing records only; no new nodes, edges, prose or dates.
- `studio-site/index.html` — navigation/name, three mode controls, shared search, canvas host and asset loading.
- `studio-site/studio.js` — new route alias, navigation state/title and article return label.
- `studio-site/assets/graph-primitives.js`, `project-history.js` — new canonical links and visible connection heading; Works layouts unchanged.
- `scripts/check-constellation.mjs` — functional, touch, responsive and performance checks; synthetic fixtures exist only here.
- `scripts/check-studio.mjs`, `check-reverse.mjs` — update navigation and connection URL expectations.

## Architecture

All three modes resolve the same `thoughtGraphData` nodes/edges and shared Works records. The renderer never adds semantic relationships or mutates this data. The existing panel renders actual content, media, references, work links, neighbors and permalink. Empty content stays empty; reserved writing remains unpublished.

The new renderer uses a Canvas for low-opacity traces and local relationship curves, with DOM buttons for visible text and keyboard interaction. Decorative traces have no hit targets or node semantics. No new graphics library or WebGL layer was added. Global cursor-light-field and portrait shaders are unchanged.

## Camera and semantic zoom

One camera `{x,y,z}` projects a world point as `(x + worldX*z, y + worldY*z)` for both layers. Wheel/trackpad and touch pinch preserve the world point under the cursor/midpoint. Camera interpolation approaches its target by 20% per animation frame; reduced motion snaps directly. Drag inertia is capped at 12px/frame and decays by 0.78 until stable.

Concept visibility normally interpolates over zoom 0.1–0.45; works/other material over 0.65–1.25, with optional per-node ranges. Smoothstep opacity, continuous font sizing and a retained-label priority bonus stabilize transitions. Fonts render directly at screen resolution, not as a magnified canvas texture. Labels entering/leaving the screen fade; selected text receives priority.

Single click approaches a thought. A 190ms click disambiguation prevents camera motion from moving a label away before double click. Double click, keyboard Enter/Space or the small `read … →` control enters the existing reader. Closing restores the saved pre-reading camera. Search results approach/open the actual matching node without requiring Index.

Hover/focus shows at most four directly defined relationships. Selection can show all direct neighbors. Curves interpolate their opacity; unrelated edges stay absent. Graph retains full relationship visibility, local graph, node dragging, pan and zoom.

Overview returns to the starting composition; fit frames the focused neighborhood, or the whole constellation if no thought is focused. Resize preserves the camera's world center.

## Layout, visibility and manual editing

World positions are stable and independent of the old graph's screen coordinates. Some existing concepts and works have manually authored `constellationPosition`. Other nodes use an ID hash and an existing, explicitly connected manual anchor; disconnected thoughts receive an independent deterministic position. No new connection is invented to place an isolated thought.

New nodes do not trigger a force simulation or array-wide re-layout. Changing an existing fallback node's connections to manually positioned anchors can change its fallback placement; assign a permanent position when that composition should be fixed.

Optional fields on the existing canonical node:

```js
constellationPosition: { x: -680, y: -180 },
visualScale: 1.18,
visibilityRange: [0.1, 0.45], // start / fully visible zoom
labelPriority: 120,
visualTreatment: 'quiet'
```

These fields describe presentation, never importance, influence, relationship strength or a category hierarchy. `My Vision` receives no special central role.

A 512-world-unit spatial grid selects viewport candidates. A separate 96-screen-pixel collision grid suppresses overlapping labels; retained labels get a small stability bonus. Off-screen/suppressed labels are removed after their fade instead of leaving all nodes as visible DOM. Searches and Index keep every canonical entry reachable.

To add a thought, append its real node to `thoughtGraphData.nodes` with `id`, `title`, `type` and only verified optional content. Add an edge only when explicitly intended. Work nodes continue to derive from the Works registry, avoiding duplicate titles/content. To fix a composition, supply world coordinates on that record.

`createdAt`, `updatedAt`, `revisions`, and edge `createdAt` / `removedAt` pass through as optional data. There is no timeline control, fabricated history or simulated revision content in this version.

## Lifecycle, accessibility and tradeoffs

Visible text uses named DOM buttons. Keyboard search, native tab order, Enter/Space, stage arrow-key panning and plus/minus zoom are available. Index and Graph are alternative access paths. Mobile uses touch drag/pinch and the established bottom reader. Text in the reader remains selectable; spatial labels preserve the existing nonselectable interaction behavior.

Canvas resolution follows device pixel ratio, capped at 2. Camera/opacity rendering uses requestAnimationFrame. Decorative drift runs briefly after interaction, then settles rather than repainting indefinitely. Hidden tabs/routes stop animation; renderer destruction disconnects observers/listeners and clears frames/timers. Existing graph simulation remains separate and is not used by Constellation.

The full existing graph renderer was deliberately retained rather than rewritten for the new mode. The large-scale measurements below concern the new Constellation engine, not 1,000-node force simulation or end-to-end GPU frame rate. The first version does not add time travel or edit graph content in the browser.

## Verification and performance

Chromium, 1440×900 desktop and 320/390/768px responsive widths; an additional 390px mobile context exercises actual two-finger CDP touch events. Checked default composition, label overlap, approach/reader scales, cursor-anchored zoom, drag, double click, keyboard, search, reader return, mode selection, old/new permalinks, data immutability, reduced motion, animated idle stop, route cleanup and console errors.

Local Canvas/DOM JavaScript measurements, 80 paints per case (not a cross-device guarantee):

| Nodes | Setup | Median paint | P95 paint | Maximum visible labels |
|---|---:|---:|---:|---:|
| 37 actual | — | 0.2ms | 0.4ms | 7 |
| 200 fixture | 0.8ms | 0.1ms | 0.9ms | 10 |
| 1,000 fixture | 1.3ms | 0.6ms | 2.3ms | 25 |

The 200/1,000-node fixtures are generated only inside the local test and destroyed afterwards. No synthetic material is shipped in the site archive. Raw results: `output/playwright/constellation-performance.json`.

Passed `check-constellation.mjs`, `check-studio.mjs`, `check-history.mjs` and `check-reverse.mjs`. No browser page errors in these checks. Home, Works and About retain their existing layouts and interactions.

## Preview and screenshots

Local preview: `http://localhost:4193/#constellation`

- `output/playwright/constellation-distant.png`
- `output/playwright/constellation-approaching.png`
- `output/playwright/constellation-reading.png`
- `output/playwright/constellation-320.png`, `constellation-390.png`, `constellation-768.png`
- `output/playwright/constellation-touch-390.png`

Local implementation only; no commit or deployment. Existing unrelated local changes preserved.
