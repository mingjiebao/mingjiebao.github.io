const projects = {
  'reverse-capability': {
    title: 'Reverse-Capability',
    status: 'Prototype placeholder',
    art: 'ink',
    detail: {
      introduction: 'Research introduction reserved for an approved project summary.',
      facts: { Role: 'To be added', Team: 'To be added', Institution: 'To be added', Year: 'To be added', Status: 'Prototype placeholder' },
      links: [{ label: 'Paper' }, { label: 'Code' }, { label: 'Demo' }],
      modules: [
        { blocks: [{ type: 'figure', caption: 'Teaser figure placeholder. No research artifact is shown.' }] },
        { title: 'Motivation', blocks: [{ type: 'text', text: 'Space for the research question and its context.' }] },
        { title: 'Research Approach', blocks: [{ type: 'text', text: 'Space for an approved description of the approach.' }] },
        { title: 'System Architecture / Methodology', blocks: [
          { type: 'text', text: 'Space for a system overview, methodology figure, or notation.' },
          { type: 'demo', label: 'Show an example module', text: 'This interactive disclosure previews the embed layout.' }
        ] },
        { title: 'Experiments & Results', blocks: [
          { type: 'text', text: 'Experiment descriptions, results, and figures will be added when ready.' },
          { type: 'table', caption: 'Results table placeholder', columns: ['Evaluation', 'Results'], rows: [['To be added', '—']] }
        ] },
        { title: 'Discussion', blocks: [{ type: 'text', text: 'Space for interpretation, limitations, and open questions.' }] },
        { title: 'Project Links', blocks: [{ type: 'links', items: [{ label: 'Paper' }, { label: 'Code' }, { label: 'Demo' }] }] },
        { title: 'Publications', blocks: [{ type: 'publications', entries: [] }] }
      ]
    }
  },

  'reading-patterns': { title: 'Reading Patterns', paper: 'Reading Patterns Across Small Visual Collections', authors: 'Sample author A, Sample author B', status: 'Example manuscript', art: 'blue', copy: 'A sample study of how layout changes the way a small collection is read.' },
  'folded-light': { title: 'Folded Light', paper: 'Folded Light: Studying Light Through Layered Surfaces', authors: 'Sample author C, Sample author D', status: 'Example work in progress', art: 'clay', copy: 'A sample object study using layered planes and a changing light source.' },
  'margin-notes': { title: 'Margin Notes', paper: 'Margin Notes as a Shared Annotation Interface', authors: 'Sample author A, Sample author E', status: 'Example preprint', art: 'ink', copy: 'An interface concept for leaving short annotations beside a shared text.' },
  'modular-tray': { title: 'Modular Tray', art: 'green', copy: 'An arrangement of small containers built around a common footprint.' },
  'quiet-index': { title: 'Quiet Index', art: 'sand', copy: 'A lightweight interface for sorting and browsing saved fragments.' },
  'evening-loop': { title: 'Evening Loop', art: 'violet', status: 'Instrumental sketch', copy: 'A sample entry for a short instrumental work.' },
  'two-notes': { title: 'Two Notes', art: 'ink', status: 'Arrangement study', copy: 'A sample entry for a spare, two-part arrangement.' },
  'color-clock': { title: 'Color Clock', art: 'green', status: 'Visual experiment', copy: 'A small visual concept in which palettes shift over time.' },
  'paper-grid': { title: 'Paper Grid', art: 'clay', status: 'Material experiment', copy: 'A layout experiment made from a repeated folded unit.' }
};


/* Each record can supply its own facts, links, and ordered modules. */
projects['modular-tray'].detail = {
  facts: { Discipline: 'Product design', Format: 'Physical concept', Status: 'Sample project' },
  modules: [
    { blocks: [{ type: 'artwork', caption: 'Illustrative artwork for the tray concept.' }] },
    { title: 'Design brief', blocks: [{ type: 'text', text: 'Explore how small desk objects might share a footprint while remaining easy to rearrange.' }] },
    { title: 'Assembly study', blocks: [{ type: 'table', caption: 'Concept components', columns: ['Component', 'Purpose'], rows: [['Base', 'Keeps modules aligned'], ['Insert', 'Holds smaller objects']] }] }
  ]
};

projects['evening-loop'].detail = {
  facts: { Format: 'Instrumental sketch', Instrumentation: 'Synthesized tones', Status: 'Sample project' },
  modules: [
    { title: 'Listen', blocks: [{ type: 'audio', label: 'Evening Loop playback sample', sampleTone: true, caption: 'A short synthesized sample for testing the player.' }] },
    { title: 'Listening notes', blocks: [{ type: 'text', text: 'This sketch tests a quiet, slowly changing texture with a short fade at both ends.' }] },
    { blocks: [{ type: 'artwork', compact: true, caption: 'Cover study.' }] }
  ]
};

projects['color-clock'].detail = {
  facts: { Medium: 'Browser study', Format: 'Palette prototype', Status: 'Sample project' },
  modules: [
    { title: 'Try the prototype', blocks: [{ type: 'demo', label: 'Reveal the alternate palette', text: 'Compare the second palette with the original.', alternateArt: 'violet' }] },
    { blocks: [{ type: 'artwork', compact: true, caption: 'Original palette.' }] },
    { title: 'Prompt', blocks: [{ type: 'text', text: 'What changes in the reading of a shape when only its palette changes?' }] }
  ]
};

const catalog = [
  { id: 'research', title: 'Research', layout: 'three papers', items: ['reverse-capability', 'reading-patterns', 'folded-light', 'margin-notes'] },
  { id: 'design', title: 'Design & Engineering', layout: 'three', groups: [
    { title: 'Objects & systems', items: ['folded-light', 'modular-tray', 'paper-grid'] },
    { title: 'Digital interfaces', items: ['margin-notes', 'quiet-index', 'color-clock'] }
  ] },
  { id: 'music', title: 'Music', layout: 'music-list', items: ['evening-loop', 'two-notes'] },
  { id: 'experiments', title: 'Experiments', layout: 'experiment-list', items: ['color-clock', 'paper-grid'] }
];

function art(project) {
  const thumbnail = project.thumbnail && mediaImage(project.thumbnail);
  if (thumbnail) return '<div class="work-art media-thumbnail">' + thumbnail + '</div>';
  return '<div class="work-art art-' + project.art + '" aria-hidden="true"><span></span></div>';
}
function entry(id, mode) {
  const project = projects[id];
  const paper = mode.includes('papers');
  const music = mode === 'music-list';
  const meta = paper
    ? (project.authors ? '<p class="authors">' + project.authors + '</p>' : '') + '<p class="work-status">' + project.status + '</p>'
    : project.status && (music || mode === 'experiment-list') ? '<p class="work-status">' + project.status + '</p>' : '';
  return '<article class="work-item"><a href="' + contentHref(project) + '">' + (music ? '' : art(project)) +
    '<h3>' + (paper ? project.paper || project.title : project.title) + '</h3>' + meta + '</a></article>';
}
function entries(items, mode) {
  return '<div class="work-grid ' + mode + '">' + items.map(id => entry(id, mode)).join('') + '</div>';
}



const escapeText = value => String(value ?? '').replace(/[&<>"']/g, character =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

function safeUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value, location.href);
    return ['https:', 'http:'].includes(url.protocol) ? escapeText(url.href) : '';
  } catch {
    return '';
  }
}

function projectLinks(links) {
  return '<ul class="project-links">' + links.map(({ label, url }) => {
    const href = safeUrl(url);
    return '<li>' + (href ? '<a href="' + href + '">' + escapeText(label) + ' ↗</a>'
      : '<span>' + escapeText(label) + ' · Pending</span>') + '</li>';
  }).join('') + '</ul>';
}

/* Modules are rendered in array order. Media URLs are optional; MathML comes from trusted local project data. */
/* Create a quiet, original two-second WAV for the prototype player. */
function makeAudioSample() {
  const rate = 16000;
  const samples = rate * 2;
  const bytes = new Uint8Array(44 + samples * 2);
  const wave = new DataView(bytes.buffer);
  function mark(offset, name) {
    bytes.set(new TextEncoder().encode(name), offset);
  }
  mark(0, 'RIFF');
  wave.setUint32(4, bytes.length - 8, true);
  mark(8, 'WAVEfmt ');
  wave.setUint32(16, 16, true);
  wave.setUint16(20, 1, true);
  wave.setUint16(22, 1, true);
  wave.setUint32(24, rate, true);
  wave.setUint32(28, rate * 2, true);
  wave.setUint16(32, 2, true);
  wave.setUint16(34, 16, true);
  mark(36, 'data');
  wave.setUint32(40, samples * 2, true);
  for (let index = 0; index < samples; index++) {
    const t = index / rate;
    const envelope = Math.sin(Math.PI * index / samples) ** 2;
    const chord = Math.sin(2 * Math.PI * 220 * t) + 0.5 * Math.sin(2 * Math.PI * 329.63 * t);
    wave.setInt16(44 + index * 2, 2200 * envelope * chord, true);
  }
  return 'data:audio/wav;base64,' + btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''));
}

/* Shared image and caption markup for projects, articles, portraits and albums. */
function mediaImage(item, src = safeUrl(item.src), loading = 'lazy') {
  if (!src) return '';
  const candidates = (item.variants || []).flatMap(variant => {
    const url = safeUrl(variant.src);
    return url && Number.isInteger(variant.width) && variant.width > 0 ? [url + ' ' + variant.width + 'w'] : [];
  });
  const sizes = item.sizes || '100vw';
  const dimensions = Number.isInteger(item.width) && item.width > 0 && Number.isInteger(item.height) && item.height > 0
    ? ' width="' + item.width + '" height="' + item.height + '"' : '';
  return '<img class="media-image" src="' + src + '" alt="' + escapeText(item.alt ?? item.caption ?? '') +
    '" loading="' + loading + '" decoding="async"' + dimensions +
    (candidates.length ? ' srcset="' + candidates.join(', ') + '" sizes="' + escapeText(sizes) + '"' : '') + '>';
}
function mediaCaption(text) {
  return text ? '<figcaption>' + escapeText(text) + '</figcaption>' : '';
}
function mediaPlaceholder(text, variant = '') {
  return '<span class="media-placeholder ' + variant + '" aria-hidden="true">' + escapeText(text) + '</span>';
}

