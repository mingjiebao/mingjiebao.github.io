/* Author-approved metadata and a conceptual interaction, not a study or companion. */
const whateverProject = {
  id: 'whatever-we-are', title: 'Whatever We Are', subtitle: 'Queering Human–AI Relationships',
  categories: ['research'], medium: 'Conceptual paper', year: '2026', date: '2026-12', dateLabel: 'December 2026',
  authors: ['Mingjie Bao'], affiliation: 'Wuhan University', status: 'Preprint', arxiv: '2612.20786',
  shortDescription: 'A queer critique of how conversational AI assigns identities, expectations, and futures to human–AI relationships.',
  links: [{ label: 'Read paper', url: 'https://arxiv.org/abs/2612.20786' }],
  layout: 'essay', cover: { type: 'whatever-text' }, featured: { type: 'what-are-we' },
  abstract: 'What are we? A person using conversational AI may never have to answer this question: the product can assign the AI a role before the two have even spoken. Drawing on relationship anarchy and queer theories of orientation and futurity, I examine how software gives effect to expectations about what people and AI are to one another and what their relationships ought to become. These expectations can arise from past conversations as well as from the purposes for which a system is designed. Through the lens of queer joy, I consider what people already find to do with AI without necessarily having a particular relationship or its future in mind. This paper questions whether designing the technologies through which people relate needs to entail designing their relationships, and considers what this means for the evaluation of conversational AI and the purposes of HCI research.',
  sections: [{ type: 'whatever-passages' }, { type: 'whatever-discussion' }, { type: 'whatever-closing' }],
  personalNote: '',
  connections: { presentation: 'text', thoughts: ['relationships', 'relationship-anarchy', 'queer-phenomenology', 'queer-futurity', 'queer-joy', 'identity', 'memory', 'play'] },
  relatedWorks: ['we-have-a-history']
};

const WhateverFeatures = {
  relations: ['Assistant', 'Friend', 'Lover'],
  activities: ['Debug a program', 'Write a love letter', 'Discuss an album', 'Invent a fictional world', 'Say something affectionate', 'Talk about nothing'],
  cover(work) {
    if (work.cover?.type !== 'whatever-text') return '';
    return '<a class="whatever-cover" href="' + contentHref(work) + '" aria-label="Open Whatever We Are"><span>What are we?</span><span>Whatever we are.</span></a>';
  },
  featured(feature) {
    if (feature?.type !== 'what-are-we') return '';
    return '<section class="whatever-exhibit" aria-labelledby="whatever-question"><h2 id="whatever-question">What are we?</h2>' +
      '<div class="whatever-relations" role="group" aria-label="Choose a relationship name">' + this.relations.map(name => '<button type="button" data-relation="' + name + '" aria-pressed="false">' + name + '</button>').join('') + '</div>' +
      '<button type="button" class="whatever-unanswered">Leave unanswered</button>' +
      '<div class="whatever-response" role="status" aria-live="polite" aria-atomic="true"><p class="whatever-relation-label">Whatever we are.</p><p class="whatever-prompt">The question can remain unanswered.</p></div>' +
      '<fieldset class="whatever-activities"><legend>Things we might do together</legend><div>' + this.activities.map((activity, i) => '<label><input type="checkbox" name="whatever-activity" value="' + i + '"><span>' + activity + '</span></label>').join('') + '</div></fieldset>' +
      '</section>';
  },
  section(section) {
    const paragraphs = entries => entries.map(entry => '<section class="whatever-passage"><h3>' + escapeText(entry.title) + '</h3>' + entry.paragraphs.map(text => '<p>' + escapeText(text.replace(/\s*\[\d+(?:\s*[,–-]\s*\d+)*\]/g, '')) + '</p>').join('') + '</section>').join('');
    const source = '<p class="whatever-source"><a href="https://arxiv.org/abs/2612.20786" target="_blank" rel="noopener noreferrer">Read the full paper and references ↗</a></p>';
    if (section.type === 'whatever-passages') return '<section class="project-module whatever-passages" aria-labelledby="whatever-passages-heading"><h2 id="whatever-passages-heading">Selected passages</h2>' + source + paragraphs(whateverPaper.selected) + '</section>';
    if (section.type === 'whatever-discussion') return '<section class="project-module whatever-discussion" aria-labelledby="whatever-discussion-heading"><h2 id="whatever-discussion-heading">Discussion</h2>' + paragraphs(whateverPaper.discussion) + source + '</section>';
    if (section.type === 'whatever-closing') return '<section class="project-module whatever-closing" aria-label="Conclusion"><p>' + escapeText(whateverPaper.conclusion) + '</p></section>';
    return '';
  },
  mount(root) {
    const exhibit = root.querySelector('.whatever-exhibit');
    if (!exhibit || exhibit.dataset.ready) return;
    exhibit.dataset.ready = 'true';
    const reduced = matchMedia('(prefers-reduced-motion:reduce)');
    const label = exhibit.querySelector('.whatever-relation-label');
    const prompt = exhibit.querySelector('.whatever-prompt');
    const buttons = [...exhibit.querySelectorAll('[data-relation]')];
    let version = 0;
    reduced.addEventListener('change', () => {
      if (reduced.matches) label.getAnimations().forEach(animation => animation.cancel());
    });
    async function select(name) {
      const current = ++version;
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.relation === name)));
      label.getAnimations().forEach(animation => animation.cancel());
      if (!reduced.matches) await label.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 80 }).finished.catch(() => {});
      if (current !== version) return;
      label.textContent = name || 'Whatever we are.';
      prompt.textContent = name ? 'Does choosing a name for a relationship determine what we can do together?' : 'The question can remain unanswered.';
      if (!reduced.matches) label.animate([{ opacity: 0, transform: 'translateY(2px)' }, { opacity: 1, transform: 'none' }], { duration: 140 });
      // Activity inputs are deliberately untouched; their state does not classify a relationship.
    }
    buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.relation)));
    exhibit.querySelector('.whatever-unanswered').addEventListener('click', () => select(null));
  }
};
projectFeatures.register(WhateverFeatures);
