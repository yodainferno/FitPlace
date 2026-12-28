import { chmodSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import Database from 'better-sqlite3';

// Keep existing local databases accessible until their env files are updated.
const databasePath = resolve(
  process.env.DATABASE_PATH ||
    process.env.AUTH_DATABASE_PATH ||
    '.data/fitplace.sqlite',
);

mkdirSync(dirname(databasePath), { recursive: true, mode: 0o700 });
export const db = new Database(databasePath);
chmodSync(databasePath, 0o600);
db.pragma('foreign_keys = ON');
