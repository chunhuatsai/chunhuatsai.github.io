(() => {
  // One recorded visit per document. Article-list lookups never record visits.
  const endpoint = 'https://busuanzi.9420.ltd/api';
  const siteOrigin = 'https://www.cht77.com';
  const identityKey = 'cht77-counter-identity';
  const unavailable = element => {
    element.textContent = '—';
    element.title = 'View count temporarily unavailable';
  };
  const display = (element, count) => {
    if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid count');
    element.textContent = count.toLocaleString('en-US');
  };
  async function request(path, record = false) {
    const headers = { 'x-bsz-referer': siteOrigin + path };
    if (record) {
      try {
        const identity = localStorage.getItem(identityKey);
        if (identity) headers.Authorization = `Bearer ${identity}`;
      } catch (_) { /* Counting still works when browser storage is blocked. */ }
    }
    const response = await fetch(endpoint, {
      method: record ? 'POST' : 'GET',
      headers,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) throw new Error('Counter unavailable');
    const payload = await response.json();
    if (payload.success !== true || !payload.data) throw new Error('Invalid response');
    if (record) {
      const identity = response.headers.get('Set-Bsz-Identity');
      if (identity) {
        try { localStorage.setItem(identityKey, identity); } catch (_) { /* Optional. */ }
      }
    }
    return payload.data;
  }
  const targets = [...document.querySelectorAll('[data-view-count]')];
  const groups = new Map();
  targets.forEach(target => {
    const path = new URL(target.dataset.viewCount, siteOrigin).pathname;
    if (!groups.has(path)) groups.set(path, []);
    groups.get(path).push(target.querySelector('[data-count-value]'));
  });
  function showPage(path, data) {
    for (const value of groups.get(path) || []) display(value, data.page_pv);
  }
  async function run() {
    const path = location.pathname;
    try {
      const data = await request(path, true);
      document.querySelectorAll('[data-site-views]').forEach(el => display(el, data.site_pv));
      document.querySelectorAll('[data-site-visitors]').forEach(el => display(el, data.site_uv));
      showPage(path, data);
    } catch (_) {
      document.querySelectorAll('[data-site-views], [data-site-visitors]').forEach(unavailable);
      (groups.get(path) || []).forEach(unavailable);
    }
    const pending = [...groups.keys()].filter(target => target !== path);
    // Limit read-only lookups to three in flight as the article archive grows.
    await Promise.all(Array.from({ length: Math.min(3, pending.length) }, async () => {
      while (pending.length) {
        const target = pending.shift();
        try { showPage(target, await request(target)); }
        catch (_) { groups.get(target).forEach(unavailable); }
      }
    }));
  }
  run();
})();
