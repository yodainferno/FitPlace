import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, appendFileSync, chmodSync } from 'node:fs';
import { parseEnv } from 'node:util';

const file = '.env.local';
const existing = existsSync(file) ? readFileSync(file, 'utf8') : '';
const env = parseEnv(existing);
const additions: string[] = [];

if (!env.NEXT_PUBLIC_MOCK_API_URL)
  additions.push('NEXT_PUBLIC_MOCK_API_URL=http://localhost:8000');
if (!env.BETTER_AUTH_URL)
  additions.push('BETTER_AUTH_URL=http://localhost:3000');
if (!env.DATABASE_PATH && !env.AUTH_DATABASE_PATH)
  additions.push('DATABASE_PATH=.data/fitplace.sqlite');
if (!env.BETTER_AUTH_SECRET)
  additions.push(`BETTER_AUTH_SECRET=${randomBytes(32).toString('base64')}`);

if (additions.length)
  appendFileSync(file, `\n${additions.join('\n')}\n`, { mode: 0o600 });
chmodSync(file, 0o600);
console.log(
  'Local auth environment ready. Existing nonempty values were preserved; no secrets printed.',
);
