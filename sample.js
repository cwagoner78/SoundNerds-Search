// Fictional openings. Each location carries its own pay and remote eligibility.
function job(title, company, categories, type, day, place, pay = '') {
  return {title, company, categories, type, day, openings: [{place, pay}]};
}

const jobs = [
  job('Technical Sound Designer', 'Nightglass Games', 'game-audio sound-design', 'full-time', 24, 'Remote, United States', '$95,000 to $120,000 a year'),
  job('Front of House Engineer', 'Copperline Hall', 'live-sound', 'gig', 23, 'Austin, Texas', '$450 a show'),
  job('Dialogue Editor', 'Blue Finch Post', 'podcast-dialogue recording-mixing', 'part-time', 22, 'Remote, Canada', 'CAD 48 an hour'),
  {
    title: 'Re-recording Mixer', company: 'Maple Reel', categories: 'recording-mixing', type: 'gig', day: 21,
    openings: [
      {place: 'Remote, Seattle, Washington', pay: ''},
      {place: 'Boulder, Colorado', pay: '$45 an hour'},
    ],
  },
  job('Audio Programmer', 'Cinder Pier', 'game-audio', 'full-time', 20, 'Denver, Colorado', '$125,000 a year'),
  job('Podcast Producer', 'Lucky Spool', 'podcast-dialogue', 'part-time', 19, 'Remote, United States', '$42 an hour'),
  job('Live Broadcast Engineer', 'Ballpark Radio', 'live-sound broadcast', 'full-time', 18, 'Chicago, Illinois', '$78,000 a year'),
  job('Foley Artist', 'Slate Pond', 'sound-design', 'gig', 17, 'Portland, Oregon', '$550 a day'),
  job('Music Editor', 'Brass Moon', 'music recording-mixing', 'gig', 16, 'Remote, United Kingdom', '£320 a day'),
  job('Sound Effects Editor', 'Nightglass Games', 'game-audio sound-design', 'gig', 15, 'Dallas, Texas', '$55 an hour'),
  job('Studio Assistant', 'Wax Lantern', 'recording-mixing', 'part-time', 14, 'Memphis, Tennessee', '$24 an hour'),
  job('Radio Host', 'June Kite', 'broadcast', 'part-time', 13, 'Boston, Massachusetts', '$34 an hour'),
  job('Audio Director', 'Glass Current', 'game-audio', 'full-time', 12, 'Remote, Canada'),
  job('Production Sound Recordist', 'Compass Reel', 'recording-mixing', 'gig', 11, 'Atlanta, Georgia', '$560 a day'),
  job('Concert Audio Technician', 'Marble Star', 'live-sound', 'part-time', 10, 'Nashville, Tennessee'),
  job('Orchestral Arranger', 'Saffron Score', 'music', 'gig', 9, 'Remote, Ireland', '€380 a day'),
  job('Dialogue Designer', 'Prairie Spark', 'podcast-dialogue game-audio', 'full-time', 8, 'Vancouver, Canada'),
  job('Podcast Editor', 'Soft Return', 'podcast-dialogue', 'gig', 7, 'Remote, Australia'),
  job('Audio Producer', 'Sunday Current', 'broadcast', 'full-time', 6, 'Miami, Florida'),
  job('Piano Technician', 'Acorn Recital Hall', 'music', 'part-time', 5, 'Seattle, Washington'),
  job('Sound Designer', 'Bramble Arcade', 'sound-design game-audio', 'gig', 4, 'Remote, Japan'),
  job('Audiobook Engineer', 'Meadow Page', 'podcast-dialogue recording-mixing', 'full-time', 3, 'Austin, Texas'),
  job('Monitor Engineer', 'Stage Orchard', 'live-sound', 'gig', 2, 'London, United Kingdom'),
  job('Music Supervisor', 'Fern Picture House', 'music', 'full-time', 1, 'New York, New York'),
];

const listElement = document.querySelector('#list');
const template = document.querySelector('#job');
const dialog = document.querySelector('#details');

function showDetails(job) {
  dialog.querySelector('h2').textContent = job.title;
  dialog.querySelector('#company').textContent = job.company;
  dialog.querySelector('ul').replaceChildren(...job.openings.map(({place, pay}) => {
    const item = document.createElement('li');
    item.textContent = place + ' · ' + (pay || 'Pay not listed');
    return item;
  }));
  dialog.showModal();
}

for (const job of jobs) {
  const {title, company, categories, type, day, openings} = job;
  const row = template.content.firstElementChild.cloneNode(true);
  const locations = openings.map(({place, pay}) => ({
    text: [title, company, place, categories.replaceAll('-', ' '), type, type === 'gig' ? 'freelance' : ''].join(' ').toLowerCase(),
    remote: place.startsWith('Remote,') ? '1' : '0',
    pay: pay ? '1' : '0',
  }));
  Object.assign(row.dataset, {
    who: company.toLowerCase(),
    date: '2026-10-' + String(day).padStart(2, '0'),
    cats: categories,
    type,
    pay: openings.some(site => site.pay) ? '1' : '0',
    openings: JSON.stringify(locations),
  });
  const [where, when] = row.querySelectorAll('span');
  const grouped = openings.length > 1;
  row.querySelector('b').textContent = title;
  row.querySelector('em').textContent = grouped ? 'See pay by location' : openings[0].pay || 'Pay not listed';
  where.textContent = company + ' · ' + (grouped ? openings.map(site => site.place).join(' / ') : openings[0].place);
  when.textContent = type[0].toUpperCase() + type.slice(1) + ' · Oct ' + day;
  row.querySelector('a').addEventListener('click', event => {
    event.preventDefault();
    showDetails(job);
  });
  listElement.append(row);
}
