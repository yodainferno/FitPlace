import { getSession } from '@/src/shared/lib/auth';

import { redirect } from 'next/navigation';

export async function requireModeratorAccess() {
  const session = await getSession();
  if (!session?.user) redirect('/auth?from=/admin');

  if (session.user.role !== 'moderator') redirect('/places');
}
