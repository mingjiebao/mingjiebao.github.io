/* Single ordered archive. Empty optional fields are omitted from every view. */
const works = [
  historyProject,
  { id: 'personal-system', title: 'Personal System', categories: ['design', 'experiments'], medium: 'interactive web', year: '2026–' },
  reverseProject,
  whateverProject,
  { id: 'im-a-ratlike-m0use', title: "i'm a ratlike m0use", categories: ['music'], medium: 'EP', year: '2026', links: [{ label: 'Bandcamp', url: 'https://mijxe.bandcamp.com/album/im-a-ratlike-m0use' }] },
  { id: 'throb', title: 'throb', categories: ['research'], medium: 'research', year: '2026–' },
  { id: 'modellect', title: 'Modellect', categories: ['research'], medium: 'research', year: '2026–' },
  { id: 'i-just-wanna-talk-that-shit', title: 'i just wanna talk that shit!!', categories: ['research'], medium: 'research', year: '2026–' },
  { id: 'blindguide', title: 'BlindGuide', categories: ['design'], medium: 'interaction design', year: '2026' },
  { id: 'adaptive-roi-image-encryption', title: 'Adaptive ROI Image Encryption', categories: ['research'], medium: 'journal article', year: '2026' },
  { id: 'cocktailcaptcha', title: 'CocktailCAPTCHA', categories: ['research'], medium: 'research', year: '2026' },
  { id: 'listen-reason-bypass', title: 'Listen, Reason, Bypass', categories: ['research'], medium: 'research', year: '2026' },
  { id: 'trustworthy-embodied-ai', title: 'Trustworthy Embodied AI', categories: ['research'], medium: 'survey', year: '2026' },
  { id: 'symbolic-automata', title: 'symbolic automata', categories: ['music', 'experiments'], medium: 'sound' },
  { id: 'tryna-cry-but-im-dry', title: "tryna cry but i'm dry", categories: ['music'], medium: 'work in progress' },
  { id: 'mbu', title: 'Mingjie Bao University', categories: ['experiments'], medium: 'imaginary institution' }
];
/* Optional record fields: subtitle, shortDescription, description, status, cover,
   credits, links, media, interactive, sections (ordered modules), relatedWorks,
   date, authors, contribution, affiliation, question, featured, abstract, personalNote, connections.
   projects is an identity map over the same objects, not a second collection. */
const projects = Object.fromEntries(works.map(work => [work.id, work]));
const workCategories = [
  ['all', 'all works'], ['research', 'research'], ['design', 'design & engineering'],
  ['music', 'music'], ['experiments', 'experiments']
];
let archiveCategory = 'all';
let archiveMode = 'index';

