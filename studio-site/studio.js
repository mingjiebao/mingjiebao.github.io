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
    universityHref: 'https://www.whu.edu.cn/',
    mbuHref: '',
    paragraphs: [
      'I’m a computer science undergraduate at Wuhan University. I’m curious about how different forms of intelligence perceive and understand the world, and what might happen when they begin to live together. My current research spans human–AI interaction, multisensory intelligence, world models, and language. I’m particularly interested in the differences between humans and machines that we might want to keep rather than eliminate.',
      'I’ve previously worked on AI security, psychoacoustics, and the engineering of multimodal agents. Some of my favourite research questions, though, come up precisely when I don’t intend to do any research.',
      'Besides doing research, I make electronic music as mijxe, read philosophy and literature, and occasionally create things for no particular reason. I also happen to be the president of an imaginary university.'
    ],
    portrait: { src: './assets/profile.jpg', alt: 'Mingjie Bao by a window overlooking city buildings', caption: 'Thanks to my roommate, Haojun Qin, for capturing this moment.' },
    socialLinks: {
      github: 'https://github.com/mingjiebao',
      bandcamp: 'https://mijxe.bandcamp.com/',
      orcid: 'https://orcid.org/0009-0001-1206-7566',
      email: 'mailto:mingjiebao29@gmail.com',
      instagram: 'https://www.instagram.com/mingjie.bao29/',
      x: 'https://x.com/mijxe2929',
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
  const src = safeUrl(item.src);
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
  const socialLinks = socialIconLinks(profile.socialLinks, showSocialSamples);
  const biographyLinks = {
    'Wuhan University': profile.universityHref,
    mijxe: profile.socialLinks?.bandcamp,
    'an imaginary university': profile.mbuHref
  };
  return '<div class="about-profile' + (portrait ? '' : ' without-portrait') + '"><div><h1>' +
    escapeText(profile.name) + '</h1>' + aboutIdentity(profile) +
    (profile.paragraphs || []).map(text => '<p>' + escapeText(text).replace(
      /Wuhan University|\bmijxe\b|an imaginary university/g,
      label => aboutLink(label, biographyLinks[label])
    ) + '</p>').join('') +
    (portrait ? '' : socialLinks) +
    '</div>' + (portrait ? '<div class="about-portrait-group"><figure class="about-portrait"><div class="portrait-optics">' + aboutImage(portrait, true) + '</div>' +
      (portrait.caption ? '<figcaption>' + escapeText(portrait.caption) + '</figcaption>' : '') + '</figure>' + socialLinks + '</div>' : '') + '</div>';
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
  '<section id="contact" tabindex="-1"><h2>Contact</h2><a href="https://github.com/mingjiebao">GitHub ↗</a></section>' +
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

projects['reverse-capability'].homeAudio = {
  src: 'human-study-audio/hipi/hipi_001.wav',
  label: 'Hipi study stimulus 001',
  title: 'When Being Wrong Is Right'
};
for (const [slug, title] of [
  ['we-have-a-history', 'We Have a History.'],
  ['whatever-we-are', 'Whatever We Are'],
  ['symbolic-automata', 'symbolic automata'],
  ['mbu', 'Mingjie Bao University']
]) {
  projects[slug] = {
    title, art: 'ink', status: 'Content pending',
    detail: { introduction: 'Project material has not been configured yet.', modules: [] }
  };
}
catalog[0].items.push('we-have-a-history', 'whatever-we-are', 'throb');
catalog.find(group => group.id === 'music').items.push('symbolic-automata');
catalog.find(group => group.id === 'experiments').items.push('mbu');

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

function syncField() {
  document.dispatchEvent(new Event('studio-route'));
}
window.addEventListener('hashchange', route);
route();

const appearanceFontSources = {
  "PixelMplus12": [
    { path: "fonts/pixelmplus12-regular.ttf", weight: "400" },
    { path: "fonts/pixelmplus12-bold.ttf", weight: "700" }
  ],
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
const appearanceDefaults = { heading: 'PixelMplus12', body: 'Space Grotesk', nav: 'PixelMplus12', meta: 'Space Grotesk' };
const appearanceRoles = { heading: 'Heading', body: 'Body', nav: 'Navigation', meta: 'Metadata' };
const appearanceKey = 'mingjie-appearance-v3';
const appearanceLoads = new Map();
const appearanceFallback = '"Noto Sans TC","Microsoft JhengHei","Segoe UI",sans-serif';
const appearanceRoot = document.documentElement;

function appearanceSettings() {
  try {
    const current = localStorage.getItem(appearanceKey);
    if (current) return JSON.parse(current) || {};
    const v2 = localStorage.getItem('mingjie-appearance-v2');
    const previous = JSON.parse(v2 || localStorage.getItem('mingjie-appearance-v1') || '{}') || {};
    const oldDefaults = v2
      ? { heading: 'PixelMplus12', body: 'PixelMplus12', nav: 'PixelMplus12', meta: 'PixelMplus12' }
      : { heading: 'Space Grotesk', body: 'Satoshi', nav: 'Space Grotesk', meta: 'Satoshi' };
    return Object.fromEntries(Object.entries(previous).filter(([role, value]) => value !== oldDefaults[role]));
  }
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
appearanceToggle.innerHTML = "<svg class=\"pixel-icon\" width=\"24\" height=\"24\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M8 14H7v6H5v-6H2v-2h6v2Zm5 6h-2V10h2v10Zm9-2h-3v2h-2v-2h-1v-2h6v2Zm-3-4h-2V4h2v10ZM7 10H5V4h2v6Zm6-4h2v2H9V6h2V4h2v2Z\"/></svg>";
const appearancePanel = document.createElement('aside');
appearancePanel.id = 'appearance-panel';
appearancePanel.className = 'appearance-panel';
appearancePanel.hidden = true;
appearancePanel.setAttribute('aria-labelledby', 'appearance-title');
const selectArrow = '<svg class="line-icon line-icon-small" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>';
appearancePanel.innerHTML = '<div class="appearance-heading"><h2 id="appearance-title">choose what you like</h2><button type="button" class="appearance-close" aria-label="Close appearance settings">×</button></div>' +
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
  appearanceRoot.dataset['font' + role[0].toUpperCase() + role.slice(1)] = name;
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
