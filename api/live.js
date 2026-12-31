import {readStations, readAlerts} from './_feeds.js';

// One shared answer for every place, cached for 15 minutes, so the government servers are asked rarely.
// If a feed is down its value is null and the page says so.
export default async function handler(req, res) {
  const [stations, alerts] = await Promise.allSettled([readStations(), readAlerts()]);
  for (const r of [stations, alerts]) if (r.status === 'rejected') console.error('feed failed:', r.reason?.message);
  const ok = stations.status === 'fulfilled' && alerts.status === 'fulfilled';
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', ok ? 'public, s-maxage=900, stale-while-revalidate=900' : 'public, s-maxage=60');
  res.statusCode = 200;
  res.end(JSON.stringify({fetchedAt: new Date().toISOString(), stations: stations.value ?? null, alerts: alerts.value ?? null}));
}
