// Reads two public government feeds. No API key is needed.
// CPCB: hourly air quality from every monitoring station. NDMA Sachet: disaster alerts in force.
export const CPCB_URL = 'https://airquality.cpcb.gov.in/caaqms/rss_feed';
export const NDMA_URL = 'https://sachet.ndma.gov.in/cap_public_website/FetchAllAlertDetails';

const get = async url => {
  const r = await fetch(url, {signal: AbortSignal.timeout(4000), headers: {'user-agent': 'Mozilla/5.0 (compatible; atlas-feed-reader)'}});
  if (!r.ok) throw new Error(`${r.status} from ${new URL(url).host}`);
  return r;
};
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? '';
const plain = s => s.replaceAll('&amp;', '&').replaceAll('&apos;', "'").replaceAll('&quot;', '"');

// "31-12-2026 10:00:00" is Indian time.
const cpcbTime = s => {
  const m = s.match(/^(\d\d)-(\d\d)-(\d{4}) (\d\d:\d\d:\d\d)$/);
  return m ? new Date(`${m[3]}-${m[2]}-${m[1]}T${m[4]}+05:30`).toISOString() : null;
};
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
// "Thu Dec 31 11:31:00 IST 2026"
const ndmaTime = s => {
  const m = String(s).match(/^\w{3} (\w{3}) (\d\d) (\d\d:\d\d:\d\d) IST (\d{4})$/);
  return m ? new Date(`${m[4]}-${String(MONTHS.indexOf(m[1]) + 1).padStart(2, '0')}-${m[2]}T${m[3]}+05:30`).toISOString() : null;
};

export function parseStations(xml) {
  return [...xml.matchAll(/<Station ([^>]*)>([\s\S]*?)<\/Station>/g)].map(([, tag, body]) => {
    const index = body.match(/<Air_Quality_Index ([^>]*)\/?>/)?.[1] ?? '';
    return {name: plain(attr(tag, 'id')), lat: Number(attr(tag, 'latitude')), lng: Number(attr(tag, 'longitude')), at: cpcbTime(attr(tag, 'lastupdate')), aqi: Number.parseInt(attr(index, 'Value'), 10), pollutant: attr(index, 'Predominant_Parameter')};
  }).filter(s => s.at && s.aqi > 0 && s.lat && s.lng);
}
export function parseAlerts(list) {
  return list.map(a => ({id: String(a.identifier), type: String(a.disaster_type), area: String(a.area_description), level: String(a.severity_color).toLowerCase(), issuer: String(a.alert_source), until: ndmaTime(a.effective_end_time)})).filter(a => a.until);
}
export const readStations = async () => {
  const stations = parseStations(await (await get(CPCB_URL)).text());
  if (!stations.length) throw new Error('CPCB returned no readings');
  return stations;
};
export const readAlerts = async () => parseAlerts(await (await get(NDMA_URL)).json());
