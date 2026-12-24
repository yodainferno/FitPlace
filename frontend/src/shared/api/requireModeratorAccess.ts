import { auth } from '@/src/shared/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export async function requireModeratorAccess() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session || !session.user) redirect('/auth?from=/admin');

  if (session?.user.role !== 'moderator') redirect('/places');
}
