# Aaina: India from within

**An atlas of 25 Indian places that shows the evidence behind what it says.**

[Open the live site](https://aaina-gilt.vercel.app) · Founder: [Revathi Iyer](https://revathiiyer.runs-on.dev) (product strategy, research and data)

![Aaina's opening screen: a magnifying glass over a map of India](docs/cover.jpg)

## The idea

Most descriptions of a place are either a tourist blurb or a table of statistics. Aaina ("mirror" in Hindi) looks at how a place works: who lives there, how they earn, what holds the place back, who is involved, and where someone could usefully help.

It covers metros, regional cities, historic towns and villages across 18 states and union territories, from Mumbai and Varanasi to Majuli and Hiware Bazar.

## What you can do

- **Explore the map.** Search, or filter by region and by topic, such as water, work or heritage.
- **Open a place.** Each one is studied through four lenses: people and culture, business and economy, environment and geography, and governance and infrastructure.
- **See the latest readings.** Each place shows current air quality and disaster alerts from two government feeds.
- **Follow the reasoning.** Every lens gives a problem and its root cause. Where the evidence allows, it goes on to stakeholders, opportunities and interventions.
- **Check the source.** Expand any entry to see the evidence, the area and period it covers, and links to the originals.
- **Compare two places** side by side, or save places for later.

![The atlas: a map of India with 25 places, search and topic filters](docs/atlas.jpg)

## How the evidence works

| | |
|---|---|
| Places | 25 |
| Evidence claims | 312 |
| Distinct sources linked | 333 |
| Sources checked | October 2026, with 20 more reports added in December 2026 |

Sources include the Census of India, other government sites, academic papers, news reporting and local accounts.

Three rules shape what appears on the site:

1. **No source, no claim.** The app hides any claim without a linked source, an area and a period, and any claim marked low confidence.
2. **Facts, readings and ideas are kept apart.** Root causes that a source states appear as evidence. The rest are labelled "Our reading · inferred from the evidence below". Proposals are labelled "Idea to consider", and expected effects "Expected impact · not measured".
3. **Gaps stay visible.** If there isn't enough evidence for a step, that step is left out.

## What stays up to date

| What | How often | Source |
|---|---|---|
| Air quality near each place | Hourly when the feed answers, otherwise the last saved reading with its date | Central Pollution Control Board |
| Disaster alerts for the state | As they are issued | National Disaster Management Authority |
| Week-by-week air quality record | Every Monday | A GitHub Action saves the readings |
| Broken links and claims due for review | Every Monday | Listed in [`docs/weekly-check.md`](docs/weekly-check.md) |

The weekly job never edits a claim or a root cause. A person reviews those.

## Limits

- Disaster alerts are live. The air quality feed often does not answer cloud servers, so the site may show a saved reading, and the Monday record can miss a week.
- The research, figures and root causes are dated, and each shows the period it covers.
- Five places have no official air quality station within 50 km, so no reading is shown there.
- More than half of the root causes are our reading of the evidence, not a finding by a source. Very few entries have a measured impact.
- Some official figures are old. The census figures used here are from 2011.
- "Hear this place" uses the device's own synthetic voice and is a prototype.

## Built with

React 19, TypeScript, Vite and Tailwind CSS. The map is drawn as SVG, the research is stored as structured JSON, and one small Vercel function reads the two government feeds. No API keys are needed. The project started in Google AI Studio.

| Where | What |
|---|---|
| `src/data/evidence/records.json` | Claims and sources for each place |
| `src/data/evidence/framework.json` | The four-lens analysis |
| `api/` | The live government feeds |
| `scripts/weekly.mjs` | The Monday refresh |
| `src/types/evidence.ts` | The rules that decide which claims can be shown |
| `src/components/` | Map, place pages, comparison and saved places |

## Run it locally

You need [Bun](https://bun.sh).

```sh
bun install
bun run dev      # http://localhost:3000
bun run lint     # type check
bun run build    # production build
node scripts/check-data.mjs   # check the evidence and root causes
```

## Credits

Place photographs come from Wikimedia Commons under Creative Commons or Free Art licences. The photographer and licence are shown with each photo on the site.
