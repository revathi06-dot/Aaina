import { PlaceRecord, TensionAspect, StrategicOpportunity, KeyFactMetric } from '../types/place';
export type DimensionKey = 'thePlace' | 'whatIsChanging' | 'people' | 'economy' | 'builtEnvironment' | 'environment' | 'cultureAndTourism' | 'governmentAndDevelopment';
// Do not invent place-specific evidence, authorities, dates, outcomes or causal links.
// Existing records remain research candidates until linked to claim-level evidence.
export function getTensionAspects(place: PlaceRecord): TensionAspect[] {
  return place.definingTension?.aspects || [];
}
export function getOpportunityAspects(place: PlaceRecord): StrategicOpportunity[] {
  return place.strategicOpportunities || [];
}
export function getDimensionLongForm(place: PlaceRecord, dimensionKey: DimensionKey): { paragraphs: string[]; readTimeMinutes: number } {
  const section = place.sections[dimensionKey];
  const content = section?.longFormNarrative || section?.narrative || '';
  const paragraphs = content.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
  const totalWords = content.trim().split(/\s+/).filter(Boolean).length;
  return { paragraphs, readTimeMinutes: Math.max(1, Math.ceil(totalWords / 180)) };
}
export function getEnrichedMetrics(place: PlaceRecord, dimensionKey: DimensionKey): KeyFactMetric[] {
  return (place.sections[dimensionKey]?.keyFacts || []).map(metric => ({
    ...metric,
    // Preserve actual supplied metadata. Missing metadata is not an official baseline.
    year: metric.year,
    sourceOrg: metric.sourceOrg,
    isLatestOfficial: false,
  }));
}
