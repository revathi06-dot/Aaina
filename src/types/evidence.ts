export type EvidenceKind = 'official_fact' | 'estimate' | 'academic_finding' | 'reporting' | 'local_account' | 'interpretation' | 'hypothesis' | 'aggregator_fact' | 'operator_claim';
export interface EvidenceSource {
  id: string;
  title: string;
  url: string;
  publisher: string;
  publishedAt: string | null;
  type: string;
  checkedAt: string;
  claimsSupported: string[];
  reuseNote?: string;
}
export interface EvidenceClaim {
  id: string;
  originalPath?: string;
  text: string;
  value?: string;
  unit?: string;
  boundary: string;
  period: string;
  kind: EvidenceKind;
  confidence: 'high' | 'medium' | 'low';
  sourceIds: string[];
  locator: string;
  checkedAt: string;
  decision: 'replace' | 'retain' | 'omit';
}
export interface PlaceEvidence {
  placeId: string;
  claims: EvidenceClaim[];
  sources: EvidenceSource[];
  sections: Record<string, string>;
  sectionClaimIds: Record<string, string[]>;
  contributionChoices?: {audience: string; action: string; firstOutput?: string; limits?: string; status?: string}[];
  privateGaps: string[];
}
// Public content is created from accepted evidence only. privateGaps never enter the UI.
export function publicClaims(record: PlaceEvidence): EvidenceClaim[] {
  const sourceIds = new Set(record.sources.filter(s => /^https:\/\//.test(s.url)).map(s => s.id));
  return record.claims.filter(c => c.decision !== 'omit' && c.confidence !== 'low' && c.sourceIds.length > 0 && c.sourceIds.every(id => sourceIds.has(id)) && Boolean(c.boundary && c.period && c.locator) && typeof c.text === 'string' && typeof c.checkedAt === 'string' && typeof c.period === 'string' && typeof c.boundary === 'string' && typeof c.kind === 'string');
}
