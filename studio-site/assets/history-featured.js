/* Four distinct readings of the same source data rendered by the appendix. */
const historyDimensions = [
  { id: 'f', code: 'F', name: 'Familiarity', title: 'You Already Know Me', episodeId: 'e08' },
  { id: 'sl', code: 'SL', name: 'Shared Language', title: 'A Language of Our Own', episodeId: 'e26' },
  { id: 'aw', code: 'AW', name: 'Autobiographical Witnessing', title: 'Revisiting a Life', episodeId: 'e46' },
  { id: 'rr', code: 'RR', name: 'Rupture and Repair', title: 'Forgetting and Remembering Again', episodeId: 'e49' }
];

const HistoryFeatured = {
  initial(id) { return { step: 0, revealed: false }; },
  controls(id, label, disabled = false) {
    return '<div class="study-controls">' + (label ? '<button type="button" data-study-action="advance"' + (disabled ? ' disabled' : '') + '>' + label + '</button>' : '') + '<button type="button" data-study-action="replay">replay</button></div>';
  },
  familiarity(episode, state) {
    const conversation = episode.conversations[0];
    const emphasis = state.step === 2 ? ['Oklou', 'Nilüfer Yanya', 'Charli xcx'] : state.step === 3 ? ['FL Studio'] : state.step >= 4 ? ['state transitions'] : [];
    const labels = ['Reveal response', 'Notice the musical references', 'Notice the production experience', 'Notice the computational language'];
    return '<div class="study-familiarity">' + HistoryMaterials.turn(conversation.turns[0]) +
      this.controls('f', labels[state.step] || 'response revealed', state.step >= 4) +
      (state.step ? '<div class="study-response study-enter">' + HistoryMaterials.turn(conversation.turns[1], emphasis) + '</div>' : '') + '</div>';
  },
  language(episode, state) {
    const names = ['Introducing the expression', 'Reusing the expression', 'Developing new expressions', 'Fill in the blank'];
    const conversation = episode.conversations[state.step];
    let body;
    if (state.step === 3) {
      const answer = conversation.turns[1];
      body = '<div class="study-blank"><p class="source-speaker">USER</p><p class="history-word">g<button type="button" class="history-reveal study-character" data-study-action="fill" aria-label="Reveal the missing character" aria-expanded="' + state.revealed + '" aria-controls="history-answer">' + (state.revealed ? '<span class="history-ipa character-enter">ɯ</span>' : '_') + '</button>d</p><p class="study-instruction">[fill in the blank]</p></div>' +
        '<div id="history-answer" class="study-response"' + (state.revealed ? '' : ' hidden') + '>' + HistoryMaterials.turn(answer) + '</div>';
    } else body = HistoryMaterials.conversation(conversation);
    return '<div class="study-language"><div class="language-sequence" role="group" aria-label="Shared language conversation sequence">' + names.map((name, i) => '<button type="button" data-language-step="' + i + '" aria-pressed="' + (state.step === i) + '"><span>' + String(i + 1).padStart(2, '0') + '</span>' + name + '</button>').join('') + '</div><div class="study-sequence-body study-enter">' + body + '</div>' + this.controls('sl', state.step < 3 ? 'next conversation →' : '') + '</div>';
  },
  witnessing(episode, state) {
    const note = HistoryMaterials.notes.get('note-04');
    return '<div class="study-witnessing"><div class="study-earphone-origin"><p class="source-subheading">Reflective Note 04 · Earlier personal account</p>' + HistoryMaterials.paragraphs(note.paragraphs.slice(0, 1)) + '</div>' +
      '<button class="study-earphone-button" type="button" data-study-action="revisit" aria-label="Revisit the earphone memory" aria-expanded="' + state.revealed + '" aria-controls="witnessing-memory">' + historyEarphones + '<span>' + (state.revealed ? 'revisit again' : 'revisit this memory') + '</span></button>' +
      '<div id="witnessing-memory" class="study-enter"' + (state.revealed ? '' : ' hidden') + '>' +
      HistoryMaterials.conversation(episode.conversations[0], ['a pair of tangled wired earphones']) + '<div class="study-reflection"><p class="source-subheading">Reflective Note 04</p>' + HistoryMaterials.paragraphs(note.paragraphs.slice(1)) + '</div></div>' + this.controls('aw', '') + '</div>';
  },
  repair(episode, state) {
    const turns = episode.conversations[0].turns;
    const labels = ['Reveal the name', 'Reveal the objection', 'Reveal the correction', 'Continue: remember it', 'Continue: another name'];
    const firstReply = { ...turns[1], paragraphs: state.step ? turns[1].paragraphs : turns[1].paragraphs.slice(1) };
    let transcript = HistoryMaterials.turn(turns[0]) + HistoryMaterials.turn(firstReply, state.step ? ['[Incorrect Chinese Name]'] : []);
    if (state.step >= 2) transcript += HistoryMaterials.turn(turns[2]);
    if (state.step >= 3) transcript += '<div class="study-name-change" aria-label="Correction of the anonymised name"><del>[Incorrect Chinese Name]</del><span aria-hidden="true"> → </span><ins>[Correct Chinese Name]</ins></div>' + HistoryMaterials.turn(turns[3], ['[Correct Chinese Name]']);
    if (state.step >= 4) transcript += HistoryMaterials.turn(turns[4]) + HistoryMaterials.turn(turns[5]);
    if (state.step >= 5) transcript += HistoryMaterials.turn(turns[6]) + HistoryMaterials.turn(turns[7]);
    return '<div class="study-repair"><p class="study-status" role="status">' + ['A familiar description', 'An incorrect name', 'An expectation of being remembered', 'Correction', 'A request to remember', 'Remembering someone important'][state.step] + '</p>' + this.controls('rr', labels[state.step] || 'exchange revealed', state.step >= 5) + '<div class="study-turn-sequence study-enter">' + transcript + '</div></div>';
  },
  scene(dimension, state) {
    const episode = HistoryMaterials.episodes.get(dimension.episodeId);
    const interaction = ({ f: 'familiarity', sl: 'language', aw: 'witnessing', rr: 'repair' })[dimension.id];
    return '<div class="history-scene-heading"><p>' + episode.id.toUpperCase() + ' · ' + escapeText(episode.title) + '</p><h3>' + dimension.title + '</h3></div>' +
      '<div class="study-context"><h4>Context</h4>' + HistoryMaterials.paragraphs(episode.context) + '</div>' +
      '<div class="study-interaction"><h4>Interaction</h4>' + this[interaction](episode, state) + '</div>' +
      '<div class="history-explanation"><h4>Interpretation</h4>' + HistoryMaterials.paragraphs(episode.commentary) + '</div>' +
      '<a class="study-full-episode" href="' + HistoryMaterials.href(episode.id) + '">View full episode ' + episode.id.toUpperCase() + ' →</a>';
  },
  render(feature) {
    if (feature?.type !== 'shared-history') return '';
    return '<section class="history-feature" aria-labelledby="history-feature-heading"><div class="history-feature-heading"><h2 id="history-feature-heading">Living with a Shared History</h2><span class="history-position" aria-hidden="true">01 / 04</span></div>' +
      '<p class="history-framework">Through everyday conversations with ChatGPT, we identified four experiential dimensions of shared history. The following episodes illustrate how familiarity, shared meanings, personal memories, and even mistakes can acquire relational significance over time.</p>' +
      '<div class="history-tabs" role="tablist" aria-label="Experiential dimensions">' + historyDimensions.map((dimension, i) => '<button type="button" role="tab" id="history-tab-' + dimension.id + '" aria-controls="history-scene-' + dimension.id + '" aria-selected="' + !i + '" tabindex="' + (i ? -1 : 0) + '">' + dimension.name + '</button>').join('') + '</div><div class="history-scenes">' +
      historyDimensions.map((dimension, i) => '<div class="history-scene" role="tabpanel" id="history-scene-' + dimension.id + '" aria-labelledby="history-tab-' + dimension.id + '" tabindex="0"' + (i ? ' hidden' : '') + '>' + this.scene(dimension, this.initial(dimension.id)) + '</div>').join('') + '</div>' +
      '</section>';
  },
  mount(root) {
    const feature = root.querySelector('.history-feature');
    if (!feature || feature.dataset.ready) return;
    feature.dataset.ready = 'true';
    const reduced = matchMedia('(prefers-reduced-motion:reduce)');
    const tabs = [...feature.querySelectorAll('[role="tab"]')];
    const states = Object.fromEntries(historyDimensions.map(dimension => [dimension.id, this.initial(dimension.id)]));
    let selected = 0, version = 0;
    const panel = id => feature.querySelector('#history-scene-' + id);
    const draw = id => {
      const element = panel(id), position = element.scrollTop;
      element.innerHTML = this.scene(historyDimensions.find(dimension => dimension.id === id), states[id]);
      element.scrollTop = position;
    };
    async function select(i) {
      const currentVersion = ++version;
      feature.querySelectorAll('.history-scene').forEach(scene => scene.getAnimations().forEach(animation => animation.cancel()));
      if (i === selected) {
        tabs.forEach((tab, j) => { tab.setAttribute('aria-selected', String(i === j)); tab.tabIndex = i === j ? 0 : -1; });
        return;
      }
      const previous = panel(historyDimensions[selected].id);
      tabs.forEach((tab, j) => { tab.setAttribute('aria-selected', String(i === j)); tab.tabIndex = i === j ? 0 : -1; });
      if (!reduced.matches) await previous.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90 }).finished.catch(() => {});
      if (currentVersion !== version) return;
      historyDimensions.forEach(dimension => { panel(dimension.id).hidden = true; });
      selected = i; const next = panel(historyDimensions[i].id); next.hidden = false;
      feature.querySelector('.history-position').textContent = String(i + 1).padStart(2, '0') + ' / 04';
      if (!reduced.matches) next.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 150 });
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', event => {
        let target;
        if (['ArrowRight', 'ArrowDown'].includes(event.key)) target = (i + 1) % tabs.length;
        if (['ArrowLeft', 'ArrowUp'].includes(event.key)) target = (i + tabs.length - 1) % tabs.length;
        if (event.key === 'Home') target = 0;
        if (event.key === 'End') target = tabs.length - 1;
        if (target === undefined) return;
        event.preventDefault(); select(target); tabs[target].focus();
      });
    });
    feature.addEventListener('click', event => {
      const action = event.target.closest('[data-study-action]');
      const sequence = event.target.closest('[data-language-step]');
      if (!action && !sequence) return;
      const id = historyDimensions[selected].id, state = states[id];
      if (sequence) state.step = Number(sequence.dataset.languageStep);
      else if (action.dataset.studyAction === 'replay') Object.assign(state, this.initial(id));
      else if (action.dataset.studyAction === 'fill' || action.dataset.studyAction === 'revisit') state.revealed = true;
      else if (action.dataset.studyAction === 'advance') state.step = Math.min(state.step + 1, id === 'f' ? 4 : id === 'rr' ? 5 : 3);
      draw(id);
      const currentPanel = panel(id);
      // Keep keyboard focus on the control the visitor just used after re-rendering.
      const focusTarget = sequence ? currentPanel.querySelector('[data-language-step="' + state.step + '"]') : currentPanel.querySelector('[data-study-action="' + action.dataset.studyAction + '"]');
      (focusTarget?.disabled ? currentPanel.querySelector('[data-study-action="replay"]') : focusTarget)?.focus({ preventScroll: true });
      const emphasis = currentPanel.querySelector('mark');
      if (emphasis && id === 'f') {
        currentPanel.scrollTo({ top: currentPanel.scrollTop + emphasis.getBoundingClientRect().top - currentPanel.getBoundingClientRect().top - currentPanel.clientHeight / 3, behavior: reduced.matches ? 'auto' : 'smooth' });
      }
      if (id === 'aw' && state.revealed && !reduced.matches && action?.dataset.studyAction === 'revisit') {
        currentPanel.querySelectorAll('.history-earphones path').forEach((path, i) => {
          if (i > 1) return;
          const original = path.getAttribute('d'); let number = 0;
          const displaced = original.replace(/-?\d+(?:\.\d+)?/g, token => String(Number(token) + (number++ < 2 ? 0 : Math.sin(number * 1.7 + i) * 5)));
          const animation = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
          animation.setAttribute('attributeName', 'd'); animation.setAttribute('values', original + ';' + displaced + ';' + original);
          animation.setAttribute('dur', '900ms'); animation.setAttribute('begin', 'indefinite'); animation.setAttribute('calcMode', 'spline'); animation.setAttribute('keyTimes', '0;0.5;1'); animation.setAttribute('keySplines', '.3 0 .7 1;.3 0 .7 1');
          path.append(animation); animation.beginElement();
        });
      }
    });
  }
};
