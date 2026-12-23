# Auth Foundation

Better Auth handles email/password authentication and database sessions. SQLite
is stored in `frontend/.data/auth.sqlite`, separately from the places mock API.

From the repository root:

```bash
pnpm -C frontend auth:setup
pnpm -C frontend auth:migrate
```

`auth:setup` fills missing settings in `.env.local` and generates a secret without
printing it. It does not replace existing nonempty values. Configure
`BETTER_AUTH_URL` to match the actual frontend URL if you change ports.
Restart the dev server after changing environment variables.

`auth:migrate` uses Better Auth's built-in migration API to create missing tables
and columns. Run it explicitly after auth schema changes, not on every request.
This foundation uses the built-in SQLite adapter, not Drizzle.

## Files

- `src/shared/lib/auth/config.ts`: library and database configuration; also used
  by the migration script.
- `src/shared/lib/auth/index.ts`: server-only application entry point.
- `src/shared/lib/auth-client/index.ts`: browser client; no imports from server config.
- `src/app/api/auth/[...all]/route.ts`: Better Auth HTTP endpoints.

The role defaults to `user` and cannot be supplied by public signup input.
Assigning moderators, login UI, session checks and protected actions are the next
step. Existing edit actions are NOT protected by this foundation alone.

Local env files and SQLite data are ignored by Git. Never publish the mock API
as an unprotected writable backend; it remains a local development dependency.
SQLite needs persistent local storage, so this setup is not directly suitable
for ephemeral/serverless deployments.
