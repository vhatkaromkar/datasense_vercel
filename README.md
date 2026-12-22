# DataSense

A full-stack analytics workspace built with Next.js, TypeScript and Supabase.

## Features in this foundation
- Email/password account creation and sign-in.
- Supabase session handling with server-side cookie refresh.
- Private per-user file storage for CSV and Excel uploads.
- Dataset metadata and a 200-row analysis preview in PostgreSQL.
- Interactive category charts, dataset list, delete and private signed download links.
- Excel and CSV preview exports.

## Stack
- Next.js App Router + TypeScript
- Supabase Auth, PostgreSQL, Storage and Row Level Security
- Recharts and SheetJS
- Deployable to Vercel

## Local setup
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local` and fill in the Supabase project URL and anon/publishable key.
3. In the Supabase SQL Editor, run `supabase/schema.sql`.
4. In Supabase Authentication settings, configure the site URL and redirect URL `http://localhost:3000/auth/callback`.
5. Run `npm install`, then `npm run dev`.

## Deploy
Import this repository into Vercel, add the two environment variables from `.env.example`, and deploy. Add your production URL plus `/auth/callback` to Supabase Auth's allowed redirect URLs.

## Security notes
- The storage bucket is private. RLS policies scope dataset rows and file paths to the authenticated user's UUID.
- Do not commit real secrets or put a service-role key in browser code.
- The chart and export actions currently operate on the first 200-row preview. The original uploaded file is retained privately in Storage. A later processing job can add full-file analytics and scalable pagination.
- Sharing creates a signed download URL that expires after one hour. Anyone holding the link can access the file until expiry; share it carefully.

## Current limitations / next milestones
- Add server-side full-file processing for large datasets, saved dashboard definitions, richer filtering/pivot tools, scheduled report generation and explicit shared-workspace permissions.
- PDF report generation is not included yet.
