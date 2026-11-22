# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

French Academy (பிரெஞ்சு அகாடமி) teaches French (CEFR A1–B2) to **Tamil speakers**. Follow these language conventions:
- user-facing copy is in Tamil
- the French language content is in French
- route paths and many code comments are in French (`/cours`, `/connexion`, `/tableau-de-bord`, `/tuteur`)

The frontend is React 19 + Vite + react-router-dom v7, in plain JS/JSX (no TypeScript). The backend is Supabase. Tests use Vitest + Testing Library (components), PGlite (database) and `node:test` (static checks). Setup and deploy steps are in [README.md](README.md).

## Commands

Run these from `french-academy/`:

- `npm run dev`: Vite dev server (uses `.env.local`)
- `npm run dev:test` / `npm run build:test`: same, in Vite mode `test` with `.env.test.local`, linked **only** to the Supabase TEST project `french-academy-test` (`pheosjvetkelgtaprlyh`). `vite.config.js` refuses to start in this mode if the URL is not exactly that project or the key is not a publishable key.
- `npm run build`: production build to `dist/`
- `npm run build:index`: regenerate `src/data/lesson-index.json` after editing lessons
- `npm run test:db`: runs the migrations for real in an in-memory PostgreSQL (PGlite) that reproduces the Supabase default privileges observed on the TEST project, and tests RLS, RPCs and permissions
- `npm run test:security`: static checks of the hardening migration and of `src/lib/progress.js`
- `npm test`: Vitest component tests (`src/**/*.test.{js,jsx}`, jsdom). Supabase URL/key are fake and `fetch` is blocked (`src/test/setup.js`); render with `renderWithProviders` from `src/test/render.jsx`. A component that suspends on `use()` must be rendered inside an awaited `act`.
- `npm run test:functions`: tests of the Edge functions' pure modules (`supabase/functions/_shared/*.ts`: Stripe signature, events, CORS) plus static checks of the functions
- `npm run test:all`: lint, content check, component, security, functions and database tests, then the build
- `npm run test:e2e`: Playwright in the **installed** Chrome/Edge against `dev:test` (TEST project only). Needs fictitious confirmed accounts created by `node scripts/e2e-seed.mjs <file outside the repo>` and `E2E_CREDS=<that file>`; the `cleanup` project deletes them through the UI at the end. See [e2e/README.md](e2e/README.md). Don't edit `src/data` while it runs (live reload breaks the lesson pass).
- `node scripts/tutor-eval.mjs`: Haiku 5.5 / Opus 5.5 comparison on `evals/tutor-scenarios.json`. Budget simulation only by default; a paid run needs `--execute --authorized-by=… --max-usd=…` and a key, and is refused if the worst case exceeds the cap. The tutor prompt lives in `supabase/functions/_shared/tutor.ts` (shared by `ai-tutor` and the eval).
- **Private beta:** migration `20261127000000_beta_invites.sql` adds an invite-only switch (`app_settings.beta_invite_only`, off by default; invited emails in `beta_invites`, no client access). `VITE_BETA_PRIVATE=true` shows the notice on signup. See docs/PLAN-BETA-PRIVEE.md.
- `node scripts/audit-tamil.mjs`: mechanical audit of the Tamil text, writes `docs/AUDIT-TAMOUL.md` and `docs/NOTES-TAMOULES-A-REDIGER.md`
- Never run a plain `vite build` for audits: it reads `.env.local` (production). Use `--mode test`.
- `npm run lint`: ESLint (flat config: recommended rules, `react-hooks`, `react-refresh`). It only lints `*.js`/`*.jsx`, not the Deno function.
- `npm run check:content`: validate the lesson data against the programme
- `npx supabase db push`: apply migrations to the linked project
- `npx supabase functions deploy ai-tutor`: deploy the tutor function

`.env.local` needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (see `.env.example`).

## Architecture

