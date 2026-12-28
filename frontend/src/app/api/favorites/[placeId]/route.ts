import { z } from 'zod';
import { requestJson } from '@/src/shared/api';
import { getSession } from '@/src/shared/lib/auth';
import { db } from '@/src/shared/lib/database';

const placeSchema = z.object({
  id: z.string(),
  publishState: z.object({ status: z.string() }),
});

async function changeFavorite(
  request: Request,
  { params }: RouteContext<'/api/favorites/[placeId]'>,
) {
  const session = await getSession();
  if (!session) {
    return Response.json({ message: 'Войдите в аккаунт' }, { status: 401 });
  }

  const { placeId } = await params;
  if (!/^[\w-]{1,128}$/.test(placeId)) {
    return Response.json({ message: 'Некорректный ID места' }, { status: 400 });
  }

  const userId = session.user.id;
  if (request.method === 'DELETE') {
    db.prepare('DELETE FROM favorite WHERE userId = ? AND placeId = ?').run(
      userId,
      placeId,
    );
    return Response.json({ placeId, isFavorite: false });
  }

  const place = await requestJson({
    path: `/places/${placeId}`,
    checkResponseSchema: (data) => placeSchema.parse(data),
  });
  if (place.state !== 'success') {
    if (place.state === 'error' && place.status === 404) {
      return Response.json({ message: 'Место не найдено' }, { status: 404 });
    }
    return Response.json({ message: 'Каталог недоступен' }, { status: 502 });
  }
  if (
    place.data.id !== placeId ||
    place.data.publishState.status !== 'PUBLISHED'
  ) {
    return Response.json({ message: 'Место не найдено' }, { status: 404 });
  }

  db.prepare(
    'INSERT INTO favorite (userId, placeId) VALUES (?, ?) ON CONFLICT (userId, placeId) DO NOTHING',
  ).run(userId, placeId);
  return Response.json({ placeId, isFavorite: true });
}

export { changeFavorite as PUT, changeFavorite as DELETE };
