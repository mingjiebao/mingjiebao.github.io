/* Shared geometry, record resolution and local projections of the same graph data. */
const ThoughtGraph = {
  element(tag, attributes = {}) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  },
  resolve(node) {
    const record = node.workId ? projects[node.workId] : null;
    return { ...node, title: record?.title ?? node.title, record,
      description: node.description ?? record?.shortDescription ?? record?.description,
      media: node.media ?? record?.media };
  },
  shape(type) {
    const shapes = {
      concept: ['circle', { r: 6 }], fragment: ['circle', { r: 6 }],
      work: ['rect', { x: -6, y: -6, width: 12, height: 12 }],
      writing: ['path', { d: 'M0 -8 8 0 0 8 -8 0Z' }],
      reference: ['path', { d: 'M0 -8 7 5 -7 5Z' }]
    };
    const [tag, attributes] = shapes[type] || shapes.fragment;
    return this.element(tag, attributes);
  },
  local(work, people = []) {
    const data = window.thoughtGraphRegistry;
    if (!data) return null;
    const focusId = 'work-' + work.id;
    const connectedIds = new Set(data.edges.filter(edge => edge.source === focusId || edge.target === focusId)
      .map(edge => edge.source === focusId ? edge.target : edge.source));
    const connected = data.nodes.filter(node => connectedIds.has(node.id)).map(node => {
      const resolved = this.resolve(node);
      return { ...resolved, href: resolved.record ? contentHref(resolved.record) : '#constellation/node/' + encodeURIComponent(node.id) };
    });
    connected.push(...people.map(person => ({ id: person.id, title: person.name, type: 'reference', href: '#about/those-i-know/' + encodeURIComponent(person.id) })));
    if (!connected.length) return null;
    const compact = matchMedia('(max-width:680px)').matches;
    const svg = this.element('svg', { viewBox: compact ? '0 0 340 ' + (155 + Math.ceil(connected.length / 2) * 90) : '0 0 1100 650', role: 'group', 'aria-label': 'Connections to ' + work.title, class: 'project-local-graph' });
    const lines = this.element('g'), marks = this.element('g');
    const add = (node, x, y, focus = false) => {
      const link = this.element('a', { href: node.href, tabindex: 0, 'aria-label': node.title });
      const group = this.element('g', { transform: 'translate(' + x + ' ' + y + ')', class: 'project-graph-node' + (focus ? ' is-focus' : ''), 'data-type': node.type });
      group.append(this.element('rect', { x: compact ? -75 : -100, y: -18, width: compact ? 150 : 200, height: 78, class: 'project-graph-hit' }));
      const shape = this.shape(node.type); shape.classList.add('project-graph-shape'); group.append(shape);
      const label = this.element('text', { y: 29, 'text-anchor': 'middle' });
      const words = node.title.split(' '), rows = [''];
      words.forEach(word => { if (rows.at(-1) && (rows.at(-1) + ' ' + word).length > (compact && !focus ? 16 : 25)) rows.push(word);
        else rows[rows.length - 1] += (rows.at(-1) ? ' ' : '') + word; });
      rows.forEach((row, i) => { const span = this.element('tspan', { x: 0, dy: i ? 22 : 0 }); span.textContent = row; label.append(span); });
      group.append(label); link.append(group); marks.append(link);
    };
    connected.forEach((node, i) => {
      const angle = -Math.PI / 2 + i / connected.length * Math.PI * 2;
      const x = compact ? (i % 2 ? 255 : 85) : 550 + Math.cos(angle) * 420;
      const y = compact ? 145 + Math.floor(i / 2) * 90 : 300 + Math.sin(angle) * 230;
      lines.append(this.element('line', { x1: compact ? 170 : 550, y1: compact ? 35 : 300, x2: x, y2: y })); add(node, x, y);
    });
    add({ title: work.title, type: 'work', href: contentHref(work) }, compact ? 170 : 550, compact ? 35 : 300, true);
    svg.append(lines, marks); return svg;
  }
};
