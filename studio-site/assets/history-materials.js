/* The featured studies and the full archive use these same published source records. */
const HistoryMaterials = {
  episodes: new Map(historyResearch.episodes.map(episode => [episode.id, episode])),
  notes: new Map(historyResearch.notes.map(note => [note.id, note])),
  dimensions: { F: 'Familiarity', SL: 'Shared Language', AW: 'Autobiographical Witnessing', RR: 'Rupture and Repair' },
  href(id) { return '#project-we-have-a-history/' + (id.startsWith('note-') ? id : 'episode-' + id); },
  source(text, highlights = []) {
    let html = escapeText(text).replace(/[ɯʊ]/g, character => '<span class="history-ipa">' + character + '</span>');
    for (const phrase of highlights) html = html.replace(escapeText(phrase), '<mark>' + escapeText(phrase) + '</mark>');
    return html;
  },
  paragraphs(values, highlights = []) {
    return values.map(text => '<p' + (/^\[(?:Memory update indicator|\.\.\.)\]$/.test(text) ? ' class="source-annotation"' : '') + '>' + this.source(text, highlights) + '</p>').join('');
  },
  turn(turn, highlights = []) {
    return '<div class="source-turn"><p class="source-speaker">' + escapeText(turn.speaker) + '</p>' + this.paragraphs(turn.paragraphs, highlights) + '</div>';
  },
  conversation(conversation, highlights = []) {
    return '<div class="source-conversation">' + (conversation.title ? '<h5>' + escapeText(conversation.title) + '</h5>' : '') +
      conversation.turns.map(turn => this.turn(turn, highlights)).join('') + '</div>';
  },
  episodesSection() {
    const filters = [['', 'All'], ...Object.entries(this.dimensions)];
    return '<section class="project-module history-archive" aria-labelledby="history-archive-heading"><h2 id="history-archive-heading">Interactional Episodes</h2>' +
      '<div class="episode-filters" role="group" aria-label="Filter interactional episodes">' + filters.map(([code, label]) => '<button type="button" data-dimension="' + code + '" aria-pressed="' + !code + '">' + label + '</button>').join('') + '</div><p class="episode-count" role="status" aria-live="polite">12 episodes</p>' +
      historyResearch.episodes.map(episode => '<details class="episode-record" id="episode-' + episode.id + '" data-dimensions="' + episode.dimensions.join(' ') + '"><summary><span class="episode-identity"><span class="episode-id">' + episode.id.toUpperCase() + '</span><span>' + escapeText(episode.title) + '</span></span><span class="episode-meta"><span>' + escapeText(episode.date) + '</span><span title="' + episode.dimensions.map(code => this.dimensions[code]).join(' · ') + '">' + episode.dimensions.join(' · ') + '</span></span></summary>' +
        '<div class="episode-material"><p class="source-context-label">' + escapeText(episode.contextLabel) + '</p><section class="episode-context"><h4>Context</h4>' + this.paragraphs(episode.context) + '</section>' +
        '<section class="episode-dialogue"><h4>Published conversation excerpts</h4>' + episode.conversations.map(conversation => this.conversation(conversation)).join('') + '</section>' +
        '<section class="episode-commentary"><h4>Analysis</h4>' + this.paragraphs(episode.commentary) + '</section>' +
        (episode.noteIds.length ? '<div class="episode-note-links">' + episode.noteIds.map(id => '<a href="' + this.href(id) + '">Read reflective note ' + escapeText(this.notes.get(id).number) + ' →</a>').join('') + '</div>' : '') +
        '<a class="material-permalink" href="' + this.href(episode.id) + '">permalink</a></div></details>').join('') + '</section>';
  },
  notesSection() {
    return '<section class="project-module history-notes" aria-labelledby="history-notes-heading"><h2 id="history-notes-heading">Reflective Notes</h2><div class="reflective-introduction">' + this.paragraphs(historyResearch.notesIntroduction) + '</div>' +
      historyResearch.notes.map(note => '<article class="reflective-note" id="' + note.id + '" tabindex="-1"><p class="note-number">Note ' + note.number + ' · ' + note.episodeId.toUpperCase() + '</p><h3>' + escapeText(note.title) + '</h3>' +
        this.paragraphs(note.paragraphs) + '<a href="' + this.href(note.episodeId) + '">View interactional episode →</a></article>').join('') + '</section>';
  },
  mount(root) {
    const archive = root.querySelector('.history-archive');
    if (!archive || archive.dataset.ready) return;
    archive.dataset.ready = 'true';
    archive.addEventListener('click', event => {
      const button = event.target.closest('[data-dimension]');
      if (button) this.filter(root, button.dataset.dimension);
    });
  },
  filter(root, dimension) {
    let count = 0;
    root.querySelectorAll('.episode-record').forEach(record => {
      record.hidden = !!dimension && !record.dataset.dimensions.split(' ').includes(dimension);
      if (!record.hidden) count++;
    });
    root.querySelectorAll('[data-dimension]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.dimension === dimension)));
    root.querySelector('.episode-count').textContent = count + (count === 1 ? ' episode' : ' episodes');
  },
  anchor(root, id) {
    if (!/^(?:episode-e\d{2}|note-\d{2})$/.test(id)) return null;
    const target = root.querySelector('#' + id);
    if (!target) return null;
    if (target.matches('details')) {
      if (target.hidden) this.filter(root, '');
      target.open = true;
      return target.querySelector('summary');
    }
    return target;
  }
};