**Frontend (`src/`)**
- `main.jsx` nests the providers as `BrowserRouter` → `AuthProvider` → `App`. `App.jsx` is only the layout and route table.
- Auth state comes from `useAuth()` (`hooks/useAuth.js`). The context object is in `context/auth-context.js` and the provider in `context/AuthProvider.jsx`. They are split this way to satisfy `react-refresh/only-export-components`. The provider exposes `user`, `profile` (a row from `public.profiles`), `displayName`, `loading`, `updateProfile`, and `signOut`.
- `ProtectedRoute` guards `/tableau-de-bord`, `/tuteur` and `/profil`.
- **Errors shown to students are always Tamil:** Supabase Auth errors go through `translateAuthError()` (`lib/auth-errors.js`, by `error.code` then message, with a generic Tamil fallback), database errors through `translateDbError()` (`lib/account.js`). Never display `error.message` directly.
- **Account and GDPR (`pages/Profile.jsx`, `lib/account.js`):** profile editing validated with the same bounds as the DB constraints (`validateProfile`), JSON export of all the student's data (art. 20), and account deletion (art. 17) through the `delete_my_account()` RPC after the password is re-entered. At signup only name, email and password are required; gender, date of birth and phone are optional and sent as `null`.
- **Plans and subscriptions** (migration `20261125000000_subscriptions.sql`):
  - `plans` (`free`: A1 + 3 tutor messages/day; `premium`: A1–B2 + 30/day; prices and limits are defaults to be confirmed) and one `subscriptions` row per student.
  - **The first month is free:** the `start_trial` trigger opens a one-month premium trial at signup. The effective plan is computed from the dates by `effective_plan_id()` (no cron); after the trial, without payment, the student falls back to `free` and is never charged automatically.
  - Clients only read. `subscriptions` is written by the trigger and by `service_role` (the `stripe-webhook` function). `my_entitlements()` feeds the UI, `consume_tutor_message()` enforces the tutor limit atomically on the server.
  - In the app, `AuthProvider` exposes `entitlements` / `entitlementsLoading` / `refreshEntitlements`. `useLevelAccess(level)` gates lessons (`LevelLock`); visitors get the free plan (A1). If a signed-in student's entitlements can't be read, nothing is locked: lesson content is public in the bundle anyway, so gating is commercial, not a security boundary.
  - `/abonnement` (`pages/Subscription.jsx`) shows plans and status. Payment buttons stay disabled unless `VITE_PAYMENTS_ENABLED=true`.
