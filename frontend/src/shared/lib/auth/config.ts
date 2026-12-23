import { mkdirSync, chmodSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import Database from 'better-sqlite3';
import { betterAuth } from 'better-auth';

const secret = process.env.BETTER_AUTH_SECRET;
if (!secret || secret.length < 32) {
  throw new Error('Set BETTER_AUTH_SECRET with pnpm -C frontend auth:setup');
}

const databasePath = resolve(
  process.env.AUTH_DATABASE_PATH ?? '.data/auth.sqlite',
);
mkdirSync(dirname(databasePath), { recursive: true, mode: 0o700 });
export const authDatabase = new Database(databasePath);
chmodSync(databasePath, 0o600);
authDatabase.pragma('foreign_keys = ON');

export const auth = betterAuth({
  appName: 'Fitplace',
  baseURL: process.env.BETTER_AUTH_URL ?? 'http://localhost:3000',
  secret,
  database: authDatabase,
  emailAndPassword: { enabled: true },
  user: {
    additionalFields: {
      role: {
        type: ['user', 'moderator'],
        required: true,
        defaultValue: 'user',
        input: false,
      },
    },
  },
});
