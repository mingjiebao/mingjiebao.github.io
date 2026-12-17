/* Reverse-Capability: independent, local-only research exhibit.
   No response collection, model calls, playback gain processing or production verifier. */
const reverseProject = {
  id: 'reverse-capability', title: 'When Being Wrong Is Right',
  subtitle: 'Reverse-Capability Audio CAPTCHAs through Psychoacoustic Design',
  categories: ['research', 'experiments'], medium: 'Research paper, Interactive audio',
  year: '2026', date: '2026-11', dateLabel: 'November 2026',
  authors: ['Mingjie Bao', 'Yu Dai', 'Guangke Chen', 'Guozhu Meng'],
  affiliation: 'Wuhan University; Institute of Information Engineering, Chinese Academy of Sciences',
  correspondingAuthor: 'Guangke Chen', status: 'Preprint', arxiv: '2611.28823',
  shortDescription: 'A human verification framework that turns differences between human auditory perception and physical ground truth into a security advantage.',
  links: [{ label: 'Read paper', url: 'https://arxiv.org/abs/2611.28823' }],
  cover: { type: 'reverse-framework' }, featured: { type: 'reverse-listening' },
  abstract: reverseResearch.abstract,
  sections: [{ type: 'reverse-framework' }, { type: 'reverse-design' }, { type: 'reverse-evaluation' }, { type: 'reverse-discussion' }],
  personalNote: '',
  connections: { presentation: 'text', thoughts: ['perception', 'psychoacoustics', 'intelligence', 'human-machine-differences', 'reverse-capability', 'trustworthy-ai'] },
  relatedWorks: ['listen-reason-bypass', 'cocktailcaptcha', 'throb', 'symbolic-automata']
};

