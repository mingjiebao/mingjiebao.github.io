(() => {
  const root = document.querySelector('.known-index');
  if (!root) return;
  const names = root.querySelector('.known-names');
  const details = root.querySelector('.known-details');
  const compact = matchMedia('(max-width:680px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const prefix = '#about/those-i-know/';
  const ids = new Set();
  const entries = aboutContent.thoseIKnow.filter(item => {
    if (typeof item.id !== 'string' || !item.id.trim() || typeof item.name !== 'string' || !item.name.trim() || ids.has(item.id)) return false;
    ids.add(item.id);
    return true;
  });
  if (!entries.length) {
    root.closest('.about-section').remove();
    return;
  }

  function text(tag, value, className = '') {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = value;
    return node;
  }

  function validLink(link) {
    return link.label?.trim() && (safeUrl(link.url) || /^mailto:\S+$/i.test(link.url || ''));
  }

  function entryLink(label, url) {
    const external = new URL(url, location.href).origin !== location.origin;
    return aboutLink(label, url, external);
  }

  function linksMarkup(links) {
    const valid = links.filter(validLink);
    return valid.length ? '<ul class="known-links">' + valid.map(link =>
      '<li>' + entryLink(link.label, link.url) + '</li>').join('') + '</ul>' : '';
  }

  const navigation = document.createElement('nav');
  navigation.className = 'known-navigation';
  navigation.setAttribute('aria-label', 'Directory navigation');
  const position = text('a', '', 'known-position');
  const previous = text('button', 'prev');
  const next = text('button', 'next');
  previous.type = next.type = 'button';
  previous.setAttribute('aria-label', 'Previous entry');
  next.setAttribute('aria-label', 'Next entry');
  navigation.append(position, previous, next);

  let selected = compact.matches ? null : 0;
  const rows = entries.map((entry, index) => {
    const item = document.createElement('div');
    item.className = 'known-item';
    const button = text('button', entry.name, 'known-choice');
    button.type = 'button';
    button.id = 'known-choice-' + index;
    button.setAttribute('aria-controls', 'known-panel-' + index);
    const panel = document.createElement('div');
    panel.className = 'known-panel';
    panel.id = 'known-panel-' + index;
    panel.setAttribute('aria-labelledby', button.id);
    const image = typeof entry.image === 'string' ? { src: entry.image } : entry.image;
    if (image) panel.insertAdjacentHTML('beforeend', mediaImage({ ...image, alt: image.alt ?? entry.name }));
    panel.append(text('h3', entry.name));
    if (entry.since?.trim()) {
      const since = text('p', 'known since ', 'known-since');
      const date = text('time', entry.since);
      date.dateTime = entry.since;
      since.append(date);
      panel.append(since);
    }
    if (entry.nativeName?.trim()) panel.append(text('p', entry.nativeName, 'known-native'));
    const relations = (entry.relations || []).filter(value => typeof value === 'string' && value.trim());
    if (relations.length) panel.append(text('p', relations.join(' · '), 'known-relations'));
    const note = Array.isArray(entry.note) ? entry.note : entry.note?.trim() ? [entry.note] : [];
    if (note.length) {
      const paragraph = document.createElement('p');
      paragraph.className = 'known-note';
      paragraph.innerHTML = note.map(part => typeof part === 'string' ? escapeText(part) :
        validLink(part) ? entryLink(part.label, part.url) : escapeText(part.label)).join('');
      panel.append(paragraph);
    }
    panel.insertAdjacentHTML('beforeend', linksMarkup(entry.links || []));
    const works = (entry.relatedWorks || []).map(work => {
      const item = typeof work === 'string' ? { slug: work } : work;
      const record = contentBySlug.get(item.slug);
      const label = item.label || record?.title || item.slug;
      if (!label) return '';
      return '<li>' + (record?.kind === 'project' ? aboutLink(label, contentHref(record)) : escapeText(label)) + '</li>';
    }).filter(Boolean);
    if (works.length) panel.insertAdjacentHTML('beforeend', '<ul class="known-links known-related">' + works.join('') + '</ul>');
    const audioSource = safeUrl(entry.audio?.src);
    if (audioSource) {
      const audio = document.createElement('audio');
      audio.controls = true;
      audio.preload = 'none';
      audio.src = audioSource;
      audio.className = 'known-audio';
      audio.setAttribute('aria-label', entry.audio.label || entry.name + ' audio');
      panel.append(audio);
      if (entry.audio.caption?.trim()) panel.append(text('p', entry.audio.caption, 'known-media-note'));
    }
    const webButtons = (entry.webButtons || []).filter(button =>
      button.label?.trim() && safeUrl(button.url) && safeUrl(typeof button.image === 'string' ? button.image : button.image?.src));
    if (webButtons.length) {
      const strip = document.createElement('div');
      strip.className = 'known-web-buttons';
      for (const webButton of webButtons) {
        const link = document.createElement('a');
        link.href = webButton.url;
        if (new URL(webButton.url, location.href).origin !== location.origin) {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
        const image = typeof webButton.image === 'string' ? { src: webButton.image } : webButton.image;
        link.innerHTML = mediaImage({ ...image, alt: webButton.label, width: 88, height: 31 });
        strip.append(link);
      }
      panel.append(strip);
    }
    if (image) {
      const copy = document.createElement('div');
      copy.className = 'known-copy';
      const portrait = panel.querySelector(':scope > img');
      [...panel.childNodes].filter(node => node !== portrait).forEach(node => copy.append(node));
      panel.append(copy);
      panel.classList.add('has-image');
    }
    item.append(button);
    names.append(item);
    details.append(panel);
    button.addEventListener('click', () => {
      select(compact.matches && selected === index ? null : index);
    });
    button.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowDown') target = (index + 1) % rows.length;
      if (event.key === 'ArrowUp') target = (index - 1 + rows.length) % rows.length;
      if (event.key === 'Home') target = 0;
      if (event.key === 'End') target = rows.length - 1;
      if (target === undefined) return;
      event.preventDefault();
      select(target);
      rows[target].button.focus({ preventScroll: true });
    });
    return { item, button, panel };
  });

  function select(index) {
    selected = index;
    update();
    const destination = index === null ? '#about' : prefix + encodeURIComponent(entries[index].id);
    if (location.hash !== destination) history.pushState(null, '', destination);
  }

  function update() {
    rows.forEach((row, index) => {
      const active = index === selected;
      row.panel.classList.toggle('is-active', active);
      row.panel.inert = !active;
      if (!active) row.panel.querySelectorAll('audio,video').forEach(media => media.pause());
      row.button.tabIndex = compact.matches || active ? 0 : -1;
      if (compact.matches) {
        row.button.setAttribute('aria-expanded', String(active));
        row.button.removeAttribute('aria-selected');
      } else {
        row.button.setAttribute('aria-selected', String(active));
        row.button.removeAttribute('aria-expanded');
      }
    });
    navigation.hidden = selected === null;
    if (selected !== null) {
      position.textContent = String(selected + 1).padStart(2, '0') + ' / ' + String(rows.length).padStart(2, '0');
      position.href = prefix + encodeURIComponent(entries[selected].id);
      position.setAttribute('aria-label', 'Direct link to ' + entries[selected].name);
      previous.disabled = selected === 0;
      next.disabled = selected === rows.length - 1;
      const parent = compact.matches ? rows[selected].panel : details;
      if (navigation.parentElement !== parent) parent.append(navigation);
    }
  }

  function step(delta, control) {
    select(selected + delta);
    (control.disabled ? rows[selected].button : control).focus({ preventScroll: true });
  }
  previous.addEventListener('click', () => step(-1, previous));
  next.addEventListener('click', () => step(1, next));

  function restoreHash() {
    if (location.hash === '#about') {
      selected = compact.matches ? null : 0;
      update();
      return;
    }
    if (!location.hash.startsWith(prefix)) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(prefix.length)); } catch { return; }
    const index = entries.findIndex(entry => entry.id === id);
    if (index !== -1) {
      selected = index;
      update();
    }
  }

  function layout() {
    if (compact.matches) {
      names.removeAttribute('role');
      names.removeAttribute('aria-orientation');
      names.removeAttribute('aria-label');
    } else {
      names.setAttribute('role', 'tablist');
      names.setAttribute('aria-orientation', 'vertical');
      names.setAttribute('aria-label', 'those i know');
      selected ??= 0;
    }
    rows.forEach(row => {
      (compact.matches ? row.item : details).append(row.panel);
      row.button.setAttribute('role', compact.matches ? 'button' : 'tab');
      row.panel.setAttribute('role', compact.matches ? 'region' : 'tabpanel');
      row.panel.tabIndex = compact.matches ? -1 : 0;
    });
    update();
  }

  function syncMotion() {
    root.classList.toggle('known-reduced-motion', reduced.matches);
  }
  compact.addEventListener('change', layout);
  reduced.addEventListener('change', syncMotion);
  window.addEventListener('hashchange', restoreHash);
  syncMotion();
  layout();
  restoreHash();
})();
