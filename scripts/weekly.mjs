// Weekly refresh: saves each place's air quality reading, checks source links, lists claims due for review.
// It never changes a claim or a root cause. Run: node scripts/weekly.mjs
import fs from 'node:fs';
import {readStations} from '../api/_feeds.js';
import {nearestStation} from '../src/utils/nearest.js';

const read = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8'));
const write = (f, s) => fs.writeFileSync(new URL(f, import.meta.url), s);
const today = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
const navigation = Object.values(read('../src/data/places/navigation.json'));
const records = read('../src/data/evidence/records.json');
const REVIEW_DAYS = 90;
const SITE_FEED = 'https://aaina-gilt.vercel.app/api/live';

// CPCB does not answer GitHub's servers, so use the site's own feed, which runs in Mumbai, and go direct as a backup.
async function stationsNow() {
  try {
    const r = await fetch(SITE_FEED, {signal: AbortSignal.timeout(20000)});
    const stations = r.ok ? (await r.json()).stations : null;
    if (stations?.length) return stations;
    console.log('Site feed gave no stations, trying CPCB directly.');
  } catch (e) { console.log('Site feed failed, trying CPCB directly:', e.message); }
  return readStations();
}

let airNote;
try {
  const stations = (await stationsNow()).filter(s => Date.now() - Date.parse(s.at) < 86400000);
  const places = {};
  for (const p of navigation) {
    const s = nearestStation(p.coordinates, stations);
    if (s) places[p.id] = {aqi: s.aqi, station: s.name};
  }
  if (!Object.keys(places).length) throw new Error('no recent readings');
  const weekly = read('../src/data/weekly.json');
  weekly.weeks = [...weekly.weeks.filter(w => w.date !== today), {date: today, places}].slice(-26);
  write('../src/data/weekly.json', JSON.stringify(weekly, null, 1) + '\n');
  airNote = `Saved readings for ${Object.keys(places).length} of ${navigation.length} places.`;
} catch (e) {
  airNote = `Air quality could not be read (${e.message}). Earlier weeks are unchanged.`;
}

const urls = [...new Set(Object.values(records).flatMap(r => r.sources.map(s => s.url)))];
const gone = [], unclear = [];
const queue = [...urls];
await Promise.all(Array.from({length: 40}, async () => {
  while (queue.length) {
    const url = queue.shift();
    try {
      const r = await fetch(url, {signal: AbortSignal.timeout(15000), headers: {'user-agent': 'Mozilla/5.0 (compatible; link-check)'}});
      await r.body?.cancel();
      if (r.status === 404 || r.status === 410) gone.push(`${r.status} ${url}`);
      else if (!r.ok) unclear.push(`${r.status} ${url}`);
    } catch (e) { unclear.push(`${e.name} ${url}`); }
  }
}));
const due = Object.entries(records).flatMap(([id, r]) => {
  const n = r.claims.filter(c => c.decision !== 'omit' && (Date.now() - Date.parse(c.checkedAt)) / 86400000 > REVIEW_DAYS).length;
  return n ? [`${id}: ${n}`] : [];
});
const list = a => a.length ? a.sort().map(x => `- ${x}`).join('\n') : '- None';
write('../docs/weekly-check.md', `# Weekly check, ${today}

${airNote}

## Source links that are gone

${list(gone)}

## Links that could not be confirmed

Many sites block automated checks, so open these before treating them as broken.

${list(unclear)}

## Claims last checked more than ${REVIEW_DAYS} days ago, by place

${list(due)}
`);
console.log(airNote, `| gone ${gone.length}, unconfirmed ${unclear.length} of ${urls.length} links | places due for review ${due.length}`);
