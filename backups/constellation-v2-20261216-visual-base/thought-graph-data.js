/* Editable example constellation. These edges are manual design examples,
   not inferred relationships or claims about published writing / reading history.
   Nodes: id, title, type, description?, content?, media?, links?, relatedWorks?, date?.
   Work nodes reference the shared Works registry via workId; title/media are not copied.
   Edges: source, target, label?. Add fragment/reference nodes only with approved content. */
const thoughtGraphData = {
  nodes: [
    { id: 'memory', title: 'Memory', type: 'concept', x: 280, y: 170, constellationPosition: { x: -680, y: -180 }, visualScale: 1.18, labelPriority: 120 },
    { id: 'relationships', title: 'Relationships', type: 'concept', x: 570, y: 380, constellationPosition: { x: 200, y: 80 }, visualScale: 1.08 },
    { id: 'language', title: 'Language', type: 'concept', x: 980, y: 175, constellationPosition: { x: 980, y: -160 }, visualScale: .92 },
    { id: 'identity', title: 'Identity', type: 'concept', x: 330, y: 630, constellationPosition: { x: -400, y: 520 }, visualScale: .86 },
    { id: 'perception', title: 'Perception', type: 'concept', x: 1000, y: 630, constellationPosition: { x: 800, y: 560 }, visualScale: 1.13 },
    { id: 'agency', title: 'Agency', type: 'concept', x: 660, y: 130, constellationPosition: { x: 550, y: -800 }, visualScale: .85 },
    { id: 'music', title: 'Music', type: 'concept', x: 740, y: 730, constellationPosition: { x: -1450, y: 300 }, visualScale: 1.15 },
    { id: 'intelligence', title: 'Intelligence', type: 'concept', x: 1260, y: 430, constellationPosition: { x: 1600, y: 100 } },
    { id: 'shared-history', title: 'Shared History', type: 'concept', x: 120, y: 340, constellationPosition: { x: -1050, y: -40 }, visualScale: .72, visibilityRange: [.6,1.1] },
    { id: 'relational-irreplaceability', title: 'Relational Irreplaceability', type: 'concept', x: 400, y: 450, constellationPosition: { x: -500, y: -500 }, visualScale: .65, visibilityRange: [.65,1.15] },
    { id: 'relationship-anarchy', title: 'Relationship Anarchy', type: 'concept', x: 100, y: 540 },
    { id: 'queer-phenomenology', title: 'Queer Phenomenology', type: 'concept', x: 1200, y: 280 },
    { id: 'queer-futurity', title: 'Queer Futurity', type: 'concept', x: 1310, y: 650 },
    { id: 'queer-joy', title: 'Queer Joy', type: 'concept', x: 670, y: 860 },
    { id: 'play', title: 'Play', type: 'concept', x: 1040, y: 820, constellationPosition: { x: -1000, y: -700 }, visualScale: .8 },
    { id: 'psychoacoustics', title: 'Psychoacoustics', type: 'concept', x: 1360, y: 780 },
    { id: 'human-machine-differences', title: 'Human–Machine Differences', type: 'concept', x: 1470, y: 540 },
    { id: 'reverse-capability', title: 'Reverse-Capability', type: 'concept', x: 1510, y: 210 },
    { id: 'trustworthy-ai', title: 'Trustworthy AI', type: 'concept', x: 1120, y: -80 },
    { id: 'he-she-they-ze', title: 'He / She / They / Ze', type: 'writing', reserved: true, x: 100, y: 690 },
    { id: 'my-vision', title: 'My Vision', type: 'writing', reserved: true, x: 1190, y: 50 },
    ...works.map((work, i) => ({ id: 'work-' + work.id, type: 'work', workId: work.id,
      ...(work.id === 'we-have-a-history' ? { constellationPosition: { x:-850,y:40 } } : {}),
      ...(work.id === 'whatever-we-are' ? { constellationPosition: { x:-250,y:-30 } } : {}),
      x: 750 + Math.cos(i * 2.39996) * (510 + i % 3 * 80),
      y: 440 + Math.sin(i * 2.39996) * (320 + i % 3 * 50) }))
  ],
  edges: [
    ['memory', 'relationships'], ['relationships', 'identity'], ['relationships', 'agency'],
    ['relationships', 'language'], ['language', 'intelligence'], ['agency', 'intelligence'],
    ['music', 'perception'], ['perception', 'intelligence'], ['identity', 'music'],
    ['identity', 'he-she-they-ze'], ['language', 'he-she-they-ze'],
    ['my-vision', 'intelligence'], ['my-vision', 'perception'], ['my-vision', 'relationships'], ['my-vision', 'language'],
    ['language', 'work-modellect'], ['intelligence', 'work-throb'],
    ['relationships', 'work-i-just-wanna-talk-that-shit'], ['agency', 'work-personal-system'],
    ['perception', 'work-reverse-capability'], ['perception', 'work-blindguide'],
    ['perception', 'work-adaptive-roi-image-encryption'], ['perception', 'work-cocktailcaptcha'],
    ['intelligence', 'work-listen-reason-bypass'], ['intelligence', 'work-trustworthy-embodied-ai'],
    ['music', 'work-im-a-ratlike-m0use'], ['music', 'work-symbolic-automata'], ['music', 'work-tryna-cry-but-im-dry'],
    ['identity', 'work-mbu']
  ].map(([source, target]) => ({ source, target })).concat(
    works.flatMap(work => [
      ...(work.connections?.thoughts || []).map(target => ({ source: 'work-' + work.id, target })),
      ...(work.relatedWorks || []).filter(id => projects[id]).map(id => ({ source: 'work-' + work.id, target: 'work-' + id }))
    ])
  )
};
// Relations are undirected: references from both Works still draw one connection.
const thoughtEdgeKeys = new Set();
thoughtGraphData.edges = thoughtGraphData.edges.filter(edge => {
  const key = [edge.source, edge.target].sort().join('|');
  if (thoughtEdgeKeys.has(key)) return false;
  thoughtEdgeKeys.add(key);
  return true;
});
window.thoughtGraphRegistry = thoughtGraphData;
