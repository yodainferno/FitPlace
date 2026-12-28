# Auth Foundation

Better Auth handles email/password authentication and database sessions.
Accounts, sessions and favorites share `frontend/.data/fitplace.sqlite`.
Places still come from the mock API.

From the repository root:

```bash
pnpm -C frontend auth:setup
pnpm -C frontend db:migrate
```

`auth:setup` fills missing settings in `.env.local` and generates a secret without
printing it. It does not replace existing nonempty values. Configure
`BETTER_AUTH_URL` to match the actual frontend URL if you change ports.
Restart the dev server after changing environment variables.

`db:migrate` runs Better Auth's built-in migrations, then applies
`scripts/migrations/favorites.sql`. Run it after schema changes, not on
every request. The old `auth:migrate` command remains an alias.

`DATABASE_PATH` is relative to `frontend/` unless absolute. Existing setups
using `AUTH_DATABASE_PATH` keep their database until you set `DATABASE_PATH`.
When renaming the variable, keep its value unless you also move the database.

## Files

- `src/shared/lib/database/index.ts`: shared SQLite connection and foreign keys.
- `src/shared/lib/auth/config.ts`: Better Auth configuration; also used
  by the migration script.
- `src/shared/lib/auth/index.ts`: server-only application entry point.
- `src/shared/lib/auth-client/index.ts`: browser client; no imports from server config.
- `src/app/api/auth/[...all]/route.ts`: Better Auth HTTP endpoints.

The role defaults to `user` and cannot be supplied by public signup input.

Local env files and SQLite data are ignored by Git. Never publish the mock API
as an unprotected writable backend; it remains a local development dependency.
SQLite needs persistent local storage, so this setup is not directly suitable
for ephemeral/serverless deployments.
