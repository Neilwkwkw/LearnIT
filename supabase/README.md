# LearnIT Supabase SQL migrations

These SQL files establish the PostgreSQL data foundation for the LearnIT
Next.js application. The application currently reads only the published course
catalog from Supabase; other features remain mock-backed or unavailable.
Database migrations do not configure application credentials or deploy the
application.

## Important status

- The public course catalog is queried server-side when its public Supabase
  environment variables are configured. No other database-backed feature is
  enabled by the current application integration.
- The schema is designed for an empty development Supabase project.
- The project owner reported that migrations `001`–`007` executed
  successfully. This integration does not connect to or verify that project.
- Do not run this sequence against production data.
- D1-D18 remain unresolved. Decision-dependent operations are not enabled.
- The application must keep the Supabase service-role key server-side only.
- Direct browser writes are denied. No admin role membership or admin RLS
  policy exists yet.
- No data from the TypeScript mocks is seeded by these migrations.

See [`VERCEL_ENVIRONMENT.md`](./VERCEL_ENVIRONMENT.md) for the required public
environment variable names and Vercel setup instructions. `.env.example`
contains placeholders only.

## Prerequisites

1. Create or select a **development** Supabase project.
2. Confirm Supabase Auth is enabled.
3. Use a project with no pre-existing LearnIT tables or objects with the same
   names. These scripts intentionally fail on name conflicts instead of
   silently altering existing objects.
4. Open the Supabase SQL Editor with a database owner role.
5. Keep a copy of the exact scripts and verification output you run.

## Execution order

Run each file in order, as a separate SQL Editor execution:

1. `001_core_foundation.sql` — accounts, role vocabulary, courses, modules,
   lessons, landing-page course metadata, identity helper, and public catalog
   RLS.
2. `002_enrollment_progress.sql` — profile preferences, current enrollment,
   course progress, and lesson progress.
3. `003_trial_activation_grants.sql` — trial, activation key, redemption,
   grant, and revocation records.
4. `004_exercises.sql` — exercise catalog, immutable versions and grading
   snapshots, submissions, and reviews.
5. `005_quizzes.sql` — stable quiz identities, versions, questions, choices,
   keys, attempts, answers, results, and correction records.
6. `006_admin_audit.sql` — administrative activity and sensitive-read audit
   tables.
7. `007_account_deletion.sql` — idempotent deletion requests and retry-stage
   ledger.

After each file:

1. Confirm the editor reports successful completion.
2. If any statement fails, stop. Do not continue to the next file.
3. Inspect the error and database state before deciding whether a corrective
   migration is needed. Do not blindly rerun a partially uncertain execution.

Each migration uses an explicit transaction and contains no `DROP`, `DELETE`,
or truncation. PostgreSQL transactional DDL should roll back statements from a
failed transaction. If the editor reports a connection failure around `COMMIT`,
verify the resulting state before retrying.

## Verification

After all migrations succeed, run `verify.sql` in the same development project.
Expected access:

- `anon` and `authenticated` can read only published course, exercise, and quiz
  catalog metadata.
- Authenticated users can read only their own profile, enrollment, progress,
  trial/access, submission/review, attempt/result, and deletion-request rows.
- Browser roles have no data mutation grants.
- Sensitive lesson, exercise-version, quiz-question, answer-key, audit, and
  deletion-stage tables have no browser read policy.
- `service_role` has limited server-side table privileges and bypasses RLS.
  Never expose its key in browser code.

## Decision-gated operations

The schema stores records for several features, but that does not make the
workflows available. In particular:

- No Auth provisioning trigger or RPC is installed (D14).
- No account-role membership or Owner bootstrap is installed (D11, D12, D18).
- No entitlement decision, trial-start operation, grant scheduler, redemption
  operation, or revocation consequence is implemented (D1-D5).
- Enrollment reactivation and transition history are not implemented (D16).
- Quiz start, timing, expiration, unanswered scoring, replacement, submission,
  and result correction workflows are not implemented (D5-D10).
- Exercise submission/review authorization and numeric scoring workflows are
  not implemented (D5, D15, D18).
- Sensitive Admin read policy is not implemented (D11, D17).
- Account anonymization and retention jobs are not implemented (D13, D14).

Activation records can be categorized as trial or paid, matching the current
Admin mock. Paid keys retain the current PHP 50 issue price; trial records do
not assert a price. These labels do not activate access: trial records,
redemption, grant scheduling, and access checks still require trusted server
workflows and the pending decisions above.

RLS and grants are deny-by-default for these unavailable workflows. Do not
weaken them to make a frontend call succeed.

## Migration history

The repository currently has no Supabase CLI configuration or timestamped
`supabase/migrations/` history. These scripts are numbered for manual SQL Editor
execution; no custom migration tracking table is created. If Supabase CLI
migrations are adopted later, reconcile the manually applied schema first and
record the scripts in the CLI migration history without applying them twice.
