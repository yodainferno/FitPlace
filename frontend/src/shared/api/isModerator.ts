import { auth } from '@/src/shared/lib/auth';
import { headers } from 'next/headers';

export async function isModerator() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return session?.user.role === 'moderator';
}
