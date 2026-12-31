import React, {useEffect, useState} from 'react';
import {PlaceRecord} from '../types/place';
import {MAX_KM, Station, nearestStation} from '../utils/nearest';
import weekly from '../data/weekly.json';

interface Alert {id: string; type: string; area: string; level: string; issuer: string; until: string}
interface Live {fetchedAt: string; stations: Station[] | null; alerts: Alert[] | null}
type Week = {date: string; places: Record<string, {aqi: number; station: string}>};

const band = (aqi: number) => aqi <= 50 ? 'Good' : aqi <= 100 ? 'Satisfactory' : aqi <= 200 ? 'Moderate' : aqi <= 300 ? 'Poor' : aqi <= 400 ? 'Very poor' : 'Severe';
const when = (iso: string) => new Date(iso).toLocaleString('en-IN', {day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata'}) + ' IST';
const day = (d: string) => new Date(d + 'T00:00:00+05:30').toLocaleDateString('en-IN', {day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata'});
const DAY = 86400000;

export function LivePanel({place}: {place: PlaceRecord}) {
  const [live, setLive] = useState<Live | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let current = true;
    const load = () => fetch('/api/live').then(r => r.ok ? r.json() : Promise.reject(new Error(String(r.status)))).then((d: Live) => {if (current) {setLive(d); setFailed(false);}}).catch(() => {if (current) setFailed(true);});
    load();
    const timer = window.setInterval(load, 15 * 60000);
    return () => {current = false; window.clearInterval(timer);};
  }, []);

  const now = Date.now();
  const state = place.state.replace(/\s*\(.*\)/, '');
  const fresh = live?.stations?.filter(s => now - Date.parse(s.at) < DAY);
  const station = fresh ? nearestStation(place.coordinates, fresh) : null;
  const alerts = live?.alerts?.filter(a => Date.parse(a.until) > now && (a.area.includes(state) || a.issuer.startsWith(state))) ?? [];
  const saved = (weekly.weeks as Week[]).filter(w => w.places[place.id]).at(-1);
  const history = (weekly.weeks as Week[]).filter(w => w.places[place.id]).slice(-8);

  return <section className="live-panel" aria-label={`Latest government readings for ${place.name}`}>
    <h2>Right now</h2>
    {!live && !failed && <p role="status">Loading the latest government readings…</p>}
    {!live && failed && <p role="status">The live feeds can't be reached at the moment. The research below is unaffected.</p>}
    {live && <div className="live-grid">
      <div>
        <h3>Air quality</h3>
        {!live.stations ? saved ? <><p className="live-value">{saved.places[place.id].aqi} <span>{band(saved.places[place.id].aqi)}</span></p><p>Last saved reading, {day(saved.date)}, from {saved.places[place.id].station}. The live CPCB feed isn't responding at the moment.</p></> : <p>The CPCB feed isn't responding at the moment.</p>
          : station ? <><p className="live-value">{station.aqi} <span>{band(station.aqi)}</span></p><p>Main pollutant: {station.pollutant}. Measured at {station.name}, about {station.km} km away, {when(station.at)}.</p></>
          : <p>No official station within {MAX_KM} km is reporting, so no reading is shown.</p>}
        <a href="https://airquality.cpcb.gov.in/AQI_India/" target="_blank" rel="noopener noreferrer">Central Pollution Control Board</a>
      </div>
      <div>
        <h3>Disaster alerts in {state}</h3>
        {!live.alerts ? <p>The NDMA feed isn't responding at the moment.</p>
          : alerts.length ? <ul>{alerts.slice(0, 5).map(a => <li key={a.id}><strong>{a.type === 'Pre Fire' ? 'Forest fire risk' : a.type}</strong> ({a.level}): {a.area}, until {when(a.until)}</li>)}{alerts.length > 5 && <li>and {alerts.length - 5} more</li>}</ul>
          : <p>None in force.</p>}
        <a href="https://sachet.ndma.gov.in/" target="_blank" rel="noopener noreferrer">National Disaster Management Authority</a>
      </div>
    </div>}
    {history.length > 0 && <div className="live-weeks"><h3>Week by week</h3><p>Air quality index on the day of each weekly check: {history.map(w => `${day(w.date)}: ${w.places[place.id].aqi}`).join(' · ')}</p></div>}
  </section>;
}
