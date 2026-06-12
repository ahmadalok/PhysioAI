# PhysioAI

An interactive, browser-based physiotherapy explorer. Spin a 3D anatomical figure,
click a muscle to see the conditions linked to it, peel back muscle layers to reach
the deep ones, trace the nerves that supply them, and open animated rehab practices
for any issue. A Gemini-powered generator turns a region, goal, and a short
description into a structured multi-week rehab program.

> Educational tool, not a medical device. Nothing here replaces a real diagnosis or
> personal treatment plan — it is a helper, not a substitute for professional care.

**Studying this project to learn?** [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) is a
teaching guide for new developers and students — a plain-language walkthrough of how a
real web app is built, using this codebase as the example: structure, the
component/function tree, the stack, network communication, feature flags, and a full
security section, with hands-on exercises and self-check questions.

## Features

- **3D muscle figure** built from the open-source Z-Anatomy model, with ~90
  pickable muscles. Hover to identify, click to select, orbit / zoom-to-cursor /
  drag-to-pan to inspect.
- **Depth peeling** — superficial / intermediate / deep toggles reveal the muscles
  hidden beneath others. An x-ray focus mode fades the rest of the body (and the
  skeleton) so a selected deep muscle shows through.
- **Click-to-issues database** — selecting a muscle surfaces its primary issues,
  the issues it is secondarily *involved in*, and the muscles that may *share the
  cause*. Each issue carries mechanism, aggravators, what helps, recovery outlook,
  red flags, and a diagnosis-source badge (muscle / nerve / tendon / joint).
- **Peripheral nerve layer** — 18 nerves link the muscles they innervate to the
  issues they can drive (for example the long thoracic nerve and scapular winging).
- **Pain-point mode** — tap the spot that hurts and get a ranked list of the
  conditions most likely behind it, weighted by how directly each is tied to the
  tapped muscle.
- **Animated practice library** — 38 stretches, strengthening drills, and mobility
  exercises, each with a hand-drawn animated SVG figure that loops the movement,
  plus target muscles, progressions, common mistakes, and breathing cues.
- **Did You Know?** — a rotating card of 525 medically reviewed training, nutrition,
  and anatomy facts.
- **Program generator** — turns a region, condition, and goal into a structured
  multi-week rehab program (backed by Supabase + Gemini).
- A bit of personality: a toggleable head accessory (fez, pigtails, or none) that
  rides on the figure with a touch of swing physics.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19, TypeScript (strict)
- [React Three Fiber](https://r3f.docs.pmnd.rs/) + [drei](https://github.com/pmndrs/drei)
  + [three.js](https://threejs.org) for the 3D viewer
- Tailwind CSS 3 for styling
- [Google Gemini](https://ai.google.dev/) (`@google/generative-ai`) for the AI flows
- [Supabase](https://supabase.com) for auth and the program store
- [Vitest](https://vitest.dev) for the data-integrity tests

## Getting started

### Prerequisites

- Node.js 20+
- A Supabase project (for auth and the program generator)
- A Google Gemini API key (for the AI search and program generation)

### Install and configure

```bash
npm install
```

Create a `.env.local` in the project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
GEMINI_API_KEY=your-gemini-api-key
```

The 3D viewer, the muscle/issue/nerve/practice database, and the facts card all
work without any keys — only the AI search and program generator need Gemini and
Supabase.

### Run

```bash
npm run dev        # start the dev server on http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm test           # data-integrity test suite (Vitest)
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## Deploying online

To put PhysioAI on a public URL (Vercel + Supabase + Gemini, all free tiers), follow
the step-by-step beginner guide in [DEPLOYMENT.md](DEPLOYMENT.md).

## How the data fits together

All clinical content is hand-authored, frozen JSON read with zero runtime AI, so
clicking a muscle is a pure lookup. Integrity tests keep every cross-reference valid.

| File | Holds | Count |
| --- | --- | --- |
| `data/muscle-catalog.json` | muscles (id, group, region, depth, primary issues) | 90 |
| `data/issues.json` | conditions (mechanism, causes, red flags, source type, nerves, practices, related muscles/issues) | 64 |
| `data/nerves.json` | nerves (origin, muscles supplied, issues driven) | 18 |
| `data/practices.json` | rehab practices (steps, dosage, targets, progressions) | 38 |
| `data/facts.json` | did-you-know facts across 8 categories | 525 |
| `data/muscle-map.json` | Blender source-object name to glTF node id | — |

`lib/anatomy/db.ts` and `lib/anatomy/facts.ts` are the read points; the readers
resolve relationships in both directions (a muscle's issues, an issue's primary
muscles, a nerve's muscles, co-occurring muscles, and so on).

## 3D model pipeline

The pickable `muscles.glb` is produced from the Z-Anatomy Blender file by a headless
export script (`.anatomy-src/export_muscles_pickable.py`) driven by
`data/muscle-map.json`. It copies and joins each muscle's source parts, decimates
them, applies one shared material, and writes one named node per muscle per side so
the viewer's raycaster can resolve clicks. The large Z-Anatomy source is not checked
into the repo.

## Attribution

Anatomical models are from [Z-Anatomy](https://www.z-anatomy.com/), licensed under
CC BY-SA 3.0. Attribution is preserved in the app's viewer.
