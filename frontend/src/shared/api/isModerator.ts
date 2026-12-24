import { getSession } from '@/src/shared/lib/auth';

export async function isModerator() {
  const session = await getSession();
  return session?.user.role === 'moderator';
}