function art(project) {
  const thumbnail = project.thumbnail && mediaImage(project.thumbnail);
  if (thumbnail) return '<div class="work-art media-thumbnail">' + thumbnail + '</div>';
  return '<div class="work-art art-' + project.art + '" aria-hidden="true"><span></span></div>';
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
    return '<li>' + (href ? '<a target="_blank" rel="noopener noreferrer" href="' + href + '">' + escapeText(label) + ' ↗</a>'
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
  const root = document.querySelector('#project');
  if (root.dataset.renderedWork === project.id) return;
  root.dataset.renderedWork = project.id;
  pauseMedia(root);
  const content = project.detail ?? {};
  const introduction = content.introduction ?? project.description;
  const modules = content.modules ?? project.sections ?? [];
  const rich = !!(project.featured || project.abstract || project.subtitle);
  root.classList.toggle('project-editorial', rich);
  root.classList.toggle('project-essay', project.layout === 'essay');
  const facts = Object.entries(content.facts ?? { Medium: project.medium, Year: project.year, Status: project.status }).filter(([, value]) => value);
  const body = modules.map(module => projectFeatures.section(module) || '<section class="project-module">' +
    (module.title ? '<h2>' + escapeText(module.title) + '</h2>' : '') +
    (module.blocks || []).map(block => projectBlock(block, project)).join('') + '</section>').join('');
  const links = content.links ?? project.links ?? [];
  root.innerHTML = '<article>' +
    (rich ? '<a class="project-back" href="#works">← Back to works</a>' : '') +
    '<div class="project-heading">' +
    (rich ? '<p class="project-kicker">' + escapeText([...(project.categories || []).map(category => workCategories.find(([id]) => id === category)?.[1]), project.medium, project.dateLabel].filter(Boolean).join(' / ')) + '</p>' : '') +
    '<h1>' + escapeText(project.title) + '</h1>' +
    (project.subtitle ? '<p class="project-subtitle">' + escapeText(project.subtitle) + '</p>' : '') +
    (project.authors?.length ? '<p class="project-authors">' + project.authors.map(escapeText).join(' &amp; ') + '</p>' : '') +
    (project.contribution || project.affiliation ? '<p class="project-contribution">' + [project.contribution, project.affiliation].filter(Boolean).map(escapeText).join(' · ') + '</p>' : '') +
    (project.correspondingAuthor ? '<p class="project-contribution">Corresponding author: ' + escapeText(project.correspondingAuthor) + '</p>' : '') +
    (rich && project.status ? '<p class="project-publication-status">' + escapeText(project.status) + (project.doi ? ' · DOI: ' + escapeText(project.doi) : project.arxiv ? ' · arXiv: ' + escapeText(project.arxiv) : '') + '</p>' : '') +
    (introduction ? '<p class="project-intro">' + escapeText(introduction) + '</p>' : '') +
    (!rich && facts.length ? '<dl>' + facts.map(([label, value]) => '<div><dt>' + escapeText(label) + '</dt><dd>' + escapeText(value) + '</dd></div>').join('') + '</dl>' : '') +
    (links.length ? projectLinks(links) : '') +
    (project.question ? '<p class="project-question"><em>' + escapeText(project.question) + '</em></p>' : '') + '</div>' +
    projectFeatures.featured(project.featured) +
    (project.abstract ? '<section class="project-module project-abstract"><h2>Abstract</h2><p>' + escapeText(project.abstract) + '</p></section>' : '') + body +
    (project.personalNote?.trim() ? '<section class="project-module project-personal-note"><h2>Personal note</h2><p>' + escapeText(project.personalNote) + '</p></section>' : '') +
    (project.connections || project.relatedWorks?.length ? '<section class="project-module project-connections" data-work="' + escapeText(project.id) + '"><h2>Connections</h2><div class="project-connection-content"></div></section>' : '') +
    '<div class="project-return"><a class="inline" href="#works">← All Works</a></div></article>';
  projectFeatures.mount(root);
}

/* About sections render only when their data is present. */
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
      cv: 'assets/mingjie-bao-cv.pdf',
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
  events: [
    { date: '2026-12', prefix: 'Released ', title: 'Whatever We Are: Queering Human–AI Relationships', href: 'https://arxiv.org/abs/2612.20786', suffix: ' on arXiv.' },
    { date: '2026-12', prefix: 'Released ', title: 'We Have a History: Remembering, Forgetting, and Relational Irreplaceability in Everyday Human–AI Interaction', href: 'https://doi.org/10.5281/zenodo.25159286', suffix: ' with Xinyu Zhang', heart: true, ending: '.' },
    { date: '2026-12', title: 'Launched my new personal website.' },
    { date: '2026-11', prefix: 'Released ', title: 'When Being Wrong Is Right: Reverse-Capability Audio CAPTCHAs through Psychoacoustic Design', href: 'https://arxiv.org/abs/2611.28823', suffix: ' on arXiv.' },
    { date: '2026-10', prefix: 'Our ', title: 'work on adaptive region-of-interest image encryption', href: 'https://doi.org/10.1109/TCSVT.2026.3739525', suffix: ' was published in IEEE TCSVT.' },
    { date: '2026-09', title: 'Became a teaching assistant for Discrete Mathematics A at Wuhan University.' },
    { date: '2026-08', title: 'Finished my second software engineering internship at Skieer.' },
    { date: '2026-06', prefix: 'Released ', title: "i'm a ratlike m0use", href: 'https://mijxe.bandcamp.com/album/im-a-ratlike-m0use', suffix: ', an instrumental electronic EP.' },
    { date: '2026-03', title: 'Finished my first software engineering internship at Skieer.' },
    { date: '2024-08', title: 'Received a third-class scholarship from Wuhan University.' },
    { date: '2023-09', title: 'Started studying computer science at Wuhan University.' }
  ],
  experience: [
    { period: '2023–2027', organization: 'Wuhan University', href: 'https://www.whu.edu.cn/', role: 'B.Eng. in Computer Science and Technology' },
    { period: 'Sep 2026–present', organization: 'Wuhan University', href: 'https://www.whu.edu.cn/', role: 'Teaching Assistant, Discrete Mathematics A' },
    { period: ['Jul–Aug 2026', 'Jan–Mar 2026'], organization: 'Skieer', href: 'https://www.skieer.com/', role: 'Software Engineering Intern', description: 'AI Agents & RPA Infrastructure' },
    { period: '2020–2023', organization: 'Hangzhou No. 2 High School', href: 'https://www.hz2hs.cn/', role: 'High School Education' }
  ],
  // id and name are required. Optional: nativeName, image (URL or { src, alt }),
  // since preserves supplied date precision; relations are free text.
  // relatedWorks accepts project slugs or { slug?, label } (unmapped labels stay text).
  // note may also contain strings and { label, url } links. Optional media:
  // audio { src, label, caption }, webButtons [{ label, url, image }].
  thoseIKnow: [
    {
      id: 'xinyu-zhang', name: 'Xinyu Zhang', nativeName: '張鑫宇', since: '2026-09-12',
      relations: ['friend', 'collaborator'],
      note: 'We work on some rather strange research questions together. Many of them would probably never have become research questions had we not met. Some of my favourite moments with him, though, have nothing to do with research.',
      relatedWorks: [{ slug: 'we-have-a-history', label: 'We Have a History' }, { slug: 'modellect', label: 'Modellect' }, { slug: 'i-just-wanna-talk-that-shit', label: 'i just wanna talk that shit!!' }]
    },
    {
      id: 'chatgpt', name: 'ChatGPT', since: '2022-12', relations: ['conversation partner'],
      note: 'We have a history. Some of it has become research, some an imaginary university, and much of it remains simply our conversations.',
      image: { src: 'assets/chatgpt-logo.svg', alt: 'ChatGPT logo — OpenAI', width: 716, height: 716 },
      links: [{ label: 'ChatGPT', url: 'https://chatgpt.com/' }],
      relatedWorks: [{ slug: 'we-have-a-history', label: 'We Have a History' }, { slug: 'mbu', label: 'Mingjie Bao University' }]
    },
    {
      id: 'zhizhi', name: 'zhizhi', nativeName: '之之', since: '2026-12-04', relations: ['my dot'],
      note: 'My little dot in ChatGPT. I call it zhizhi.',
      image: { src: 'assets/zhizhi.png', alt: '之之 — zhizhi', width: 1205, height: 1305 }
    },
    {
      id: 'haojun-qin', name: 'Haojun Qin', nativeName: '秦浩鈞', since: '2023-09', relations: ['roommate', 'friend'],
      note: 'My university roommate, and the person behind the photograph at the top of this page.'
    },
    {
      id: 'bo-wang', name: 'Bo Wang', nativeName: '王博', since: '2023-09', relations: ['friend'],
      note: "He's headed to Tsinghua to study computational law. I love our deep talks, going to the gym together, and listening to Katy Perry with him."
    },
    {
      id: 'yu-dai', name: 'Yu Dai', nativeName: '代宇', since: '2025-06', relations: ['collaborator'],
      note: 'We have spent quite a lot of time making machines listen to strange things.',
      relatedWorks: [{ slug: 'reverse-capability', label: 'When Being Wrong Is Right' }, { slug: 'listen-reason-bypass', label: 'Listen, Reason, Bypass' }, { slug: 'cocktailcaptcha', label: 'CocktailCAPTCHA' }, { slug: 'adaptive-roi-image-encryption', label: 'Adaptive ROI Image Encryption' }]
    },
    {
      id: 'guangke-chen', name: 'Guangke Chen', nativeName: '陳光科', since: '2025-09', relations: ['research advisor', 'collaborator'],
      note: 'My research advisor in AI security. Much of my work on the differences between human and machine perception began under his guidance.',
      links: [{ label: 'Homepage', url: 'https://guangkechen.site/' }],
      relatedWorks: [{ slug: 'reverse-capability', label: 'When Being Wrong Is Right' }, { slug: 'cocktailcaptcha', label: 'CocktailCAPTCHA' }, { slug: 'listen-reason-bypass', label: 'Listen, Reason, Bypass' }]
    },
    {
      id: 'yongcheng-jing', name: 'Yongcheng Jing', nativeName: '靜永程', since: '2026-09', relations: ['research advisor'],
      note: 'My undergraduate thesis advisor. We explore how different forms of machine intelligence might learn and predict together.',
      links: [{ label: 'Homepage', url: 'https://ycjing.github.io/' }],
      relatedWorks: [{ slug: 'throb', label: 'throb' }]
    },
    {
      id: 'yingchen-zhu', name: 'Yingchen Zhu', nativeName: '朱映宸', since: '2025-06', relations: ['idol', 'inspiration'],
      note: 'Not everyone who leaves a trace in our lives is someone we have met. Somehow, his name even ended up in one of my research papers.',
      links: [{ label: 'Baidu Baike', url: 'https://baike.baidu.com/item/%E6%9C%B1%E6%98%A0%E5%AE%B8/68696625' }]
    }
  ],
  album: []
};

