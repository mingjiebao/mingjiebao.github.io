(() => {
  const root = document.querySelector('#view-thoughts');
  if (!root) return;
  root.classList.add('constellation');
  const svg = root.querySelector('#thought-svg');
  const world = root.querySelector('.thought-world');
  const edgeLayer = root.querySelector('.thought-edges');
  const nodeLayer = root.querySelector('.thought-nodes');
  const panel = root.querySelector('.thought-panel');
  const panelBody = root.querySelector('.thought-panel-body');
  const index = root.querySelector('.thought-index');
  const map = root.querySelector('.thought-map');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const ns = 'http://www.w3.org/2000/svg';
  const nodes = thoughtGraphData.nodes.map(node => {
    const record = node.workId ? projects[node.workId] : null;
    if (node.workId && !record) throw new Error('Unknown thought work: ' + node.workId);
    return { ...ThoughtGraph.resolve(node),
      x: node.x ?? 750, y: node.y ?? 450, ax: node.x ?? 750, ay: node.y ?? 450, vx: 0, vy: 0 };
  });
  const byId = new Map(nodes.map(node => [node.id, node]));
  if (byId.size !== nodes.length) throw new Error('Duplicate thought node ID');
  const edges = thoughtGraphData.edges.map(edge => {
    if (!byId.has(edge.source) || !byId.has(edge.target)) throw new Error('Unknown thought edge endpoint');
    return { ...edge, a: byId.get(edge.source), b: byId.get(edge.target) };
  });
  const neighbors = id => new Set([id, ...edges.filter(edge => edge.source === id || edge.target === id)
    .map(edge => edge.source === id ? edge.target : edge.source)]);
  const href = node => '#constellation/node/' + encodeURIComponent(node.id);
  let selected = null, local = false, view = 'constellation', hovered = null;
  let readerTransition = 0;
  const stage = root.querySelector('.constellation-stage');
  const searchResults = root.querySelector('.constellation-search-results');
  const space = new ConstellationSpace(stage, { nodes, edges: thoughtGraphData.edges }, { enter: id => open(id, true) });
  function viewHref() { return selected ? href(byId.get(selected)) + '?view=' + view : '#constellation' + (view === 'constellation' ? '' : '/' + view); }
  let scale = 1, tx = 0, ty = 0, fitted = false, frame = 0, ticks = 0;
  let gesture = null, suppressClickUntil = 0, lastFocus = null;
  const pointers = new Map();

  function element(tag, attributes = {}) {
    const node = document.createElementNS(ns, tag);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }
  edges.forEach(edge => {
    edge.element = element('line', { class: 'thought-edge' });
    if (edge.label) { const title = element('title'); title.textContent = edge.label; edge.element.append(title); }
    edgeLayer.append(edge.element);
  });
  nodes.forEach(node => {
    const group = element('g', { class: 'thought-node', 'data-node': node.id, 'data-type': node.type,
      role: 'button', tabindex: 0, 'aria-label': node.title + ', ' + node.type, 'aria-expanded': 'false', 'aria-controls': 'thought-reader' });
    const hit = element('rect', { class: 'thought-hit', x: -Math.max(32, node.title.length * 4.8), y: -20,
      width: Math.max(64, node.title.length * 9.6), height: 54 });
    const shape = ThoughtGraph.shape(node.type); shape.classList.add('thought-shape');
    const label = element('text', { y: 26 });
    const words = node.title.split(' '), lines = [''];
    words.forEach(word => {
      if (lines.at(-1) && (lines.at(-1) + ' ' + word).length > 24) lines.push(word);
      else lines[lines.length - 1] += (lines.at(-1) ? ' ' : '') + word;
    });
    lines.forEach((line, i) => { const span = element('tspan', { x: 0, dy: i ? 18 : 0 }); span.textContent = line; label.append(span); });
    group.append(hit, shape, label); node.element = group; nodeLayer.append(group);
    group.addEventListener('pointerenter', () => highlight(node.id));
    group.addEventListener('pointerleave', () => highlight(null));
    group.addEventListener('focus', () => highlight(node.id));
    group.addEventListener('blur', () => highlight(null));
    group.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(node.id, true); }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault(); const list = nodes.filter(isVisible); const i = list.indexOf(node);
        list[(i + (event.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length].element.focus();
      }
    });
  });

  // Deterministic, label-aware soft forces; equal mass / symbol size for every node.
  // Each seed has a weak positional tether. There is no root or privileged center.
  function step(fixed = null) {
    nodes.forEach(node => { node.vx += (node.ax - node.x) * .006; node.vy += (node.ay - node.y) * .006; });
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      const dx = b.x - a.x || .1, dy = b.y - a.y || .1, distance = Math.max(20, Math.hypot(dx, dy));
      const repulsion = Math.min(3, 2000 / (distance * distance));
      a.vx -= dx / distance * repulsion; a.vy -= dy / distance * repulsion;
      b.vx += dx / distance * repulsion; b.vy += dy / distance * repulsion;
      const overlapX = (a.title.length + b.title.length) * 4.5 + 30 - Math.abs(dx);
      const overlapY = 76 - Math.abs(dy);
      if (overlapX > 0 && overlapY > 0) {
        if (overlapX < overlapY) { const push = Math.sign(dx) * overlapX * .07; a.vx -= push; b.vx += push; }
        else { const push = Math.sign(dy) * overlapY * .08; a.vy -= push; b.vy += push; }
      }
    }
    edges.forEach(({ a, b }) => {
      const dx = b.x - a.x, dy = b.y - a.y, distance = Math.max(1, Math.hypot(dx, dy));
      const spring = (distance - 280) * .0018;
      a.vx += dx / distance * spring; a.vy += dy / distance * spring;
      b.vx -= dx / distance * spring; b.vy -= dy / distance * spring;
    });
    nodes.forEach(node => {
      if (node === fixed) { node.vx = node.vy = 0; return; }
      node.vx *= .72; node.vy *= .72; node.x += node.vx; node.y += node.vy;
    });
  }
  for (let i = 0; i < 260; i++) step();
  nodes.forEach(node => { node.x = 750 + (node.x - 750) * 1.4; node.ax = node.x; node.ay = node.y; });
  function paint() {
    world.setAttribute('transform', 'translate(' + tx + ' ' + ty + ') scale(' + scale + ')');
    // Symbols, hit areas and labels retain a readable screen size at every zoom.
    nodes.forEach(node => node.element.setAttribute('transform', 'translate(' + node.x + ' ' + node.y + ') scale(' + 1 / scale + ')'));
    edges.forEach(edge => { for (const [key, value] of Object.entries({ x1: edge.a.x, y1: edge.a.y, x2: edge.b.x, y2: edge.b.y })) edge.element.setAttribute(key, value); });
  }
  function settle() {
    if (frame || reduced.matches || root.hidden || view !== 'graph') return;
    ticks = 80;
    const tick = () => {
      frame = 0; if (root.hidden || view !== 'graph' || reduced.matches) return;
      step(); paint(); if (--ticks > 0) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  function stop() { cancelAnimationFrame(frame); frame = 0; }
  function isVisible(node) { return !local || !selected || neighbors(selected).has(node.id); }
  function fit() {
    const visible = nodes.filter(isVisible), box = svg.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const minX = Math.min(...visible.map(node => node.x - node.title.length * 5 - 25));
    const maxX = Math.max(...visible.map(node => node.x + node.title.length * 5 + 25));
    const minY = Math.min(...visible.map(node => node.y)) - 55, maxY = Math.max(...visible.map(node => node.y)) + 70;
    scale = Math.min(1.25, Math.max(.15, Math.min(box.width / (maxX - minX), box.height / (maxY - minY)) * .92));
    // Small screens open onto a traversable portion, rather than unreadable overlap.
    if (box.width < 680) scale = Math.max(.65, scale);
    tx = box.width / 2 - (minX + maxX) / 2 * scale; ty = box.height / 2 - (minY + maxY) / 2 * scale;
    fitted = true; paint();
  }
  function highlight(id) {
    hovered = id; const near = id ? neighbors(id) : null;
    nodeLayer.classList.toggle('has-hover', !!id);
    nodes.forEach(node => node.element.classList.toggle('is-neighbor', !!near?.has(node.id)));
    edges.forEach(edge => edge.element.classList.toggle('is-neighbor', edge.source === id || edge.target === id));
  }
  function updateVisibility() {
    nodes.forEach(node => {
      node.element.style.display = isVisible(node) ? '' : 'none';
      node.element.classList.toggle('is-selected', node.id === selected);
      node.element.setAttribute('aria-expanded', String(node.id === selected));
    });
    edges.forEach(edge => edge.element.style.display = isVisible(edge.a) && isVisible(edge.b) ? '' : 'none');
    const toggle = root.querySelector('[data-thought-action="local"]');
    toggle.disabled = !selected; toggle.setAttribute('aria-pressed', String(local)); toggle.textContent = local ? 'full graph' : 'local graph';
  }
  function link(label, url) {
    if (!safeUrl(url)) return '';
    return aboutLink(label, url, new URL(url, location.href).origin !== location.origin);
  }
  function renderPanel(node) {
    const list = values => '<ul>' + values.map(value => '<li>' + value + '</li>').join('') + '</ul>';
    let html = '<p class="thought-kind">' + escapeText(node.type) + (node.reserved ? ' / reserved' : '') + '</p><h2>' + escapeText(node.title) + '</h2>';
    if (node.description) html += '<p>' + escapeText(node.description) + '</p>';
    if (node.date) html += '<p class="thought-panel-date"><time datetime="' + escapeText(node.date) + '">' + escapeText(node.date) + '</time></p>';
    if (node.reserved) html += '<p class="thought-kind">No published text yet.</p>';
    if (typeof node.content === 'string') html += node.content.split('\n\n').filter(Boolean).map(text => '<p>' + escapeText(text) + '</p>').join('');
    if (Array.isArray(node.content)) html += node.content.map(block => articleBlock(block, node)).join('');
    if (node.record) html += (node.record.medium ? '<p class="thought-kind">' + escapeText(node.record.medium) + '</p>' : '') + '<p>' + link('open work →', contentHref(node.record)) + '</p>';
    for (const media of node.media || []) {
      if (safeUrl(media.src) && ['image', 'figure', 'audio', 'video'].includes(media.type)) html += projectBlock({ ...media, type: media.type === 'image' ? 'figure' : media.type });
    }
    const links = (node.links || []).map(item => link(item.label, item.url)).filter(Boolean);
    if (links.length) html += list(links);
    const related = (node.relatedWorks || []).map(item => {
      const record = projects[typeof item === 'string' ? item : item.id];
      return record ? link(record.title, contentHref(record)) : '';
    }).filter(Boolean);
    if (related.length) html += '<h3>related works /</h3>' + list(related);
    const connected = nodes.filter(other => other.id !== node.id && neighbors(node.id).has(other.id));
    if (connected.length) html += '<h3>connections /</h3>' + list(connected.map(other => link(other.title, href(other) + '?view=' + view)));
    html += '<p class="thought-kind">' + link('permalink', href(node)) + '</p>';
    panelBody.innerHTML = html;
  }
  function open(id, focus = false, push = true) {
    const node = byId.get(id); if (!node) return;
    readerTransition++; panel.getAnimations().forEach(animation=>animation.cancel());
    lastFocus = view === 'constellation' ? space.labels.get(id)?.button || stage : node.element;
    selected = id; pauseMedia(panel); renderPanel(node);
    panel.hidden = false; root.classList.add('has-panel'); updateVisibility();
    panel.scrollTop = 0;
    if (view === 'constellation') space.approach(id, true);
    if (push && location.hash !== viewHref()) history.pushState(null, '', viewHref());
    if (focus) root.querySelector('.thought-close').focus({ preventScroll: true });
  }
  function close(push = true) {
    const version=++readerTransition;
    pauseMedia(panel);panel.getAnimations().forEach(animation=>animation.cancel());
    const hide=()=>{if(version===readerTransition){panel.hidden=true;root.classList.remove('has-panel');}};
    if(view==='constellation'&&!reduced.matches&&!panel.hidden) {
      panel.animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX(24px)'}],{duration:240,easing:'cubic-bezier(.3,0,.6,1)',fill:'forwards'}).finished.then(hide).catch(()=>{});
    }else hide();
    selected = null; local = false;
    space.leave();
    updateVisibility();
    if (push) history.pushState(null, '', viewHref());
  }
  function setView(value) {
    view = value; root.dataset.thoughtView = view; map.hidden = view !== 'graph'; index.hidden = view !== 'index'; stage.hidden = view !== 'constellation';
    space.setActive(view === 'constellation' && !root.hidden);
    root.querySelectorAll('[data-thought-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.thoughtView === view)));
    root.querySelector('.thought-map-tools').hidden = view === 'index';
    root.querySelector('.thought-legend').hidden = view !== 'graph';
    root.querySelector('[data-thought-action="local"]').hidden = view !== 'graph';
    root.querySelector('[data-thought-action="overview"]').hidden = view !== 'constellation';
    searchResults.hidden = true;
    if (view !== 'graph') stop();
    if (view === 'index') renderIndex(); else if (view === 'graph' && !fitted) fit();
    if (view === 'constellation' && selected) space.approach(selected, true);
  }
  function renderIndex() {
    const term = root.querySelector('#thought-search').value.trim().toLocaleLowerCase();
    const type = root.querySelector('#thought-type').value;
    const visible = nodes.filter(node => (!type || type === node.type) && (node.title + ' ' + (node.description || '')).toLocaleLowerCase().includes(term));
    root.querySelector('.thought-index-list').innerHTML = visible.map(node => '<div class="thought-index-row"><a href="' + href(node) + '?view=index">' + escapeText(node.title) + '</a><span>' + escapeText(node.type) + '</span></div>').join('');
    root.querySelector('.thought-index-status').textContent = visible.length + ' nodes';
  }
  root.querySelector('#thought-search').addEventListener('input', () => {
    if (view === 'index') { renderIndex(); return; }
    const term = root.querySelector('#thought-search').value.trim().toLocaleLowerCase();
    const matches = term ? nodes.filter(node => (node.title + ' ' + (node.description || '')).toLocaleLowerCase().includes(term)).sort((a,b) => Number(b.title.toLocaleLowerCase() === term) - Number(a.title.toLocaleLowerCase() === term)).slice(0, 10) : [];
    searchResults.replaceChildren();
    matches.forEach(node => { const button = document.createElement('button'); button.type = 'button'; button.textContent = node.title; button.addEventListener('click', () => { open(node.id, true); searchResults.hidden = true; }); searchResults.append(button); });
    if (term && !matches.length) searchResults.textContent = 'no matching thoughts';
    searchResults.hidden = !term;
  });
  root.querySelector('#thought-search').addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' && !searchResults.hidden) { event.preventDefault(); searchResults.querySelector('button')?.focus(); }
    if (event.key === 'Escape') searchResults.hidden = true;
  });
  root.querySelector('#thought-type').addEventListener('change', renderIndex);
  root.querySelectorAll('[data-thought-view]').forEach(button => button.addEventListener('click', () => {
    setView(button.dataset.thoughtView); history.pushState(null, '', viewHref());
  }));
  root.querySelector('.thought-close').addEventListener('click', () => { close(); lastFocus?.focus({ preventScroll: true }); });
  root.querySelectorAll('[data-thought-action]').forEach(button => button.addEventListener('click', () => {
    const action = button.dataset.thoughtAction;
    if (view === 'constellation') {
      if (action === 'overview') { close(false); space.overview(); history.pushState(null, '', '#constellation'); }
      if (action === 'fit') space.fit();
      if (action === 'in' || action === 'out') space.zoom(action === 'in' ? 1.25 : .8);
      return;
    }
    if (action === 'local') { local = !local; updateVisibility(); fit(); }
    if (action === 'fit') fit();
    if (action === 'in' || action === 'out') zoom(action === 'in' ? 1.2 : 1 / 1.2);
  }));
  function zoom(factor, x = svg.clientWidth / 2, y = svg.clientHeight / 2) {
    const next = Math.max(.15, Math.min(3, scale * factor)), ratio = next / scale;
    tx = x - (x - tx) * ratio; ty = y - (y - ty) * ratio; scale = next; paint();
  }
  svg.addEventListener('wheel', event => {
    event.preventDefault(); const box = svg.getBoundingClientRect();
    zoom(Math.exp(-Math.max(-100, Math.min(100, event.deltaY)) * .002), event.clientX - box.left, event.clientY - box.top);
  }, { passive: false });
  svg.addEventListener('pointerdown', event => {
    if (event.button && event.pointerType !== 'touch') return;
    stop(); pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const node = byId.get(event.target.closest('[data-node]')?.dataset.node);
    (node?.element || svg).setPointerCapture(event.pointerId);
    gesture = { node, x: event.clientX, y: event.clientY, tx, ty, nx: node?.x, ny: node?.y, moved: false };
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      gesture = { pinch: true, distance: Math.hypot(a.x - b.x, a.y - b.y), cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, moved: true };
    }
  });
  svg.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId) || !gesture) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (gesture.pinch && pointers.size === 2) {
      const [a, b] = [...pointers.values()], distance = Math.hypot(a.x - b.x, a.y - b.y);
      const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2, box = svg.getBoundingClientRect();
      zoom(distance / Math.max(1, gesture.distance), cx - box.left, cy - box.top);
      tx += cx - gesture.cx; ty += cy - gesture.cy;
      Object.assign(gesture, { distance, cx, cy }); paint(); return;
    }
    if (gesture.pinch) return;
    const dx = event.clientX - gesture.x, dy = event.clientY - gesture.y;
    if (Math.hypot(dx, dy) > 4) gesture.moved = true;
    if (!gesture.moved) return;
    svg.classList.add('is-dragging');
    if (gesture.node) {
      gesture.node.x = gesture.nx + dx / scale; gesture.node.y = gesture.ny + dy / scale;
      gesture.node.ax = gesture.node.x; gesture.node.ay = gesture.node.y;
      if (!reduced.matches) step(gesture.node);
    } else { tx = gesture.tx + dx; ty = gesture.ty + dy; }
    paint();
  });
  function end(event) {
    if (gesture?.moved) suppressClickUntil = performance.now() + 180;
    const dragged = gesture?.node && gesture.moved;
    pointers.delete(event.pointerId); gesture = null; svg.classList.remove('is-dragging');
    if (dragged) settle();
  }
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  svg.addEventListener('click', event => {
    if (performance.now() < suppressClickUntil) return;
    const id = event.target.closest('[data-node]')?.dataset.node; if (id) open(id);
  });
  svg.addEventListener('dblclick', event => {
    const id = event.target.closest('[data-node]')?.dataset.node;
    if (!id) return; event.preventDefault(); open(id); local = true; updateVisibility(); fit();
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) { event.preventDefault(); close(); lastFocus?.focus({ preventScroll: true }); }
    if (event.target !== svg) return;
    const moves = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] };
    if (moves[event.key]) { event.preventDefault(); tx += moves[event.key][0]; ty += moves[event.key][1]; paint(); }
    if (['+', '=', '-'].includes(event.key)) { event.preventDefault(); zoom(event.key === '-' ? 1 / 1.2 : 1.2); }
  });
  function syncRoute() {
    if (root.hidden) { stop(); space.setActive(false); pauseMedia(panel); return; }
    const [hash, query] = location.hash.replace(/^#thoughts(?=\/|$)/, '#constellation').split('?');
    const aliases = { '#vision': 'my-vision', '#article-my-vision': 'my-vision', '#article-he-she-they-ze': 'he-she-they-ze' };
    const isIndex = hash === '#constellation/index' || hash === '#constellation/writings' || hash.startsWith('#writing');
    const requestedView = new URLSearchParams(query || '').get('view');
    setView(isIndex ? 'index' : hash === '#constellation/graph' ? 'graph' : ['graph','index','constellation'].includes(requestedView) ? requestedView : 'constellation');
    let id = aliases[hash];
    if (hash.startsWith('#constellation/node/')) { try { id = decodeURIComponent(hash.slice('#constellation/node/'.length)); } catch {} }
    if (id && byId.has(id)) open(id, false, false); else close(false);
    if (!fitted && view === 'graph') fit();
  }
  const resize = new ResizeObserver(() => { if (!root.hidden && view === 'graph') fit(); }); resize.observe(map);
  reduced.addEventListener('change', () => { if (reduced.matches) stop(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  document.addEventListener('studio-route', syncRoute);
  window.constellationController = { space, open, close, setView, get view() { return view; }, get selected() { return selected; } };
  paint(); updateVisibility(); renderIndex(); syncRoute();
})();
