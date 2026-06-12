# PhysioAI

An interactive, browser-based physiotherapy explorer. Spin a 3D anatomical figure,
click a muscle to see the conditions linked to it, peel back muscle layers to reach
the deep ones, trace the nerves that supply them, and open animated rehab practices
for any issue. An optional Gemini-powered search turns a plain-language description
of your symptoms into likely regions and conditions.

> Educational tool, not a medical device. Nothing here is a diagnosis replacment, but a helper tool. 
> personal treatment plan.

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
- **Gemini "Ask AI" search** — describe symptoms in your own words and get likely
  regions and conditions back; degrades gracefully when the API is unavailable.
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






This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!


