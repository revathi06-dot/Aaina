import { PlaceRecord } from '../../types/place';
import records from './navigation.json';
export const ALL_PLACES = records as unknown as PlaceRecord[];
export function getPlaceById(id: string): PlaceRecord | undefined { return ALL_PLACES.find(p => p.id === id); }
export function searchPlaces(query: string): PlaceRecord[] {
  const q=query.trim().toLowerCase();
  if (!q) return ALL_PLACES;
  return ALL_PLACES.filter(p => [p.name,p.hindiName,p.state,p.district,p.region,p.type,p.tier,p.zone].some(x => x?.toLowerCase().includes(q)));
}
export function getPlacesByCollection(collection: PlaceRecord['thematicCollection']): PlaceRecord[] { return ALL_PLACES.filter(p => p.thematicCollection === collection); }
