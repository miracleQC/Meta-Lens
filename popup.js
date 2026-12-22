const $ = selector => document.querySelector(selector);
const panel = $('#panel');
const tabs = [...document.querySelectorAll('nav button')];
let report;
let active = 0;

function add(parent, tag, text = '', className = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  parent.append(node);
  return node;
}

function row(key, value, note = '') {
  const item = add(panel, 'article');
  const label = add(item, 'div', key, 'label');
  if (note) add(label, 'small', note);
  if (value) item.append(value);
  else add(item, 'span', 'Brak treści', 'warn');
  return item;
}

function field(name, values, count = false) {
  if (!values.length) return row(name, 'Brak tagu');
  values.forEach((value, i) => row(
    values.length > 1 ? name + ' (' + (i + 1) + '/' + values.length + ')' : name,
    value, count ? Array.from(value).length + ' zn.' : ''
  ));
}

function render() {
  panel.replaceChildren();
  panel.scrollTop = 0;
  tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(active === i)));
  const {headings, titles, descriptions, robots, canonical, language, meta} = report;
  if (active === 0) {
    field('Title', titles, true);
    field('Meta description', descriptions, true);
    field('H1', headings.filter(h => h.level === 1).map(h => h.text));
    field('Canonical', canonical);
    field('Meta robots', robots);
    row('Język HTML', language || 'Nie podano');
    row('URL', report.url);
  } else if (active === 1) {
    const counts = add(panel, 'div', '', 'counts');
    for (let level = 1; level <= 6; level++) {
      const box = add(counts, 'span', 'H' + level);
      add(box, 'strong', headings.filter(h => h.level === level).length);
    }
    if (!headings.length) add(panel, 'p', 'Brak nagłówków H1–H6.');
    for (const {level, text} of headings) {
      row('H' + level, text).style.marginLeft = (level - 1) * 12 + 'px';
    }
  } else {
    if (!meta.length) add(panel, 'p', 'Brak tagów meta.');
    for (const {key, value} of meta) row(key || 'Meta bez nazwy', value);
  }
}

async function scan() {
  $('main').hidden = true;
  $('#status').textContent = '';
  $('#refresh').disabled = true;
  $('#site').title = '';
  $('#site').textContent = 'Odczytuję dane…';
  try {
    const [tab] = await chrome.tabs.query({active:true, currentWindow:true});
    const [frame] = await chrome.scripting.executeScript({
      target: {tabId:tab.id}, files:['scan.js']
    });
    report = frame.result;
    $('#site').textContent = $('#site').title = report.url;
    render();
    $('main').hidden = false;
  } catch {
    $('#site').textContent = 'Nie udało się odczytać strony.';
    $('#status').textContent = 'Otwórz zwykłą stronę HTTP lub HTTPS i kliknij ikonę ponownie. Przeglądarka ogranicza dostęp do kart wewnętrznych i sklepu rozszerzeń.';
  } finally {
    $('#refresh').disabled = false;
  }
}

tabs.forEach((tab, i) => tab.onclick = () => {
  active = i;
  render();
});
$('#refresh').onclick = scan;
$('#copy').onclick = async () => {
  const r = report;
  const lines = [
    r.url, ...r.titles.map(t => 'Title: ' + t),
    ...r.descriptions.map(d => 'Description: ' + d),
    'Canonical: ' + (r.canonical.join(', ') || '—'),
    'Lang: ' + (r.language || '—'), '', 'Nagłówki',
    ...r.headings.map(h => 'H' + h.level + ': ' + (h.text || '—')),
    '', 'Meta', ...r.meta.map(m => m.key + ': ' + m.value)
  ];
  try {
    await navigator.clipboard.writeText(lines.join('\n'));
    $('#status').textContent = 'Raport skopiowany.';
  } catch {
    $('#status').textContent = 'Schowek niedostępny. Pobierz raport jako JSON.';
  }
};
$('#download').onclick = () => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], {type:'application/json'}));
  link.download = 'seo-' + (new URL(report.url).hostname || 'page') + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 15000);
};
scan();