- **Edge functions** (`supabase/functions/`, none deployed): `ai-tutor`, `stripe-checkout`, `stripe-portal`, `stripe-webhook` (deployed with `verify_jwt = false`, authenticated by the Stripe signature, and it re-reads the subscription from Stripe because event order isn't guaranteed). CORS is limited to `ALLOWED_ORIGINS`. Pure logic lives in `_shared/*.ts` and is tested by `npm run test:functions` (Node strips the types).
- The Header has a mobile menu (`.menu-toggle`, `aria-expanded`) below 650px; the student's name links to `/profil`. It redirects to `/connexion` with `state.from`, and `Login` sends the user back there afterwards.
- `ScrollManager` handles `#hash` scrolling and scroll-to-top, because React Router does neither.
- **The course follows the official programme** in `data/programme.js`. Each level (A1–B2) has three sections, `grammaire`, `conjugaison` and `vocabulaire`, and their topics keep the programme's numbering. Each topic lists the lesson ids that teach it; several topics can share a lesson. The level page (`pages/CourseDetail.jsx`) is drawn from this file. Lesson prev/next and the dashboard's "next lesson" both follow programme order, via `getOrderedLessons()`. A lesson the programme doesn't reference is shown under "Compléments".
- **Course content is static data**, not stored in the database. Each lesson has these fields:
  - `id`, `title` (Tamil), `french` (the programme topic), `description`
  - `explanation[]`
  - `vocabulary[{fr, ta, emoji?}]`: when the items have an `emoji`, the vocabulary is shown as picture cards
  - `quiz[{question, options, answer}]`, where `answer` is the index of the correct option
- **Where lessons live:**
  - The original 44 lessons are in `data/original/<level>.js` (`a1.js`…`b2.js`).
  - The programme lessons are in `data/content/<level>-<section>.js`, for example `a1-grammaire.js` or `b1-grammaire-2.js`.
  - Programme lessons carry their own `cover` and `visuals`. The original 44 get theirs from `data/visuals.js`, keyed by `"A1-3"`; `getLessonVisuals(level, lesson)` takes the lesson object.
- **How the app loads them (code splitting):**
  - `data/lesson-catalog.js` reads `data/lesson-index.json`, a light index (`id`, `title`, `french`, `description`, `cover`) used by lists, the dashboard and prev/next. It is generated by `npm run build:index`; `check:content` fails if it is stale.
  - `data/content-loader.js` loads one level's full content on demand (`data/levels/<level>.js`, one build chunk per level), cached per level for React's `use()`. `pages/Lesson.jsx` reads it inside `Suspense`, with an error boundary that offers a retry.
  - `data/lessons.js` merges every level eagerly. It is for scripts and tests only: **the app must never import it**, or all content goes back into the main bundle.
  - Pages other than `Home` are lazy-loaded in `App.jsx`.
- **Notes for Tamil speakers** (`data/tamil-notes/<level>.js`, keyed by lesson id): optional contrastive notes `{ contrast, mistakes[{wrong, right, why}], examples[{fr, ta}], tip }`, merged by `mergeLevel` as `lesson.tamilNotes` and shown by `components/TamilNotes.jsx`. 14 lessons have them so far; they must be reviewed by a Tamil-speaking French teacher. `check:content` validates their shape.
- **Adding a lesson:** use the next free `id` for that level, add the id to the topic in `programme.js`, then run `npm run build:index`. Progress rows reference lessons by `(level, id)`, so never renumber or reuse an id.
- **Illustrations** are drawn by `components/LessonVisual.jsx` with HTML, CSS and SVG, so there are no image files. The types are `cards`, `table`, `formula`, `timeline`, `compare`, `clocks`, `positions` and `letter`; their data shapes are documented at the top of `data/visuals.js`. In a `table` cell, text between `|` marks is highlighted, for example `parl|e` or `|me| lève`.
- `npm run check:content` runs `scripts/check-content.mjs`, which loads the data through Vite. It checks for duplicate ids, quiz answers that point outside their options, duplicate quiz questions or options, a missing cover, unknown visual types, and programme topics that point to a missing lesson. Run it after editing any content.
- `hooks/useProgress.js` returns a map keyed by `"A1-3"` (built with `progressKey()` in `lib/progress.js`). `saveLessonResult` keeps only the best score.
- **French audio** (see docs/AUDIO-FRANCAIS.md): `speakFrench` picks the most natural installed voice, cleans notations, and reads breath groups / word groups one by one with real silences between them, in three modes (`SPEECH_MODES`: slow, normal, repeat; chosen with `SpeechModeSelector`, remembered in localStorage, default by level via `setSpeechContextLevel`). Chrome ignores the rate with local Windows voices, so slowing relies on the pauses, never on stretching the voice. Groups are never cut after a bound word (liaison). `SpeakableText` makes each French word tappable. Tamil is unchanged (one utterance, rate 1).
- `lib/speech.js` wraps the Web Speech API (free, in the browser) for French (`fr-FR`) and Tamil (`ta-IN`): `speak`/`listen` take a `lang`, with `speakFrench`/`speakTamil`/`listenFrench`/`listenTamil` shortcuts. A Tamil voice is often missing on desktops, so `SpeakButton lang={TAMIL}` only appears when `useHasVoice` finds one (voices load asynchronously). Recognition only works in Chrome, Edge and Safari, so the UI hides the mic where it isn't supported; recognition errors go through `speechErrorMessage()` (Tamil).
- **Exercises** (`components/practice/`, shown in every lesson above the quiz) are generated from the lesson's `vocabulary` by the pure functions in `lib/exercises.js`: flashcards, matching, listening (4 distinct Tamil meanings), typing (accent keys; a missing accent counts as "almost"), word ordering (3–10-word items) and pronunciation (score from the recognition alternatives). Items with variants (`/`), parentheses, ellipses or lists are excluded from typing, ordering and pronunciation (`isCleanItem`). Practice results are not saved; only the quiz score is.
- `lib/tutor.js` calls the edge function through `supabase.functions.invoke`. The tutor is off unless `VITE_TUTOR_ENABLED=true` (paid API: the owner's decision); the page then shows a banner and disables input. The mic can be French or Tamil.

**Backend (`supabase/`)**
- `migrations/` holds the schema, RLS policies, and triggers. `handle_new_user` copies signup metadata (`full_name`, `gender`, `date_of_birth`, `phone`) from `auth.users.raw_user_meta_data` into `profiles`. All tables use RLS that limits each user to their own rows. `tutor_usage` can only be written through the `increment_tutor_usage()` RPC, which is `security definer`.
- **New Supabase projects grant nothing by default** (tables: only `Dxtm` to `anon`/`authenticated`; functions: no `EXECUTE`). Every new table or RPC needs explicit `grant`s in its migration, and `scripts/test-db.mjs` (which reproduces those defaults) must cover them; add each new migration to `LATER_NAMES` there.
- `supabase/verification/*.sql` are single-transaction scripts ending in `ROLLBACK`, run on the TEST project with `npx supabase db query --linked -f <file>` and also locally by `test:db`.
- `functions/ai-tutor/index.ts` is a Deno edge function that works like this:
  - It authenticates the caller's JWT and enforces the student's plan limit through `consume_tutor_message()`.
  - It calls Claude (`claude-opus-5-5`, `effort: low`, with server-side refusal fallbacks enabled).
  - The model replies in a `FR: ... / TA: ...` text format, which the function parses into `{ french, tamil }`. The frontend reads only `french` aloud.
  - The `ANTHROPIC_API_KEY` secret lives only in Supabase and must never be put in a `VITE_` variable.

## Styling

The CSS is plain, with no framework. Design tokens are on `:root` in `src/index.css`, and the font stack puts Tamil fonts first. All component styles are in `src/App.css`, in numbered sections. Use the shared classes `primary-button`, `secondary-button`, `section`, `section-heading`, `lesson-block`, `hint`, and `auth-input`.
