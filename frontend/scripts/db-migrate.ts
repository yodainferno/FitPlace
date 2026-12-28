import { existsSync, readFileSync } from 'node:fs';
import { getMigrations } from 'better-auth/db/migration';

for (const file of ['.env.local', '.env']) {
  if (existsSync(file)) process.loadEnvFile(file);
}

async function main() {
  const { db } = await import('../src/shared/lib/database');
  try {
    const { auth } = await import('../src/shared/lib/auth/config');
    const { runMigrations } = await getMigrations(auth.options);
    await runMigrations();
    db.exec(readFileSync('scripts/migrations/favorites.sql', 'utf8'));
    console.log('Fitplace database migrated.');
  } finally {
    if (db.open) db.close();
  }
}

main().catch((error: unknown) => {
  console.error(
    error instanceof Error ? error.message : 'Database migration failed',
  );
  process.exitCode = 1;
});
