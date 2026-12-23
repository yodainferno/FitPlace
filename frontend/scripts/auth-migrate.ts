import { existsSync } from 'node:fs';
import { getMigrations } from 'better-auth/db/migration';

for (const file of ['.env.local', '.env']) {
  if (existsSync(file)) process.loadEnvFile(file);
}

async function main() {
  const { auth, authDatabase } = await import('../src/shared/lib/auth/config');
  try {
    const { runMigrations } = await getMigrations(auth.options);
    await runMigrations();
    console.log('Auth database migrated.');
  } finally {
    if (authDatabase.open) authDatabase.close();
  }
}

main().catch((error: unknown) => {
  console.error(
    error instanceof Error ? error.message : 'Auth migration failed',
  );
  process.exitCode = 1;
});
