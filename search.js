const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const list = $('#list');
if (list) {
  const rows = $$('#list li');
  const q = $('#q'), cat = $('#cat'), type = $('#type'), sort = $('#sort');
  const remote = $('#remote'), pay = $('#pay'), more = $('#more');
  const STEP = 20;
  let all = false;

  const newest = (a, b) => b.dataset.date.localeCompare(a.dataset.date);
  const order = {
    pay: (a, b) => b.dataset.pay - a.dataset.pay || newest(a, b),
    new: newest,
    az: (a, b) => a.dataset.who.localeCompare(b.dataset.who),
  };

  // A remote office and a different office with pay disclosed are not a paid remote match.
  const openings = new Map(rows.map(row => [row, row.dataset.openings
    ? JSON.parse(row.dataset.openings) : [row.dataset]]));
  const matches = (row, words) =>
    (!type.value || row.dataset.type === type.value)
    && (!cat.value || row.dataset.cats.split(' ').includes(cat.value))
    && openings.get(row).some(job =>
      words.every(word => job.text.includes(word))
      && (!remote.checked || job.remote === '1')
      && (!pay.checked || job.pay === '1'));

  const draw = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    rows.sort(order[sort.value]);
    list.append(...rows);
    for (const row of rows) {
      const ok = matches(row, words);
      count += ok;
      row.hidden = !ok || (!all && count > STEP);
    }
    $('#count').textContent = count === 1 ? '1 open job' : `${count} open jobs`;
    $('#none').hidden = count > 0;
    more.hidden = all || count <= STEP;
    more.textContent = `Show all ${count}`;
  };

  const restart = () => { all = false; draw(); };
  q.addEventListener('input', restart);
  for (const control of [cat, type, sort, remote, pay]) control.addEventListener('change', restart);
  more.addEventListener('click', () => {
    all = true;
    draw();
    rows.filter(row => !row.hidden)[STEP]?.querySelector('a')?.focus();
  });
  $('#clear').addEventListener('click', () => {
    q.value = cat.value = type.value = '';
    remote.checked = pay.checked = false;
    restart();
    q.focus();
  });
  draw();
}