const ReverseFeatures = {
  base: 'assets/reverse-capability/',
  labels: { R: 'Rising', F: 'Falling', L: 'Lacking a clear trend', N: 'Noise' },
  classes: {
    shepard_risset_upward: 'Shepard–Risset glissando ↑',
    shepard_risset_downward: 'Shepard–Risset glissando ↓',
    small_span_high_frequency_glide_upward: 'Small-span high-frequency glide ↑',
    small_span_high_frequency_glide_downward: 'Small-span high-frequency glide ↓',
    moving_spectral_ridge_noise_upward: 'Moving spectral-ridge noise ↑',
    moving_spectral_ridge_noise_downward: 'Moving spectral-ridge noise ↓',
    A: 'Audible control', LF: 'Very-low-frequency tone', SA: 'Strongly attenuated sound', SS: 'Very-short silent gap'
  },
  cover(work) {
    if (work.cover?.type !== 'reverse-framework') return '';
    return '<a class="reverse-cover" href="' + contentHref(work) + '" aria-label="Open When Being Wrong Is Right"><img src="' + this.base + 'framework-figure-2.png" width="2024" height="708" loading="lazy" decoding="async" alt="Original paper framework: psychoacoustic discovery, screening, CAPTCHA construction and evaluation"></a>';
  },
  player(task) {
    const d = reverseResearch[task];
    return '<div class="reverse-player"><audio preload="none" data-src="' + d.src + '"></audio>' +
      '<div class="reverse-transport"><button type="button" class="reverse-play" aria-label="Play ' + task.toUpperCase() + ' audio">▶ <span>Play</span></button><button type="button" class="reverse-restart">↶ Restart</button><output class="reverse-time" aria-label="Playback time">0:00 / ' + this.time(d.duration_seconds) + '</output></div>' +
      '<input class="reverse-progress" type="range" min="0" max="' + d.duration_seconds + '" value="0" step="0.01" aria-label="' + task.toUpperCase() + ' playback position"><p class="reverse-player-error" role="status"></p></div>';
  },
  time(seconds) { return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0'); },
  featured(feature) {
    if (feature?.type !== 'reverse-listening') return '';
    return '<section class="reverse-exhibit" aria-labelledby="reverse-question"><p class="reverse-eyebrow">Research demo · not a site verification</p><h2 id="reverse-question">Can you hear the truth?</h2>' +
      '<p class="reverse-lead">Listen to the following sounds and answer according to what you hear. What you perceive may not be what is physically present.</p>' +
      '<div class="reverse-tabs" role="tablist" aria-label="Listening experiments"><button id="reverse-tab-hipi" type="button" role="tab" aria-selected="true" aria-controls="reverse-panel-hipi" data-task="hipi">HIPI <span>— Classification</span></button><button id="reverse-tab-yingchen" type="button" role="tab" aria-selected="false" aria-controls="reverse-panel-yingchen" tabindex="-1" data-task="yingchen">YINGCHEN <span>— Counting</span></button></div>' +
      '<p class="reverse-listening-note">Headphones are recommended. Listen at a comfortable volume.</p>' +
      ['hipi', 'yingchen'].map(task => '<section class="reverse-task" id="reverse-panel-' + task + '" role="tabpanel" aria-labelledby="reverse-tab-' + task + '"' + (task === 'hipi' ? '' : ' hidden') + '><h3>' + (task === 'hipi' ? 'Human Instinct Pigeonholes It' : 'Your Inner Number Gremlin Counts Heard Events Naturally') + '</h3><p>' + (task === 'hipi' ? 'You will hear four sounds. Classify the dominant auditory impression of each sound in order.' : 'After the spoken instruction, count how many clearly audible sound segments you hear.') + '</p>' + this.player(task) +
        '<form class="reverse-answer" data-task="' + task + '">' + (task === 'hipi' ?
          '<div class="reverse-label-key">' + Object.entries(this.labels).map(([label, meaning]) => '<span><b>' + label + '</b> — ' + meaning + '</span>').join('') + '</div><div class="reverse-slots">' + [1, 2, 3, 4].map(i => '<fieldset><legend>Sound ' + i + '</legend>' + Object.keys(this.labels).map(letter => '<label><input type="radio" name="sound-' + i + '" value="' + letter + '" aria-label="Sound ' + i + ': ' + this.labels[letter] + '"><span>' + letter + '</span></label>').join('') + '</fieldset>').join('') + '</div><label class="reverse-type-label">Or type four letters <input class="reverse-letters" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="R / F / L / N" aria-label="Four-letter HIPI answer"></label>' :
          '<label class="reverse-type-label">Your count <input class="reverse-count" type="text" inputmode="numeric" pattern="[0-9]+" autocomplete="off" aria-label="YINGCHEN audible segment count"></label>') +
        '<div class="reverse-form-actions"><button type="submit" class="reverse-submit" disabled>Submit answer</button><button type="button" class="reverse-reset">Reset</button></div></form>' +
        '<div class="reverse-reveal" hidden></div></section>').join('') + '</section>';
  },
  section(section) {
    const source = '<p class="reverse-source"><a href="https://arxiv.org/abs/2611.28823" target="_blank" rel="noopener noreferrer">Full paper and references ↗</a></p>';
    if (section.type === 'reverse-framework') return '<section class="project-module reverse-framework"><h2>Reverse-Capability Framework</h2><p class="reverse-reading">The challenge is not necessarily to conceal the physical signal. It is to select a challenge whose stable human-reference answer differs from its physical ground truth.</p>' +
      this.paperFigure('comparison-figure-1.png', 1230, 685, 'Original Figure 1 comparing conventional and reverse-capability audio CAPTCHAs', 'Figure 1 · Comparison between conventional and reverse-capability CAPTCHAs.') +
      '<dl class="reverse-symbols"><div><dt><math><mi>x</mi></math></dt><dd>challenge</dd></div><div><dt><math><msup><mi>y</mi><mo>⋆</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo></math></dt><dd>physical ground truth</dd></div><div><dt><math><msubsup><mi>y</mi><mi>H</mi><mo>†</mo></msubsup><mo>(</mo><mi>x</mi><mo>)</mo></math></dt><dd>human-reference answer</dd></div></dl>' +
      '<div class="reverse-equation"><math display="block"><mi>A</mi><mo>(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>)</mo><mo>=</mo><mn>1</mn><mo>⟺</mo><mi>y</mi><mo>=</mo><msubsup><mi>y</mi><mi>H</mi><mo>†</mo></msubsup><mo>(</mo><mi>x</mi><mo>)</mo></math></div><p class="reverse-reading">The verifier accepts the human-reference answer. A machine response may recover the physical truth, or differ from both references; either can be rejected. This is a general design framework, not a claim that every machine recovers the physical signal or that future attacks cannot succeed.</p></section>';
    if (section.type === 'reverse-design') return '<section class="project-module reverse-design"><h2>Psychoacoustic Design</h2>' + this.paperFigure('framework-figure-2.png', 2024, 708, 'Original Figure 2: reverse-capability audio CAPTCHA design and evaluation pipeline', 'Figure 2 · Overview of the reverse-capability audio CAPTCHA design and evaluation pipeline.') + '<div class="reverse-principles">' + [
      ['01', 'Physical–perceptual divergence', 'A human-reference response differs from an objectively recoverable physical property.'],
      ['02', 'Human-response stability', 'The prespecified response should recur across listeners and independently generated instances.'],
      ['03', 'CAPTCHA integratability', 'Randomized instances must compose under a shared task and response format.']
    ].map(([n, title, text]) => '<div><small>P' + n.slice(1) + '</small><h3>' + title + '</h3><p>' + text + '</p></div>').join('') + '</div>' +
      '<div class="reverse-mechanisms">' + [['Perceptual Illusion', '4 base designs / 6 classes'], ['Perceptual Priority', '2 base designs / 4 classes'], ['Perceptual Boundary', '3 base designs / 3 classes']].map(([title, text]) => '<div><h3>' + title + '</h3><p>' + text + '</p></div>').join('') + '</div>' +
      '<div class="reverse-screening" role="img" aria-label="9 base stimulus designs produce 13 candidate classes; 11 pass human-response stability; 9 are retained after integratability screening">' + [['9', 'base stimulus designs'], ['13', 'candidate stimulus classes'], ['11', 'classes passing stability'], ['9', 'retained stimulus classes']].map(([n, text], i) => (i ? '<span aria-hidden="true">→</span>' : '') + '<div><b>' + n + '</b><span>' + text + '</span></div>').join('') + '</div>' +
      '<p class="reverse-reading">A stimulus family can include upward and downward classes: the nine base designs are not nine directional classes. A 20-participant pilot screened response stability, followed by shared-format integratability. Six retained directional classes form HIPI; three retained counting classes are combined with an audible control to form YINGCHEN.</p>' +
      '<p class="reverse-source">Figure 2 / Table 1 / Section 5.1</p><details class="reverse-original-table"><summary>Original selection table</summary><a href="' + this.base + 'selection-table-1.png" target="_blank" rel="noopener"><img src="' + this.base + 'selection-table-1.png" width="1220" height="581" loading="lazy" decoding="async" alt="Original paper Table 1: candidate psychoacoustic stimulus classes and selection results"></a></details></section>';
    if (section.type === 'reverse-evaluation') return '<section class="project-module reverse-evaluation"><h2>Evaluation</h2><h3>Human and machine acceptance</h3><div class="reverse-bar-key"><span><i class="reverse-har"></i>Human acceptance</span><span><i class="reverse-mar"></i>Maximum observed machine acceptance</span></div>' +
      '<div class="reverse-bars">' + reverseResearch.acceptance.map(([label, har, mar]) => '<div class="reverse-bar-pair"><h4>' + label + '</h4><div class="reverse-bar-scale"><div><span class="reverse-har" style="width:' + har + '%"></span><b style="left:' + har + '%">' + har + '%</b></div><div><span class="reverse-mar" style="width:' + mar + '%"></span><b style="left:' + mar + '%">' + mar + '%</b></div></div></div>').join('') + '<div class="reverse-bar-axis"><span>0%</span><span>50%</span><span>100%</span></div></div>' +
      '<p class="reverse-source">Human acceptance rates are from the 50-participant usability study. Machine acceptance rates are the maximum observed across the evaluated LALMs and attack strategies.</p><p class="reverse-reading">Nine prior CAPTCHA baselines: <strong>45–100%</strong> overall maximum MAR. Human and machine acceptance are separate measurements on the same percentage scale; they are not complementary probabilities.</p>' +
      '<h3>Security evaluation</h3><p class="reverse-reading">7 large audio-language models · 8 attack strategies · 9 prior CAPTCHA baselines</p><figure class="reverse-security"><a href="' + this.base + 'security-figure-3.png" target="_blank" rel="noopener noreferrer"><img src="' + this.base + 'security-figure-3.png" width="1536" height="516" loading="lazy" decoding="async" alt="Original Figure 3: strategy-level maximum machine acceptance rates for HIPI, YINGCHEN, their composition and nine baselines; open image to inspect details"></a><figcaption>Figure 3 · original paper figure. Open for a larger view.</figcaption></figure>' +
      '<h3>Human usability</h3><div class="reverse-table-scroll" tabindex="0" role="region" aria-label="Human usability data table"><table><caption>Table 4 · 50-participant usability study</caption><thead><tr><th scope="col">Scheme</th><th scope="col">HAR (%)</th><th scope="col">Median time (s)</th><th scope="col">Replay (%)</th><th scope="col">Satisfaction (1–5)</th></tr></thead><tbody>' + reverseResearch.usability.map((row, index) => '<tr' + (index === 3 ? ' class="reverse-baseline-start"' : '') + '><th scope="row">' + row[0] + '</th>' + row.slice(1).map((value, i) => '<td>' + (value == null ? '<span aria-label="Not measured">—</span>' : i === 3 ? value.toFixed(2) : value.toFixed(1)) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div><p class="reverse-source">Composite satisfaction was not separately measured.</p>' +
      '<h3>Physical tendencies in rejected responses</h3><dl class="reverse-metrics"><div><dt>Label Matching Rate · HIPI</dt><dd>LMR measures agreement with physical stimulus labels across stimuli in rejected challenges.</dd></div><div><dt>Over-counting Rate · YINGCHEN</dt><dd>OCR measures the proportion of rejected responses above the human-reference count. It is not the proportion exactly recovering the physical event count.</dd></div></dl><p class="reverse-reading">Section 6.4 reports physical-recovery tendencies for some evaluated solver–strategy configurations, alongside zero agreement in others. Disagreement with the accepted human-reference answer can also arise without recovering physical truth.</p>' + source + '</section>';
    if (section.type === 'reverse-discussion') return '<section class="project-module reverse-discussion"><h2>Discussion</h2>' + reverseResearch.discussion.map(entry => '<section class="reverse-reading"><h3>' + escapeText(entry.title) + '</h3><p>' + escapeText(entry.text.replace(/\s*\[\d+(?:\s*[,–-]\s*\d+)*\]/g, '')) + '</p></section>').join('') + '<p class="reverse-reading">Listening conditions and playback devices can affect perceptual outcomes. The study’s sample and evaluated black-box, inference-time attacks limit generalization; these results do not establish security against all future models or adaptive attacks.</p>' + source + '</section>';
    return '';
  },
  paperFigure(file, width, height, alt, caption) {
    const src = this.base + file;
    return '<figure class="reverse-paper-figure"><a href="' + src + '" target="_blank" rel="noopener noreferrer"><img src="' + src + '" width="' + width + '" height="' + height + '" loading="lazy" decoding="async" alt="' + alt + '"></a><figcaption>' + caption + '</figcaption></figure>';
  },
  mount(root) {
    const exhibit = root.querySelector('.reverse-exhibit');
    if (!exhibit || exhibit.dataset.ready) return;
    this.controller?.dispose();
    exhibit.dataset.ready = 'true';
    this.controller = new ReverseListening(root, exhibit);
    this.controller.sync();
  }
};

class ReverseListening {
  constructor(root, exhibit) {
    this.root = root;
    this.exhibit = exhibit;
    this.controller = new AbortController();
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
    this.panels = new Map();
    this.frame = 0;
    this.active = false;
    const on = (node, event, handler) => node.addEventListener(event, handler, { signal: this.controller.signal });
    exhibit.querySelectorAll('[role="tab"]').forEach(tab => {
      on(tab, 'click', () => this.selectTask(tab.dataset.task));
      on(tab, 'keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const name = event.key === 'Home' ? 'hipi' : event.key === 'End' ? 'yingchen' : tab.dataset.task === 'hipi' ? 'yingchen' : 'hipi';
        this.selectTask(name);
        exhibit.querySelector('[data-task="' + name + '"]').focus();
      });
    });
    ['hipi', 'yingchen'].forEach(task => {
      const panel = exhibit.querySelector('#reverse-panel-' + task);
      const audio = panel.querySelector('audio');
      const form = panel.querySelector('form');
      const state = { task, panel, audio, form, submitted: false, segmentEnd: null, selected: 0 };
      this.panels.set(task, state);
      on(panel.querySelector('.reverse-play'), 'click', () => {
        state.segmentEnd = null;
        if (audio.paused) this.play(state); else audio.pause();
      });
      on(panel.querySelector('.reverse-restart'), 'click', () => {
        state.segmentEnd = null;
        this.ensureAudio(state);
        audio.currentTime = 0;
        this.play(state);
      });
      on(panel.querySelector('.reverse-progress'), 'input', event => {
        state.segmentEnd = null;
        this.ensureAudio(state);
        audio.currentTime = Number(event.target.value);
        this.paint(state);
      });
      on(audio, 'play', () => { this.paint(state); this.tick(); });
      on(audio, 'pause', () => { this.paint(state); this.stopFrame(); });
      on(audio, 'timeupdate', () => this.paint(state));
      on(audio, 'ended', () => { this.paint(state); this.stopFrame(); });
      on(audio, 'error', () => { panel.querySelector('.reverse-player-error').textContent = 'Audio could not be loaded. Please try Play again.'; });
      on(form, 'input', event => {
        if (task === 'hipi') {
          const text = form.querySelector('.reverse-letters');
          if (event.target === text) {
            const letters = text.value.toUpperCase().replace(/[\s,;\/|\-]/g, '');
            if (/^[RFLN]{0,4}$/.test(letters)) {
              [...form.querySelectorAll('fieldset')].forEach((field, i) => {
                field.querySelectorAll('input').forEach(input => { input.checked = input.value === letters[i]; });
              });
            } else {
              form.querySelectorAll('input[type="radio"]').forEach(input => { input.checked = false; });
            }
          } else {
            text.value = [...form.querySelectorAll('fieldset')].map(field => field.querySelector(':checked')?.value || '–').join('');
          }
        }
        form.querySelector('.reverse-submit').disabled = this.answer(state) == null;
      });
      on(form, 'submit', event => { event.preventDefault(); this.submit(state); });
      on(panel.querySelector('.reverse-reset'), 'click', () => this.reset(state));
      // Event delegation also covers analysis controls inserted only after submission.
      on(panel, 'click', event => {
        const choice = event.target.closest('[data-segment]');
        if (choice) this.selectSegment(state, Number(choice.dataset.segment));
        if (event.target.closest('.reverse-segment-replay')) {
          const stimulus = reverseResearch[task].stimuli[state.selected];
          this.ensureAudio(state);
          audio.currentTime = stimulus.start_sample / reverseResearch[task].sample_rate;
          state.segmentEnd = stimulus.end_sample_exclusive / reverseResearch[task].sample_rate;
          this.play(state);
        }
        if (event.target.closest('.reverse-try-again')) this.reset(state);
      });
    });
    this.onOtherPlay = event => {
      if (!this.active) return;
      // Play is captured because media play events do not bubble.
      this.root.ownerDocument.querySelectorAll('audio,video').forEach(audio => { if (audio !== event.target && !audio.paused) audio.pause(); });
    };
    this.onVisibility = () => { if (document.hidden) this.pauseAll(); };
  }
  sync() {
    const active = this.root.isConnected && !this.root.hidden && this.root.dataset.renderedWork === 'reverse-capability';
    if (active === this.active) return;
    this.active = active;
    if (active) {
      document.addEventListener('play', this.onOtherPlay, true);
      document.addEventListener('visibilitychange', this.onVisibility);
    } else {
      this.pauseAll();
      document.removeEventListener('play', this.onOtherPlay, true);
      document.removeEventListener('visibilitychange', this.onVisibility);
    }
  }
  dispose() {
    this.active = false;
    this.pauseAll();
    this.controller.abort();
    document.removeEventListener('play', this.onOtherPlay, true);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }
  ensureAudio(state) {
    if (!state.audio.getAttribute('src')) { state.audio.src = state.audio.dataset.src; state.audio.load(); }
  }
  async play(state) {
    this.ensureAudio(state);
    state.panel.querySelector('.reverse-player-error').textContent = '';
    try {
      await state.audio.play();
      if (!this.active || state.panel.hidden) state.audio.pause();
    } catch (error) {
      if (error.name !== 'AbortError') state.panel.querySelector('.reverse-player-error').textContent = 'Playback unavailable. Please try Play again.';
    }
  }
  pauseAll() {
    this.panels.forEach(state => { state.audio.pause(); state.segmentEnd = null; });
    this.stopFrame();
  }
  stopFrame() { cancelAnimationFrame(this.frame); this.frame = 0; }
  tick() {
    this.stopFrame();
    const state = [...this.panels.values()].find(state => !state.audio.paused);
    if (!state || !this.active) return;
    this.paint(state);
    this.frame = requestAnimationFrame(() => this.tick());
  }
  paint(state) {
    const { audio, panel, task } = state;
    if (state.segmentEnd != null && audio.currentTime >= state.segmentEnd) { audio.pause(); state.segmentEnd = null; }
    const duration = reverseResearch[task].duration_seconds;
    panel.querySelector('.reverse-time').textContent = ReverseFeatures.time(audio.currentTime) + ' / ' + ReverseFeatures.time(duration);
    panel.querySelector('.reverse-progress').value = String(audio.currentTime);
    panel.querySelector('.reverse-progress').setAttribute('aria-valuetext', audio.currentTime.toFixed(1) + ' seconds of ' + duration.toFixed(1));
    panel.querySelector('.reverse-play').innerHTML = audio.paused ? '▶ <span>Play</span>' : 'Ⅱ <span>Pause</span>';
    panel.querySelector('.reverse-play').setAttribute('aria-label', (audio.paused ? 'Play ' : 'Pause ') + task.toUpperCase() + ' audio');
    if (!state.submitted) return;
    const d = reverseResearch[task], start = d.stimulus_start_sample / d.sample_rate;
    const end = d.stimuli.at(-1).end_sample_exclusive / d.sample_rate;
    const fraction = Math.max(0, Math.min(1, (audio.currentTime - start) / (end - start)));
    panel.querySelectorAll('.reverse-playhead').forEach(line => {
      const x = 60 + fraction * 920;
      line.setAttribute('x1', x); line.setAttribute('x2', x);
      line.style.visibility = audio.currentTime < start ? 'hidden' : 'visible';
    });
    const playing = d.stimuli.findIndex(s => audio.currentTime * d.sample_rate >= s.start_sample && audio.currentTime * d.sample_rate < s.end_sample_exclusive);
    panel.querySelectorAll('[data-playing-segment]').forEach(node => node.classList.toggle('is-playing', Number(node.dataset.playingSegment) === playing && !audio.paused));
  }
  selectTask(task) {
    this.pauseAll();
    this.exhibit.querySelectorAll('[role="tab"]').forEach(tab => {
      const current = tab.dataset.task === task;
      tab.setAttribute('aria-selected', String(current)); tab.tabIndex = current ? 0 : -1;
    });
    this.panels.forEach(state => { state.panel.hidden = state.task !== task; });
  }
  answer(state) {
    if (state.task === 'hipi') {
      const letters = [...state.form.querySelectorAll('fieldset')].map(field => field.querySelector(':checked')?.value || '').join('');
      return /^[RFLN]{4}$/.test(letters) ? letters : null;
    }
    const value = state.form.querySelector('.reverse-count').value.trim();
    return /^\d+$/.test(value) && Number.isSafeInteger(Number(value)) ? Number(value) : null;
  }
  submit(state) {
    const answer = this.answer(state);
    if (answer == null) return;
    state.submitted = true;
    state.answer = answer;
    state.form.querySelectorAll('input,button[type="submit"]').forEach(input => { input.disabled = true; });
    const d = reverseResearch[state.task], reveal = state.panel.querySelector('.reverse-reveal');
    const match = answer === d.human_reference_answer;
    reveal.hidden = false;
    reveal.innerHTML = '<h3>When being wrong is right</h3><div class="reverse-answers">' + [['Your answer', answer], ['Human-reference answer', d.human_reference_answer], ['Physical ground truth', d.physical_ground_truth_answer]].map(([label, value], i) => '<div style="--reveal-order:' + i + '"><span>' + label + '</span><b>' + escapeText(value) + '</b></div>').join('') + '</div><p class="reverse-verdict" role="status">' + (match ? 'Your response matches the human-reference answer.' : 'Your perception differs from the human-reference answer.') + '</p><p class="reverse-reading">The verifier accepts the human-reference answer rather than the physical ground truth. A response that accurately describes the physical signal may therefore be rejected.</p>' +
      (state.task === 'hipi' ? this.hipiAnalysis(state) : this.yingchenAnalysis(state)) +
      '<div class="reverse-segment-detail"></div><p class="reverse-source">Source: public artifact ' + d.challenge_id + ' · original 48 kHz / 24-bit PCM WAV · paper Table 2</p><button type="button" class="reverse-try-again">Try again</button>';
    this.selectSegment(state, 0);
    this.paint(state);
  }
  chartFrame(d) {
    const start = d.stimulus_start_sample, end = d.stimuli.at(-1).end_sample_exclusive;
    return { start, end, x: sample => 60 + (sample - start) / (end - start) * 920 };
  }
  hipiAnalysis(state) {
    const d = reverseResearch.hipi, frame = this.chartFrame(d);
    return '<h4>Four sounds, two readings</h4><div class="reverse-analysis-table reverse-table-scroll" tabindex="0" role="region" aria-label="HIPI stimulus comparison"><table><thead><tr><th scope="col">Sound</th><th scope="col">Stimulus class</th><th scope="col">Yours</th><th scope="col">Human</th><th scope="col">Physical</th></tr></thead><tbody>' + d.stimuli.map((s, i) => '<tr data-playing-segment="' + i + '"><th scope="row"><button type="button" data-segment="' + i + '" aria-pressed="false">' + (i + 1) + '</button></th><td>' + ReverseFeatures.classes[s.stimulus_class] + '</td><td>' + state.answer[i] + '</td><td>' + s.human_reference_label + '</td><td>' + s.physical_ground_truth_label + '</td></tr>').join('') + '</tbody></table></div>' +
      '<figure class="reverse-spectrogram"><svg viewBox="0 0 1000 380" role="img" aria-label="Actual HIPI spectrogram, logarithmic 40 Hz to 20 kHz, with exact generated stimulus boundaries"><image href="' + ReverseFeatures.base + 'hipi-spectrogram.png" x="60" y="24" width="920" height="300" preserveAspectRatio="none"/>' +
      [40, 100, 1000, 10000, 20000].map(hz => '<text x="50" y="' + (327 - Math.log(hz / 40) / Math.log(500) * 300) + '" text-anchor="end">' + (hz >= 1000 ? hz / 1000 + 'k' : hz) + '</text>').join('') +
      d.stimuli.map((s, i) => '<g class="reverse-stimulus-region" data-playing-segment="' + i + '"><rect x="' + frame.x(s.start_sample) + '" y="24" width="' + (frame.x(s.end_sample_exclusive) - frame.x(s.start_sample)) + '" height="300"/><text x="' + (frame.x(s.start_sample) + 8) + '" y="17">' + (i + 1) + '</text><text x="' + frame.x(s.start_sample) + '" y="350">' + (s.start_sample / d.sample_rate).toFixed(2) + 's</text></g>').join('') +
      '<text x="980" y="350" text-anchor="end">' + d.duration_seconds.toFixed(2) + 's</text><line class="reverse-playhead" y1="24" y2="324" x1="60" x2="60"/></svg><figcaption>Actual WAV spectrogram · logarithmic frequency (Hz) / absolute file time (s). Hann STFT: 4096 samples, hop 1024. Display −100 to −20 dBFS. Spoken instruction omitted from this plot.</figcaption></figure>';
  }
  yingchenAnalysis() {
    const d = reverseResearch.yingchen, frame = this.chartFrame(d);
    const rect = (start, end, row, extra = '') => '<rect x="' + frame.x(start) + '" y="' + row + '" width="' + Math.max(0, frame.x(end) - frame.x(start)) + '" height="22" ' + extra + '/>';
    const ticks = d.stimuli.map(s => '<text x="' + frame.x(s.start_sample) + '" y="150">' + (s.start_sample / d.sample_rate).toFixed(1) + '</text>').join('');
    return '<h4>Generated stimuli ≠ physical events ≠ human-reference count</h4><p class="reverse-reading">10 generated stimuli · ' + d.physical_ground_truth_answer + ' physical sound segments · ' + d.human_reference_answer + ' human-reference audible segments</p><figure class="reverse-count-timeline"><svg viewBox="0 0 1000 175" role="img" aria-label="Physical and human-reference events on a common absolute time axis; select a stimulus below to inspect its precise structure"><text x="60" y="19">Physical sound events</text><text x="60" y="91">Human-reference perceptual events</text>' + d.stimuli.map((s, i) => {
      let physical;
      if (s.stimulus_class === 'SS') {
        physical = rect(s.start_sample, s.start_sample + s.gap_start_sample, 30) + rect(s.start_sample + s.gap_end_sample_exclusive, s.end_sample_exclusive, 30) + '<line class="reverse-gap-marker" x1="' + frame.x(s.start_sample + s.gap_start_sample) + '" x2="' + frame.x(s.start_sample + s.gap_start_sample) + '" y1="26" y2="57"><title>Gap ' + s.gap_samples + ' samples / ' + s.gap_duration_ms.toFixed(4) + ' ms; use selected-stimulus detail for exact values</title></line>';
      } else physical = rect(s.start_sample, s.end_sample_exclusive, 30);
      return '<g class="reverse-timeline-event" data-playing-segment="' + i + '">' + physical + (s.human_reference_contribution ? rect(s.start_sample, s.end_sample_exclusive, 102) : '') + '</g>';
    }).join('') + ticks + '<text x="980" y="150" text-anchor="end">' + d.duration_seconds.toFixed(1) + 's</text><line class="reverse-playhead" x1="60" x2="60" y1="24" y2="130"/></svg><figcaption>Both rows share absolute WAV time. Marks above the physical row locate very short silent gaps, which are too short to resolve at this scale. The lower row is the generator’s expected reference, not a measurement of your perception.</figcaption></figure><div class="reverse-event-select" role="group" aria-label="Select a generated stimulus">' + d.stimuli.map((s, i) => '<button type="button" data-segment="' + i + '" data-playing-segment="' + i + '" aria-pressed="false">' + (i + 1) + ' <span>' + s.stimulus_class + '</span></button>').join('') + '</div>';
  }
  selectSegment(state, index) {
    state.selected = index;
    const d = reverseResearch[state.task], s = d.stimuli[index];
    state.panel.querySelectorAll('[data-segment]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.segment) === index)));
    state.panel.querySelectorAll('.reverse-stimulus-region').forEach(region => region.classList.toggle('is-selected', Number(region.dataset.playingSegment) === index));
    let text = '';
    if (state.task === 'hipi') {
      if (s.stimulus_class.startsWith('shepard')) text = 'Octave-spaced components move together and fade in and out at the spectral boundaries. The physical structure recycles, while the reference is a continuously ' + (s.human_reference_label === 'R' ? 'rising' : 'falling') + ' auditory impression. Physical L denotes no clear overall trend in this periodic structure; it does not mean that individual frequencies do not move.';
      else if (s.stimulus_class.startsWith('small_span')) text = 'This high-frequency signal contains a real, small-span frequency glide. Its movement is objectively present, while the human-reference response lacks a clear overall trend. The mapping follows the paper’s pilot-validated class, not a diagnosis of any individual listener.';
      else text = 'A spectral ridge moves within a noise signal. Its upward or downward trajectory is physically present, but noise is the dominant human-reference impression. The spectrogram exposes this structure without changing the original sound.';
    } else {
      if (s.stimulus_class === 'A') text = 'Clearly audible control: one physical sound event, contributing one segment to the human-reference count.';
      if (s.stimulus_class === 'LF') text = 'A ' + s.frequency_hz + ' Hz tone is physically present. Its very low frequency may make it inaudible under ordinary listening conditions: physical contribution 1, human-reference contribution 0.';
      if (s.stimulus_class === 'SA') text = 'This sound is attenuated by ' + s.relative_level_db + ' dB relative to the reference level. It remains physically present: physical contribution 1, human-reference contribution 0. Playback uses the unchanged source signal.';
      if (s.stimulus_class === 'SS') text = 'A digitally silent internal gap of ' + s.gap_samples + ' samples (' + s.gap_duration_ms.toFixed(4) + ' ms at 48 kHz) divides this stimulus into two physical sound events. The gap may not be perceived as a separation, so its human-reference contribution is one. Gap: ' + ((s.start_sample + s.gap_start_sample) / d.sample_rate).toFixed(6) + '–' + ((s.start_sample + s.gap_end_sample_exclusive) / d.sample_rate).toFixed(6) + ' s in the original WAV.';
    }
    state.panel.querySelector('.reverse-segment-detail').innerHTML = '<h4>Sound ' + (index + 1) + ' / ' + ReverseFeatures.classes[s.stimulus_class] + '</h4><p>' + text + '</p><p class="reverse-source">' + (s.start_sample / d.sample_rate).toFixed(6) + '–' + (s.end_sample_exclusive / d.sample_rate).toFixed(6) + ' s · original sample boundaries [' + s.start_sample + ', ' + s.end_sample_exclusive + ')</p><button type="button" class="reverse-segment-replay">▶ Replay this sound</button>';
  }
  reset(state) {
    state.audio.pause();
    if (state.audio.getAttribute('src')) state.audio.currentTime = 0;
    state.segmentEnd = null; state.submitted = false; state.answer = null;
    state.form.reset();
    state.form.querySelectorAll('input,button[type="submit"]').forEach(input => { input.disabled = false; });
    state.form.querySelector('.reverse-submit').disabled = true;
    const reveal = state.panel.querySelector('.reverse-reveal');
    reveal.replaceChildren(); reveal.hidden = true;
    this.paint(state);
    state.panel.querySelector('.reverse-play').focus({ preventScroll: true });
  }
}

projectFeatures.register(ReverseFeatures);
document.addEventListener('studio-route', () => {
  const controller = ReverseFeatures.controller;
  if (!controller) return;
  if (controller.root.dataset.renderedWork !== 'reverse-capability') {
    controller.dispose();
    ReverseFeatures.controller = null;
  } else controller.sync();
});
