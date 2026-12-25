# Nat Geo Next.js

A National Geographic style magazine site with articles, categories and user accounts, in English and Georgian.

Live: https://nat-geo-nextjs.vercel.app

Demo project, not affiliated with National Geographic.

## Stack

Next.js 15, React 19, TypeScript, Tailwind CSS, Supabase, next-intl

## Setup

Requires [Bun](https://bun.sh) and a Supabase project.

1. Install dependencies:

   ```bash
   bun install
   ```

2. Create `.env` with your Supabase project's values:

   ```
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   ```

3. Start the app at http://localhost:3000:

   ```bash
   bun run dev
   ```

The build reads articles from Supabase, so `bun run build` fails if these variables are missing or wrong.

## Scripts

| Command                | What it does                            |
| ---------------------- | --------------------------------------- |
| `bun run dev`          | Start the dev server                    |
| `bun run build`        | Build for production                    |
| `bun run start`        | Run the production build                |
| `bun run lint`         | Run ESLint                              |
| `bun run format`       | Format files with Prettier              |
| `bun run update-types` | Regenerate database types from Supabase |
