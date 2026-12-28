import 'server-only';
import { headers } from 'next/headers';
import { auth } from './config';
export { auth };
export { authDatabase } from './config';
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}
