# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

French Academy (பிரெஞ்சு அகாடமி) teaches French (CEFR A1–B2) to **Tamil speakers**. Follow these language conventions:
- user-facing copy is in Tamil
- the French language content is in French
- route paths and many code comments are in French (`/cours`, `/connexion`, `/tableau-de-bord`, `/tuteur`)

The frontend is React 19 + Vite + react-router-dom v7, in plain JS/JSX (no TypeScript). The backend is Supabase. There is no test framework. Setup and deploy steps are in [README.md](README.md).

## Commands

Run these from `french-academy/`:

- `npm run dev`: Vite dev server
- `npm run build`: production build to `dist/`
- `npm run lint`: ESLint (flat config: recommended rules, `react-hooks`, `react-refresh`). It only lints `*.js`/`*.jsx`, not the Deno function.
- `npm run check:content`: validate the lesson data against the programme
- `npx supabase db push`: apply migrations to the linked project
- `npx supabase functions deploy ai-tutor`: deploy the tutor function

`.env.local` needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (see `.env.example`).

## Architecture

**Frontend (`src/`)**
- `main.jsx` nests the providers as `BrowserRouter` → `AuthProvider` → `App`. `App.jsx` is only the layout and route table.
- Auth state comes from `useAuth()` (`hooks/useAuth.js`). The context object is in `context/auth-context.js` and the provider in `context/AuthProvider.jsx`. They are split this way to satisfy `react-refresh/only-export-components`. The provider exposes `user`, `profile` (a row from `public.profiles`), `displayName`, `loading`, `updateProfile`, and `signOut`.
- `ProtectedRoute` guards `/tableau-de-bord` and `/tuteur`. It redirects to `/connexion` with `state.from`, and `Login` sends the user back there afterwards.
- `ScrollManager` handles `#hash` scrolling and scroll-to-top, because React Router does neither.
- **The course follows the official programme** in `data/programme.js`. Each level (A1–B2) has three sections, `grammaire`, `conjugaison` and `vocabulaire`, and their topics keep the programme's numbering. Each topic lists the lesson ids that teach it; several topics can share a lesson. The level page (`pages/CourseDetail.jsx`) is drawn from this file. Lesson prev/next and the dashboard's "next lesson" both follow programme order, via `getOrderedLessons()`. A lesson the programme doesn't reference is shown under "Compléments".
- **Course content is static data**, not stored in the database. Each lesson has these fields:
  - `id`, `title` (Tamil), `french` (the programme topic), `description`
  - `explanation[]`
  - `vocabulary[{fr, ta, emoji?}]`: when the items have an `emoji`, the vocabulary is shown as picture cards
  - `quiz[{question, options, answer}]`, where `answer` is the index of the correct option
- **Where lessons live:**
  - The original 44 lessons are in `data/lessons.js`.
  - The programme lessons are in `data/content/<level>-<section>.js`, for example `a1-grammaire.js` or `b1-grammaire-2.js`. `lessons.js` merges them with `import.meta.glob`, taking the level from the file-name prefix.
  - Programme lessons carry their own `cover` and `visuals`. The original 44 get theirs from `data/visuals.js`, keyed by `"A1-3"`.
- **Adding a lesson:** use the next free `id` for that level and add the id to the topic in `programme.js`. Progress rows reference lessons by `(level, id)`, so never renumber or reuse an id.
- **Illustrations** are drawn by `components/LessonVisual.jsx` with HTML, CSS and SVG, so there are no image files. The types are `cards`, `table`, `formula`, `timeline`, `compare`, `clocks`, `positions` and `letter`; their data shapes are documented at the top of `data/visuals.js`. In a `table` cell, text between `|` marks is highlighted, for example `parl|e` or `|me| lève`.
- `npm run check:content` runs `scripts/check-content.mjs`, which loads the data through Vite. It checks for duplicate ids, quiz answers that point outside their options, duplicate quiz questions or options, a missing cover, unknown visual types, and programme topics that point to a missing lesson. Run it after editing any content.
- `hooks/useProgress.js` returns a map keyed by `"A1-3"` (built with `progressKey()` in `lib/progress.js`). `saveLessonResult` keeps only the best score.
- `lib/speech.js` wraps the Web Speech API, using `fr-FR` for both text-to-speech and recognition. Recognition only works in Chrome, Edge and Safari, so the UI hides the mic button where it isn't supported. `lib/tutor.js` calls the edge function through `supabase.functions.invoke`.

**Backend (`supabase/`)**
- `migrations/` holds the schema, RLS policies, and triggers. `handle_new_user` copies signup metadata (`full_name`, `gender`, `date_of_birth`, `phone`) from `auth.users.raw_user_meta_data` into `profiles`. All tables use RLS that limits each user to their own rows. `tutor_usage` can only be written through the `increment_tutor_usage()` RPC, which is `security definer`.
- `functions/ai-tutor/index.ts` is a Deno edge function that works like this:
  - It authenticates the caller's JWT and enforces the `TUTOR_DAILY_LIMIT` cap through the RPC.
  - It calls Claude (`claude-opus-5-5`, `effort: low`, with server-side refusal fallbacks enabled).
  - The model replies in a `FR: ... / TA: ...` text format, which the function parses into `{ french, tamil }`. The frontend reads only `french` aloud.
  - The `ANTHROPIC_API_KEY` secret lives only in Supabase and must never be put in a `VITE_` variable.

## Styling

The CSS is plain, with no framework. Design tokens are on `:root` in `src/index.css`, and the font stack puts Tamil fonts first. All component styles are in `src/App.css`, in numbered sections. Use the shared classes `primary-button`, `secondary-button`, `section`, `section-heading`, `lesson-block`, `hint`, and `auth-input`.
