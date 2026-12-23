const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {test} = require('node:test');
const {runInNewContext} = require('node:vm');

const script = readFileSync(join(__dirname, '../search.js'), 'utf8');
const control = () => ({
  value: '', hidden: false, checked: false,
  addEventListener(event, handler) { this[event] = handler; },
});

function jobPage(rows) {
  const ids = 'q cat type sort remote pay more clear list count none'.split(' ');
  const elements = Object.fromEntries(ids.map(id => [id, control()]));
  const {q, sort, list} = elements;
  q.focus = () => { elements.focus = 'search'; };
  sort.value = 'az';
  list.append = (...ordered) => { list.rows = ordered; };
  const document = {
    querySelector: selector => elements[selector.slice(1)],
    querySelectorAll: selector => selector === '#list li' ? rows : [],
  };
  runInNewContext(script, {document});
  return elements;
}

test('Show all focuses the first newly visible match and clearing restores search focus', () => {
  let focus;
  const page = jobPage(Array.from({length: 60}, (_, i) => ({
    dataset: {text: i % 2 ? 'audio' : 'other', who: String(100 + i)},
    querySelector: tag => tag === 'a' && {focus() { focus = i; }},
  })).reverse());
  const {q, more, clear, none, list} = page;
  q.value = 'audio';
  q.input();
  const visible = () => list.rows.filter(row => !row.hidden).length;
  assert.equal(visible(), 20);
  more.click();
  assert.equal(visible(), 30);
  assert.equal(focus, 41);
  assert.equal(more.hidden, true);
  q.value = 'missing';
  q.input();
  assert.equal(none.hidden, false);
  clear.click();
  assert.equal(page.focus, 'search');
  assert.equal(visible(), 20);
  assert.equal(none.hidden, true);
});

test('text, remote and pay filters must all match one regional opening', () => {
  const openings = JSON.stringify([
    {text: 'mixer seattle', remote: '1', pay: '0'},
    {text: 'mixer boulder', remote: '0', pay: '1'},
  ]);
  const row = {dataset: {type: 'gig', cats: 'live-sound', openings}};
  const {q, remote, pay, cat, type} = jobPage([row]);
  type.value = 'gig';
  cat.value = 'live-sound';
  for (const [words, anywhere, paid, visible] of [
    ['seattle', true, false, true], ['boulder', false, true, true],
    ['  SEATTLE  MiXeR  ', true, false, true], ['boulder mixer', false, true, true],
    ['mixer', true, true, false], ['boulder', true, false, false],
    ['seattle', false, true, false], ['seattle boulder', false, false, false],
  ]) {
    q.value = words;
    remote.checked = anywhere;
    pay.checked = paid;
    q.input();
    assert.equal(!row.hidden, visible);
  }
  cat.value = 'music';
  q.value = 'mixer';
  cat.change();
  assert.equal(row.hidden, true);
});

test('exactly 20 matches fit, the 21st takes focus in the current sort order', () => {
  let focused;
  const {list, q, sort, count, more} = jobPage(Array.from({length: 22}, (_, i) => ({
    dataset: {
      who: String(100 + i), text: i === 0 ? 'other' : i === 21 ? 'audio' : 'audio edit',
      date: i ? '2026-01-' + String(i).padStart(2, '0') : '2026-02-01',
    },
    querySelector: tag => tag === 'a' && {focus() { focused = i; }},
  })));
  const visible = () => list.rows.filter(row => !row.hidden).length;
  q.value = 'audio edit';
  q.input();
  assert.equal(count.textContent, '20 open jobs');
  assert.equal(visible(), 20);
  assert.equal(more.hidden, true);
  q.value = 'audio';
  q.input();
  assert.equal(more.textContent, 'Show all 21');
  for (const [order, target] of [['az', 21], ['new', 1]]) {
    sort.value = order;
    sort.change();
    assert.equal(visible(), 20);
    assert.equal(more.hidden, false);
    more.click();
    assert.equal(visible(), 21);
    assert.equal(more.hidden, true);
    assert.equal(focused, target);
  }
});

test('a single location can satisfy both filters, and job type still applies', () => {
  const row = {dataset: {text: 'editor', remote: '1', pay: '1', type: 'gig'}};
  const {type, remote, pay, count} = jobPage([row]);
  remote.checked = pay.checked = true;
  type.value = 'full-time';
  type.change();
  assert.equal(count.textContent, '0 open jobs');
  type.value = 'gig';
  type.change();
  assert.equal(count.textContent, '1 open job');
});

test('pay listed first sorts by posting date inside each group', () => {
  const rows = [
    {dataset: {text: 'A', pay: '0', date: '2026-10-24', who: 'a'}},
    {dataset: {text: 'B', pay: '1', date: '2026-10-22', who: 'b'}},
    {dataset: {text: 'C', pay: '1', date: '2026-10-23', who: 'c'}},
  ];
  const {sort, list} = jobPage(rows);
  sort.value = 'pay';
  sort.change();
  assert.equal(list.rows.map(row => row.dataset.text).join(''), 'CBA');
  sort.value = 'new';
  sort.change();
  assert.equal(list.rows.map(row => row.dataset.text).join(''), 'ACB');
});

test('all 256 two-location searches agree with filtering the openings separately', () => {
  // Each bit pair is one location. Bit 0 means remote, bit 1 means pay listed.
  const flags = [0, 1, 2, 3];
  const site = (city, bits) => ({
    text: 'mixer ' + city, remote: String(bits & 1), pay: String(bits >> 1),
  });
  let cases = 0;
  for (const west of flags) {
    for (const east of flags) {
      const openings = [site('seattle', west), site('boulder', east)];
      const row = {dataset: {openings: JSON.stringify(openings)}};
      const {q, remote, pay} = jobPage([row]);
      const queries = [
        ['mixer', [west, east]], ['seattle', [west]],
        ['boulder', [east]], ['seattle boulder', []],
      ];
      for (const [query, eligible] of queries) {
        for (const required of flags) {
          q.value = query;
          remote.checked = Boolean(required & 1);
          pay.checked = Boolean(required & 2);
          q.input();
          const expected = eligible.some(bits => (bits & required) === required);
          assert.equal(!row.hidden, expected, JSON.stringify({query, west, east, required}));
          cases++;
        }
      }
    }
  }
  assert.equal(cases, 256);
});
