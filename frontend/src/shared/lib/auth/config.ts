import { betterAuth } from 'better-auth';
import { db } from '../database';

const secret = process.env.BETTER_AUTH_SECRET;
if (!secret || secret.length < 32) {
  throw new Error('Set BETTER_AUTH_SECRET with pnpm -C frontend auth:setup');
}

export const auth = betterAuth({
  appName: 'Fitplace',
  baseURL: process.env.BETTER_AUTH_URL ?? 'http://localhost:3000',
  secret,
  database: db,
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
