# Clinical Update Brief

A secure, team-ready workspace for structured NCD clinical-management update briefs.

## Deploy to Vercel with Supabase

1. Create a Supabase project.
2. In **SQL Editor**, run [`supabase/schema.sql`](./supabase/schema.sql).
3. In **Authentication → URL Configuration**, add your Vercel URL as the Site URL and add `https://YOUR-APP.vercel.app/auth/callback` to Redirect URLs.
4. In Vercel, import this GitHub repository and add these environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
5. Deploy. Vercel detects the Next.js app automatically.

## Add teammates

Each teammate must sign in once using the deployed app. Then, in Supabase SQL Editor, find your team ID and add them:

```sql
select id, name from public.teams;

insert into public.team_members (team_id, user_id)
select 'YOUR-TEAM-ID', id from auth.users where email = 'colleague@clinic.com';
```

## Clinical safety

This app stores review briefs, not patient records. Do not enter identifiable patient information. Verify all guideline summaries against the original source and applicable local protocol before changing clinical practice.