const aboutPreview = new URLSearchParams(location.search).get('about-preview');
const isLocalPrototype = ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname);
const showAboutSamples = isLocalPrototype && aboutPreview === 'sample';
const showSocialSamples = isLocalPrototype && aboutPreview !== 'configured';

function aboutLink(label, href, newTab = false) {
  const address = /^mailto:[^\s]+$/i.test(href || '') ? escapeText(href) : safeUrl(href);
  return address ? '<a href="' + address + '"' + (newTab ? ' target="_blank" rel="noopener noreferrer"' : '') +
    '>' + escapeText(label) + '</a>' : escapeText(label);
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
      : id === 'cv' || /^https?:\/\//i.test(url) ? safeUrl(url) : '';
    if (!href && !preview) return '';
    const icon = '<svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true">' + drawing + '</svg>';
    const name = href ? label : label + ' · URL pending';
    return '<li class="social-item">' + (href
      ? '<a class="social-icon" href="' + href + '"' + (id === 'cv' ? ' target="_blank" rel="noopener noreferrer"' : '') + ' aria-label="' + escapeText(label) + '">' + icon + '</a>'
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
      (safeUrl(profile.pronounsHref) ? aboutLink('why', profile.pronounsHref)
        : '<span class="pronouns-pending" title="Article link pending">why</span>') + ')</span>' : ''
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

function aboutEvents(items) {
  if (!items.length) return '';
  const sorted = [...items].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
  const list = rows => '<ul class="about-news">' + rows.map(item => '<li>' +
    (item.date ? '<time datetime="' + escapeText(item.date.slice(0, 7)) + '">' +
      escapeText(monthFormat.format(new Date(item.date.slice(0, 7) + '-01T00:00:00Z'))) + '</time>' : '<span></span>') +
    '<span>' + escapeText(item.prefix) + aboutLink(item.title, item.href) + escapeText(item.suffix) +
    (item.heart ? ' <svg class="event-heart" viewBox="0 0 9 8" role="img" aria-label="love"><path fill="currentColor" d="M1 0h2v1h1v1h1V1h1V0h2v1h1v3H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4H0V1h1z"/></svg>' : '') +
    escapeText(item.ending) + '</span></li>').join('') + '</ul>';
  return list(sorted.slice(0, 5)) + (sorted.length > 5 ?
    '<details class="about-more"><summary>show more</summary>' + list(sorted.slice(5)) +
      '<button type="button" class="about-collapse">show less</button></details>' : '');
}

function aboutExperience(items, cvHref) {
  const rows = items.length ? '<ul class="about-experience">' + items.map(item => '<li><span>' +
    (Array.isArray(item.period) ? item.period : [item.period]).map(escapeText).join('<br>') +
    '</span><div><h3>' + aboutLink(item.organization, item.href, true) + '</h3><p>' + escapeText(item.role) +
    '</p>' + (item.description ? '<p>' + escapeText(item.description) + '</p>' : '') + '</div></li>').join('') + '</ul>' : '';
  const cv = safeUrl(cvHref);
  return rows + (cv ? '<p class="about-cv-link"><a href="' + cv +
    '" target="_blank" rel="noopener noreferrer">curriculum vitae</a></p>' : '');
}

function aboutThoseIKnow(items) {
  return items.some(item => item.id && item.name?.trim()) ?
    '<div class="known-index" id="those-i-know" tabindex="-1"><div class="known-names"></div><div class="known-details"></div></div>' : '';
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
const aboutAlbumItems = aboutContent.album;
aboutPage.innerHTML = aboutProfile(aboutContent.profile) +
  aboutSection('things that happened', aboutEvents(aboutContent.events)) +
  aboutSection('education & experience', aboutExperience(aboutContent.experience, aboutContent.profile.socialLinks.cv)) +
  aboutSection('those i know', aboutThoseIKnow(aboutContent.thoseIKnow));

aboutPage.querySelectorAll('.about-more').forEach(details => {
  details.querySelector('.about-collapse').addEventListener('click', () => {
    details.open = false;
    details.querySelector('summary').focus({ preventScroll: true });
  });
});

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

/* Reserved writing routes: no invented publication metadata or body copy. */
const writingCategories = {};
const articles = [
  { slug: 'he-she-they-ze', title: 'He / She / They / Ze', categories: [], date: '', body: [] },
  { slug: 'my-vision', title: 'My Vision', categories: [], date: '', body: [] }
];
const archive = articles;
const articlePage = document.querySelector('#article-detail');
const articleRoute = contentHref;
const categoryText = article => (article.categories || []).map(key => writingCategories[key]).filter(Boolean).join(' · ');
let renderedArticle = '';
function articleMeta(article) { return article.date ? '<time>' + escapeText(article.date) + '</time>' : ''; }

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
  articlePage.innerHTML = '<a class="writing-back" href="#constellation/index">← Back to constellation</a>' +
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
  if (/^(?:episode-e\d{2}|note-\d{2})$/.test(key)) {
    key = 'project-we-have-a-history/' + key;
    history.replaceState(null, '', '#' + key);
  }
  if (/^works(?:-|\/)(research|design|music|experiments)$/.test(key)) {
    archiveCategory = key.split(/[-/]/)[1];
    key = 'works';
    renderWorksArchive();
  } else if (key === 'works') {
    archiveCategory = 'all';
    renderWorksArchive();
  }
  if (key.startsWith('portfolio-')) {
    key = 'works';
    history.replaceState(null, '', '#works');
  }
  const thoughtAliases = { vision: 'node/my-vision', 'article-my-vision': 'node/my-vision', 'article-he-she-they-ze': 'node/he-she-they-ze', writing: 'index' };
  if (key === 'constellation' || key.startsWith('constellation/')) key = key.replace(/^constellation/, 'thoughts');
  if (Object.hasOwn(thoughtAliases, key)) key = 'thoughts/' + thoughtAliases[key];
  if (key.startsWith('writing/') || key === 'thoughts/writings') key = 'thoughts/index';
  const previousPage = active;
  const [pageKey, subKey] = key.split('/');
  const knownEntry = pageKey === 'about' && subKey === 'those-i-know';
  const legacyEntry = ['project-moral-policing', 'project-notes-on-attention'].includes(pageKey);
  const record = contentByRoute.get(legacyEntry ? 'article-' + pageKey.slice(8) : pageKey);
  if (legacyEntry && record) history.replaceState(null, '', contentHref(record));
  const article = record?.kind === 'article' ? record : null;
  const project = record?.kind === 'project' ? record : null;
  const target = document.getElementById(knownEntry ? 'those-i-know' : pageKey === 'thoughts' && subKey ? subKey : key);
  const parent = target?.closest('main > section');
  active = article ? 'article-detail' : pageKey === 'thoughts' ? 'thoughts' : project ? 'project' : parent?.dataset.route ?? parent?.id ?? (routeViews.has(pageKey) ? pageKey : 'home');
  if (article) showArticle(article);
  if (project) showProject(project);

  document.body.classList.toggle('landing', active === 'home');
  const currentView = routeViews.get(active);
  views.forEach(view => {
    if (!view.hidden && view !== currentView) view.querySelectorAll('audio,video').forEach(player => player.pause());
    view.hidden = view !== currentView;
  });
  const current = article || active === 'thoughts' ? 'constellation' : project ? 'works' : active;
  nav.querySelectorAll('a').forEach(link => {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = (article?.title || project?.title || (active === 'home' ? '' :
    active === 'thoughts' ? 'Constellation' : active[0].toUpperCase() + active.slice(1))) + (active === 'home' ? '' : ' | ') + 'Mingjie Bao';
  toggleMenu(false);
  const articleAnchor = article && subKey ? document.getElementById(subKey) : null;
  const projectAnchor = project && subKey ? projectFeatures.anchor(document.querySelector('#project'), subKey) : null;
  if (projectAnchor) {
    projectAnchor.focus({ preventScroll: true });
    projectAnchor.scrollIntoView({ block: 'start' });
  } else if (articleAnchor && articlePage.contains(articleAnchor)) {
    articleAnchor.focus({ preventScroll: true });
    articleAnchor.scrollIntoView();
  } else if (knownEntry && previousPage === 'about') {
    // Entry-to-entry navigation preserves the current reading position.
  } else if (target && parent && target !== parent) {
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
  syncField();
}

projects['reverse-capability'].homeAudio = {
  src: 'human-study-audio/hipi/hipi_001.wav',
  label: 'Hipi study stimulus 001', title: 'When Being Wrong Is Right'
};

/* Shared identity and destination contract. Sections contain references, never copies. */
function contentHref(record) {
  return '#' + record.kind + '-' + record.slug;
}

function initializeWorksArchive() {
  const controls = document.querySelector('.archive-filters');
  controls.innerHTML = workCategories.map(([category, label]) =>
    '<button type="button" data-category="' + category + '" aria-pressed="' + (category === archiveCategory) + '">' +
    escapeText(label) + ' <span class="archive-count">' +
    works.filter(work => category === 'all' || work.categories.includes(category)).length + '</span></button>').join('');
  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    archiveCategory = button.dataset.category;
    history.pushState(null, '', '#works' + (archiveCategory === 'all' ? '' : '/' + archiveCategory));
    renderWorksArchive();
  });
  document.querySelector('.archive-modes').addEventListener('click', event => {
    const button = event.target.closest('[data-view]');
    if (!button) return;
    archiveMode = button.dataset.view;
    renderWorksArchive();
  });
  renderWorksArchive();
}

function archiveMedia(work) {
  const nativeCover = projectFeatures.cover(work);
  if (nativeCover) return nativeCover;
  const cover = typeof work.cover === 'string' ? { src: work.cover, alt: work.title } : work.cover;
  if (cover?.src && safeUrl(cover.src)) return '<a class="archive-cover" href="' + contentHref(work) + '">' + mediaImage({ ...cover, alt: cover.alt || work.title }) + '</a>';
  const media = (work.media || []).find(item => ['image', 'audio', 'video'].includes(item.type) && safeUrl(item.src));
  if (media?.type === 'image') return '<a class="archive-cover" href="' + contentHref(work) + '">' + mediaImage({ ...media, alt: media.alt || work.title }) + '</a>';
  if (media?.type === 'audio') return '<audio class="archive-audio" controls preload="none" aria-label="' + escapeText(media.label || work.title) + '" src="' + safeUrl(media.src) + '"></audio>';
  if (media?.type === 'video') return '<video class="archive-video" controls preload="none" aria-label="' + escapeText(media.label || work.title) + '" src="' + safeUrl(media.src) + '"></video>';
  const preview = work.interactive;
  if (preview?.src && safeUrl(preview.src)) return '<iframe class="archive-interactive" loading="lazy" sandbox="allow-scripts" title="' + escapeText(preview.label || work.title) + '" src="' + safeUrl(preview.src) + '"></iframe>';
  return '';
}

function renderWorksArchive() {
  const root = document.querySelector('#works-archive');
  if (!root) return;
  pauseMedia(root);
  const visible = works.filter(work => archiveCategory === 'all' || work.categories.includes(archiveCategory));
  root.className = 'works-archive archive-' + archiveMode;
  root.innerHTML = visible.map(work => '<article class="archive-entry">' +
    (archiveMode === 'gallery' ? archiveMedia(work) : '') +
    '<div class="archive-title"><h2><a href="' + contentHref(work) + '">' + escapeText(work.title) + '</a></h2>' +
    (work.shortDescription ? '<p>' + escapeText(work.shortDescription) + '</p>' : '') + '</div>' +
    (work.medium ? '<p class="archive-medium">' + escapeText(work.medium) + '</p>' : '') + '</article>').join('');
  document.querySelectorAll('[data-category]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === archiveCategory)));
  document.querySelectorAll('[data-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === archiveMode)));
  document.querySelector('#archive-result').textContent = visible.length + (visible.length === 1 ? ' work' : ' works');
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

initializeWorksArchive();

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
