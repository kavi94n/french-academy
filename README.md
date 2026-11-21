# French Academy (பிரெஞ்சு அகாடமி)

A French course for Tamil speakers, covering CEFR levels A1 to B2. It has lessons with audio pronunciation, quizzes, progress tracking, and an AI conversation tutor you can talk to by voice.

- **Frontend:** React 19, Vite, React Router
- **Backend:** Supabase (Auth, Postgres with row-level security, Edge Functions)
- **AI tutor:** Supabase Edge Function that calls the Claude API (`claude-opus-5-5`), with browser speech recognition and synthesis

## 1. Run the frontend

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase URL + publishable key
npm run dev
```

## 2. Set up the Supabase backend

**Database.** Run [supabase/migrations/20261119000000_init.sql](supabase/migrations/20261119000000_init.sql) in one of two ways:
- open Supabase dashboard → SQL Editor and paste the file, or
- with the CLI: `npx supabase link --project-ref <ref>` and then `npx supabase db push`.

This creates:
- `profiles`: filled automatically from the signup form by a trigger on `auth.users`
- `lesson_progress`: the best quiz score for each user and lesson
- `tutor_usage` plus `increment_tutor_usage()`: a daily cap on AI tutor messages

Row-level security is on for every table, so each user can only read and write their own rows.

**AI tutor function.**

```bash
npx supabase functions deploy ai-tutor
npx supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
npx supabase secrets set TUTOR_DAILY_LIMIT=50   # optional, default 50 messages/user/day
```

**Auth settings.** In the dashboard, go to Authentication → URL Configuration:
- set **Site URL** to your deployed URL
- add `http://localhost:5173/**` and your production URL to **Redirect URLs**, so the email confirmation and password-reset links work

## 3. Deploy

`npm run build` writes a static site to `dist/`. This is a single-page app, so configure your host to serve `index.html` for every path:
- Netlify: a `_redirects` file with `/* /index.html 200`
- Vercel: a rewrite to `/index.html`

## Routes

| Path | Page |
|---|---|
| `/` | Home page |
| `/cours` | Level picker |
| `/cours/:niveau` | Lesson list for a level |
| `/cours/:niveau/:lessonId` | Lesson: explanation, vocabulary with audio, quiz |
| `/connexion` | Login |
| `/inscription` | Sign up |
| `/mot-de-passe-oublie` | Forgot password |
| `/nouveau-mot-de-passe` | Reset password |
| `/tableau-de-bord` | Progress dashboard (login required) |
| `/tuteur` | AI voice tutor (login required) |
