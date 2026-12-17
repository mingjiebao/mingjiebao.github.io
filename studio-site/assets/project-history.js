/* Approved public materials from We Have a History, including anonymised excerpts.
   Keep this project-specific data and interaction out of the generic renderer. */
const historyProject = {
  id: 'we-have-a-history', title: 'We Have a History',
  subtitle: 'Remembering, Forgetting, and Relational Irreplaceability in Everyday Human–AI Interaction',
  categories: ['research'], medium: 'Research paper', year: '2026', date: '2026-12', dateLabel: 'December 2026',
  authors: ['Mingjie Bao', 'Xinyu Zhang'], contribution: 'Equal contribution', affiliation: 'Wuhan University',
  status: 'Preprint', doi: '10.5281/zenodo.25159286',
  shortDescription: 'Shared history, memory, and relational irreplaceability in everyday human–AI interaction.',
  question: 'What makes a particular AI worth returning to when another might do everything it does, perhaps even better?',
  links: [{ label: 'Read paper', url: 'https://doi.org/10.5281/zenodo.25159286' }],
  cover: { type: 'shared-language' }, featured: { type: 'shared-history' },
  abstract: 'What makes a particular AI worth returning to when another might do everything it does, perhaps even better? Through a retrospective dialogical autoethnography of everyday ChatGPT conversations, we examine how shared histories develop through interactions never intended as companionship, and how remembering and forgetting acquire relational significance. We identify four experiential dimensions: familiarity, shared language, autobiographical witnessing, and rupture and repair. We introduce relational irreplaceability to examine how the particular history of a human–AI relationship shapes its value and replaceability. We argue for designing AI memory to support the development of shared histories through everyday use.',
  sections: [
    { title: 'Methodology', blocks: [{ type: 'text', text: 'The study uses retrospective dialogical autoethnography to examine everyday ChatGPT conversations from August to October 2026. The first author initially identified approximately 87 personally significant episodes; together, the authors retained 49 based on relevance, sensitivity, and accessibility to readers. In November 2026, the first author prepared retrospective reflective notes alongside the excerpts. Across three in-person sessions of collaborative analysis, the authors discussed the exchanges, recollections, and their significance, consolidating several candidate dimensions into four experiential dimensions.' }] },
    { title: 'Relational irreplaceability', blocks: [
      { type: 'text', text: 'Relational irreplaceability describes how the particular history of a relationship shapes its value and replaceability. Another AI might offer equally meaningful experiences, yet the history through which an existing relationship acquired its value remains particular to that relationship.' },
      { type: 'text', text: 'Functional replaceability concerns what another AI can do; relational replaceability concerns the value of a particular shared history.' }
    ] },
    { type: 'history-materials' },
    { type: 'history-notes' }
  ],
  personalNote: '',
  connections: { thoughts: ['memory', 'shared-history', 'relationships', 'language', 'identity', 'relational-irreplaceability'], people: ['xinyu-zhang', 'chatgpt'] },
  relatedWorks: ['whatever-we-are', 'mbu', 'personal-system']
};

const historyEarphones = '<svg class="history-earphones" viewBox="0 0 620 250" role="img" aria-label="A pair of tangled wired earphones"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M113 63C103 146 214 237 325 163S440 36 348 65 209 203 297 207 453 98 377 107 190 57 249 121 469 199 502 58"/><path d="M305 165C351 218 416 146 376 120S269 73 252 135 352 197 361 146 280 94 290 146 345 184 334 137"/><path d="M321 196C338 213 349 227 349 239h18v-20"/><path d="M91 47c-11-12-3-29 15-27l20 3c22 3 23 27 5 33l-11 4-6 28-13-3 6-25Z"/><path d="m91 37 26 4m-13-12 19 4M492 52c-20-5-23-28-3-34l19-5c17-4 28 12 19 26l-10 13 5 27-13 3-7-28Z"/><path d="m491 24 21-4m-17 14 24-6"/></g></svg>';

const projectFeatures = {
  modules: [],
  register(module) { this.modules.push(module); },
  cover(work) {
    const extension = this.modules.map(module => module.cover?.(work)).find(Boolean);
    if (extension) return extension;
    if (work.cover?.type !== 'shared-language') return '';
    return '<a class="history-cover" href="' + contentHref(work) + '" aria-label="Open We Have a History"><span>g_d</span><span>g<span class="history-ipa">ɯ</span>d</span><small>（）（）</small></a>';
  },
  featured(feature) { return this.modules.map(module => module.featured?.(feature)).find(Boolean) || HistoryFeatured.render(feature); },
  section(section) {
    const extension = this.modules.map(module => module.section?.(section)).find(Boolean);
    if (extension) return extension;
    if (section.type === 'history-materials') return HistoryMaterials.episodesSection();
    if (section.type === 'history-notes') return HistoryMaterials.notesSection();
    return '';
  },
  mount(root) {
    HistoryFeatured.mount(root);
    HistoryMaterials.mount(root);
    this.modules.forEach(module => module.mount?.(root));
  },
  anchor(root, id) { return HistoryMaterials.anchor(root, id); }

};

function mountProjectConnections() {
  const section = document.querySelector('#project .project-connections');
  const data = window.thoughtGraphRegistry;
  if (!section || section.dataset.ready || !data) return;
  const work = projects[section.dataset.work];
  if (!work) return;
  const host = section.querySelector('.project-connection-content');
  const people = (work.connections?.people || []).map(id => aboutContent.thoseIKnow.find(person => person.id === id)).filter(Boolean);
  const graph = work.connections?.presentation === 'text' ? null : ThoughtGraph.local(work, people);
  if (graph) host.append(graph);
  const groups = [
    ['Constellation', (work.connections?.thoughts || []).map(id => {
      const node = data.nodes.find(node => node.id === id);
      return node && { label: node.title, href: '#constellation/node/' + encodeURIComponent(node.id) };
    }).filter(Boolean)],
    ['those i know', people.map(person => ({ label: person.name, href: '#about/those-i-know/' + encodeURIComponent(person.id) }))],
    ['Related works', (work.relatedWorks || []).map(id => projects[id]).filter(Boolean).map(record => ({ label: record.title, href: contentHref(record) }))]
  ].filter(([, entries]) => entries.length);
  if (groups.length) {
    const list = document.createElement('div'); list.className = 'project-connection-lists';
    list.innerHTML = groups.map(([title, entries]) => '<div><h3>' + escapeText(title) + '</h3><ul>' + entries.map(entry => '<li>' + aboutLink(entry.label, entry.href) + '</li>').join('') + '</ul></div>').join('');
    host.append(list);
  }
  section.dataset.ready = 'true';
}
document.addEventListener('DOMContentLoaded', mountProjectConnections);
document.addEventListener('studio-route', mountProjectConnections);
matchMedia('(max-width:680px)').addEventListener('change', () => {
  const section = document.querySelector('#project .project-connections');
  if (!section) return;
  delete section.dataset.ready;
  section.querySelector('.project-connection-content').replaceChildren();
  mountProjectConnections();
});
