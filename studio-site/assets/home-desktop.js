(() => {
  const home = document.querySelector('#view-home');
  const desktop = home.querySelector('.home-windows');
  const background = home.querySelector('.home-art');
  const context = background.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const windows = [];
  let layer = 20;
  let frame = 0;
  let elapsed = 0;
  let previous = 0;
  let paused = reduced.matches;
  let waveSamples;
  let orbitContext;
  let orbitCanvas;
  let drag;

  const definitions = [
    { id: 'reverse', slug: 'reverse-capability', title: 'reverse-capability.wav', layer: 4 },
    { id: 'history', slug: 'we-have-a-history', title: 'we_have_a_history.txt', layer: 5 },
    { id: 'whatever', slug: 'whatever-we-are', title: 'whatever_we_are.txt', layer: 1 },
    { id: 'music', slug: 'symbolic-automata', title: 'mijxe.exe', layer: 6 },
    { id: 'throb', slug: 'throb', title: 'throb.sim', layer: 2 },
    { id: 'mbu', slug: 'mbu', title: 'MBU SYSTEM MESSAGE', layer: 7 }
  ];
  function button(label, action) {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = 'desktop-button';
    element.textContent = label;
    element.addEventListener('click', action);
    return element;
  }

  function detailLink(record, label = 'OPEN PROJECT') {
    const a = document.createElement('a');
    a.className = 'desktop-button';
    a.href = contentHref(record);
    a.textContent = label;
    return a;
  }

  function paragraph(text, className = '') {
    const p = document.createElement('p');
    p.textContent = text;
    p.className = className;
    return p;
  }

  function populate(body, definition, record) {
    const actions = document.createElement('div');
    actions.className = 'desktop-actions';
    if (definition.id === 'reverse') {
      const canvas = document.createElement('canvas');
      canvas.className = 'waveform';
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', 'Measured waveform of Hipi study stimulus 001');
      body.append(canvas);
      const title = document.createElement('h2');
      title.textContent = record.homeAudio.title;
      const audio = document.createElement('audio');
      audio.src = record.homeAudio.src;
      audio.hidden = true;
      audio.preload = 'none';
      audio.setAttribute('aria-label', record.homeAudio.label);
      const play = button('PLAY', async () => {
        if (!audio.paused) {
          audio.pause();
          return;
        }
        try {
          await audio.play();
        } catch (error) {
          if (error.name === 'AbortError') return;
          play.textContent = 'RETRY AUDIO';
        }
      });
      play.setAttribute('aria-label', 'Play Hipi study stimulus 001');
      audio.addEventListener('play', () => {
        play.textContent = 'PAUSE';
        play.setAttribute('aria-label', 'Pause Hipi study stimulus 001');
      });
      audio.addEventListener('pause', () => {
        play.textContent = 'PLAY';
        play.setAttribute('aria-label', 'Play Hipi study stimulus 001');
      });
      actions.append(play, detailLink(record, 'RESEARCH'));
      body.append(title, paragraph(record.homeAudio.label, 'waveform-label'), audio);
    } else if (definition.id === 'history') {
      const title = document.createElement('h2');
      title.textContent = record.title;
      body.append(title, paragraph('Do you remember?'));
      actions.append(detailLink(record, 'YES(Y)'), button('NO(N)', () => closeWindow(definition.id)));
    } else if (definition.id === 'music') {
      const art = document.createElement('div');
      art.className = 'orbit-art';
      orbitCanvas = document.createElement('canvas');
      orbitCanvas.setAttribute('aria-hidden', 'true');
      art.append(orbitCanvas);
      orbitContext = orbitCanvas.getContext('2d');
      body.append(art, paragraph(record.title, 'music-track'), paragraph('Audio not configured', 'desktop-note'));
      const bandcamp = document.createElement('a');
      bandcamp.className = 'desktop-button';
      bandcamp.href = aboutContent.profile.socialLinks.bandcamp;
      bandcamp.textContent = 'BANDCAMP';
      actions.append(bandcamp, detailLink(record, 'WORK'));
    } else if (definition.id === 'mbu') {
      body.append(paragraph('gɯd.（）（）（）', 'mbu-message'));

    } else {
      const title = document.createElement('h2');
      title.textContent = record.title;
      body.append(title);
      if (definition.id === 'throb') {
        const preview = paragraph('World-model visualization not configured', 'throb-preview');
        body.append(preview);
      } else {
        body.append(paragraph('Research concept · notes to follow.', 'desktop-note'));
      }
      actions.append(detailLink(record, 'RESEARCH'));
    }
    if (actions.childElementCount) body.append(actions);
  }

  function raiseWindow(item) {
    if (layer >= 80) {
      windows.filter(w => !w.element.hidden)
        .sort((a, b) => Number(a.element.style.zIndex) - Number(b.element.style.zIndex))
        .forEach((w, index) => { w.element.style.zIndex = String(index + 10); });
      layer = 20;
    }
    item.element.style.zIndex = String(++layer);
  }

  function closeWindow(id) {
    const item = windows.find(w => w.id === id);
    clearTimeout(item.timer);
    item.animation?.cancel();
    item.element.querySelectorAll('audio,video').forEach(media => media.pause());
    const hadFocus = item.element.contains(document.activeElement);
    item.element.hidden = true;
    item.closed = true;
    if (hadFocus) home.querySelector('.desktop-reopen summary').focus();
  }

  function showWindow(item, animate = false) {
    if (home.hidden || item.closed) return;
    item.element.hidden = false;
    position(item, item.element.offsetLeft, item.element.offsetTop);
    if (item.id === 'reverse') drawWaveform();
    if (item.id === 'music') drawOrbits();
    if (animate && !reduced.matches) {
      const keyframes = Array.from({ length: 61 }, (_, i) => ({
        offset: i / 60,
        transform: 'scale(' + Math.sin(i / 60 * Math.PI / 2) + ')'
      }));
      item.animation = item.element.animate(keyframes, { duration: 500, easing: 'linear' });
    }
  }

  function position(item, left, top, unrestricted = item.moved) {
    const homeBox = home.getBoundingClientRect();
    const controls = home.querySelector('.desktop-controls').getBoundingClientRect();
    const minimumTop = unrestricted ? 0 : document.querySelector('body > header').offsetHeight + 8;
    const maximumTop = unrestricted
      ? home.clientHeight - item.bar.offsetHeight - 8
      : Math.max(minimumTop, controls.top - homeBox.top - item.element.offsetHeight - 12);
    const maximumLeft = Math.max(0, desktop.clientWidth - item.element.offsetWidth - 5);
    item.element.style.left = Math.min(Math.max(left, 0), maximumLeft) + 'px';
    item.element.style.top = Math.min(Math.max(top, minimumTop), maximumTop) + 'px';
  }

  for (const definition of definitions) {
    const record = contentBySlug.get(definition.slug);
    const element = document.createElement('section');
    element.className = 'desktop-window window-' + definition.id;
    element.hidden = true;
    element.style.zIndex = String(definition.layer);
    element.setAttribute('role', 'region');
    element.setAttribute('aria-labelledby', 'desktop-title-' + definition.id);
    const bar = document.createElement('div');
    bar.className = 'desktop-titlebar';
    bar.tabIndex = 0;
    bar.setAttribute('aria-label', 'Move ' + definition.title + ' with arrow keys');
    const title = document.createElement('span');
    title.className = 'desktop-title';
    title.id = 'desktop-title-' + definition.id;
    title.textContent = definition.title;
    const close = document.createElement('button');
    close.className = 'desktop-close';
    close.type = 'button';
    close.textContent = '×';
    close.setAttribute('aria-label', 'Close ' + definition.title);
    close.addEventListener('click', () => closeWindow(definition.id));
    bar.append(title, close);
    const body = document.createElement('div');
    body.className = 'desktop-body';
    populate(body, definition, record);
    element.append(bar, body);
    desktop.append(element);
    const item = { ...definition, element, bar, closed: false, moved: false };
    windows.push(item);
    element.addEventListener('pointerdown', () => raiseWindow(item));
    element.addEventListener('focusin', () => raiseWindow(item));
    bar.addEventListener('pointerdown', event => {
      if (event.target.closest('button') || event.button !== 0) return;
      item.animation?.finish();
      const box = element.getBoundingClientRect();
      const area = desktop.getBoundingClientRect();
      drag = { item, dx: event.clientX - box.left, dy: event.clientY - box.top, area };
      bar.setPointerCapture(event.pointerId);
      event.preventDefault();
      bar.focus({ preventScroll: true });
    });
    bar.addEventListener('pointermove', event => {
      if (drag?.item !== item) return;
      item.moved = true;
      position(item, event.clientX - drag.area.left - drag.dx, event.clientY - drag.area.top - drag.dy);
    });
    const release = () => { drag = null; };
    bar.addEventListener('pointerup', release);
    bar.addEventListener('pointercancel', release);
    bar.addEventListener('lostpointercapture', release);
    bar.addEventListener('keydown', event => {
      if (event.target !== bar) return;
      const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
      if (!direction) return;
      event.preventDefault();
      const box = element.getBoundingClientRect();
      const area = desktop.getBoundingClientRect();
      const step = event.shiftKey ? 36 : 12;
      item.moved = true;
      position(item, box.left - area.left + direction[0] * step, box.top - area.top + direction[1] * step);
    });
    element.addEventListener('keydown', event => {
      if (item.id === 'history' && event.key.toLowerCase() === 'y') {
        location.hash = contentHref(record);
      }
      if ((item.id === 'history' && event.key.toLowerCase() === 'n') || event.key === 'Escape') {
        event.stopPropagation();
        closeWindow(item.id);
      }
    });
    const reopen = document.createElement('button');
    reopen.type = 'button';
    reopen.textContent = definition.title;
    reopen.addEventListener('click', () => {
      item.closed = false;
      clearTimeout(item.timer);
      showWindow(item);
      raiseWindow(item);
      home.querySelector('.desktop-reopen').open = false;
      bar.focus({ preventScroll: true });
    });
    home.querySelector('.desktop-reopen > div').append(reopen);
  }

  function resetDesktop() {
    drag = null;
    home.querySelector('.desktop-reopen').open = false;
    layer = 20;
    windows.forEach((item, index) => {
      clearTimeout(item.timer);
      item.animation?.cancel();
      item.element.querySelectorAll('audio,video').forEach(media => media.pause());
      item.closed = false;
      item.moved = false;
      item.element.hidden = true;
      item.element.style.removeProperty('top');
      item.element.style.removeProperty('left');
      item.element.style.zIndex = String(item.layer);
      item.timer = setTimeout(() => {
        item.timer = null;
        showWindow(item, true);
      }, reduced.matches ? 0 : 500 + index * 300);
    });
  }
  home.querySelector('.desktop-reset').addEventListener('click', resetDesktop);

  function sizeCanvas(canvas, ctx) {
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const width = Math.round(box.width * ratio);
    const height = Math.round(box.height * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return box;
  }

  const backgroundMotion = {
    speed: .16,
    horizontalTravel: .07,
    verticalTravel: .055,
    primaryDeformation: .12,
    secondaryDeformation: .08
  };
  const forms = [
    { x: -.09, y: .13, rx: .45, ry: .50, color: '#cbbbea', phase: .8 },
    { x: .55, y: -.17, rx: .25, ry: .77, color: '#d2c4ef', phase: 1.7 },
    { x: 1.02, y: .17, rx: .28, ry: .49, color: '#c4b1e6', phase: 2.8 },
    { x: .04, y: 1.17, rx: .38, ry: .55, color: '#c3afe5', phase: 3.6 },
    { x: .57, y: 1.37, rx: .24, ry: .61, color: '#cdbdec', phase: 4.9 },
    { x: 1.19, y: 1.10, rx: .42, ry: .47, color: '#d1c0ed', phase: 5.5 }
  ];

  function drawBackground() {
    if (!context) return;
    const { width, height } = sizeCanvas(background, context);
    context.clearRect(0, 0, width, height);
    for (const form of forms) {
      const t = elapsed * backgroundMotion.speed + form.phase;
      const cx = (form.x + Math.sin(t * .77) * backgroundMotion.horizontalTravel) * width;
      const cy = (form.y + Math.cos(t * .61) * backgroundMotion.verticalTravel) * height;
      const points = Array.from({ length: 12 }, (_, i) => {
        const angle = i * Math.PI / 6;
        const radius = 1 + backgroundMotion.primaryDeformation * Math.sin(angle * 3 + t) +
          backgroundMotion.secondaryDeformation * Math.cos(angle * 2 - t * .8);
        return [cx + Math.cos(angle) * form.rx * width * radius, cy + Math.sin(angle) * form.ry * height * radius];
      });
      context.beginPath();
      context.moveTo(...points[0]);
      for (let i = 0; i < points.length; i++) {
        const prev = points[(i + 11) % 12], current = points[i];
        const next = points[(i + 1) % 12], after = points[(i + 2) % 12];
        context.bezierCurveTo(current[0] + (next[0] - prev[0]) / 6, current[1] + (next[1] - prev[1]) / 6,
          next[0] - (after[0] - current[0]) / 6, next[1] - (after[1] - current[1]) / 6, ...next);
      }
      context.closePath();
      context.fillStyle = form.color;
      context.fill();
    }
  }

  function drawOrbits() {
    if (!orbitContext || windows.find(w => w.id === 'music').element.hidden) return;
    const { width, height } = sizeCanvas(orbitCanvas, orbitContext);
    orbitContext.clearRect(0, 0, width, height);
    orbitContext.strokeStyle = '#c8b4e8';
    orbitContext.lineWidth = 1.5;
    const radius = Math.min(width, height) * .40;
    for (let i = 0; i < 15; i++) {
      orbitContext.save();
      orbitContext.translate(width * .5, height * .5);
      orbitContext.rotate(i * .24 + elapsed * .035);
      orbitContext.beginPath();
      orbitContext.ellipse(Math.sin(i * .52 + elapsed * .08) * radius * .18, 0, radius,
        radius * (.26 + .025 * i), 0, 0, Math.PI * 2);
      orbitContext.stroke();
      orbitContext.restore();
    }
  }

  function drawWaveform() {
    const canvas = home.querySelector('.waveform');
    const ctx = canvas.getContext('2d');
    const { width, height } = sizeCanvas(canvas, ctx);
    ctx.clearRect(0, 0, width, height);
    if (!waveSamples) return;
    ctx.strokeStyle = '#65428f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const bins = Math.floor(width / 5);
    const stride = Math.max(1, Math.floor(waveSamples.length / bins));
    for (let i = 0; i < bins; i++) {
      let peak = 0;
      for (let j = i * stride; j < Math.min((i + 1) * stride, waveSamples.length); j++) {
        peak = Math.max(peak, Math.abs(waveSamples[j]));
      }
      const amplitude = Math.max(1, peak * height * .46);
      ctx.moveTo(i * width / bins + 2, height * .5 - amplitude);
      ctx.lineTo(i * width / bins + 2, height * .5 + amplitude);
    }
    ctx.stroke();
  }

  let waveRequested = false;
  async function loadWaveform() {
    if (waveRequested) return;
    waveRequested = true;
    try {
      const response = await fetch(projects['reverse-capability'].homeAudio.src);
      if (!response.ok) throw new Error('Audio unavailable');
      const decoder = new OfflineAudioContext(1, 1, 44100);
      const audio = await decoder.decodeAudioData(await response.arrayBuffer());
      waveSamples = audio.getChannelData(0);
      if (!home.hidden) drawWaveform();
    } catch {
      home.querySelector('.waveform-label').textContent = 'Hipi study stimulus 001 · waveform unavailable';
    }
  }

  function tick(time) {
    frame = 0;
    if (home.hidden || document.hidden) return;
    if (!paused && previous) elapsed += Math.min((time - previous) / 1000, .05);
    previous = time;
    drawBackground();
    drawOrbits();
    if (!paused) frame = requestAnimationFrame(tick);
  }

  const motionButton = home.querySelector('.desktop-motion');
  function sync() {
    cancelAnimationFrame(frame);
    frame = previous = 0;
    motionButton.textContent = paused ? 'Resume motion' : 'Pause motion';
    motionButton.setAttribute('aria-pressed', String(paused));
    if (home.hidden) {
      windows.forEach(item => {
        clearTimeout(item.timer);
        item.timer = null;
        item.element.querySelectorAll('audio,video').forEach(media => media.pause());
      });
      return;
    }
    windows.forEach(item => {
      if (!item.closed && item.element.hidden && !item.timer) showWindow(item);
    });
    loadWaveform();
    drawWaveform();
    if (!document.hidden) tick(performance.now());
  }
  motionButton.addEventListener('click', () => { paused = !paused; sync(); });
  reduced.addEventListener('change', event => {
    paused = event.matches;
    if (event.matches) windows.forEach(item => { clearTimeout(item.timer); item.animation?.finish(); showWindow(item); });
    sync();
  });
  document.addEventListener('studio-route', () => {
    if (!home.hidden) resetDesktop();
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  const desktopResize = new ResizeObserver(() => {
    if (home.hidden) return;
    windows.forEach(item => {
      if (item.element.hidden) return;
      if (!item.moved) {
        item.element.style.removeProperty('left');
        item.element.style.removeProperty('top');
      }
      position(item, item.element.offsetLeft, item.element.offsetTop);
    });
    sync();
  });
  desktopResize.observe(home);
  windows.forEach(item => desktopResize.observe(item.element));

  sync();
  resetDesktop();
})();
