// Farther than this, a station says little about the place, so none is shown.
export const MAX_KM = 50;
export function nearestStation(place, stations) {
  const rad = Math.PI / 180;
  const km = s => 12742 * Math.asin(Math.sqrt(Math.sin((s.lat - place.lat) * rad / 2) ** 2 + Math.cos(place.lat * rad) * Math.cos(s.lat * rad) * Math.sin((s.lng - place.lng) * rad / 2) ** 2));
  const best = stations.map(s => ({...s, km: Math.round(km(s))})).sort((a, b) => a.km - b.km)[0];
  return best && best.km <= MAX_KM ? best : null;
}
