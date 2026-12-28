import { getSession } from '@/src/shared/lib/auth';
import { db } from '@/src/shared/lib/database';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return Response.json({ message: 'Войдите в аккаунт' }, { status: 401 });
  }

  const ids = db
    .prepare<[string], string>(
      'SELECT placeId FROM favorite WHERE userId = ? ORDER BY rowid DESC',
    )
    .pluck()
    .all(session.user.id);

  return Response.json(ids, {
    headers: { 'Cache-Control': 'private, no-store' },
  });
}
