// The last expression becomes the result of scripting.executeScript.
(() => {
  const all = selector => Array.from(document.querySelectorAll(selector));
  const clean = value => (value || '').trim().replace(/\s+/gu, ' ');
  const meta = all('head meta').map(el => ({
    key: clean(el.getAttribute('name') || el.getAttribute('property') ||
      el.getAttribute('http-equiv') || (el.hasAttribute('charset') ? 'charset' : '')),
    value: el.getAttribute('content') ?? el.getAttribute('charset') ?? ''
  }));
  const values = key => meta.filter(m => m.key.toLowerCase() === key).map(m => clean(m.value));
  const headings = all('h1,h2,h3,h4,h5,h6').map(el => ({
    level: Number(el.localName[1]),
    text: clean(el.textContent)
  }));
  const links = all('head link[rel~="canonical" i]').map(el =>
    el.getAttribute('href')?.trim() ? el.href : '');
  return {
    url: location.href,
    scannedAt: new Date().toISOString(),
    titles: all('head title').map(el => clean(el.textContent)),
    descriptions: values('description'),
    robots: values('robots'),
    canonical: links,
    language: document.documentElement.lang || '',
    headings,
    meta
  };
})();
