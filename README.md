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
- **Follow the reasoning.** Where the evidence allows, each lens moves from the place and its evidence to problems, stakeholders, opportunities and interventions.
- **Check the source.** Expand any entry to see the evidence, the area and period it covers, and links to the originals.
- **Compare two places** side by side, or save places for later.

![The atlas: a map of India with 25 places, search and topic filters](docs/atlas.jpg)

## How the evidence works

| | |
|---|---|
| Places | 25 |
| Evidence claims | 293 |
| Distinct sources linked | 313 |
| Sources last checked | October 2026 |

Sources include the Census of India, other government sites, academic papers, news reporting and local accounts.

Three rules shape what appears on the site:

1. **No source, no claim.** The app hides any claim without a linked source, an area and a period, and any claim marked low confidence.
2. **Facts and ideas are kept apart.** Proposals are labelled "Idea to consider", and expected effects "Expected impact · not measured".
3. **Gaps stay visible.** If there isn't enough evidence for a step, that step is left out.

## Limits

- The research is a dated snapshot stored in the project. It is not a live data feed.
- Coverage is uneven. Very few entries have enough evidence to state a root cause or a measured impact.
- Some official figures are old. The census figures used here are from 2011.
- "Hear this place" uses the device's own synthetic voice and is a prototype.

## Built with

React 19, TypeScript, Vite and Tailwind CSS. The map is drawn as SVG, the research is stored as structured JSON, and the site runs without a backend or API keys. The project started in Google AI Studio.

| Where | What |
|---|---|
| `src/data/evidence/records.json` | Claims and sources for each place |
| `src/data/evidence/framework.json` | The four-lens analysis |
| `src/types/evidence.ts` | The rules that decide which claims can be shown |
| `src/components/` | Map, place pages, comparison and saved places |

## Run it locally

You need [Bun](https://bun.sh).

```sh
bun install
bun run dev      # http://localhost:3000
bun run lint     # type check
bun run build    # production build
```

## Credits

Place photographs come from Wikimedia Commons under Creative Commons or Free Art licences. The photographer and licence are shown with each photo on the site.
