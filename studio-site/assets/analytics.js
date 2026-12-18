/* Lightweight GA4, production only. No answers, search terms, form values or identities. */
(() => {
  const id = 'G-3XCGV1WJ3W';
  if (location.protocol !== 'https:' || location.hostname !== 'mingjiebao.github.io') return;
  try { if (localStorage.getItem('personal-system-analytics-disabled') === 'true') return; } catch { /* storage may be unavailable */ }
  if (navigator.globalPrivacyControl === true) return;
  window.dataLayer = window.dataLayer || [];
  const gtag = (...args) => window.dataLayer.push(args);
  gtag('js', new Date());
  gtag('config', id, { send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false });
  const script = document.createElement('script');
  script.async = true; script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.append(script);
  let previous = '', queued = false;
  function page() {
    let hash = location.hash.split('?')[0].slice(1);
    hash = hash.replace(/^thoughts(?=\/|$)/, 'constellation');
    if (!hash) hash = 'home';
    const project = /^project-([a-z0-9-]+)$/.exec(hash);
    const article = /^article-([a-z0-9-]+)$/.exec(hash);
    const node = /^constellation\/node\/([a-z0-9-]+)$/.exec(hash);
    let path;
    if (project && typeof projects !== 'undefined' && projects[project[1]]) path = '/works/' + project[1];
    else if (node && window.thoughtGraphRegistry?.nodes.some(n => n.id === node[1])) path = '/constellation/node/' + node[1];
    else if (article && ['my-vision','he-she-they-ze'].includes(article[1])) path = '/constellation/node/' + article[1];
    else if (hash === 'vision') path = '/constellation/node/my-vision';
    else if (/^(writing|constellation)(\/|$)/.test(hash)) path = '/constellation';
    else if (/^works(\/|$)/.test(hash)) path = '/works';
    else if (/^about(\/|$)/.test(hash)) path = '/about';
    else path = '/home';
    if (path === previous) return;
    const referrer = previous ? location.origin + previous : (() => { try { return document.referrer ? new URL(document.referrer).origin : ''; } catch { return ''; } })();
    previous = path;
    gtag('event', 'page_view', { page_location:location.origin + path, page_path:path, page_title:document.title, page_referrer:referrer });
  }
  function schedule() { if (queued) return; queued = true; queueMicrotask(() => { queued = false; page(); }); }
  document.addEventListener('studio-route', schedule);
  window.addEventListener('hashchange', schedule);
  window.addEventListener('popstate', schedule);
  for (const method of ['pushState','replaceState']) {
    const original = history[method];
    history[method] = function (...args) { const result = original.apply(this,args); schedule(); return result; };
  }
  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href]'); if (!anchor) return;
    let url; try { url = new URL(anchor.href); } catch { return; }
    if (!['http:','https:'].includes(url.protocol)) return;
    if (/\.pdf$/i.test(url.pathname)) gtag('event','document_click',{link_domain:url.hostname,document_type:/cv/i.test(url.pathname)?'cv':'pdf'});
    else if (['arxiv.org','doi.org','zenodo.org'].includes(url.hostname)) gtag('event','paper_click',{link_domain:url.hostname});
    else if (url.origin !== location.origin) gtag('event','outbound_link',{link_domain:url.hostname});
  });
  schedule();
})();
