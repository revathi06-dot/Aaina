export type SettlementType = 'metropolis' | 'large_city' | 'hill_town' | 'heritage_town' | 'village' | 'island_settlement';
export type SettlementTier = 'Tier 1' | 'Tier 2' | 'Tier 3' | 'Village';
export type GeographicZone = 'North' | 'South' | 'East' | 'West' | 'Central' | 'North-East';

export interface KeyStat {
  label: string;
  value: string;
  subtext?: string;
  year?: string;
  context: string;
  source: string;
}

export interface AainaInsight {
  title: string;
  observation: string;
  implication: string;
  confidence: 'High' | 'Moderate' | 'Emerging';
}

export interface MapPoint {
  title: string;
  category: 'infrastructure' | 'ecology' | 'economy' | 'heritage';
  lat: number;
  lng: number;
  description: string;
}

export type ThematicAspect = 'environmental' | 'economical' | 'infrastructural' | 'cultural';

export interface KeyFactMetric {
  label: string;
  value: string;
  unit?: string;
  year?: string;
  sourceOrg?: string;
  publicationDate?: string;
  isLatestOfficial?: boolean;
  note?: string;
}

export interface PlaceSection {
  id: string;
  number: string;
  title: string;
  headline: string;
  narrative: string;
  longFormNarrative?: string; // Extended deep-dive text allowing 15-20 minutes of immersive reading
  keyFacts?: KeyFactMetric[];
  insight?: AainaInsight;
  dataGaps?: string;
  sourceReference?: string;
}

export interface TensionAspect {
  aspect: ThematicAspect;
  aspectLabel: string; // e.g. "Environmental & Hydrological", "Economic & Fiscal", "Infrastructural & Transit", "Cultural & Heritage"
  coreContradiction: string;
  empiricalEvidence: string;
  officialCitation?: string;
  rootCauses: string[];
  stakeholdersAffected: string[];
  unresolvedQuestions: string[];
}

export interface PlaceTension {
  coreTension: string;
  evidence: string;
  rootCauses: string[];
  stakeholdersAffected: string[];
  unresolvedQuestions: string[];
  opportunities?: string[];
  aspects?: TensionAspect[];
}

export interface StrategicOpportunity {
  title: string;
  aspect?: ThematicAspect; // 'environmental' | 'economical' | 'infrastructural' | 'cultural'
  intervention: string;
  rationale: string;
  whyBuildHere?: string; // High-conviction thesis on why this opportunity exists and can be built here
  mechanism?: string;
  economicMultiplier?: string;
  feasibility: 'Immediate' | 'Short-term' | 'Medium-term' | 'Transformational';
  leadStakeholders?: string | string[];
  statutoryPartners?: string;
}

export interface PlaceRecord {
  id: string;
  name: string;
  hindiName: string;
  state: string;
  district: string;
  region: string;
  type: SettlementType;
  tier: SettlementTier;
  zone: GeographicZone;
  coordinates: {
    lat: number;
    lng: number;
    zoom?: number;
  };
  editorialTagline: string;
  heroHeadline: string;
  overviewSummary: string;
  curiosityPrompt: string; // "Why explore this place?"
  themes: string[];
  thematicCollection: 'cities_in_motion' | 'living_with_landscape' | 'places_shaped_by_tourism' | 'beyond_cities';
  quickStats: {
    population: string;
    populationYear: string;
    economyOrScale: string;
    definingFeature: string;
  };
  previewHook: string; // e.g. "A city growing faster than its ability to absorb growth"
  definingTension: PlaceTension;
  sections: {
    thePlace: PlaceSection;
    whatIsChanging: PlaceSection;
    people: PlaceSection;
    economy: PlaceSection;
    builtEnvironment: PlaceSection;
    environment: PlaceSection;
    cultureAndTourism: PlaceSection;
    governmentAndDevelopment: PlaceSection;
  };
  strategicOpportunities: StrategicOpportunity[];
  sources: {
    title: string;
    organisation: string;
    year: string;
    type: 'Official Census' | 'Government Report' | 'Municipal Dataset' | 'State Department' | 'Academic Baseline';
    link?: string;
    status: 'Verified' | 'Baseline 2011' | 'Latest Available';
  }[];
  mapPoints: MapPoint[];
  dataCaveats: string[];
}
