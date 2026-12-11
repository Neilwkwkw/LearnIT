# Vercel environment variables

The public course catalog integration requires these variables at build and
runtime:

- `NEXT_PUBLIC_SUPABASE_URL` — the Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — the project's publishable key.

In Vercel, open the LearnIT project, go to **Settings → Environment Variables**,
and add both names for the environments where the app should run (Development,
Preview, and Production as appropriate). Redeploy after changing them because
`NEXT_PUBLIC_` values are included in the client build.

The publishable key is intended for browser use and is not an authorization
secret. Access remains constrained by PostgreSQL grants and RLS. Never place a
service-role or secret key in a `NEXT_PUBLIC_` variable, `.env.example`, or
browser code. Local values belong in the ignored `.env.local` file.

The catalog displays a configuration error when either variable is missing or
invalid; it does not fall back to mock catalog data. No live Supabase
connectivity has been verified by this repository change.
