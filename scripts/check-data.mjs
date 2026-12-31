// Fails if any lens lacks a problem or root cause, or if an entry points to a claim the site would hide.
import fs from 'node:fs';
const read = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8'));
const records = read('../src/data/evidence/records.json'), framework = read('../src/data/evidence/framework.json');
const errors = [], KINDS = ['sourced', 'analysis', 'proposal', 'expected'];
for (const [place, lenses] of Object.entries(framework)) {
  const r = records[place], https = new Set(r.sources.filter(s => s.url.startsWith('https://')).map(s => s.id));
  const shown = new Set(r.claims.filter(c => c.decision !== 'omit' && c.confidence !== 'low' && c.sourceIds.length && c.sourceIds.every(i => https.has(i)) && c.boundary && c.period && c.locator && c.checkedAt).map(c => c.id));
  for (const [lens, steps] of Object.entries(lenses)) {
    for (const step of ['Problems', 'Root Causes']) if (!steps[step]?.length) errors.push(`${place}/${lens}: no ${step}`);
    for (const [step, entries] of Object.entries(steps)) for (const e of entries) {
      if (!KINDS.includes(e.kind)) errors.push(`${place}/${lens}/${step}: unknown kind ${e.kind}`);
      if (!e.claimIds.length || !e.claimIds.every(i => shown.has(i))) errors.push(`${place}/${lens}/${step}: hidden or missing claim in "${e.text.slice(0, 50)}"`);
    }
  }
}
console.log(errors.length ? errors.join('\n') : `OK: ${Object.keys(framework).length} places, every lens has a problem and a root cause`);
process.exitCode = errors.length ? 1 : 0;
