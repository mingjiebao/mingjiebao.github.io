/* Editable example constellation. These edges are manual design examples,
   not inferred relationships or claims about published writing / reading history.
   Nodes: id, title, type, description?, content?, media?, links?, relatedWorks?, date?.
   Work nodes reference the shared Works registry via workId; title/media are not copied.
   Edges: source, target, label?. Add fragment/reference nodes only with approved content. */
const thoughtGraphData = {
  nodes: [
    { id: 'memory', title: 'Memory', type: 'concept', x: 280, y: 170 },
    { id: 'relationships', title: 'Relationships', type: 'concept', x: 570, y: 380 },
    { id: 'language', title: 'Language', type: 'concept', x: 980, y: 175 },
    { id: 'identity', title: 'Identity', type: 'concept', x: 330, y: 630 },
    { id: 'perception', title: 'Perception', type: 'concept', x: 1000, y: 630 },
    { id: 'agency', title: 'Agency', type: 'concept', x: 660, y: 130 },
    { id: 'music', title: 'Music', type: 'concept', x: 740, y: 730 },
    { id: 'intelligence', title: 'Intelligence', type: 'concept', x: 1260, y: 430 },
    { id: 'he-she-they-ze', title: 'He / She / They / Ze', type: 'writing', reserved: true, x: 100, y: 690 },
    { id: 'my-vision', title: 'My Vision', type: 'writing', reserved: true, x: 1190, y: 50 },
    ...works.map((work, i) => ({ id: 'work-' + work.id, type: 'work', workId: work.id,
      x: 750 + Math.cos(i * 2.39996) * (510 + i % 3 * 80),
      y: 440 + Math.sin(i * 2.39996) * (320 + i % 3 * 50) }))
  ],
  edges: [
    ['memory', 'relationships'], ['relationships', 'identity'], ['relationships', 'agency'],
    ['relationships', 'language'], ['language', 'intelligence'], ['agency', 'intelligence'],
    ['music', 'perception'], ['perception', 'intelligence'], ['identity', 'music'],
    ['memory', 'work-we-have-a-history'], ['relationships', 'work-we-have-a-history'],
    ['relationships', 'work-whatever-we-are'], ['identity', 'work-whatever-we-are'],
    ['identity', 'he-she-they-ze'], ['language', 'he-she-they-ze'],
    ['my-vision', 'intelligence'], ['my-vision', 'perception'], ['my-vision', 'relationships'], ['my-vision', 'language'],
    ['language', 'work-modellect'], ['intelligence', 'work-throb'],
    ['relationships', 'work-i-just-wanna-talk-that-shit'], ['agency', 'work-personal-system'],
    ['perception', 'work-reverse-capability'], ['perception', 'work-blindguide'],
    ['perception', 'work-adaptive-roi-image-encryption'], ['perception', 'work-cocktailcaptcha'],
    ['intelligence', 'work-listen-reason-bypass'], ['intelligence', 'work-trustworthy-embodied-ai'],
    ['music', 'work-im-a-ratlike-m0use'], ['music', 'work-symbolic-automata'], ['music', 'work-tryna-cry-but-im-dry'],
    ['identity', 'work-mbu']
  ].map(([source, target]) => ({ source, target }))
};
