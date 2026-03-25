# ForeSight

ForeSight is a polished prototype web app for simulating how synthetic audience segments might react to a marketing campaign before launch. It is designed for demo and investor conversations, not for production use.

## What the app does

- Captures a campaign brief including product, audience, platform, headline, body copy, CTA, and an optional local image upload preview
- Lets users select 2 to 4 synthetic audience segments
- Runs a deterministic local simulation that produces believable campaign scores and persona reactions
- Shows a results dashboard with key metrics, segment breakdowns, insights, suggested improvements, and comparison cards
- Includes a variant comparison mode for testing Message A vs Message B
- Ships with built-in sample demo campaigns for quick walkthroughs
- Supports JSON export of the current simulation payload

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Recharts for visualizations
- Local state only, no backend

## What is mocked vs real

### Mocked

- Audience simulation logic
- Persona reactions
- Campaign scoring and confidence values
- Variant winner calculations

### Real

- End-to-end form flow
- Deterministic local scoring heuristics
- Responsive UI and charts
- Local image preview
- JSON export for demo handoff

## Sensible default demos

The app includes a few sample campaigns in [lib/demo-data.ts](/C:/Users/aniru/Documents/PROJECTS/ForeSight/lib/demo-data.ts):

- Smart meal prep launch
- B2B workflow tool
- Campus finance app

## Install and run

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

For a production build:

```bash
npm run build
npm start
```

## Project structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
  ui.tsx
lib/
  demo-data.ts
  simulation.ts
  types.ts
package.json
tailwind.config.ts
tsconfig.json
```

## Prototype framing

ForeSight should be presented as a decision-support layer that helps teams decide what to test next. It complements live A/B testing rather than replacing it.
