# PhysioAI — A study guide to a real web app

> **Who this is for.** This is a *teaching* document — a learning companion for new
> developers and students who want to understand how a modern web app is built by
> studying one end to end. It is for internal/personal study, **not** end-user help
> or a contribution manual. It assumes you can read a little code but does **not**
> assume you know React, Next.js, 3D, or databases. Every term is explained the first
> time it appears.

**How to study with it.** Read a section, then open the file it points at and match
the words to the actual code — the explanation only sticks once you've seen the lines
it describes. Do the **"Try it yourself"** experiments in [§13](#13-study-exercises-and-self-check);
you learn far more by poking the running app than by reading about it. The
**self-check questions** there let you test whether a section landed.

**Concepts you'll learn from this project** (each links to where it shows up):

- The **client/server split** — what runs in the browser vs. on a server, and why
  secrets live on only one side — [§2](#2-the-10000-foot-view), [§8](#8-network-communication-who-talks-to-whom), [§10](#10-security-concepts)
- The **component model** and one-way data flow (React) — [§5](#5-the-component-tree-who-draws-what)
- **State management** with hooks — [§5](#5-the-component-tree-who-draws-what), [§7](#7-the-3d-viewer-explained)
- Separating **data from UI** — a pure data layer + pure functions you can test — [§6](#6-the-data-layer-the-frozen-json-brain)
- **REST-style API endpoints** and the request/response lifecycle — [§8](#8-network-communication-who-talks-to-whom)
- **Databases, migrations, and Row Level Security** — [§6](#6-the-data-layer-the-frozen-json-brain), [§10](#10-security-concepts)
- **Real-time 3D rendering** in a web page — [§7](#7-the-3d-viewer-explained)
- **Capability-based access** — unguessable tokens instead of accounts — [§10](#10-security-concepts)
- **Feature flags** for shipping/hiding work safely — [§9](#9-turning-features-on-and-off)
- **Resilience patterns** — retry/fallback when an outside service fails — [§8](#8-network-communication-who-talks-to-whom)

If you only read one thing: PhysioAI is a website. Most of it runs **in your
browser** off hand-written data files (no internet needed). A small part — turning
a goal into a rehab program, and saving programs — talks to two outside services
(**Supabase** for the database/login and **Google Gemini** for the AI).

## Table of contents

1. [What PhysioAI is](#1-what-physioai-is)
2. [The 10,000-foot view](#2-the-10000-foot-view)
3. [The tech stack, in plain words](#3-the-tech-stack-in-plain-words)
4. [Project structure (the folder tree)](#4-project-structure-the-folder-tree)
5. [The component tree (who draws what)](#5-the-component-tree-who-draws-what)
6. [The data layer (the frozen JSON brain)](#6-the-data-layer-the-frozen-json-brain)
7. [The 3D viewer, explained](#7-the-3d-viewer-explained)
8. [Network communication (who talks to whom)](#8-network-communication-who-talks-to-whom)
9. [Turning features on and off](#9-turning-features-on-and-off)
10. [Security concepts](#10-security-concepts)
11. [Glossary](#11-glossary)
12. [Where to go next](#12-where-to-go-next)
13. [Study exercises and self-check](#13-study-exercises-and-self-check)

---

## 1. What PhysioAI is

An interactive 3D anatomy + physiotherapy explorer:

- Spin a 3D human figure, click a muscle, and see the conditions linked to it.
- Peel back muscle layers (superficial → intermediate → deep).
- "Where does it hurt?" — tap the body to get a ranked list of likely conditions.
- Read about each condition and open animated rehab exercises ("practices").
- Generate a personalised multi-week rehab program (this part uses AI).
- Save those programs and come back to them.

> It is an **educational tool, not a medical device** — a helper, not a diagnosis.

---

## 2. The 10,000-foot view

There are three "places" code runs. Keep these straight and everything else falls
into place:

```
   ┌──────────────────────────────┐         ┌───────────────────────────┐
   │        YOUR BROWSER          │         │        THE SERVER         │
   │   (the "client" / frontend)  │         │  (Next.js, runs in cloud) │
   │                              │         │                           │
   │  • the 3D viewer             │  HTTP   │  • API routes             │
   │  • all the panels & buttons  │ ──────▶ │    /api/generate-program  │
   │  • clicking a muscle =       │ ◀────── │    /api/my-programs       │
   │    instant local lookup      │  JSON   │  • server-rendered pages  │
   │  • the frozen JSON database  │         │    /dashboard /program/.. │
   └──────────────────────────────┘         └─────────────┬─────────────┘
                                                          │
                                       talks to (secrets stay here) │
                                          ┌───────────────┴───────────────┐
                                          ▼                               ▼
                                  ┌───────────────┐               ┌───────────────┐
                                  │   SUPABASE    │               │ GOOGLE GEMINI │
                                  │ database+login│               │   the AI      │
                                  └───────────────┘               └───────────────┘
```

Key idea: **most of the app never touches the server.** Clicking a muscle, peeling
layers, reading about a condition, "Where does it hurt?" — all of that is your
browser reading local data files. The server is only involved for **two** things:
**generating a program** (needs the AI + database) and **saving / listing
programs** (needs the database).

---

## 3. The tech stack, in plain words

| Thing | What it is | Why it's here |
| --- | --- | --- |
| **Next.js** | A framework built on React that can render pages both in the browser and on a server, and gives us "API routes" (little backend functions). | The whole app skeleton + routing + the small backend. |
| **React** | A library for building user interfaces out of reusable "components" (functions that return what to draw). | Every panel, button, and list is a React component. |
| **TypeScript** | JavaScript with type labels (`string`, `number`, custom shapes). The compiler catches mistakes before the app runs. | Safety net; every file is `.ts`/`.tsx`. |
| **React Three Fiber + drei + three.js** | Three.js is the 3D engine for the web. React Three Fiber lets us write 3D as React components. drei is a box of helpers. | The 3D body viewer. |
| **Tailwind CSS** | Styling by putting utility classes right in the markup (`className="px-3 rounded-full"`) instead of separate CSS files. | All the visual styling. |
| **Supabase** | A hosted database (PostgreSQL) plus user login (auth), with a JavaScript client. | Stores generated programs; handles sign-in. |
| **Google Gemini** | A large language model (the AI). | Turns "lower back / recover / I sit all day" into a structured program. |
| **Vitest** | A test runner. | Checks the data files stay internally consistent (`npm test`). |

**Two file extensions you'll see:** `.ts` is plain TypeScript; `.tsx` is TypeScript
that also contains JSX (the HTML-looking markup React uses).

---

## 4. Project structure (the folder tree)

Top-level folders that matter (ignore `node_modules`, `.next`, `.git`):

```
physioai/
├── app/                    ← pages + the small backend (Next.js "App Router")
│   ├── layout.tsx          ← the shell every page sits inside (navbar, theme)
│   ├── page.tsx            ← THE MAIN PAGE: the 3-column 3D app
│   ├── globals.css         ← base styles + Tailwind
│   ├── auth/page.tsx       ← sign in / sign up screen
│   ├── dashboard/page.tsx  ← "Your Programs" list
│   ├── program/[id]/page.tsx← one saved program (the [id] is a placeholder)
│   └── api/                ← the backend. Each folder = one URL.
│       ├── generate-program/route.ts ← POST: make + save a program (AI)
│       ├── my-programs/route.ts      ← POST: list a guest's programs
│       └── auth/callback/route.ts    ← finishes Google login
│
├── components/             ← reusable UI pieces (React components)
│   ├── viewer/             ← the 3D body (BodyViewer → BodyScene → RealisticBody)
│   ├── assessment/         ← left panel, search, issue detail, pain-point, triage
│   ├── practices/          ← exercise cards, the modal, and 38 animated SVG figures
│   ├── program/            ← the saved-program page pieces (weekly calendar, etc.)
│   ├── facts/              ← the "Did You Know?" card
│   ├── dashboard/          ← the guest program list
│   └── ui/                 ← navbar + theme toggle
│
├── lib/                    ← non-UI logic ("the brains")
│   ├── anatomy/db.ts       ← THE DATA BRAIN: reads the JSON files (no network)
│   ├── anatomy/facts.ts    ← reads the facts file
│   ├── claude/             ← talks to Gemini (client.ts) + builds prompts
│   ├── supabase/           ← database/login clients (browser, server, middleware)
│   ├── theme/              ← light/dark theme context
│   └── featureFlags.ts     ← ON/OFF switches for optional features
│
├── data/                   ← the hand-written database (plain JSON, frozen)
│   ├── muscle-catalog.json ← 90 muscles
│   ├── issues.json         ← 64 conditions
│   ├── nerves.json         ← 18 nerves
│   ├── practices.json      ← 38 exercises
│   ├── facts.json          ← 525 "did you know" facts
│   └── muscle-map.json     ← links Blender model parts → 3D node names
│
├── hooks/                  ← small reusable bits of React state logic
│   ├── useBodyViewer.ts    ← which layers/depths are visible
│   └── useTheme.ts         ← light/dark state
│
├── types/index.ts          ← the shapes of all our data (Muscle, Issue, …)
├── public/models/anatomy/  ← the 3D model file(s): muscles.glb
├── supabase/               ← the database setup SQL (migrations + seed data)
└── docs/                   ← this guide, plus the original design specs
```

A few naming rules Next.js enforces, so they're not arbitrary:
- A folder under `app/` becomes a **URL**. `app/dashboard/page.tsx` → `/dashboard`.
- `[id]` in a folder name is a **wildcard**: `program/[id]` matches `/program/anything`.
- A file named `route.ts` is a **backend endpoint**; a file named `page.tsx` is a
  **visible page**.

---

## 5. The component tree (who draws what)

A "component" is just a function that returns markup. Components nest inside other
components, forming a tree. Here is the tree for the main page (`app/page.tsx`):

```
RootLayout (app/layout.tsx)
└── ThemeProvider                         ← provides light/dark to everything
    ├── Navbar                            ← logo · "Dashboard" link · theme toggle
    └── HomePage (app/page.tsx)           ← the 3-column app; holds the shared state
        ├── ConditionPicker      (LEFT)   ← pick region + condition + goal
        │   ├── GoalSelector               · the 4 goal buttons
        │   └── DidYouKnowCard             · rotating fact card
        │
        ├── (CENTER column)
        │   ├── BodyViewer                 ← wraps the 3D canvas
        │   │   └── BodyScene              · sets up camera, lights, controls
        │   │       ├── RealisticBody      · loads muscles.glb, handles clicks/hover
        │   │       │   ├── FuzzHat / Pigtails   · the optional head accessory
        │   │       │   └── HoverTooltip   · the little name-on-hover label
        │   │       └── LayerBar           · Muscles/Skeleton/Nerves + depth toggles
        │   ├── "Where does it hurt?" pill  → PainPointResults
        │   │   (or GuidedTriage if its flag is on, else LocalIssueSearch)
        │   └── IssueDetail                · the full write-up of a selected condition
        │
        ├── PracticesPanel       (PRACTICES) ← exercise cards for the selected issue
        │   └── PracticeModal              · the pop-up with steps + animated figure
        │
        └── MuscleIssuesPanel    (RIGHT)   ← issues for the clicked muscle
```

### How the parts talk: "state lives at the top, flows down"

`HomePage` is the **single source of truth** for what's selected. It holds, in React
`useState`, things like: which muscle is selected, which issue is selected, and which
center mode is active. When you click a muscle, the viewer calls a function
`HomePage` gave it (`onSelectMuscle`), `HomePage` updates its state, and React
re-draws every panel that depends on that state. This one-way flow (data down,
events up) is the core React idea — there's no spooky action at a distance.

The other pages are simpler:
- `app/auth/page.tsx` — the sign-in/up form.
- `app/dashboard/page.tsx` — runs **on the server**; if you're logged in it lists
  your programs, otherwise it shows `GuestPrograms` (your device-local programs).
- `app/program/[id]/page.tsx` — runs **on the server**; loads one program by its id
  and renders it (`PerspectivesStrip`, `WeeklyCalendarClient`).

---

## 6. The data layer (the frozen JSON brain)

This is the heart of the app and the part most worth understanding.

**All clinical content is hand-written JSON that never changes at runtime.** Clicking
a muscle is not an AI call or a database query — it's a plain lookup in memory. That
makes it instant, free, offline, and 100% predictable.

The files (`data/*.json`) and their shapes (`types/index.ts`):

- **`muscle-catalog.json`** (90 muscles): each has an `id`, `name`, `group`,
  `region`, a `depth` (`superficial` / `intermediate` / `deep`), and a list of its
  primary `issues`.
- **`issues.json`** (64 conditions): each has a `name`, `summary`, a `sourceType`
  (`muscular` / `nerve_related` / `tendon` / `joint`), `mechanism` (how it develops),
  `aggravators`, `whatHelps`, `recoveryOutlook`, `redFlags`, and links to
  `relatedMuscles`, `nerves`, and `practices`.
- **`nerves.json`** (18): which muscles a nerve supplies and which issues it can drive.
- **`practices.json`** (38): rehab exercises — steps, dosage, target muscles,
  progressions, common mistakes, breathing.
- **`facts.json`** (525): the "Did You Know?" facts.
- **`muscle-map.json`**: a build-time map from the Blender model's part names to the
  node names in the 3D file. (Not used at runtime by the app.)

### The reader functions (`lib/anatomy/db.ts`) — the "function tree"

Every part of the UI goes through this one file to read data. It loads the JSON once
into fast lookup maps, then exposes small functions. You never read the JSON directly
elsewhere — you call these:

```
getMuscle(id)                 → one muscle, or null
getIssue(id)                  → one issue, or null
issuesForMuscle(muscleId)     → that muscle's PRIMARY issues
issuesInvolvingMuscle(id)     → issues where the muscle is SECONDARILY involved
primaryMusclesForIssue(id)    → the muscles an issue belongs to
coOccurringMuscles(id)        → muscles that share causes with this one
searchIssues(query)           → text search over issue name + summary
muscleIdFromMeshName(name)    → turn a 3D node name ("biceps__l") into a muscle id

getNerve / nervesForMuscle / musclesForNerve / issuesForNerve / nervesForIssue
                              → the nerve cross-references (both directions)

getPractice(id) / practicesForIssue(id)
                              → the rehab exercises for a condition

rankIssuesForMuscle(id)       → "Where does it hurt?" — ranks likely conditions
triageBoost(issue, answers)   → how much 3 triage answers nudge one issue
triageRank(id, answers)       → the guided-triage re-ranked list
```

**How the ranking works (plain version):** when you tap a muscle, its *own* problems
count most (weight 3), problems it's *secondarily* involved in count less (weight 2),
and its *neighbours'* problems count least (weight 1). Add those up, sort, take the
top few. Guided triage then nudges that list using three questions (how it feels →
the issue's source type; how it started → keywords in "how it develops"; when it's
worse → keywords in "what makes it worse").

**Why this is safe and testable:** because it's pure data + pure functions, we test
it. `npm test` runs `lib/anatomy/db.test.ts`, which checks every cross-reference
resolves (no issue points at a missing muscle, etc.) and that the ranking behaves.

---

## 7. The 3D viewer, explained

The 3D figure is one file, `muscles.glb`, in `public/models/anatomy/`. ".glb" is the
standard 3D web format (like a ".jpg" but for 3D). It was produced from the
open-source **Z-Anatomy** Blender model by a script in `.anatomy-src/` that decimates
(simplifies) each muscle and gives every muscle its own named node so the app can tell
them apart.

The render path is `BodyViewer → BodyScene → RealisticBody`:

- **BodyViewer** — a thin wrapper that mounts the 3D `<Canvas>`.
- **BodyScene** — sets up the camera, lights, and orbit/zoom/pan controls.
- **RealisticBody** — loads the `.glb`, and does the interactive bits:
  - **Hovering** highlights a muscle and shows its name (`HoverTooltip`).
  - **Clicking** a muscle figures out which muscle id it is (via
    `muscleIdFromMeshName`) and tells `HomePage`.
  - **Layer + depth toggles** (from `useBodyViewer`) show/hide muscle bands.
  - Two subtle but important fixes live here: a *weld-smoothing* step so peeled
    muscles look smooth, and a *visibility-aware raycaster* so clicks only hit
    muscles you can actually see (hidden layers don't intercept your click).
  - The optional **head accessory** (`FuzzHat` or `Pigtails`) rides on the head with
    a little spring-physics swing.

`useBodyViewer` (a "hook" — reusable React state) just remembers which layers
(`muscles`/`skeleton`/`nerves`) and which depths are currently visible.

---

## 8. Network communication (who talks to whom)

"Network communication" = any time the browser sends a message over the internet.
PhysioAI has only a few. Here is each one, start to finish.

### A) Clicking a muscle, peeling layers, "Where does it hurt?" → **no network at all**

These read local JSON in your browser. Nothing leaves your machine. Instant and free.

### B) Generating a program (the big one)

1. You pick a region + condition + goal on the left and press **Generate Program**.
2. The browser sends a `POST` request to `/api/generate-program` with that input
   plus a `guest_token` (explained in Security).
3. **On the server** (`app/api/generate-program/route.ts`):
   - It asks **Supabase** for exercises matching the region/condition.
   - It builds a prompt (`lib/claude/prompts.ts`) and calls **Gemini**
     (`lib/claude/client.ts` → `generateText`).
   - Gemini returns text; the server parses it into a structured program.
   - **Safety gate:** if Gemini flags `seek_medical_attention`, the server stops and
     returns a "see a professional" message instead of a program.
   - Otherwise it **saves** the program to Supabase (program → weeks → sessions →
     exercises) and returns the new program's `id`.
4. The browser navigates to `/program/<id>`, which is **server-rendered**: that page
   loads the program from Supabase and draws it.

The Gemini client is resilient: it tries `gemini-2.5-flash`, briefly retries on a
transient overload (HTTP 503), and jumps to `gemini-2.5-flash-lite` on a rate limit
(HTTP 429), because each model has its own quota.

### C) Viewing a saved program → `/program/[id]`

A server page reads the program from Supabase by its id and renders it. If the
program belongs to a logged-in user, only that user can see it; "guest" programs are
readable by anyone holding the (unguessable) id — see Security.

### D) A guest listing their programs → `/dashboard`

If you're not logged in, `GuestPrograms` sends a `POST` to `/api/my-programs` with
your `guest_token`; the server looks up programs saved under that token and returns
them.

### E) Logging in

The browser talks to **Supabase Auth** directly (email/password or Google). Supabase
sets a session cookie. A tiny piece of middleware
(`lib/supabase/middleware.ts`) refreshes that session on each request.

**The golden rule of the split:** anything secret (the AI key, the database
"god-mode" key) is only ever used **on the server**, in `app/api/...` and in
server-rendered pages. The browser never sees those. More on that next.

---

## 9. Turning features on and off

Optional features are controlled by simple ON/OFF switches in
**`lib/featureFlags.ts`**. To toggle a feature, change `true`/`false`, save, and
reload:

```ts
// lib/featureFlags.ts

// Guided triage: tap the body, then answer 3 questions to refine the ranking.
// Hidden right now. Set to true to show the "Guided triage" pill again.
export const GUIDED_TRIAGE_ENABLED = false

// The fuzzy hat / pigtails accessory on the figure's head. Pure decoration.
export const FUZZ_HAT_ENABLED = true
```

- **Guided triage** — flip `GUIDED_TRIAGE_ENABLED` to `true` to bring back the
  "Guided triage" pill in the center column. The code and tests stay in the project
  either way, so turning it on is a one-character change.
- **Head accessory** — flip `FUZZ_HAT_ENABLED` to `false` to remove the hat/pigtails
  button and the accessory entirely.

**How a flag actually hides something:** the component checks the flag before
rendering. For example, in `app/page.tsx` the triage pill is wrapped in
`{GUIDED_TRIAGE_ENABLED && ( …button… )}` — React draws nothing when the flag is
false.

**To add your own flag:** add a line to `lib/featureFlags.ts`
(`export const MY_THING_ENABLED = true`), import it where you want to gate something
(`import { MY_THING_ENABLED } from '@/lib/featureFlags'`), and wrap that UI in
`{MY_THING_ENABLED && ( … )}`.

**Other knobs worth knowing (not flags, but easy to tune):**
- The default visible layers/depths — `hooks/useBodyViewer.ts` (`INITIAL_LAYERS`,
  `INITIAL_DEPTH`).
- Which Gemini models to try and in what order — `lib/claude/client.ts`
  (`MODEL_CHAIN`).

---

## 10. Security concepts

This section explains how PhysioAI keeps secrets secret and users' data theirs — and,
honestly, where the limits are. Good to understand for any web app.

### 10.1 Secrets vs. public values (the `NEXT_PUBLIC_` rule)

The app needs four environment variables (set in `.env.local` locally, and in
Vercel's dashboard in production):

| Variable | Secret? | Who sees it |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | No (public) | Browser + server |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No (public by design) | Browser + server |
| `SUPABASE_SERVICE_ROLE_KEY` | **YES — secret** | Server only |
| `GEMINI_API_KEY` | **YES — secret** | Server only |

The rule: in Next.js, only variables **prefixed `NEXT_PUBLIC_`** are shipped to the
browser. The other two have no prefix on purpose, so Next.js keeps them server-side.
That's why the AI key and the database "god-mode" key live only inside
`app/api/...` and server pages — your browser literally never receives them. If the
Gemini key were exposed, anyone could spend your quota; if the service-role key
leaked, anyone could read/write the whole database.

> The Supabase **anon key being public is normal and safe** — it's designed to be
> public. It can't do anything dangerous on its own, because of the next concept.

### 10.2 Row Level Security (RLS) — the database's own bouncer

Supabase is a PostgreSQL database with **Row Level Security** turned on (see
`supabase/migrations/001_initial.sql`). RLS means the database itself enforces *who
can see which rows*, regardless of what the app code asks for. The key policy:

```sql
create policy "Users see own programs"
  on programs for select
  using (auth.uid() = user_id);
```

In English: "you may read a program row only if your logged-in user id equals that
row's `user_id`." So even with the public anon key, a logged-in user can only ever
read **their own** programs. The bouncer is at the database door, not just in the app.

### 10.3 The service-role key — and why guest programs need it

There's a catch: **guest** programs (made before you log in) are stored with
`user_id = null`. The RLS policy above (`auth.uid() = user_id`) can't match a null,
so the anon key can't read guest programs at all — which is correct, because a guest
has no logged-in identity to check against.

To still let a guest see *their* programs, the server uses the **service-role key**,
which **bypasses RLS** (it's the admin key). This is safe **only because it's used
server-side** in two narrow spots:
- `app/api/my-programs/route.ts` — looks up programs by the guest's token.
- `app/program/[id]/page.tsx` — loads a single program by id.

Both are keyed by an **unguessable value** the visitor holds (see next). The service
key never leaves the server.

### 10.4 Capability tokens (guest token + program id)

How can a guest "own" programs without an account? With a **capability token**: a
random, unguessable id that acts like a key — if you hold it, you may use it.

- When you first generate a program as a guest, the browser mints a random UUID
  (e.g. `a6fc241d-69bf-4c43-...`), stores it in `localStorage` under
  `physioai-guest-token`, and sends it with each generate/list request.
- Each saved program also has an unguessable UUID **id**. The `/program/<id>` URL is
  effectively a "share link": whoever has the link can view that program.

Two deliberate choices here:
- The token is sent in the **request body, never in the URL/query string** — query
  strings leak into server logs and the browser's `Referer` header, bodies don't.
- The `my-programs` endpoint **validates** the token is a real UUID shape before
  querying, so junk input just returns an empty list.

**Trade-off (be honest):** anyone who gets a program's UUID can view that program.
That's acceptable here because programs aren't sensitive personal data — but it's a
conscious choice, not an accident. If you later store anything private in a program,
you'd want to require login to view it.

### 10.5 Logins and sessions

Sign-in (`app/auth/page.tsx`) uses Supabase Auth — email/password or Google OAuth.
Supabase issues a **session cookie**; the middleware refreshes it each request. When a
guest later signs up, the auth page **claims** their guest programs (re-assigns the
guest-token rows to the new user id), so nothing is lost.

### 10.6 Things React/Supabase protect you from automatically

- **XSS (malicious HTML/JS injection):** React escapes all text it renders by
  default, so user/AI text can't become live HTML. The *one* place we inject raw HTML
  (`app/layout.tsx`, the tiny theme script) contains a fixed, developer-written string
  with **no user input** — that's why it's safe. (It's also the harmless console
  warning you may see in dev.)
- **SQL injection:** we never build SQL by gluing strings together. The Supabase
  client uses parameterized builders (`.eq('user_id', id)`, `.is('user_id', null)`),
  which separate data from commands.
- **Untrusted AI output:** Gemini's reply is parsed as JSON and rendered as plain
  text/structured data, never executed and never turned into HTML.

### 10.7 The safety gate (a domain-specific protection)

Because this touches health, the program generator has a **medical-safety gate**: if
the AI judges the described symptoms may need a clinician, the server returns a
"please see a professional" response **instead of** an exercise program. Plus the
app-wide disclaimer that nothing here is a diagnosis.

### 10.8 Known limits / good next hardening steps

Documented honestly so you can improve them:
- **No rate limiting** on `/api/generate-program`. Someone could call it in a loop and
  burn your Gemini quota. Adding per-IP rate limiting is a good early hardening step.
- **Program links are bearer tokens** (Section 10.4) — fine for non-sensitive data,
  reconsider if that changes.
- **Keep keys out of git.** `.env.local` must never be committed. Rotate any key that
  is ever exposed.

---

## 11. Glossary

- **Client / frontend** — code running in the browser.
- **Server / backend** — code running on a computer in the cloud (here, via Next.js).
- **Component** — a function that returns UI; the building block of React.
- **Props** — the inputs a parent passes to a child component.
- **State** — data a component remembers and can change (via `useState`); changing it
  re-draws the UI.
- **Hook** — a reusable function holding React logic/state (names start with `use`).
- **API route** — a small backend function reachable at a URL (`app/api/.../route.ts`).
- **JSON** — a plain-text data format (`{ "key": "value" }`); our database files.
- **glTF / .glb** — the 3D model file format the viewer loads.
- **RLS (Row Level Security)** — database rules deciding who can read/write which rows.
- **Environment variable** — a configuration value (often a secret) supplied outside
  the code, e.g. an API key.
- **Capability token** — a random unguessable value that grants access just by being
  held (our guest token and program ids).
- **UUID** — a long random unique id like `a6fc241d-69bf-4c43-...`.

---

## 12. Where to go next

Ideas already scoped for future development:

- **Pickable 3D nerves** — click a nerve like you click a muscle.
- **Pain diary** — let a user log pain over time.
- **Compare sides** — left vs right side view.
- **Mobile layout** — the current 4-column layout is desktop-first.
- **Multilingual** — translate the UI and content.
- **Security hardening** — rate limiting on the AI endpoint (Section 10.8).

When you build any of these, the pattern is: design it first (a short spec), put new
clinical data in the JSON files (and let the tests guard the cross-references), keep
secrets server-side, and gate anything experimental behind a flag in
`lib/featureFlags.ts`.

---

## 13. Study exercises and self-check

This section turns the guide into a course. Work top to bottom; each part builds on
the last.

### Suggested study path

1. **Get it running.** Follow the README, then `npm run dev`. Click around with the
   guide's [§1](#1-what-physioai-is) and [§2](#2-the-10000-foot-view) open. Goal: a feel for what the app does.
2. **Read one component fully.** Open `app/page.tsx` with [§5](#5-the-component-tree-who-draws-what) beside it. Find the
   `useState` lines (that's the "single source of truth") and trace one callback
   (e.g. `handleSelectMuscle`). Goal: understand data-down / events-up.
3. **Read the data layer.** Open `lib/anatomy/db.ts` with [§6](#6-the-data-layer-the-frozen-json-brain). Pick one function and
   follow what JSON it reads. Then run `npm test` and skim `db.test.ts` to see how
   pure functions get tested. Goal: see why separating data from UI is powerful.
4. **Follow a network call.** Read [§8](#8-network-communication-who-talks-to-whom) part B, then open
   `app/api/generate-program/route.ts`. Goal: understand the request lifecycle and
   the client/server boundary.
5. **Study the security model.** Read [§10](#10-security-concepts) with
   `supabase/migrations/001_initial.sql` and `lib/supabase/*` open. Goal: understand
   secrets, RLS, and capability tokens — the ideas that transfer to any app.

### Try it yourself (small experiments)

Each one is safe and reversible. Do them in the running dev app.

1. **Watch a feature flag work.** In `lib/featureFlags.ts` set
   `GUIDED_TRIAGE_ENABLED = true`, save, reload. The "Guided triage" pill reappears.
   Set it back to `false`. *Concept: feature flags ([§9](#9-turning-features-on-and-off)).*
2. **Prove "clicking a muscle is local."** Open your browser's DevTools → Network tab,
   clear it, then click muscles and peel layers. Notice **no requests fire**. Now
   press **Generate Program** and watch a request to `/api/generate-program` appear.
   *Concept: the client/server split ([§2](#2-the-10000-foot-view), [§8](#8-network-communication-who-talks-to-whom)).*
3. **Add a log inside the data layer.** Temporarily add
   `console.log('ranking', muscleId)` at the top of `rankIssuesForMuscle` in
   `lib/anatomy/db.ts`. Reload, turn on "Where does it hurt?", tap the body, and watch
   the console. Remove it after. *Concept: a pure data layer ([§6](#6-the-data-layer-the-frozen-json-brain)).*
4. **Break a cross-reference on purpose.** In `data/issues.json`, change one
   `relatedMuscles` entry to a muscle id that doesn't exist, then run `npm test`. Watch
   a test fail and tell you exactly what's wrong. Undo it. *Concept: tests guarding
   data integrity ([§6](#6-the-data-layer-the-frozen-json-brain)).*
5. **See the secret boundary.** Search the browser bundle for your Gemini key (DevTools
   → Sources, or search the page) — you won't find it, because it has no
   `NEXT_PUBLIC_` prefix. The Supabase URL/anon key *are* there, by design.
   *Concept: secrets vs. public env vars ([§10.1](#101-secrets-vs-public-values-the-next_public_-rule)).*
6. **Change a tunable default.** In `hooks/useBodyViewer.ts` set
   `skeleton: false` in `INITIAL_LAYERS`, reload, and see the figure start without the
   skeleton. *Concept: configuration vs. code ([§9](#9-turning-features-on-and-off)).*

### Check your understanding

Try to answer before peeking; the bracket says where the answer lives.

1. When you click a muscle, does any data leave your computer? Why or why not? *([§2](#2-the-10000-foot-view), [§6](#6-the-data-layer-the-frozen-json-brain))*
2. What does "state lives at the top, flows down" mean, and which component is the
   "single source of truth" for the main page? *([§5](#5-the-component-tree-who-draws-what))*
3. Why is the Supabase **anon** key safe to ship to the browser, but the
   **service-role** key is not? What stops the anon key from reading other people's
   programs? *([§10.1](#101-secrets-vs-public-values-the-next_public_-rule), [§10.2](#102-row-level-security-rls--the-databases-own-bouncer))*
4. A guest with no account still has "their" saved programs. How does the app know
   which programs are theirs, and why is the token sent in the request body instead of
   the URL? *([§10.4](#104-capability-tokens-guest-token--program-id))*
5. Gemini returns an error mid-generation. What does the app do, and where is that
   logic? *([§8](#8-network-communication-who-talks-to-whom) B, `lib/claude/client.ts`)*
6. Where would you add a brand-new optional feature so it can be turned off in one
   place? *([§9](#9-turning-features-on-and-off))*

### Capstone: trace one feature end to end

Pick **"generate a program"** and write down, in your own words, every hop from the
button press to the program appearing on screen: which component holds the input,
which file sends the request, what the server does with Supabase and Gemini, what the
safety gate checks, what gets saved, and how the browser ends up on `/program/<id>`.
Check yourself against [§8](#8-network-communication-who-talks-to-whom) part B. If you can narrate that without looking, you
understand the architecture.
