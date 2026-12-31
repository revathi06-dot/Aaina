export interface Station {name: string; lat: number; lng: number; at: string; aqi: number; pollutant: string}
export const MAX_KM: number;
export function nearestStation(place: {lat: number; lng: number}, stations: Station[]): (Station & {km: number}) | null;
