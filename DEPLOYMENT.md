# Deploying PhysioAI online (beginner guide)

This walks you from "it runs on my laptop" to "anyone can open it at a public URL",
using **Vercel** (free hosting for Next.js), **Supabase** (free database + login), and
a free **Google Gemini** key. No prior deployment experience needed — just follow the
steps in order.

> Time: about 30–45 minutes the first time. Cost: $0 on the free tiers.

---

## What you'll need (all free)

1. A **GitHub** account — https://github.com (your code lives here)
2. A **Vercel** account — https://vercel.com (hosts the site)
3. A **Supabase** account — https://supabase.com (database + user login)
4. A **Google Gemini API key** — https://aistudio.google.com/app/apikey (the AI program generator)

Create the four accounts first (sign up for Vercel and Supabase *with your GitHub account*
to make later steps easier), then come back here.

---

## Step 1 — Get your code on GitHub

If your project is already pushed to GitHub, skip to Step 2.

From the project folder, in a terminal:

```powershell
git status          # make sure your latest work is committed
git push            # send it to GitHub
```

If you have never pushed this repo before, create an empty repository on GitHub
(the "+" in the top-right → New repository, don't add a README), then run the two
commands GitHub shows you under "…or push an existing repository", which look like:

```powershell
git remote add origin https://github.com/<your-username>/physioai.git
git branch -M main
git push -u origin main
```

Confirm: refresh the GitHub page and you should see your files.

---

## Step 2 — Set up the database (Supabase)

1. Go to https://supabase.com → **New project**. Pick a name, a strong database
   password (save it somewhere), and the region closest to you. Wait ~2 minutes for
   it to finish provisioning.

2. **Create the tables.** In the left sidebar open **SQL Editor** → **New query**.
   Open the file `supabase/migrations/001_initial.sql` from this project, copy its
   entire contents into the editor, and click **Run**. This creates the profiles,
   programs, exercises, and related tables, with the security rules (RLS) already set.

3. **Add the starter exercises.** Still in the SQL Editor, open `supabase/seed.sql`,
   copy it in, and **Run** it. The program generator pulls exercises from this table,
   so without this step generated programs come out thin.

4. **Grab your keys.** Left sidebar → **Project Settings** (gear icon) → **API**.
   You'll need three values:
   - **Project URL** (looks like `https://abcd1234.supabase.co`)
   - **anon / public** key (under "Project API keys")
   - **service_role** key (same page — click to reveal; this one is **secret**, never
     put it in client code or share it publicly)

   Keep this tab open; you'll paste these into Vercel in Step 4.

---

## Step 3 — Get a Gemini API key

1. Go to https://aistudio.google.com/app/apikey and sign in with your Google account.
2. Click **Create API key** (the free tier is plenty for this app).
3. Copy the key somewhere safe. This is **secret** too.

---

## Step 4 — Deploy on Vercel

1. Go to https://vercel.com → **Add New…** → **Project**.
2. **Import** your `physioai` repository from GitHub. (If you don't see it, click
   "Adjust GitHub App Permissions" and give Vercel access to the repo.)
3. Vercel auto-detects **Next.js** — leave the build settings as they are.
4. Expand **Environment Variables** and add these four (name on the left, value on
   the right). Use the values you collected in Steps 2 and 3:

   | Name | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | your Supabase Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your Supabase anon/public key |
   | `SUPABASE_SERVICE_ROLE_KEY` | your Supabase service_role key (secret) |
   | `GEMINI_API_KEY` | your Gemini API key (secret) |

   > The two `NEXT_PUBLIC_` ones are meant to be visible in the browser. The other two
   > have no `NEXT_PUBLIC_` prefix on purpose — Next.js keeps them server-side only, so
   > they never reach the user's browser.

5. Click **Deploy** and wait for the build (1–3 minutes). When it finishes you'll get
   a live URL like `https://physioai-yourname.vercel.app`.

---

## Step 5 — Point Supabase login at your live URL

Login and "save my programs" won't redirect correctly until Supabase knows your real
address.

1. In Supabase: **Project Settings** → **Authentication** → **URL Configuration**.
2. Set **Site URL** to your Vercel URL, e.g. `https://physioai-yourname.vercel.app`.
3. Under **Redirect URLs**, add `https://physioai-yourname.vercel.app/**`.
4. Save.

**For a quick demo without email hassle:** Supabase → **Authentication** →
**Providers** → **Email** → turn **Confirm email** off, so sign-ups work instantly.
(Turn it back on for real users.)

**Optional — "Continue with Google":** if you want the Google login button to work,
you also have to set up a Google OAuth client and add
`https://physioai-yourname.vercel.app/api/auth/callback` as an authorized redirect in
both Google Cloud and Supabase → Authentication → Providers → Google. Email/password
login works fine without this, so you can skip it at first.

---

## Step 6 — Try it

Open your Vercel URL and check:

- The 3D body loads, you can rotate it and click muscles. *(Works with no setup at
  all — it's all local data.)*
- "Where does it hurt?" ranks issues when you tap the body.
- Pick an area + a goal on the left → **Generate Program** → you land on a program
  page. *(This needs Gemini + Supabase to be set up — Steps 2–4.)*
- Click **Dashboard** → your generated program is listed.

If something there fails, see Troubleshooting below.

---

## Updating the site later

You don't redeploy by hand. Every time you push to GitHub's `main` branch, Vercel
rebuilds and updates the live site automatically:

```powershell
git add <the files you changed>
git commit -m "describe your change"
git push
```

Watch the progress under your project on the Vercel dashboard.

---

## Troubleshooting

- **Build failed on Vercel.** Open the build logs on Vercel and read the first red
  error. Most first-time failures are a missing environment variable — double-check
  all four names in Step 4 are spelled exactly right, then **Redeploy**.
- **"Failed to save program" / 503 when generating.** Usually the `GEMINI_API_KEY` is
  missing/typo'd, or the Gemini free-tier rate limit was hit — wait a minute and retry.
- **Generated programs have no exercises.** You skipped Step 2.3 (the `seed.sql` data).
  Run it in the Supabase SQL Editor.
- **Login does nothing / redirects to the wrong place.** Re-check Step 5 (Site URL and
  Redirect URLs must match your Vercel domain exactly, including `https://`).
- **Changed an environment variable but nothing changed.** Env-var changes only take
  effect on a new deploy — go to Vercel → your project → **Deployments** → **Redeploy**.

---

## A note on cost

Everything here runs on free tiers: Vercel Hobby (personal projects), Supabase Free
(plenty for a portfolio app), and the Gemini free tier. You won't be asked for a card
to get started. If the app ever gets heavy traffic you can upgrade later, but for a
demo or interview project the free tiers are more than enough.