function projectBlock(block, project) {
  const src = block.type === 'audio' && block.sampleTone ? makeAudioSample() : safeUrl(block.src);
  const caption = mediaCaption(block.caption);
  switch (block.type) {
    case 'text': return '<p>' + escapeText(block.text) + '</p>';
    case 'artwork': return '<figure' + (block.compact ? ' class="compact-artwork"' : '') + '>' +
      art(project) + caption + '</figure>';
    case 'figure': return '<figure>' + (mediaImage(block, src) || mediaPlaceholder('Teaser figure', 'teaser-placeholder')) + caption + '</figure>';
    case 'audio':
    case 'video': {
      const tag = block.type;
      if (!src) return '';
      const poster = tag === 'video' && safeUrl(block.poster);
      const tracks = (block.tracks || []).map(track => {
        const url = safeUrl(track.src);
        return url ? '<track kind="captions" src="' + url + '" srclang="' + escapeText(track.language || 'en') +
          '" label="' + escapeText(track.label || 'Captions') + '">' : '';
      }).join('');
      return '<figure class="media-player media-' + tag + '"><' + tag + ' controls preload="none"' +
        (tag === 'video' ? ' playsinline' : '') + (poster ? ' poster="' + poster + '"' : '') +
        ' src="' + src + '" aria-label="' + escapeText(block.label || tag) + '">' + tracks + '</' + tag + '>' + caption + '</figure>';
    }
    case 'math': return '<div class="project-scroll">' + block.mathml + '</div>';
    case 'table': return '<div class="project-scroll"><table><caption>' + escapeText(block.caption) +
      '</caption><thead><tr>' + block.columns.map(cell => '<th scope="col">' + escapeText(cell) + '</th>').join('') +
      '</tr></thead><tbody>' + block.rows.map(row => '<tr>' + row.map(cell => '<td>' + escapeText(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    case 'demo': return src ? '<figure><iframe src="' + src + '" loading="lazy" sandbox="allow-scripts" title="' +
      escapeText(block.label || 'Interactive demo') + '"></iframe>' + caption + '</figure>'
      : '<details><summary>' + escapeText(block.label || 'Interactive demo') + '</summary><p>' + escapeText(block.text) + '</p>' + (block.alternateArt ? art({ art: block.alternateArt }) : '') + '</details>';
    case 'links': return projectLinks(block.items);
    case 'publications': return block.entries.length ? block.entries.map(paper => {
      const doi = paper.doi?.trim();
      const links = [
        ...(doi ? [{ label: 'DOI', url: 'https://doi.org/' + doi.replace(/^https?:\/\/doi\.org\//i, '') }] : []),
        ...(paper.pdf ? [{ label: 'PDF', url: paper.pdf }] : [])
      ];
      return '<section class="publication"><h3>' + escapeText(paper.title) + '</h3>' +
        (paper.authors ? '<p>' + escapeText(Array.isArray(paper.authors) ? paper.authors.join(', ') : paper.authors) + '</p>' : '') +
        (paper.status ? '<p>' + escapeText(paper.status) + '</p>' : '') +
        (links.length ? projectLinks(links) : '') +
        (paper.abstract ? '<details><summary>Abstract</summary><p>' + escapeText(paper.abstract) + '</p></details>' : '') + '</section>';
    }).join('') : '<p>No publications listed in this preview.</p>';
    default: return '';
  }
}

function pauseMedia(view) {
  view.querySelectorAll('audio,video').forEach(player => player.pause());
}

function showProject(project) {
  pauseMedia(document.querySelector('#project'));
  const content = project.detail ?? {};
  const introduction = content.introduction ?? project.copy;
  const modules = content.modules ?? [{ blocks: [{ type: 'artwork' }] }];
  const facts = Object.entries(content.facts ?? { Authors: project.authors, Status: project.status }).filter(([, value]) => value);
  const body = modules.map(module => '<section class="project-module">' +
    (module.title ? '<h2>' + escapeText(module.title) + '</h2>' : '') +
    module.blocks.map(block => projectBlock(block, project)).join('') + '</section>').join('');
  document.querySelector('#project').innerHTML = '<article>' +
    '<div class="project-heading"><h1>' + escapeText(project.title) + '</h1>' +
    (introduction ? '<p class="project-intro">' + escapeText(introduction) + '</p>' : '') +
    '<p class="project-preview-meta">Prototype entry</p>' +
    (facts.length ? '<dl>' + facts.map(([label, value]) => '<div><dt>' + escapeText(label) +
      '</dt><dd>' + escapeText(value) + '</dd></div>').join('') + '</dl>' : '') +
    (content.links?.length ? projectLinks(content.links) : '') + '</div>' + body +
    '<div class="project-return"><a class="inline" href="#works">← All Works</a></div></article>';
}

/* About sections render only when their data is present. The preview query adds layout fixtures. */
const aboutContent = {
  profile: {
    name: 'Mingjie Bao',
    chineseName: '鮑明頡',
    ipa: '/miŋ˧˥ tɕjɛ˧˥ pɑʊ̯˥˩/',
    pronouns: 'they/them',
    pronounsHref: '#article-he-she-they-ze',
    identity: 'Computer Science undergraduate at Wuhan University.',
    paragraphs: [
      'My research interests include trustworthy AI, security, intelligent systems, language, and data systems. I am interested in where machine representations and human perception or interpretation diverge.',
      'Outside research, I make music, read philosophy and literature, and write. This site also collects engineering and creative work.'
    ],
    portrait: { localJpeg: '/9j/2wCEAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDIBCQkJDAsMGA0NGDIhHCEyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMv/AABEIAcwBzAMBIgACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APf6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooozQAUUUlAC0UmaTdQAuaWm5FG4UAOopu6jdQA6imbqN1AD6M1Huo3GgCTNGai3Ggk0ASUtRbjSg0DsSUUzdS5FAh1FNyKMigB1FNyKMigB1FIDS5oAKKM0UAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFJRSGgBaM03NIWoCwE00mmSyRwxNLLIqRoNzMxwFHck15P4u+L4R2sfCvlzyKSJL2RMoPZB/Efc8fWolJRWpvRw860uWCPW6bJIkK7pZFRfVjgV8yz+JfE9/k3Wv6gS3JEcxjX8lwKzZbd7ht1xPNMT1MkjN/M1g8QkerDJaj3Z9MXHifQLUkT63p8ZHUNcoD/Os+f4h+Ebf7+vWjf8AXMl//QQa+eEsIV6LUy2qD+Gs3ifI645FHrJntdz8YPCMBIjuLq4I/wCeNu3P/fWKoP8AGrRv+WOk6nJ6FhGv/sxryhbaMfwipRGo7VDxMjojkdHrc9Jk+MxOfs/h6Q+8lyB/JTVCX4u65IT5Gl2MQ/2yzn+YrhxgdqXNS8RPubxyfDR+z+Z1cnxP8WSDCvYxf7tuT/NjVGfx34wn/wCYx5f/AFzt4x/SsLJpc1Ptp9zojl2HX2F9xsW3jjxfavn+2WlGc7ZYkYfyrfs/izrkDAXmn2dyvcxlo2P45I/SuGLUgbmhV5rqFTLcNPRwR6pbfGLTyQLzSLyH3iZZAPzxXQWPxG8L34GNTSBj/DcKY8fiRj9a8Owp7UGFD2FaLFSOOeQ0JfDdf15n0jbX1reoHtbqGdfWKQMP0qwDXzLHAInDxM0bjkMjEEflW3Z+KPEVgALfWLoj0mbzR/49mtI4tdUcFXh6a/hz+8+gKM4rxeD4l+JbcfvBZXI/6aQlT/46R/Ktqz+LqcLqGjyIe728gb9Dj+daLEwZxVMmxcPs39GenhhTg1cdZ/EnwzdkBryS2Y9p4mX9RkfrXR2WqafqCbrO+trgf9MpQ38q3jOL2Zw1cLWpfHFr5F/NFMzShqo5x9FJmloAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACkopCcUABNNJpC2arXt9a6bZyXd7cR29vEMvJI21VH1ouNK5YNcz4o8d6D4TjYX92Hu9uUtIfmlb047D3OK868V/GaW832PhONlHKtfzJz/AMAU/wAz+VearbST3L3d5NJcXUh3PLIxZmPuTXPUrKOx6mEyydV3loja8ReMNe8aXJN7K1tpufksoiQuO2/+8frx6AVnxQpGMKoAp6pxUqpXFOo5bn1OGwcaUbRRGFOalVM9akWOnkYFZ3O5QsRhBTuKazYNN3UirpD80u73qHfQX4p2FzIlLikL1DvpjSUWJc0ixv8AemmQetVjKaY0lNRMnVRaMtJ5oqkZBSiSjlF7Yvib3p4mHrWeJKd5tHKUqxoCYetOEo9azhLThNRylqujR833pwlGORWeJ6Xz6XKP2yL29PQUGCKQdMfSqQmqWOUiizQaS3Ow8N+OdU8N7bectfacOPLdvnjH+yT/ACPH0r1/SNc0/XbQXOn3KSpxuUH5kPow7GvntJAw5qzp17eaNfJfabMYZ1PI/hcejDuK6KeIcdGeTj8mp1lz09Jfgz6NDVICK4jwt8QrHXpVs7tBZX+BhGb5JT/sn19j+tdmDXfGSkro+Rr0KlGXJUVmS0UwNS55qjAdRSZpaACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigANJ0oJppNAATTKq6pq2n6NYve6ldw2tsnWSVsD6D1PsOa8L8a/GC+1p30/wALtLZ2XKveEbZZf93+4Pfr9KmUkkbUqM6rtFHpXjT4laL4PR7dn+16oR8lnEckHsXP8I/X2rwnXfEuv+NJ1fWbvFsp3R2kI2RL+Hc+5yayoLX94ZJCXkY5Z2OST6k1oInAGK46lZvY+iweWxjrLViQQJEu1FAFWUWljj9qsIntXLKVz36dJJWQ1Y6lCAVIF4oqDqUbDegqKRqlY8VA2ATk0r6kydtSJs8mo9/PJFSW1rfaxeCz0q2a4l/jYfdQerHoK7iy+GWnrAp1XU7iWfHzLbYRB7ZIJP14rCvjKNDSb17HmYjH0qe7OBaZF6sPzqNryIfxD869Wh+H3hWPGbCScjvNO5z+AIH6Vr2vhfw9bY8rQ9PB9Tbqx/MiuCed0IbJs4ZZsvso8LfU4E4LqPxpYZLu9/49LG6uM/8APGFn/kK+horSzt/9RaW8X+5EF/lVnzmxiud8QRXw0/x/4BzzzOo9keAweF/Fl3jyNAuxnvMBF/6ERWnb/DLxhc8ypY2g/wCms+4/+OA17UZG9aQsfWsJcQVvsxS+/wDzOaWOqvqeQS/CXxLHHujv9Mlb+5udf121gXnhHxdppb7RoVxIg/jt8Sj/AMdJNe+bzn71OEpHelTz+un76T/ryFHG1V1PmeW7e1k8q6ikgkHVZUKn8jT0vY26MDX0rKIriPZPFHKn911DD9axL3wX4W1LP2nRLQE9WhTym/NMGu+HEFJ/HBr0d/8AI3jmEuqPCPPU96XzQe9eqXnwc8Pz5Nne39ox6DzBIo/AjP61zd78HNctwW0/VrS6A/hmRoj+m4V30s2wdT7dvU2jj49TkRIfWjzTVq+8G+LtMb99odzMv962xMP/AB3JrFmlntZfJvLea2l/uTRlD+RruhOFRXg0/Q6I4yL2ZprNVlJayo5Qw61OkhFNq51065rJNirUcvvWQkoOKsJMR3rNxO2FW5ptGkoz3Heu08M/Ea+0lorPWd93ZD5VnHMsY9/7w/WuEimHXNWVcOOacJyg9DPE4Wjiocs0fRtreW99ax3NrMk0Eg3I6HIIqYNXz5out6j4cvBc6fMfLJ/eQMfkkHuPX3617B4Z8Yab4li2xHyLxR89tIfmHuD/ABD/ACa9ClWU/U+Px+VVcL7y1j3/AMzpgadUQ4p4NdB5Q6gUlANADqKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAoNB6UhoAaTxTM805qx/EmsR+H/Dmo6rIRi1gZ1B/ibHyj8TgfjSbsOKbdkeB/GDxD/wkXjf+zYZCbLSgYcdmlP3z+HC/ga5SGMKoAGKo2gklkkuJmLyysXdj1JJyTWnEua4as22fVYHDqMFoTwpn6Vdjjz2qGJOlX4krmlI9yjTFSPjkVJtpSMCjvWdzsSsJTTTiQoyaLO0vNYuDb2EW4j78jHCIPc1E5xirt6GVWtGCu2VJ7lIup/Ct3SPBF/qjxz6oxsrE/MYwf3sg9Mfw/j+VdFovhew0mRbiTF3ejkSuvyof9kdvr1+ldIFeQ5NeJi81suWj9/8AkfN43Nea8KWwy0trTTrJLLTbZLeBf4VHLH1J6k+5q3FAc5NOih21YUYr56pVb1ueJKTY0RgCnZApx6VCzYrK7YiTfS7hVbfS7801Fk8xZ3gVE8oFVZLgIMkgD3qq12rnCEufRBmtY0ZS2QXRcefmlWc1RKX7Dcmn3bL6+Uahe+EBxOrRH0kUr/Ot3gqqV+UXOjaWYetPEoPesVL+N/ukVMt0PWsHQkmO5rBh608Px1rLF0PWnC7GetTySRSkaiykHg1U1jStN8R6c1hq1qk8TfdJHzIfVT1BpsdxuqyjZFOnWqUXeLsyua54R4p+HOreFBJeWrG/0peTIo/eRD/bX09xx9K5iC6SXoa+o1cj3FedeLfhVZ6tLJqGgPHY3pGWt8YhlP8A7Ifpx7d6+owGexn7mJ0ff/M7aOJcNHseVrLirMc2cVmXKXemX8thqMD291CcPG3b3HqPepUl6HNfQNJq6PWpYhNXTNdJPSrMU+DWPHPjvVqObIqHE7qda5tpNnrUgBDrJE7JIpyrqcEH1BrLjnI4zVyKao1R1JqejPTPDHxL8iNbTxEWOOEvFXOR/tgfzFelwTw3MCTwSJLFIAyOhyGHqK+cOJFwRxXS+B/E9zoGt22nTTF9Lu5BGUY5ETt0YegzjP5110a7+GR89mWSx5XVo6eX+R7gKUVGDUi13XPlbDqKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigBKDRQelAEbV4t8ePEBEGneG7eT5p2+03IB/hBwgP1OT/AMBFe0MwUFmIAHUmvkfxDq7+JfGGqawzbo5ZiIc9o14X9AKyqStE7MHS56hWhjCgAVfiXiq0S9KvQLXBJn2FCFrFqFOKvIuBUEKcCrNc8merTjoIaQ8e5p6DqalsLc3OoqoHyry1ROSjFyYq9RU4OT6F3TdAN4RNesUg6+WvV/8AAV11nBFDCILWFYYh0VBiqsC5wBWzax4UV8vi8VKb94+IxmNqV5avQkt4MAZFXUQDtSIvFToteTOTbucid0CrT8UDipEiaQ8Cs93YCI1BLhFLMQB6mo77VrOxlMAYzXI6xp/Cfc9qzFe4vJ987fRF6Cvdy/JqtZqU9ImM6qRoQk3D7YlJxxnFXl02QAGQHBrzf4weJH8OeFbTRLGRor7UiXmdDgrCO2e248fQGue8G+G/GHhnQ7Xx3bXZmsFXzbrTy53SW4PzHB4yBkj0xX1lLKsPCOkUYczPcI9Og3AvDGx/2lz/ADrTgREG1QAPQVUtL201PT7bUbCUS2lzGJInHdT/AC+lWo25rphQhDZITZbQDHFOeNJFKyIrKeoYZBpkZqQVXs0x3ZmzeHNHnJLafCpPeMbD/wCO4rOuPBNm+TbXNxAew3b1/Xn9a6XFFZywNGp8URqTRwlx4U1e2yYpIrlB/dO1vyPH61lSGa0k8u4ieJ/R1INdj448SL4T8H3+rZHnImy3UjO6VuEGO4ycn2Bryq18beKdM1Gx0/4lWcf9k6kv7q9WNVMTnocpwOvIxkZz04rz8TklOUW6WjLU2dbDcZAwa0IrjgVn6loV5orNMmbmy6iVRllH+0P6/wAqjt7pXUEHINfJ4rBTpO0kaqR0CSZ71IDzmsqK4wetXY5wRXnSjylqRV13w3o3ie2EOq2aSOFIjnX5ZI/o3X8OleG+KvA2s+EZnlKteaXn5LqNfuD/AGx/D9envX0GrBhTwQylHAZCMEEZBFell+bVcK+V6x7P9Ox0U6ji7o+WorgOMgirUcp9a9C+Inw1trWzm17w/F5IiBkurRfu7e7IO2O46Y6Yxz5jbyh0BFfaYbEUsVT9pTen5HqYfE8xsRSE8E1dt35wayYm6VoRNkA+lVJHrUZ6mvE/FPmXfHkcMOQR2qnC9X0OQKjY9D44nuHgzXR4g8N2907g3MY8q4HcOO/48H8a6RDxXifw71caT4pFrLJtt79fKwenmDlT/MfjXtQOK9OjU543Pgcywv1eu4rZ6olopAcilrY84KKKKACiiigAooooAKKKKACiiigAooooAKSlpKACmMacTimE5NAHC/FrxKfDvga5EBxd35+yQ+o3A7m/Bc/iRXzjaRBIQPau6+NWtPqvjuPS0kzbaZCF2jp5rjcx/LaPwNcbEuABXHXlrY9/LKOnMWoEq/CnIqtGvNaECdK5JM+nowLEa4FSZoUcUuOaxZ3pWQZwK1dEi2pJMernaPpWPJnAA6mulsovKhij/ujn61wY+ryw5e54OdYjkpci6mzbJ8wrbt1wKy7RMkGtiEV8rXldnye5bjXIqUCmx/dp9clykhYk3yYrmdX8STzTy2GnP5MKMUeZT8zEcHB7D6Vuatff2ToF7fA4kSMiP/fPC/qRXn+mcQDPJ9TX02QYGNRutUV7bGVWXRGxZW6RKOMn1NbNrhZE+tZEDdKvxSESrz3r7FI5zx344PM/xFVZWzGtnCIh6Lzn/wAe3V9B+C0t734daRAQGgksUjdexG3BH868A+Oa/wDFb2En9/Toz/4/IK7n4U+OktfDq6ZeNlYAfLPpWkti0ro1vg5Ky+DdQ0tnLrpmpz20bH+7w38ya9AhOSa8v+CdybjRvEkv/PTVXk/NRXpcDcmpe5LL8bc1YBqjG3NW1bNICXNBpBQea0iwPI/2hZZY/DOiKpPknUQXHqQjY/rXY+OfDsPjb4f3FmmPOaEXFqwHSQDK/n0+hrn/AI82gufhuLjHNreRS5+uU/8AZq0Ph94vtb3wnZRTSgSwxBDk9cCnJ2GlfYj+DfiOfxH8P4Fu/mubCQ2bserBQCpP/ASB+Famq+Dlknlu9Ml8mRvmaBh+7Y+393+Vcx8HfJg1zxxY25H2eLUlkjA6ANv/APiR+VeqY+aubEYWnXjaSGnY8wSWWKZoZ0McqHDK3UGr0MprU8Z6eqxRalGuHVhHIR3U9D+B/nWBBJlQc18PmOD9hNo1jK5twydKtDkVlwvwKvxPkYrxJRsbRZZTaytG6hkYYZT0I9K+afFWh/8ACK+LrzS0JNvkSwE942GR+XI/CvpMdc1518YfDi3+hw+ILdM3NhhJsdWhJ/oTn6E17uQ4v2Vf2cnpLT59DopT5ZJnlEbdKvQvg1l28m5AauxNX2LR71GZrQtg1oQvkYrIhfI9xV6KTpg1hI9ajMuShiqujFXQhlYdQR0Ne7+EdeHiLw7b3rACcfu51HZx1/Pg/jXhSNuXFdh8NNa/s3xA+lStiC+GUz0Eq9PzGR+ArbDT5ZWZ5ed4T2tHnjvHX5dT2RafUQNPBr0j4kdRRRTAKKKKACiiigAooooAKKKKACiiigAoopKAGtisnxBrNv4e8P32rXRAitYi+CfvH+FfqTgfjWq9eRfHzUJIvDOm6ajELd3RaT3VB0/NgfwqZOyNKUOaSR4kk09/d3F/duXuLmVpZGPdicmr8a/MKqQAKiir0PLfhXnzd3c+vwtNRikXIV5zWhCuBVKEir8Z4rnkz2qKJRTsUg6041BvN2Wg62TzLoE9FGa6azXcAawLAAFiepNdHZYwK8PHTbkz4bNKzqV2uxt2q4ArThHNZ9uRtFaMPWvn6hw2LijApwBLYpF5AqSEZlANc1tRnIfEG7ULp2lq/wAxY3Eig9AOFz+Jb8qwbVtoAqr4kupp/Hmqi4UqYykcYP8AcCgg/jnP40+2fmv0nKqCpYWEV2v95yTd5G5A/Srkb4cGsyCTpVtX5FekQeafHMf8VHo8vrp4H5SP/jXI6ZeSWyFonxlcHmuw+N53ahoLetow/wDH/wD69edWtyEiwxqmvdLi7Ht3wHlH/CPa4meReKx/Ff8A61erQOMmvGPgLOfI8RRHpugcf+P169FJhqiW5LNNHHrVtH4FZiSVbjkGKRJoBqXNV1kqUHIqk7DOU+Ktob34W67Gq5KQiUf8AdWP6Ka+adA1Oa3xGsjBcdM19V+LovtHgfXouu7T5xj/ALZtXx5p022Tk4wKqWqLi7HtfwGuy/inxTGx+aVIZfyLD/2avdM8183fAW+B+I2pRk/6+wfH1V0P+NfR4+9VR2Je5Hd2sd7aS20q5jkUqa80iiktbia0mGJYXKH/AB/HrXqVcd4ssfK1GG/QYEq+XJ9R0P5fyrw85wynTc+xUdzNiPIrRhasyPkA1ehPSvhaisdCZfzxS+XHcQSW88ayQyqUdGGQykYINMWnjg5rnjJxd0apnzJq2lTeHvEN7pM4YGCQhCf406q34jBpY25Feo/GLw59q0+38SWyjzbQCG5A6tGT8p/Bj/497V5RA+5Qa/RcDilisPGr12fqevg6l42NOJ9re1XomwRWZG2avRE7RW0ke1RlqakL4NPkMiOk0LFJYmDoy9QRyDVaJuRVwcistmdzjzxse/eHtVXW9AstQGA0sY3gdnHDD8wa1VryX4X6/wDZNSm0Gcny7kmW3JPRwPmH4gZ/D3r1kda9alPnimfnuPwzw9eUOnT0JKWm5pa1OIWiiigAooooAKKKKACiiigAooooATtRR2ooAjbrXhHx7ufN1nR7MdIYHlP/AANgP/ZK93brXivxy0oi50vV1BKurWsh7Aj5l/PL/lWdT4TswSTqpM8hiPAq5E+CDWeCVfFW4m6VxSR9LRlY1ImrQhbIrKhPHWr8Le9YSietQmXx0FP4NRIcipF71mdktUSQNskrfs5uBXOZ2uDWrZy9BmvIx1PW58Xm2HdOtzdGdbaS5xWtC3SubspenNb0EgIFfPVoWZ5aZrRnKipFbawIqtA+RU3UVwvRl7o4X4m2KwXGn63EuDJm2mI7/wASf+zfpXOW825Awr1XVtKTXdAvdMkxuljPlsf4XHKn8CBXjGmSSRiSCZSksTFHRuqsOCPzr7zIMV7TD8j3ic1RWdzprebOK0VbI461z8EuMVrQygjrX0BkZHxI8Pf8JD4SGowAm80kFyo/jhP3vyxn6Zrw3PyV9MWl2beXdgMp4ZTyGHoa5YfDDwo19JdNJelHkLrahwI1BOducZx261SdgNH4S6G2h+EDezDbcamwlwe0YyE/mT+IrvYpKyklUKqIAqKAqqOAAOgFWopfeoeuojWjlq0jn1rJSX3q1HN71IGoktWo5c1kxy5qzHL70AabxR3NvLBKu6OVCjL6gjBr4y8UaDc+E/E+oaNNnNvIQjH+NDyrfiMV9ixzdK434i/DSy+ICW1zHdix1K3UoJvL3iRDztYZHTnB7ZNXFjueVfs/aTNd+N7vVBkQWNqVY+rSHAH5Bj+FfSw61xnw28DJ4E8ONZyTLPfXD+bcyJ93OMBV74H9TXZCqUhj65jxfPlbW2H8TGQ/hwP5mulzXE63OLrWpiDlYQIx9Ryf1OPwrx85rqFFruXFFKLgYq7D1FVEHNXYl5FfBVDZFxOgpxpFHFOrlNUih4hS2k8Jaut2N1v9jlLj2Ck8e/FfNFpkAe9e+/E2/XT/AIfXqbtsl2yW6e+Tk/8AjoavCbePbEM19nkEXHDOT6s9HBptlyIdKvxD5RVOEdK0I1+UV7cj6CgieL7wq8naqMf3hV6MVkz0IuyJ9MMo8U6Mbc7ZftsQBHu4z+ma+i8814Z4AsTf+PLViMpaI87fgNo/VhXuYHIrvwqtC58bxBNSxCj2Q8U4dKTFKOldZ4ItFFFABRRRQAUUUUAFFFFABRRRQAnaig0UAMcVzPjnQP8AhJPCN9YKB54XzYD6SLyPz5H4107dKiI5pNXRpTm4STXQ+NiMnJyD3BqeI10vxH0VND8cX8ES4gnIuYhjoH5I+gbcK5aI4NcUkfUUpqSUl1NOBquwt2rNibkVejOD9awkepQkacLcVODg1UgarQPFYs9KLuhzcirFrJgiq+ciiNir1yYmHPA8jN8P7Sjdbo6e0lwRz1retJcjFcpaS8Ct+zl6V85iKZ8atDooHwBV5DkVkwy8Cr8UwIAry5xsaJluJtkgNeVfEPS5dF8Rvq0MDnT77DSSKPljl6EH0zwfck16iHBqQmOaB4J40lhcbWRxkEehBrry7HSwdXnWq6kzjzI8VtrpJUVkbINaEM+MVsa98NXgMt/4al4zvNhIePojf0P51xltqO6Z4JUeKeM7XikUqyn0INffYTH0sRG8Gcrg0dXFcAjrV2KQGudhuOMg1oQ3XQZruSuI3Y3AqyktZEdznFWo5wabQjWjl9asxy1lxyg96spLUWA1Y5atJLWUktWUlHrQM1UlqykvvWSk44qcXGO9GwjXScdzUqyA1jLcZPWpvtixJuY4rGpWjBXbHE0bq5S2tZZ3+6ilq4WGNyC8h+d2Lt9ScmtO/wBTkvAYVGIs8+rVTVc18dm2OVZ8sdjoihUTmrUS4pkaVZRcYrwJSNSRelA5OKWnQrl6ySNIHk3xn1HzdS0jR1PEUbXMg92O1f8A0Fvzrz1BwBWr401A6x4+1W4zlIpTbp/up8v6kE/jVBE5FfomBo+xw8Idl+ep7OCp2jcnhXpWgg+UVUiHNXV4UV0SZ7dJWHJw1XYzhCapJ96rLNthzUHUtEejfCSxJfVtTYcFlt0/D5m/mteoLXI/De0Fr4IsmxhrgvM3vljj9AK65K9SlG0Ej8/zGr7XEzl52+7QlpR0poNOHStjgCiiigAooooAKKKKACiiigAooooAQ0mKU0UAIajf1qWmsM0AeRfG7QhNpVlrkSfPbP5MxA/5Zt0J+jcf8Crw/wC6wr661zS4ta0O+0ybGy5haPPoSOD+Bwa+SZ4JLeaSCUbZYnKOPRgcH+VctWNnc93L6t6bi+hNE1X4myvuKzImq9A2DXLJHtUZmlC3SryNnFZsRwavQnIxWMketRkWB1xSEYINOHPNKeaiSurF1YKcWi5ZyYIretrgADmuWjk8s1oQXPvXiYmg7nwuLws6NRpo663uenNaMU+e9cnb3XTmtW3uunNeRVo2OK50Uc3vVlHzWPDcA1dilx34rinTsVF9zRSQr0NZOv8AhTSfE8RNzGIL4DEd5EAHX0z/AHh7Gr6SA1Ln3p0cRUoSvBjcUzxXVdP1XwpefZtUj3Qk/urpAfLkH17H2NS21/HKoKuDXs0ghuLd7e6hSeFxho5FDKR7g1z1z4B8LXRYx2T2jn+K2kKY/Dlf0r6nCcRwSSrrXyMpUn0OJhuv9ofnV6K6960pvhltGbDW5BjotzEG/Vcfyqk3gnxJbN8os7he3lzYJ/76Ar2Kec4OrtO3roZum0Tx3XHWrcdyfWsKew1vTz/pOk3YUdWjTzB+a5pkOqF22RwTu/8AdETE/liuxYmlJXjJP5k8rOqW696mW7z3rHtLPWbsAx6bcIvrKBH/AOhYrSi0DV2+/wDZ4h/tyEn9AawqZjhqfxTQ+Vl6O5z3qZbnPeoo9AKjM1+T7ImP51ajsbaH7u9z6ua4aue4VK0Xcfs5D45GIzmo5Szn5iSKmKgDAGKaU5r5jG5pUxDstEaRp2KwT2qaNKeEzUqJivLlK5qCJUwFIBijOKyuMf0pJLiOys7i7lOI4I2kcn0Ayf5UKGc4Fcd8TPENtpnhqfSI5gdQvkCCNeqxk/Mx9MjI/H2rrweHlXrRglub04tuyPFrYtNI9xJy8rF2PqScmrqjmooI9kYGKsxrX6HpY+moQtFImhXJq1jjFRxLgVNWbPQgtAUc5p1yxEAVQSTwAO9IOtavhyy/tPxbpNpjKm4V2H+yvzH9BRFXaQVpqnTlJ9Ee86NZDTtEsbIDHkQJGfqFArRAxTRUoFewlofnE5czu+olOHSjFFMgKKKKACiiigAooooAKKKKACiiigAooooASjFLRQBA4r5u+KehDRvG1xJGuIL9ftSegYn5x/31k/jX0o4rzj4w6D/afhL+0I0zcac/m5A58s8OP5H/AIDWVSN4nbgavJVSez0Pn1ODV2JqpN1qaKSuJo+jpSszVjfgGrkUmKyY5MDrVpJvespRPUpVEjWWXNSBqzkkz3qzHL2JrNo7YTTRZIBFCu0Z9RTFfNP61nKCkrMyxGFp1o2ki9bXAYcHn0rTguSMVzhBBypIPtVy2vMkLJw3Y9jXmYjB9YnyuMyqVO8oao6m3uiMVqQXORXKwzmtGC5xjmvGq0GjyHFo6iKbpVtJvWsCC56c1dW5HeuGVIEzW80UeYKzluAe9SiUHvWbplcxeD08SsOhqksg9aeJPepcWhF1bhx3pTcOaqCQU/eMVXtZrS4WRIZm9ajaRm6mmFqaDSdST3HZDutGKTNLvApXYhdtIVpPMHrR5g9RSaYDguKduAqFpRULTEnFOMXIW5ZabnAp8SNIw9KqtJb2ls93ezpb26DLSSHAFeW+KviDe660mn6N5lnpnKtN0knH1/hX26+vpXfhMvqYmVo6Lqzqo4edV2R0ni/4lQaRK2m6CIry+GVlmPzRwn04+836Dv6V5a4uby7kvb64e4upTueSQ5Jp0NrHAoCqKsKhNfXYXCUsLHlprXq+rPfw2CVPfcaseanSKnpHgdKcxA4FdNz1FBIUACn1EDmpF6UjWI9a7f4U2H2nxRc3rDK2luQP95zgfoGrh9wVM16t8ILUrod/fFcfaLnYp9VQf4s35VvQjeZ5ec1eTCyS3eh6Oo5qWmJT69JHwzCiiimAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUANaql7ax3tncWswzFPG0bj2YYP8AOrhqMik1oNOx8hahp0+m6jdafcDE9tK0T/UHGapZKGvePiD8MZdbvJ9a0aVRfOoMttIcLKQMZU9jgd+D7V4jcQyQXUtpeQPb3MR2vHIu1lPuK45xaPpqFaFaKcXqRJN71ZSX3qi8bRnjkUqS4rOx1wm0a8cuKtJLkdax45s1aSXpWconZTrGtHL05qyj1lRy9KtRy1lyndCrcvg0FcioFlFTKwNQ0auKkSw3LwEA8rWrbXSyjcpzjtWPwRikXdE2+NiCK462GU9Tx8blMat5Q0Z1Mdztxk1aW8A/irl11R1wHi3e4OKnj1eA/fDp7kZH6V5k8FJdD5+plmJh9k6hLzPeplvB61zsN5DL9yZCfTPNW1dgODXLPC2OWVCcd1Y3ku/Q1YS6z1Nc+k5FWEuTXNKgzNxaN1bgHvU4m461gpc4qyt18tYyoiNXzh60w3GO9ZbXdNNyTS9gyzUNz70w3HvWeJGbpUqxuaapWHyNloT570vnVn3N/YWAzeX1vB7PIAfyrGufHmgWzERNcXbDtDEcfm2K3hg6s/hi2aRw1SWyOrVmc4AzVTWtd0vwxbLNqMpM0gJhtoxl5Meg7D3PFchcfEidoXXTtLEMhHyyzybtvvtA/rXHS/ab68e91C4e4uX+9I5yfoPQewr0MLlMnK9bRdurPRw+WTk7z0RLrus6l4pvvtN+2y3Q/ubVT8kY/qfeq6IFXAHFTFeOKVYia+jhCMIqMVZI9+jho01ZIjVCTVlECjmlChRTGeqOhRSFZxUW7JpjNk0LQS2TLTiwRSTURkWMEsQK6fwh4EvvFjpe3Ja10gN94j55wDyE9B23flmrhBydkY18TChHmm7FXwz4U1DxddqsIeHTlbE12RwPZfVv5d6970rTbXR9Ng0+yj8u3gXai5z+J9yeafZ2VvYWsVrawpDBEu1I0GABVtVr0KdJQVj43HY6eJlrt0Q9BxTqQClrY88KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigBKawp1IaAISK5Xxd4D0fxfEGvEaG8jUrFdRcOvsezD2P4Yrr8U1kqXFM0p1HB3TPlHxJ4b1TwnqTWOqRbomJ8i5Vf3cw9Qex9R2rEeHA3L0r651LTLPVLOSzvraO4t5BhkkXIP/ANf3rwnxl8Lr/wAN+ZfaR5l9pnJaPGZYR7gfeX3H4+tcs4Weh7WGxsanuz0Z5yHKVYjl6U3CTruQjNVzuibBrOx6HM4mpHLVpJvesiOWrKS1DidVOsa8ctWY5fesmOWrEcnPWs3E76dY11cEdacaoJL71KJhWfKdUZos4o46VCJh604SA1PKU3EVoVbqKcjTw8xTOvsGpA4pcipdNPciVOEt0WE1S/jP30f/AHl/wq1H4jlT/XWgb3R8fpWbkUcVjLDU5bo455dh57xN2LxNZNxLHNF7lcj9KvprOm+Xu+2Rj2Oc/lXJkA0mxfSueWX05M5JZJQe2h003iTTIh8ryyn0jjP8zgVQm8YNnFrpxPo0z4/Qf41j4UdqQ47VcMBRW6uVDKKEdy5J4n12T7k0EA/6ZxA/+hZrOuLnULwEXWo3UgPVfMIX8hgU4jmk2muqNCnD4YpfI6o4GjHaJVSxgQkhOfWpBBGo4QVNt560vyjqa1sbRpRWyIdmKUJmnsygdqjMnvQolWSHiMDrQeBTRJ701n4qhOSBnxUDPSSP6Got1UkZSmPokmWFCzEVC8+3aqgvIxCoijJYnoAK9W+Hvw3likXWvEluvn9beykGfL/2nH970Hb69NIUnJ6HDisdDDxu9zL8CfDpteQarr0csdicGC2+6Zh/ebuF9B3+nX2mCCOCFIYY1jiRQqIgwFA6ADtUipwOKkC4rvhBRVkfI4rFzxE+af3AFpwFKKB1rQ5BaKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooATFFLRQAlGKKKAI3XNQstWqYVBqbDTaPJfHXwmj1Wd9U8PeTa3hBMtsRtjmPqP7rfofbrXi1zbzW11LZX8D291E22SKQYZTX1+6cVyXi3wBo3i2PfdRmC9VcR3cPDj0B/vD2P6VlOnfY9PC45w92psfMTxPGcjkU6Ob862/Efh3VfCeofY9WgOxiRDcoMxyj2Pr7daxJYBjfH+lc7Vtz2IyTXNFlmOWrSSe9ZKyFTg1Os3vUtG0KtjWWX3qQTcVlLP708XHHWpcTpjXNQTCnCb3rL+0e9OE/vUuBoq5qif3p4uDWWJ/enib3qeQ0Vexpi4p6zg1lib3qQTUuQ0VdGmJQadvFZgmPrUizn1pcpqqyZeLimGQVUMx9aYZz60coOqi4ZfamGaqTT+9Maf3p8pk6yLpnphmql5xpPMPrT5TN1i4Zc03zKq7ye9LvpqIva3LQkoZ8iqu80vmAdafKJ1CRmxUQMksyQQRPNPIwWOOMZZiegApLaG91fUItO0y3e5u5ThUQdPc+g9zXvfgT4e2fhWBLu623WsOuJJ+qx5/hT+Wep/StadJyPNxmPjRVt2Z/gL4ZRaDLHq+sMtxquMxxjlLbI7f3m9+g7etekKtOVakAFd0YpKyPlq1aVSXNJ6iKKdiijFUYhS0mKWgAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKSgAooooAaRmo2SpqTFJoDL1PSrLWLCWx1C2S4tpRhkcfqPQ+9eB+NvhlfeFC99pnm32kkksAuZLcf7WOq+/5+p+jWWoylRKCZ1UMTKk9D44IjkGVIOaaYGHSvo7WvhD4V1i7luhDcWU8p3MbSQKpPrtIIH4CuVvPgQy5On+IWx2S4t8/+PA/0rB0merDHUZfFoeMHzF7GlEpHXNej3Xwa8W25zDLp1yO2yZlP/jyj+dYt78PPGNkMy+H55R627pL+ikmp5Gbxr0ntM5PzveniYetT3VjcWUvlX9jc2kn92eJkP6iofJiPRhUaI1UnumOE2O9PE+ahNtg8NSeU46HNGhftGty0JaeJveqBEg/hoDuOoNKyY1WNITU8T+9ZgmIPIpwnpcpoq6NFpveo2m96qed70hkHrRyjde5Z83nrS+ZmqfmKvU0hu0BwDT5SHVS3Lu6jcataboGv6vg6fo19Op/jWEhP++jgfrXS2vwm8aXWN9na2ue89ypx/wB8bqr2bfQxljKcd2cjux1NIZlXqRXqFh8CryQg6pr0cY7pawls/wDAmI/lXVab8GfCViA1xBc6g45zdTnH5JtH55qlRZhLNKcfh1PA1ufMlWKFWllPARBuJ/AV3Hhr4U+INekjn1NW0qwPJ8z/AFzD2Xt/wLH0Ne76bommaPF5Wm6fbWidMQxBM/XHWtAJWsaKW5xVs0nJWjoYfh7wro/hi0+z6XZpFkYeU/NJJ/vN1P06VuKtPCCnba2SseXKbk7sAKWijFUQLRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUlAC0lFHFABRRupCaVwDNGabzRzRcB4OaKYDTh0ouAEUm3NOopiGFKYU5qbFGBSaHch2Gm7TmrGBTCOaTQ7nkfxalzrmmQEAhLdmwf8AabH/ALLXmd1bWrjJtowfULg/pXonxWOfF1t6CyT/ANDevP7nPFeTXb9ozN15xejJLTw5p94oLPNEfVGz/OtVPhhJdoGs9ZQE9Fmh/qD/AEpNJGdtd1o2crzXDVxM4PRgsxrQe553L8LfFCTCO3+xXTHoI5tuf++gKyb7wP4u0/P2nw9elR3hTzR+aZr3rT2ca1brn5S2MfhXYY9K9HAydam5S7nfQzSpJXaR8azpJaSGK6t5YJB/BKhU/kau2Ph/W9XZRpuj3tyD/EkLbfxbGB+dfXbxLJjeitjpuGadtru9kjoeZNr4dT5s074OeMb7BuILSwU955wT+Sbq6qy+Aa7Q2oeIHJ7rb24GP+BEn+Ve1baNtUqcUc8sZVl1sec6f8F/CFlgz291fMO9zOcfkm0V1um+GNC0jB0/R7K2YfxxwKG/76xmtkAUAe1UopGEq0pbsjxSgU9tqqWZgoHJJPSoba8s7wE2t1BOAcHypA2Pyp6EORKFp22lx6UnNMnmFC07GKbmlzTAWikzS0AFLSUtABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABSUdaaxoAdmkLUzNUNY1rTdAsGvdVvYrW3XjfIep9AOpPsOaTYrmjkmjFeL6v8AHyETtDoGjPcoOBcXT7AfogBOPqR9K5LU/iJ4517K/wBorp0LdY7KPYcf7xy361lOtGO7IlUitz6G1TW9K0SDz9U1G2s4+xmkC5+g7/hXDaj8bvCtpuWyF5qLjp5EO1c/V8foDXiI0N7mcz3Mss8zcs8jFmP4mtW10EKMKmPwrkqY2K2MpYi2x0uq/GbxRfsw0qwtNPi/haQGWT8zhf0qxo3xo16zCx63pkF6g6y258p/rjlT+lY0WgOQDg1HPozqMbK5v7QdzL6zI9V034v+EtQZUnuZ7CRv4buEgf8AfS5A/Eiu1tLy1v7dbizuYriFvuyROGU/iK+ZZtGDffQH8Kjtra+0qfz9OvLm0l/vQSFM/XHWuiGOi9zRYldT6lozivB9N+KXizTFVLuO11KMdfMXZJj/AHl4/MGuz0j4xaHeOsWqQXGmStxuceZHn/eHP5gV1RrwlszaNSMup6NuozVe3uYLu3S4tpkmhkG5JI2DKw9iKlzWykWSZpp60Cg0SGeN/FP/AJG6D/ryT/0N64G6HTHrXe/FP/kb4P8AryT/ANDeuDuOo+teRX/iM5anxGxpC9K7rSBgKa4bSDjFdzpR4WvJxG5yz3N6w/5DVv8A7/8ASuxFcdp//Ibtv97+hrsa9jKf4L9f0OvC/C/UWjikNN+terc6R+aSuT8aeP8ASfBNojXhae8lB8m0iI3t7n+6vv8AlmvG9b+Lni3XlMdk0ej2rdrf5pSPdz0/ACplNR3Jcktz3nW/FGh+G4DLq+p29rxkI75dvoo5P4CvMdf+PdmiNF4c0yW5m6efdjZGPcKDk/pXjbWT3E7TTyvNM5y8kjFmY+pJ61pWejliPlP5Vy1MUooylW7D9a8SeJ/GEh/tfUZHgzxbx/JEP+Ajg/U5NQWegyQus1tLLDMvKvGxUj8RXT2Ogu2AqfpXTWHhmQgFxtHvXm1cc09Gcs6zuYOm+O/HGg7Qb8ahAvHl3i7z/wB9cN+tdppfxvsyoTW9HurWT+/bESofzwR+tTjw5YvHtkXn1FUbnwPYzA7JCPYiphmkl8Q44hnd6L498Ma+VSx1e3MzdIZT5bk+ytgn8M10fSvn+/8AhmkpJTGfUCtDRtb8X+C9sU3mappqcGGckug/2G6j6HIrvpZlSno2bxrp7nuOaUGsPw94o0zxLZ+fYykOuPMhkG14z6Ef16Vtd6741FJXR0JofS00GnVoMKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigApKM0wtQArHFN96r6hqNppdhNfX06QW0K7nkc8Af4188+LviHrPjK8ltdPmmsdGB2rHG215R6uRzz/d6fWsp1FHVkykktT0Pxt8XdM0Ey6fou3UdWGV+XmGE/7TDqR6D8SK8YvrnWvFV4LvXL6a6cfdVjhUz2VRwPwqW002K3ACoM+ta9vEB2Arz62Kb0RzyqN7FK00mONRhAPwrVgsEBGRU8UYq/FGMDivPnUbMGxbeyiAGQK04LeNRwoqKJQMVdiArknNmbZLGAuOBU6xRSH5kX8qaqgipo1ANYSbMyN9ItphnaAfpVKfw4jAlADW7H0qQCoVRoRxFz4fK5/dkH6VkXGhhiQ0f5ivUcAjBAP1qKSyhk5KAVrDESRak0cH4d1zVPBs/+jbrjTmbMtmx49yn90/oa9r0bWrDXtOjvtPnEsTcEfxI3dWHYiuDn0GKQZQgH0xWAdM1XwzqQ1XR3ZHBzJFzslHow7/0r1MLmNnyzOmlXtpI9qFLmue8NeLbDxJCVjzBfRrma0k+8nuP7y+4/St/vXuKalG6Z2J31PHPip/yOEH/Xkn/ob1wdx95frXd/FY48Y2/vYp/6G9cBcN8y4PevKr/xGc1R+8bmkdq7jST90VwulNgiu30hhla8vE7nNU3OisD/AMT21/3v6GuyJxXFaew/4SG1H+0f5Gu0Jr1sqf7l+v6HVhfgfqB5rg/iN8Q7fwlYNZ2TrNrc6/uYuoiB/jf+g7/SqvxA+Jkeg+Zo+i7bnWSMOeqW2e7erei/n6Hxm3sJJp3urp3nupW3ySyHLMx6kmu2rXUFY0nU5SiYbzU72TUdVuJLm7lOWklOSf8APp2q3HZs5AVeK2rfTyzfMBitu0sIYwDtyfpXlVcS9zmlMxLHQnkIJSuqsNEhiA3gGrUAA6DFXYxzXBOrKW5zuTZYtreKHARAKvryKrQira9K45SbZDHgU4CkB4pwrNlIcDilyDwwBB7EUgpQtO7LSuVX0q088XVqptLsdJoDtJ9jjqK3dI1ibItb4gyj7soGA/8AgazQMGo5VLj3rrw2LnRd0zSM3DY7YHvTgaxdF1H7TD5Mh/fR8HPceta4r6uhWVWClE7oSUlclopBS10FhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABQaKDQAxjxUZIGSSAB61Ia8p+KfjJ0V/DOlP+/lXF7Mp/wBWh/gB9SOvsffjKpNRV2S3ZHK/Enxj/wAJfqK6RprH+y7OQl5QeLiQcZH+yOceuc+lczbWiwRhVFS2lmltHhV5q2sfPSvJq1nJnJKTbuRRw81ciTBoVPaplGO1ckpMgniXpV6IVSjOBVuN6ykyGXoxVuPiqMcoq0kinvXPIzZcQ8VOhqqjr61YjdfWsmiWXI+lTjpVaNl9asIQRWTViSQdaeKaKUUkUh4OKDhwVcZBpAad1pXd7mljldc0GeGaLVNHnNtfQHdHIv8AI+oPpXbeDPFP/CT6VI08P2e/tX8q6h7BscMPY9voap4Ugq3IPrXPys3hTxDFrMGfsk22K+QdCmfv/Vc5+ma9bL8Y4vklszWlU5XZ7GR8WTjxja+9gn/oclefznp9a734tuD4vsmUgg2CkEd/nevPpmyPxrvra1GXP4mbumPgCuz0mTla4bT2+Va7HSm+7Xm4hanPUOo0qTf4nsl9d/6Ixp/xO8Xz+GdFittOIGp35aOF/wDnkoHzPj1GQB7n2qno8ix+J7WaRwkUayO7McBQI2yTXl+va7L4u8TXOrPkWynyrRDxtiBODj1PJP1ruwM+Sg35/wCRth5WpP1MywsvLUu5LyuSzuxyWJ6kmtqCI8VBCnTitKFcYrKrNsTZYhTAHFXoh0qtGKtx4ArkkZMuRdqux1RjdAOTVlJ4x3rGRDNKDtVoHispLxV71ML5T6VzyTuSzSBp61nrdZ6VKs7N0qBpl4GlzVZXc1KMmgtMk30mRTdtGKL2GwiY294lxHnKnkeorrbO6ju4BLGwIzg+xrkSOK2PCQP9nXB7G4bH5CvayitL2nJ0NsPN83KdCtOpq06vpEdyCiiimMKKKKACiiigAooooAKKKKACiiigApKWigCM9TXzPrul3HhfxXf6ddSPLukM0U0nJkRjkMT3PUH3Br6Zbg15n8Y9AW88Pxa3EAJ9PYB+OWjcgY/AkH6Zrmrw5omdRXR5etyG9KnSYEVzqzsgDdqsw3ua8l02cpvrKtTLIKx47jOKuRPmsnCxLRpoc1YRSe1VYDWhF2rCZDARv6VIqSDsasIKsIlYNkFRfNH8JqZXl/umrqRipkhQnmouQykk0o7GrEd3KOuaupBEeoqUWsJH3azk0SVU1Aj72aspqMR6mlNhC3Tiom0tT918fhUaC1La3cbdGFSrKrdCKyW02dfuODTPKu4u2RU2HzM3QwNNljS4iaKRQykYwaxlvZozhkNS/wBpnutCVncbnc4Px7Fc22s6dHMp+zpaCGCT+8quxx+AYD8q5OQ9a9D+I19bz+HLNWQ+eLoeW2Og2tnn8q81Z8ivdw03OCkzohK+5uaa2UFdbp0mAvNcXpr4QV1GnycrWGJjqZ1S34tmKeHp1VyjTFYiVOCQTkj8QCPoTXH2yrHGoGBgV0HjWUjSrZPW4B/JWrlEkarwyfsiqPwmxFKo71aW5Ud6x4yzVbjhdqqSLaNJbsZ4NSrdsxwDVWGyzyzVoQ20ae9c8iGKhmc8Zq5DBKx5zToio6VdicCsJGbFhsmbGSa0IdPUYyTUcUnSrscmRWEiSWO2iUdKmVAOgFRqalB4rIEOAGaeBTRSg8VJaH0nFJmm5plOWg2dgkLsegGa3fCaY8O27kcylpPzY4/TFcN4l1gW1j9ltV829umEMEY6s7HAr0rTbX7Dplpa8ZhhWMkdyABXvZRRak6jN8NHVsuLTqRaWvoEdwUUUUwCiiigAooooAKKKKACiiigAooooAKKKKAGsKq31nBqFjcWdygeCeNo5FPdSMGrZ6UwipaEz5W1vRptB1y90i5yWgchHIxvT+FvxGKyGV4Xzjivpvxf4N0/xbYeVcDybuMHyLpB80Z9D6r6j+XWvnfWdJv/AA7qsml6tFsnXlHH3ZV7Mp7ivPqU3F3Wxyzi4u5FbThsc1rQSdK51kMTbkJx6VftLwDgmuWcbol6nSwSdK04G6Vztvcg45rXt5wcc1xzgzNo24jkVaSs+3kB71ejYVyTizKRaTNWEqupHrUyNzWTTM2WkOKnQ8VUQirCEY61m0ImFKDTR0pRn0qLMB2aXPtTaCQoySAKLMYpSN/vKDUEtjC4yBg0k19DCOWBNYN9r9zcX0OmaTCbi+nOEjXoo/vMewHc1tTpSm7JD5W9ER+NtOtH8G3UjOBLA6SR/XcB/ImvItxxzXa/FLzNB1jTNKku2l8yzE1w2SFeQuwzjsBgYFcNLPGQMMPzr26FGdJKMjeMHD3WbOnNxXT6e3K1ylhKgUHcOfeul06VDj5h+dYYjczqbjPGbyyWFuYo3cRSb5CoztXGMn0GSB+Nc/aurqK7/wAI3Tz/ABDsIEQywPHKs2F3KF8tj83tkAVq+OfhcsiHU/C8CxXC5Mtkpwko9U7K3t0Pt36cPQcqSaN6VNuF0eeRMq44q4kwrHikdXaKeN4ZkO14pFKsp9CDyKtLv69qznBp6g1Y1o5qsxy4rGWXbViO4561g4ENG1HJV2KTmsaKcHvV2OcetZSgS0bUUlW4pDxWNFcD1q3HcDHWuaUDJo3I3BFTgisaO6A/iqyl6gHLVi4NCNMHFKWArMbVIU6sKzLzXwARGcUlBsaN2e9SEckVhar4jS1hZywAA9a5691rajPLLgD3rL8M6Ve+P/FcduFkGkW7b7mUAhcD+EH1PT9e1d2HwUqkjSEHJnf/AA88Mz6tex+LdX3YBP2C3PQDp5h/XH5+leqYqOGKO3hjhiQJHGoVFUYCgcACphX09GkqcVFHpwioqyAUtFFblBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAU0jinUUAREVjeJfDGm+KtJew1KLK9Y5V4eJv7ynsf51ummEd6lxJaPlvxH4X1XwfffZdUi3W8jEQXaD5JB/RvY/rWM0ePnjNfWOpabZ6vYS2OoW0dxbSjDxuMg/4H3FeTa/8ABNow8/hvUCGzn7LeHIx6BwM/mD9a4alDW8TGVN9Dy23uWU4Na9tekY5rH1Ww1HQb37Jq9jLZz9g4+V/dWHBH0pLa5DHg1yTpvqjGSsdjbahjHNakWoADk1xcdwwPFXEvGA6muOdO7MmrnZJqaDvU6apH61xBvz6mk/tFgeprP2CZPId8uqR+oqQavGvcVwA1U9mp39qN/epfV0HId/8A20nqKcNaXsR+def/ANqn1pf7VKjccAepNL6sLkO9k10KOtZF/wCIhtOZMVwtz4keS5W1s45Lm4c4WOFSzE+gArrNE+E/ibXgk+t3KaTbPz5S/PMR7jov4nPtXTRy+UtbFxot7GNdeILrULyLTtLje5vZ22RxoMkn/PftXs3gLwb/AMIrpjyXbrNqt1hrmUchfRFPoP1NWPCfgDQvB6s+nwPJduu2S6nbdIw9PQD2AFdTjNevQwkaS03OylSUNSneafZahCYb20guYz1SaMOPyNclffCPwTftubRlgb1t5Xj/AEBx+ldzto211cqNbI88i+C/g2LkW143sbt/6Gr0Hws8JQEFbCc47Ndy/wDxVdrto21MqUXuhckexQ07SrHSLUW2n2kVvDnO2NcZPqfU+5q3ipNtGPpVKFirHF+NPh/YeLEFyj/ZNUjXEd0ozuH91x/EP1H6V41q2geIPDJb+1tPkWBf+XmL54iPXcOn44r6YZaYwDKVYAqeCD3rGrh4z3M5U1LU+WlvYpFBVgad9oweDXumufDPwvrhLmy+xXBOfOsiIifqMbT+IrhNX+C2p2+ZNF1aK5X/AJ5XalG/76GQfyFcUsHJbGLpM42O7I71aS8I71lanp2t+HnK6xpVzaqDjzWTMZ+jjKn86rRajC4BVh+dcs6ElujJxZ08d+fWrceoe9cquoxKOWFB1aMdHH51i6DZDhc606lt/iqN9XOPvVybaqh/jFR/2mn94UfVmT7M6WXUyT1rMvdajgQljk9hWbbz32r38enaTaSXd5JwqRj9SegHueK9o8FfCiy0K5h1XV5vt+qqAyqR+6gb/ZHcj1P4AV10MFzas1hRbOL8LfDDVvFE8d74gWWw0r7ywZ2zTD6fwj3PPt3r3HS9KsdF06Kw061jtraIYWOMYH19z7mrYFPC161OnGCsjshBRWggFOFGKWtTQKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAQ0YpaKAGFRTStS0lKyAoahptjqtq1rqFnBdQN1jmjDr+RrzDxL8ErC533Phu6bT7jr9nlJeFj6A/eX9fpXrpFNIxUSgnuTKKZ8oanpGu+GpzFremz2yg4E2N0TfRxwf51Gt9EyZ8wfnX1dNBFcwvDPEksTjDI6hlYehB61x1z8JfBF1dm4fQ0RmOSkU0kaf98qwA/CuSeFTZi6K6HgBv4Qf9Yv51FJqtso5lXP1r6Rt/hx4NtQBH4dsTj/nrH5n/oWa1YPDehW2PI0XToiOhS1QfyFCwcerF7E+Uv7XRziIM7eijNTxyarcf6jSr6TPQpbuc/kK+t44Yol2xxog9FXFOrRYWA/Yo+VrTw54x1Fwtt4b1HLHAaWAxL+b4Fd14d+Cmo3jrP4p1EQw9fsdm+Wb2Z8YH4Z+te30oBq40IR6FqlFGNoXhPQvDURTSNMt7UkYZ1XLsPdjlj+JrZxmnAUvStkjRIQClxRRmqGLRRRQAUUUUAFFFFACYpCoNOzRmgCPbS4NOoxSsBG8ayIUdQysMFSMgisCbwL4Vncu/h7Tdx5JW2VSfyFdJikxScUxWRy5+HvhJuug2f8A3xTf+FdeED/zALP/AL5P+NdVijFLkXYXKuxyh+HHg89dAtPyP+NJ/wAK28Hf9AC1/wDHv8a6zFGKORByrsZGkeG9G0BZF0nTbe08z75iTBb6nqa1MU/GKKaQ0hAKdigUVQwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACkzS0UAJRS0UAJtFJsp1FFgG7RRtFOoosA3aKNtOooATFGKWigAxRiiigAooooAKKKKACiiigAooooAMUUUUAJiilooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/2Q==', alt: '紅黃色花朵角色', caption: '（因為本人不上相所以用them來了）' },
    socialLinks: {
      github: 'https://github.com/mingjiebao29',
      bandcamp: 'https://miejbao.bandcamp.com/',
      linkedin: 'https://www.linkedin.com/in/mingjie-bao-959677422/',
      bilibili: 'https://space.bilibili.com/53611412',
      researchgate: 'https://www.researchgate.net/profile/Mingjie-Bao?ev=hdr_xprf',
      douban: 'https://www.douban.com/people/262480175/?_i=7009941Cgl_o39',
      scholar: 'https://scholar.google.com/citations?hl=en&user=8mqs5d4AAAAJ'
    }
  },
  news: [],
  experience: [
    { period: '2023–2027', organization: 'Wuhan University', role: 'B.Eng. in Computer Science and Technology', kind: 'Education' }
  ],
  collaborations: [],
  friends: [],
  mentorship: [],
  album: []
};

const aboutPreview = new URLSearchParams(location.search).get('about-preview');
const isLocalPrototype = ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname);
const showAboutSamples = isLocalPrototype && aboutPreview === 'sample';
const showSocialSamples = isLocalPrototype && aboutPreview !== 'configured';
const aboutFixtures = {
  news: ['Research update', 'Preprint release', 'Paper acceptance', 'Academic event', 'Internship update', 'Project milestone'].map((label, index, list) => ({
    date: '2000-01-0' + (list.length - index),
    displayDate: 'Sample ' + String(list.length - index).padStart(2, '0'),
    title: label + ' placeholder',
    href: label === 'Project milestone' ? '#project-reverse-capability' : ''
  })),
  experience: [
    { period: 'Date pending', organization: 'Institution pending', role: 'Research experience placeholder', kind: 'Research', description: 'A brief description can be added here.' },
    { period: 'Date pending', organization: 'Organization pending', role: 'Industry experience placeholder', kind: 'Industry' }
  ],
  collaborations: ['Adviser', 'Research collaborator', 'Long-term collaborator'].map(role => ({ name: 'Name pending', role, affiliation: 'Affiliation pending' })),
  album: ['Research activity', 'Campus life', 'Music', 'Travel'].map((caption, index) => ({
    caption: caption + ' · placeholder', ratio: index % 2 ? '4 / 5' : '4 / 3'
  }))
};

function aboutLink(label, href) {
  const address = /^mailto:[^\s]+$/i.test(href || '') ? escapeText(href) : safeUrl(href);
  return address ? '<a href="' + address + '">' + escapeText(label) + '</a>' : escapeText(label);
}

function aboutDate(date) {
  const parsed = new Date(date);
  return Number.isNaN(+parsed) ? '' : new Intl.DateTimeFormat('en', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
  }).format(parsed);
}

function aboutImage(item, portrait = false) {
  const src = item.localJpeg ? 'data:image/jpeg;base64,' + item.localJpeg : safeUrl(item.src);
  return mediaImage(item, src, portrait ? 'eager' : 'lazy') ||
    mediaPlaceholder('Image pending', portrait ? 'portrait-placeholder' : 'album-placeholder');
}

function aboutSection(title, content) {
  return content ? '<section class="about-section"><h2>' + title + '</h2>' + content + '</section>' : '';
}

/* Source-independent 24px outline icons, with a single stroke weight. */
const socialPlatforms = [
  ['cv', 'CV', '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>'],
  ['scholar', 'Google Scholar', '<path d="m2 9 10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5m4-2v7"/>'],
  ['orcid', 'ORCID', '<circle cx="12" cy="12" r="9"/><path d="M8 11v5m0-8h.1m3 3v5h2a2.5 2.5 0 0 0 0-5z"/>'],
  ['researchgate', 'ResearchGate', '<path d="M4 19V5h5a3.5 3.5 0 0 1 0 7H4m5 0 5 7m6-10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5v2a2 2 0 0 1-3 2"/>'],
  ['github', 'GitHub', '<path d="M9 20c-4 1-4-2-6-3m12 5v-3a3 3 0 0 0-1-2c4-.5 6-2 6-5a4 4 0 0 0-1-3c0-1 .3-2-.4-3-1 0-2 .4-3 1a12 12 0 0 0-7 0c-1-.6-2-1-3-1-.7 1-.4 2-.4 3a4 4 0 0 0-1 3c0 3 2 4.5 6 5a3 3 0 0 0-1 2v3"/>'],
  ['linkedin', 'LinkedIn', '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10h.1m4 10v-7m0 3a3 3 0 1 1 6 0v4"/>'],
  ['email', 'Email', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'],
  ['instagram', 'Instagram', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="3.5"/><path d="M17 7h.1"/>'],
  ['x', 'X', '<path d="M4 4h4l12 16h-4zM20 4 4 20"/>'],
  ['bandcamp', 'Bandcamp', '<path d="M4 18 9 6h11l-5 12z"/>'],
  ['bilibili', 'Bilibili', '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="m7 3 4 4m6-4-4 4M7 12l3 1m7-1-3 1m-4 3c1 1 3 1 4 0"/>'],
  ['douban', 'douban', '<path d="M4 4h16M6 8h12v6H6zM8 16l1.5 3m6.5-3-1.5 3M4 20h16"/>']
];

function socialIconLinks(config, preview) {
  const items = socialPlatforms.map(([id, label, drawing]) => {
    const url = config?.[id] || '';
    const href = /^mailto:[^\s]+$/i.test(url) ? escapeText(url)
      : /^https?:\/\//i.test(url) ? safeUrl(url) : '';
    if (!href && !preview) return '';
    const icon = '<svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true">' + drawing + '</svg>';
    const name = href ? label : label + ' · URL pending';
    return '<li class="social-item">' + (href
      ? '<a class="social-icon" href="' + href + '" aria-label="' + escapeText(label) + '">' + icon + '</a>'
      : '<span class="social-icon social-pending" role="img" aria-disabled="true" aria-label="' + escapeText(name) + '">' + icon + '</span>') +
      '<span class="social-tooltip" aria-hidden="true">' + escapeText(name) + '</span></li>';
  }).join('');
  return items ? '<ul class="about-profile-links" aria-label="Profile links">' + items + '</ul>' : '';
}

function aboutIdentity(profile) {
  const parts = [
    profile.chineseName ? '<span lang="zh-Hant">' + escapeText(profile.chineseName) + '</span>' : '',
    profile.ipa ? '<span class="about-ipa" lang="zh-fonipa">' + escapeText(profile.ipa) + '</span>' : '',
    profile.pronouns ? '<span class="about-pronouns">' + escapeText(profile.pronouns) + ' (' +
      (safeUrl(profile.pronounsHref) ? aboutLink('What is this?', profile.pronounsHref)
        : '<span class="pronouns-pending" title="Article link pending">What is this?</span>') + ')</span>' : ''
  ].filter(Boolean);
  return parts.length ? '<p class="about-name-note">' + parts.join(' · ') + '</p>' : '';
}

function aboutProfile(profile) {
  if (!profile?.name) return '';
  const portrait = profile.portrait;
  return '<div class="about-profile' + (portrait ? '' : ' without-portrait') + '"><div><h1>' +
    escapeText(profile.name) + '</h1>' + aboutIdentity(profile) +
    (profile.identity ? '<p>' + escapeText(profile.identity) + '</p>' : '') +
    (profile.paragraphs || []).map(text => '<p>' + escapeText(text) + '</p>').join('') +
    socialIconLinks(profile.socialLinks, showSocialSamples) +
    '</div>' + (portrait ? '<figure class="about-portrait">' + aboutImage(portrait, true) +
      (portrait.caption ? '<figcaption>' + escapeText(portrait.caption) + '</figcaption>' : '') + '</figure>' : '') + '</div>';
}

function aboutNews(items) {
  if (!items.length) return '';
  const sorted = [...items].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const list = rows => '<ul class="about-news">' + rows.map(item => '<li>' +
    (item.displayDate ? '<span>' + escapeText(item.displayDate) + '</span>' : item.date ?
      '<time datetime="' + escapeText(item.date) + '">' + escapeText(aboutDate(item.date)) + '</time>' : '<span></span>') +
    '<span>' + aboutLink(item.title, item.href) + '</span></li>').join('') + '</ul>';
  return list(sorted.slice(0, 5)) + (sorted.length > 5 ?
    '<details class="about-more"><summary>Show more</summary>' + list(sorted.slice(5)) + '</details>' : '');
}

function aboutExperience(items) {
  if (!items.length) return '';
  return '<ul class="about-experience">' + items.map(item => '<li><span>' + escapeText(item.period) +
    '</span><div><h3>' + escapeText(item.organization) + '</h3><p>' + [item.role, item.kind].filter(Boolean).map(escapeText).join(' · ') +
    '</p>' + (item.description ? '<p>' + escapeText(item.description) + '</p>' : '') + '</div></li>').join('') + '</ul>' +
    '<p class="about-cv-link"><a href="#cv">CV</a></p>';
}

function aboutPeople(items) {
  if (!items.length) return '';
  return '<ul class="about-people">' + items.map(item => '<li>' +
    (item.portrait ? aboutImage(item.portrait, true) : '') +
    '<h3>' + aboutLink(item.name, item.href) + '</h3>' +
    [item.role, item.affiliation].filter(Boolean).map(text => '<p>' + escapeText(text) + '</p>').join('') + '</li>').join('') + '</ul>';
}

function albumMeta(item) {
  return [aboutDate(item.date), item.location].filter(Boolean).map(escapeText).join(' · ');
}

function aboutAlbum(items) {
  if (!items.length) return '';
  return '<div class="about-album">' + items.map((item, index) => '<figure><button type="button" data-album-index="' +
    index + '" aria-label="Enlarge ' + escapeText(item.caption || 'album image ' + (index + 1)) + '"' +
    (item.ratio === '4 / 5' ? ' class="album-tall"' : '') + '>' + aboutImage(item) + '</button>' +
    '<figcaption>' + escapeText(item.caption) + (albumMeta(item) ? '<small>' + albumMeta(item) + '</small>' : '') +
    '</figcaption></figure>').join('') + '</div>' +
    '<dialog class="about-lightbox" aria-label="Album image"><form method="dialog"><button autofocus>Close ×</button></form><figure></figure></dialog>';
}

const aboutPage = document.querySelector('[data-route="about"]');
const aboutAlbumItems = showAboutSamples ? [...aboutContent.album, ...aboutFixtures.album] : aboutContent.album;
aboutPage.innerHTML = aboutProfile(aboutContent.profile) +
  (showAboutSamples ? '<p class="about-sample-note">Layout preview · Sample rows and image placeholders are shown below.</p>' : '') +
  aboutSection('News', aboutNews(showAboutSamples ? [...aboutContent.news, ...aboutFixtures.news] : aboutContent.news)) +
  aboutSection('Education & Experience', aboutExperience(showAboutSamples ? [...aboutContent.experience, ...aboutFixtures.experience] : aboutContent.experience)) +
  aboutSection('Collaborations', aboutPeople(showAboutSamples ? [...aboutContent.collaborations, ...aboutFixtures.collaborations] : aboutContent.collaborations)) +
  aboutSection('Friends', aboutPeople(aboutContent.friends)) +
  aboutSection('Mentorship', aboutPeople(aboutContent.mentorship)) +
  aboutSection('Album', aboutAlbum(aboutAlbumItems)) +
  '<div class="about-resources"><section id="publications" tabindex="-1"><h2>Publications</h2><a href="#works-research">Research index</a></section>' +
  '<section id="cv" tabindex="-1"><h2>CV</h2><p>CV not included in this preview.</p></section>' +
  '<section id="contact" tabindex="-1"><h2>Contact</h2><a href="https://github.com/mingjiebao29">GitHub ↗</a></section>' +
  '</div>';

const lightbox = aboutPage.querySelector('dialog');
if (lightbox) {
  aboutPage.querySelectorAll('[data-album-index]').forEach(button => {
    button.addEventListener('click', () => {
      const item = aboutAlbumItems[Number(button.dataset.albumIndex)];
      lightbox.querySelector('figure').innerHTML = aboutImage(item) + '<figcaption>' +
        escapeText(item.caption) + (albumMeta(item) ? '<small>' + albumMeta(item) + '</small>' : '') + '</figcaption>';
      lightbox.showModal();
    });
  });
  window.addEventListener('hashchange', () => { if (lightbox.open) lightbox.close(); });
}

/* A shared archive record also supplies the title and route for Home cells. */
const writingCategories = {
  research: 'Research Notes', technology: 'Technology', philosophy: 'Philosophy',
  culture: 'Culture & Identity', arts: 'Music & Art', personal: 'Personal'
};

const articles = [
  { slug: 'he-she-they-ze', title: 'He / She / They / Ze', subtitle: 'On pronouns, language, and identity.',
    categories: ['culture'], tags: ['Language', 'Pronouns'], date: '', language: 'en',
    body: [{ type: 'text', text: 'This page is reserved for the article on pronouns.' }] },
  { slug: 'moral-policing', title: 'Moral Policing', subtitle: 'A note on norms and judgement.',
    categories: ['culture', 'philosophy'], tags: ['Ethics', 'Culture'], date: '2026-11-18', minutes: 4, language: 'en',
    body: [{ type: 'text', text: 'Sample entry. The essay will be added here.' }] },
  { slug: 'notes-on-attention', title: 'Notes on Attention', subtitle: 'Fragments on what we notice and what we pass over.',
    categories: ['philosophy', 'personal'], tags: ['Attention'], date: '2026-11-03', minutes: 5, language: 'en', toc: true, cover: { study: 'frames' },
    body: [
      { type: 'heading', id: 'opening', text: 'Opening' }, { type: 'footnote', text: 'Placeholder for the opening passage.', number: 1 },
      { type: 'heading', id: 'fragments', text: 'Fragments' }, { type: 'quote', text: 'Placeholder for a selected passage.' }
    ],
    references: [{ label: 'Source pending' }], footnotes: ['Footnote placeholder.'] },
  { slug: 'listening-notes', title: '一些聆聽筆記', subtitle: '關於音色、重複與留白的文章佔位。',
    categories: ['arts'], tags: ['音樂', '聆聽'], date: '2026-10-12', minutes: 3, language: 'zh-Hant', cover: { study: 'lines' },
    body: [{ type: 'text', text: '此頁為中文文章佔位，正文待補。' }] },
  { slug: 'when-machines-hear', title: 'When Machines Hear Too Well', subtitle: 'Notes on human and machine perception.',
    categories: ['research', 'technology'], tags: ['Perception', 'Audio'], date: '2026-09-22', minutes: 6, language: 'en',
    body: [{ type: 'text', text: 'Research note placeholder. No results are reported here.' }] }
];

const archive = [...articles].sort((a, b) => b.date.localeCompare(a.date));
const writingPage = document.querySelector('#writings');
const articlePage = document.querySelector('#article-detail');
const articleRoute = contentHref;
const categoryText = article => article.categories.map(key => writingCategories[key]).join(' · ');
const languageText = article => ({ en: 'EN', 'zh-Hant': '中文' })[article.language] || article.language;
let renderedArticle = '';

function articleMeta(article) {
  return [
    article.date ? '<time datetime="' + escapeText(article.date) + '">' + escapeText(aboutDate(article.date)) + '</time>' : '',
    article.minutes ? article.minutes + ' min read' : '',
    article.language ? escapeText(languageText(article)) : ''
  ].filter(Boolean).join(' · ');
}

const vision = {
  media: { study: 'lines', caption: 'Contour study · original prototype artwork' },
  paragraphs: [
    ['The opening passage is reserved for an approved personal statement. It can begin with a concrete observation and develop the questions that connect research and creative practice.'],
    ['This space allows the essay to move from an example to a more sustained reflection. ', { emphasis: 'An italic passage can sit within the prose' }, ', alongside a link or a short note.', { note: 1 }],
    ['The full essay will appear here when ready. Its format supports longer paragraphs and connections to the ', { label: 'writing archive', href: '#thoughts/writings' }, '.']
  ],
  references: [{ label: 'Reference details pending' }]
};

const furtherReading = [
  { title: 'Book entry pending', author: 'Author to be added', summary: 'Placeholder for a book and a short reading annotation.' },
  { title: 'Paper entry pending', author: 'Author to be added', summary: 'Placeholder for a paper, publication year, and source link.' },
  { title: 'External work pending', author: 'Creator to be added', summary: 'Placeholder for an essay, artwork, or other source.' }
];

function thoughtArtwork(media, cover = false) {
  const url = safeUrl(media.src);
  if (url && !media.type) return mediaImage(media, url);
  if (url && media.type) return projectBlock(media);
  const height = cover ? 220 : 500;
  const lines = Array.from({ length: 19 }, (_, i) => {
    const y = height * (.14 + i * .039);
    const bend = (i - 9) * height * .025;
    return '<path d="M26 ' + y + ' C145 ' + (y + bend) + ' 236 ' + (y - bend) + ' 374 ' + y + '"/>';
  }).join('');
  const frames = Array.from({ length: 4 }, (_, i) =>
    '<rect x="' + (68 + i * 36) + '" y="' + (32 + i * 19) + '" width="135" height="95"/>').join('');
  return '<svg viewBox="0 0 400 ' + height + '" aria-hidden="true" fill="none" stroke="var(--color-muted)" stroke-width="1.3">' +
    (media.study === 'frames' ? frames : lines) + '</svg>';
}

document.querySelector('#vision-media').innerHTML = '<figure class="vision-figure">' + thoughtArtwork(vision.media) +
  mediaCaption(vision.media.caption) + '</figure>' +
  (vision.references.length ? '<div class="vision-references"><h2>References</h2><ol>' +
    vision.references.map((item, i) => '<li id="vision-reference-' + (i + 1) + '" tabindex="-1">' + aboutLink(item.label, item.href) + '</li>').join('') + '</ol></div>' : '');
document.querySelector('#vision-body').innerHTML = vision.paragraphs.map(paragraph => '<p>' + paragraph.map(part => {
  if (typeof part === 'string') return escapeText(part);
  if (part.emphasis) return '<em>' + escapeText(part.emphasis) + '</em>';
  if (part.note) return '<sup><a href="#vision-reference-' + part.note + '" aria-label="Vision note ' + part.note + '">' + part.note + '</a></sup>';
  return aboutLink(part.label, part.href);
}).join('') + '</p>').join('');
document.querySelector('#further-reading').innerHTML = furtherReading.map(item =>
  '<article class="reading-entry"><h3>' + aboutLink(item.title, item.href) + '</h3><p class="writing-meta">' +
  [item.author, item.year].filter(Boolean).map(escapeText).join(' · ') + '</p><p>' + escapeText(item.summary) + '</p></article>').join('');

const writingFilters = writingPage.querySelector('.writing-filters');
const writingTags = [...new Set(articles.flatMap(article => article.tags || []))].sort();
function filterSelect(key, label, options) {
  return '<label>' + label + '<select name="' + key + '" aria-label="' + label + '">' + options.map(([value, text]) =>
    '<option value="' + escapeText(value) + '">' + escapeText(text) + '</option>').join('') + '</select></label>';
}
writingFilters.innerHTML = filterSelect('category', 'Category', [['', 'All'], ...Object.entries(writingCategories)]) +
  filterSelect('tag', 'Tag', [['', 'All'], ...writingTags.map(tag => [tag, tag])]) +
  filterSelect('language', 'Language', [['', 'All'], ['en', 'English'], ['zh-Hant', '中文']]) +
  filterSelect('order', 'Date', [['newest', 'Newest first'], ['oldest', 'Oldest first']]);
writingFilters.addEventListener('change', showWriting);

function showWriting() {
  const value = name => writingFilters.querySelector('[name="' + name + '"]').value;
  const category = value('category'), tag = value('tag'), language = value('language');
  const entries = archive.filter(article =>
    (!category || article.categories.includes(category)) &&
    (!tag || article.tags?.includes(tag)) && (!language || article.language === language));
  if (value('order') === 'oldest') {
    entries.sort((a, b) => a.date && b.date ? a.date.localeCompare(b.date) : Number(!a.date) - Number(!b.date));
  }
  writingPage.querySelector('.writing-list').innerHTML = entries.length ? entries.map(article =>
    '<article class="writing-row" lang="' + escapeText(article.language) + '"><a href="' + articleRoute(article) + '">' +
    (article.cover ? '<div class="writing-cover">' + thoughtArtwork(article.cover, true) + '</div>' : '') +
    '<div class="writing-card-text"><h3>' + escapeText(article.title) + '</h3>' +
    '<p class="writing-meta">' + escapeText(article.author || 'Mingjie Bao') + ' · ' +
    (article.date ? '<time datetime="' + escapeText(article.date) + '">' + escapeText(aboutDate(article.date)) + '</time>' : 'Undated') +
    ' · Preview</p>' + (article.categories.length ? '<p class="writing-label">' + escapeText(categoryText(article)) + '</p>' : '') +
    '</div></a></article>').join('') : '<p class="writing-empty">No entries match these filters.</p>';
}

function articleBlock(block, article) {
  switch (block.type) {
    case 'heading': return '<h2 id="' + escapeText(block.id) + '" tabindex="-1">' + escapeText(block.text) + '</h2>';
    case 'quote': return '<blockquote><p>' + escapeText(block.text) + '</p></blockquote>';
    case 'code': return '<pre><code>' + escapeText(block.text) + '</code></pre>';
    case 'footnote': return '<p>' + escapeText(block.text) + ' <sup><a href="' + articleRoute(article) +
      '/footnote-' + block.number + '" aria-label="Footnote ' + block.number + '">' + block.number + '</a></sup></p>';
    case 'text': case 'figure': case 'audio': case 'video': case 'math': case 'table': case 'demo':
      return projectBlock(block);
    default: return '';
  }
}

function showArticle(article) {
  if (renderedArticle === article.slug) return;
  renderedArticle = article.slug;
  pauseMedia(articlePage);
  const index = archive.indexOf(article);
  const titleBlocks = article.body.filter(block => block.type === 'heading');
  const toc = article.toc && titleBlocks.length
    ? '<aside class="article-toc" aria-label="Contents"><p>Contents</p><ol>' + titleBlocks.map(block =>
      '<li><a href="' + articleRoute(article) + '/' + escapeText(block.id) + '">' + escapeText(block.text) + '</a></li>').join('') + '</ol></aside>' : '';
  const references = article.references?.length ? '<section><h2>References</h2><ol>' + article.references.map(item =>
    '<li>' + aboutLink(item.label, item.href) + '</li>').join('') + '</ol></section>' : '';
  const notes = article.footnotes?.length ? '<section><h2>Footnotes</h2><ol>' + article.footnotes.map((text, i) =>
    '<li id="footnote-' + (i + 1) + '" tabindex="-1">' + escapeText(text) + '</li>').join('') + '</ol></section>' : '';
  const adjacent = [[archive[index + 1], '← Previous article'], [archive[index - 1], 'Next article →']];
  articlePage.innerHTML = '<a class="writing-back" href="#thoughts/writings">← Back to Writings</a>' +
    '<article class="writing-article" lang="' + escapeText(article.language) + '"><header class="article-heading">' +
    '<p class="writing-label">' + escapeText(categoryText(article)) + '</p><h1>' + escapeText(article.title) + '</h1>' +
    (article.subtitle ? '<p class="article-subtitle">' + escapeText(article.subtitle) + '</p>' : '') +
    '<p class="writing-meta">' + escapeText(article.author || 'Mingjie Bao') + ' · ' +
    (articleMeta(article) ? articleMeta(article) + ' · ' : '') + 'Preview</p></header>' +
    toc + '<div class="article-body project-module">' + article.body.map(block => articleBlock(block, article)).join('') +
    references + notes + '</div>' +
    (article.tags?.length ? '<p class="article-tags">' + article.tags.map(escapeText).join(' · ') + '</p>' : '') +
    '</article><div class="article-pagination" aria-label="Adjacent articles">' + adjacent.map(([neighbor, label]) =>
      neighbor ? '<a href="' + articleRoute(neighbor) + '"><span>' + label + '</span><strong>' + escapeText(neighbor.title) + '</strong></a>' : '<span></span>').join('') + '</div>';
}

const views = [...document.querySelectorAll('main > section')];
const routeViews = new Map(views.map(view => [view.dataset.route ?? view.id, view]));
history.scrollRestoration = 'manual';
const nav = document.querySelector('#nav');
const menu = document.querySelector('.menu');
const field = document.querySelector('.content-field');
const fieldToggle = document.querySelector('.field-toggle');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reduce.matches;
let active = 'home';

function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

function route() {
  let key = location.hash.slice(1);
  if (key.startsWith('portfolio-')) {
    key = 'works';
    history.replaceState(null, '', '#works');
  }
  const legacyCategory = key.startsWith('writing/') ? key.split('/')[1] : '';
  if (key === 'vision' || key === 'writing' || legacyCategory) {
    key = key === 'vision' ? 'thoughts' : 'thoughts/writings';
    history.replaceState(null, '', '#' + key);
    writingFilters.querySelector('[name="category"]').value = Object.hasOwn(writingCategories, legacyCategory) ? legacyCategory : '';
  }
  const [pageKey, subKey] = key.split('/');
  const legacyEntry = ['project-moral-policing', 'project-notes-on-attention'].includes(pageKey);
  const record = contentByRoute.get(legacyEntry ? 'article-' + pageKey.slice(8) : pageKey);
  if (legacyEntry && record) history.replaceState(null, '', contentHref(record));
  const article = record?.kind === 'article' ? record : null;
  const project = record?.kind === 'project' ? record : null;
  const target = document.getElementById(pageKey === 'thoughts' && subKey ? subKey : key);
  const parent = target?.closest('main > section');
  active = article ? 'article-detail' : pageKey === 'thoughts' ? 'thoughts' : project ? 'project' : parent?.dataset.route ?? parent?.id ?? (routeViews.has(pageKey) ? pageKey : 'home');
  if (active === 'thoughts') showWriting();
  if (article) showArticle(article);
  if (project) showProject(project);

  document.body.classList.toggle('landing', active === 'home');
  const currentView = routeViews.get(active);
  views.forEach(view => {
    if (!view.hidden && view !== currentView) view.querySelectorAll('audio,video').forEach(player => player.pause());
    view.hidden = view !== currentView;
  });
  const current = article ? 'thoughts' : project ? 'works' : active;
  nav.querySelectorAll('a').forEach(link => {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = (article?.title || project?.title || (active === 'home' ? '' :
    active[0].toUpperCase() + active.slice(1))) + (active === 'home' ? '' : ' | ') + 'Mingjie Bao';
  toggleMenu(false);
  const articleAnchor = article && subKey ? document.getElementById(subKey) : null;
  if (articleAnchor && articlePage.contains(articleAnchor)) {
    articleAnchor.focus({ preventScroll: true });
    articleAnchor.scrollIntoView();
  } else if (target && parent && target !== parent) {
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
  syncField();
}

/* The field reuses real project routes and clearly marked preview records. */
const previewRecords = {
  throb: ['throb', 'Creative project'],
  modellect: ['Modellect', 'Research idea'],
  blindguide: ['BlindGuide', 'Project preview'],


  'small-worlds': ['Small Worlds', 'Research idea']
};
for (const [id, [title, category]] of Object.entries(previewRecords)) {
  projects[id] = {
    title, art: 'ink',
    detail: { introduction: 'Preview entry. Project material has not been added.', facts: { Category: category }, modules: [] }
  };
}
/* Shared identity and destination contract. Sections contain references, never copies. */
function contentHref(record) {
  return '#' + record.kind + '-' + record.slug;
}
const contentBySlug = new Map();
const contentByRoute = new Map();
function registerContent(kind, slug, record) {
  if (contentBySlug.has(slug)) throw new Error('Duplicate content slug: ' + slug);
  Object.assign(record, { kind, slug });
  contentBySlug.set(slug, record);
  contentByRoute.set(contentHref(record).slice(1), record);
}
Object.entries(projects).forEach(([id, project]) => registerContent('project', id, project));
articles.forEach(article => registerContent('article', article.slug, article));

document.querySelector('#catalog-links').innerHTML = catalog.map(item =>
  '<li><a href="#works-' + item.id + '">' + item.title + '</a></li>').join('');
document.querySelector('#work-sections').innerHTML = catalog.map(item =>
  '<section class="work-section" id="works-' + item.id + '" tabindex="-1"><h2>' + item.title + '</h2>' +
  (item.groups ? item.groups.map(group => '<h3 class="work-group">' + group.title + '</h3>' + entries(group.items, item.layout)).join('') : entries(item.items, item.layout)) +
  '</section>').join('');

const fieldMotion = Object.freeze({
  compactWidth: 680, speedMin: .21, speedRange: .24,
  driftDistance: .115, verticalFrequency: 1.37,
  baseWeight: .09, expansionWeight: .22, expansionResponse: 8,
  horizontalWarp: .14, verticalWarp: .12,
  warpSpeedX: .22, warpSpeedY: .19, edgeStep: 11,
  maxDelta: .05, settleThreshold: .001
});
const fieldItems = [
  ['reverse-capability', 'Research', 1.1],
  ['throb', 'Creative project', -.55],
  ['modellect', 'Research idea', .15],
  ['blindguide', 'Project preview', -.1],
  ['moral-policing', 'Thoughts', -.2],
  ['evening-loop', 'Music', .18],
  ['modular-tray', 'Design & Engineering', .55],
  ['notes-on-attention', 'Thoughts', -.5],
  ['quiet-index', 'Software', -.34],
  ['small-worlds', 'Research idea', .45]
].map(([id, category, bias], index) => {
  const link = document.createElement('a');
  link.className = 'field-cell';
  const record = contentBySlug.get(id);
  link.href = contentHref(record);
  const label = document.createElement('span');
  label.className = 'field-label';
  const tag = document.createElement('span');
  tag.className = 'field-category';
  tag.textContent = category;
  const name = document.createElement('span');
  name.className = 'field-title';
  name.textContent = record.title;
  label.append(tag, name);
  link.append(label);
  field.append(link);
  return { link, label, bias, index, phase: Math.random() * Math.PI * 2, speed: fieldMotion.speedMin + Math.random() * fieldMotion.speedRange };
});

let fieldFrame = 0;
let driftTime = 0;
let previousTime = 0;
let hovered = null;
let focused = null;
let expansion = fieldItems.map(() => 0);

for (const item of fieldItems) {
  item.link.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') hovered = item.index;
  });
  item.link.addEventListener('pointerleave', () => {
    if (hovered === item.index) hovered = null;
  });
  item.link.addEventListener('focus', () => { focused = item.index; });
  item.link.addEventListener('blur', () => { focused = null; });
}
field.addEventListener('pointerleave', () => { hovered = null; });

/* Clip each cell against the weighted bisectors of every neighboring seed. */
function clipCell(polygon, a, b, c) {
  const next = [];
  for (let i = 0; i < polygon.length; i++) {
    const from = polygon[i];
    const to = polygon[(i + 1) % polygon.length];
    const f = a * from[0] + b * from[1] - c;
    const t = a * to[0] + b * to[1] - c;
    if (f <= 0) next.push(from);
    if ((f <= 0) !== (t <= 0)) {
      const ratio = f / (f - t);
      next.push([from[0] + ratio * (to[0] - from[0]), from[1] + ratio * (to[1] - from[1])]);
    }
  }
  return next;
}

function centroid(points) {
  let area = 0, cx = 0, cy = 0;
  for (let i = 0; i < points.length; i++) {
    const [x, y] = points[i];
    const [u, v] = points[(i + 1) % points.length];
    const cross = x * v - y * u;
    area += cross;
    cx += (x + u) * cross;
    cy += (y + v) * cross;
  }
  return area ? [cx / (3 * area), cy / (3 * area)] : points[0];
}

function drawField(width, height) {
  const mobile = width <= fieldMotion.compactWidth;
  const columns = mobile ? 2 : 4;
  const bandSizes = mobile ? [2, 2, 2, 2, 2] : [3, 4, 3];
  const bandHeight = height / bandSizes.length;
  const cellSize = Math.min(width / columns, bandHeight);
  const weightUnit = cellSize ** 2;
  const seeds = [];
  let index = 0;
  bandSizes.forEach((size, row) => {
    for (let column = 0; column < size; column++, index++) {
      const item = fieldItems[index];
      const angle = driftTime * item.speed + item.phase;
      const sway = fieldMotion.driftDistance * cellSize;
      seeds.push({
        x: (column + .5) * width / size + Math.sin(angle) * sway,
        y: (row + .5) * bandHeight + Math.cos(angle * fieldMotion.verticalFrequency) * sway,
        weight: weightUnit * (fieldMotion.baseWeight * item.bias + fieldMotion.expansionWeight * expansion[index])
      });
    }
  });

  /* Warp in global coordinates, so the same edge bends on both sides. */
  function warp(x, y) {
    const u = x / width, v = y / height;
    const envelope = Math.sin(Math.PI * u) * Math.sin(Math.PI * v);
    return [
      x + cellSize * fieldMotion.horizontalWarp * Math.sin(v * 13 + u * 5 + driftTime * fieldMotion.warpSpeedX) * envelope,
      y + cellSize * fieldMotion.verticalWarp * Math.sin(u * 15 - v * 4 - driftTime * fieldMotion.warpSpeedY) * envelope
    ];
  }

  seeds.forEach((seed, i) => {
    let polygon = [[0, 0], [width, 0], [width, height], [0, height]];
    for (let j = 0; j < seeds.length; j++) {
      if (i === j || !polygon.length) continue;
      const other = seeds[j];
      polygon = clipCell(polygon, 2 * (other.x - seed.x), 2 * (other.y - seed.y),
        other.x ** 2 + other.y ** 2 - seed.x ** 2 - seed.y ** 2 + seed.weight - other.weight);
    }
    if (!polygon.length) return;
    const points = polygon.flatMap(([x, y], k) => {
      const [u, v] = polygon[(k + 1) % polygon.length];
      const count = Math.max(1, Math.ceil(Math.hypot(u - x, v - y) / fieldMotion.edgeStep));
      return Array.from({ length: count }, (_, n) => warp(x + (u - x) * n / count, y + (v - y) * n / count));
    });
    const item = fieldItems[i];
    const [x, y] = warp(...centroid(polygon));
    item.link.style.clipPath = 'polygon(' + points.map(([u, v]) => u.toFixed(2) + 'px ' + v.toFixed(2) + 'px').join(',') + ')';
    item.label.style.left = x.toFixed(2) + 'px';
    item.label.style.top = y.toFixed(2) + 'px';
  });
}

function renderField(time) {
  if (active !== 'home' || document.hidden) return;
  const firstFrame = !previousTime;
  const delta = firstFrame ? 0 : Math.min((time - previousTime) / 1000, fieldMotion.maxDelta);
  previousTime = time;
  const engaged = focused ?? hovered;
  if (!paused && engaged === null) driftTime += delta;
  let moving = false;
  expansion = expansion.map((value, index) => {
    const target = engaged === index && !paused ? 1 : 0;
    const next = paused || Math.abs(target - value) < fieldMotion.settleThreshold
      ? target : value + (target - value) * Math.min(1, delta * fieldMotion.expansionResponse);
    moving ||= next !== value;
    return next;
  });
  if (firstFrame || moving || (!paused && engaged === null)) drawField(field.clientWidth, field.clientHeight);
  if (!paused) fieldFrame = requestAnimationFrame(renderField);
}

function syncField() {
  cancelAnimationFrame(fieldFrame);
  previousTime = 0;
  fieldToggle.textContent = paused ? 'Resume motion' : 'Pause motion';
  fieldToggle.setAttribute('aria-pressed', String(paused));
  if (active !== 'home') {
    hovered = focused = null;
    expansion.fill(0);
    return;
  }
  if (!document.hidden) renderField(performance.now());
}

fieldToggle.addEventListener('click', () => { paused = !paused; syncField(); });
reduce.addEventListener('change', event => { paused = event.matches; syncField(); });
new ResizeObserver(() => { if (active === 'home') syncField(); }).observe(field);
window.addEventListener('hashchange', route);
document.addEventListener('visibilitychange', syncField);
route();

const appearanceFontSources = {
  "Montserrat": [
    {
      "path": "fonts/montserrat-100-900.woff2",
      "weight": "100 900",
      "unicodeRange": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    }
  ],
  "Instrument Sans": [
    {
      "path": "fonts/instrument-sans-400-700.woff2",
      "weight": "400 700",
      "unicodeRange": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    }
  ],
  "Space Grotesk": [
    {
      "path": "fonts/space-grotesk-300-700.woff2",
      "weight": "300 700",
      "unicodeRange": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    }
  ],
  "Manrope": [
    {
      "path": "fonts/manrope-200-800.woff2",
      "weight": "200 800",
      "unicodeRange": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    }
  ],
  "Newsreader": [
    {
      "path": "fonts/newsreader-200-800.woff2",
      "weight": "200 800",
      "unicodeRange": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    }
  ],
  "IBM Plex Mono": [
    {
      "path": "fonts/ibm-plex-mono-300.woff2",
      "weight": "300",
      "unicodeRange": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    },
    {
      "path": "fonts/ibm-plex-mono-400.woff2",
      "weight": "400",
      "unicodeRange": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    },
    {
      "path": "fonts/ibm-plex-mono-500.woff2",
      "weight": "500",
      "unicodeRange": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    },
    {
      "path": "fonts/ibm-plex-mono-600.woff2",
      "weight": "600",
      "unicodeRange": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    },
    {
      "path": "fonts/ibm-plex-mono-700.woff2",
      "weight": "700",
      "unicodeRange": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    }
  ],
  "Switzer": [
    {
      "path": "fonts/switzer-100-900.woff2",
      "weight": "100 900"
    }
  ],
  "Satoshi": [
    {
      "path": "fonts/satoshi-300-900.woff2",
      "weight": "300 900"
    }
  ],
  "General Sans": [
    {
      "path": "fonts/general-sans-200-700.woff2",
      "weight": "200 700"
    }
  ]
};

/* Appearance preferences keep each role's existing size, weight and spacing. */
const appearanceDefaults = { heading: 'Space Grotesk', body: 'Satoshi', nav: 'Space Grotesk', meta: 'Satoshi' };
const appearanceRoles = { heading: 'Heading', body: 'Body', nav: 'Navigation', meta: 'Metadata' };
const appearanceKey = 'mingjie-appearance-v1';
const appearanceLoads = new Map();
const appearanceFallback = '"Noto Sans TC","Microsoft JhengHei","Segoe UI",sans-serif';
const appearanceRoot = document.documentElement;

function appearanceSettings() {
  try { return JSON.parse(localStorage.getItem(appearanceKey) || '{}') || {}; }
  catch { return {}; }
}

const savedAppearance = appearanceSettings();
const appearance = Object.fromEntries(Object.keys(appearanceRoles).map(role => [
  role, Object.hasOwn(appearanceFontSources, savedAppearance[role]) ? savedAppearance[role] : appearanceDefaults[role]
]));

function loadAppearanceFont(name) {
  if (name === 'Space Grotesk' || name === 'Satoshi') return Promise.resolve();
  if (!appearanceLoads.has(name)) {
    const faces = appearanceFontSources[name].map(source => {
      const face = new FontFace(name, 'url("' + source.path + '")', {
        weight: source.weight, display: 'swap', ...(source.unicodeRange ? { unicodeRange: source.unicodeRange } : {})
      });
      document.fonts.add(face);
      return face;
    });
    appearanceLoads.set(name, Promise.all(faces.map(face => face.load())).catch(error => {
      faces.forEach(face => document.fonts.delete(face));
      appearanceLoads.delete(name);
      throw error;
    }));
  }
  return appearanceLoads.get(name);
}

const appearanceToggle = document.createElement('button');
appearanceToggle.className = 'appearance-toggle';
appearanceToggle.type = 'button';
appearanceToggle.setAttribute('aria-label', 'Appearance settings');
appearanceToggle.setAttribute('aria-expanded', 'false');
appearanceToggle.setAttribute('aria-controls', 'appearance-panel');
appearanceToggle.innerHTML = '<svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5" fill="var(--color-surface)"/><circle cx="15" cy="17" r="2.5" fill="var(--color-surface)"/></svg>';
const appearancePanel = document.createElement('aside');
appearancePanel.id = 'appearance-panel';
appearancePanel.className = 'appearance-panel';
appearancePanel.hidden = true;
appearancePanel.setAttribute('aria-labelledby', 'appearance-title');
const selectArrow = '<svg class="line-icon line-icon-small" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>';
appearancePanel.innerHTML = '<div class="appearance-heading"><h2 id="appearance-title">Appearance</h2><button type="button" class="appearance-close" aria-label="Close appearance settings">×</button></div>' +
  '<form>' + Object.entries(appearanceRoles).map(([role, label]) => '<label for="appearance-' + role + '">' + label + '</label><div class="appearance-select"><select id="appearance-' + role + '" name="' + role + '">' +
    Object.keys(appearanceFontSources).map(name => '<option>' + name + '</option>').join('') + '</select>' + selectArrow + '</div>').join('') +
  '<p class="appearance-feedback" role="status" hidden></p><button type="reset" class="appearance-reset">Reset default</button></form>';
document.body.append(appearanceToggle);
document.querySelector('main').before(appearancePanel);
const appearanceForm = appearancePanel.querySelector('form');
const appearanceFeedback = appearancePanel.querySelector('.appearance-feedback');
const appearanceRevision = {};
let appearanceMessage = 0;

function saveAppearance() {
  try { localStorage.setItem(appearanceKey, JSON.stringify(appearance)); } catch {}
}

async function setAppearance(role, name) {
  const version = (appearanceRevision[role] || 0) + 1;
  const message = ++appearanceMessage;
  appearanceRevision[role] = version;
  appearance[role] = name;
  appearanceForm.elements[role].value = name;
  appearanceFeedback.hidden = true;
  try {
    await loadAppearanceFont(name);
  } catch {
    if (appearanceRevision[role] !== version) return;
    name = appearanceDefaults[role];
    appearance[role] = name;
    appearanceForm.elements[role].value = name;
    if (message === appearanceMessage) {
      appearanceFeedback.textContent = 'This font could not load. The default has been restored.';
      appearanceFeedback.hidden = false;
    }
  }
  if (appearanceRevision[role] !== version) return;
  appearanceRoot.style.setProperty('--appearance-' + role, '"' + name + '",' + appearanceFallback);
  saveAppearance();
}

function toggleAppearance(open) {
  appearancePanel.hidden = !open;
  document.body.classList.toggle('appearance-open', open);
  appearanceToggle.setAttribute('aria-expanded', String(open));
  if (open) {
    if (getComputedStyle(appearancePanel).position !== 'fixed') appearancePanel.scrollIntoView({ block: 'nearest' });
    appearancePanel.querySelector('.appearance-close').focus({ preventScroll: true });
  } else {
    appearanceToggle.focus({ preventScroll: true });
  }
}
appearanceToggle.addEventListener('click', () => toggleAppearance(appearancePanel.hidden));
appearancePanel.querySelector('.appearance-close').addEventListener('click', () => toggleAppearance(false));
appearancePanel.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleAppearance(false);
});
appearanceForm.addEventListener('change', event => {
  if (Object.hasOwn(appearanceRoles, event.target.name)) setAppearance(event.target.name, event.target.value);
});
appearanceForm.addEventListener('reset', event => {
  event.preventDefault();
  Object.entries(appearanceDefaults).forEach(([role, name]) => setAppearance(role, name));
});
Object.entries(appearance).forEach(([role, name]) => setAppearance(role, name));
