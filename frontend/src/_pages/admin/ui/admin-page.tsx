import Link from 'next/link';
import { z } from 'zod';
import { Pencil } from 'lucide-react';
import { requestJson } from '@/src/shared/api';
import { requireModeratorAccess } from '@/src/shared/api/index.server';
import { getPlaceCategoryLabel } from '@/src/entities/place';

const statuses = {
  PUBLISHED: 'Опубликовано',
  IN_REVIEW: 'На проверке',
  REJECTED: 'Отклонено',
};
const rows = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    category: z.string().optional(),
    user_id: z.string().optional(),
    publishState: z.object({
      status: z.enum(['PUBLISHED', 'IN_REVIEW', 'REJECTED']),
    }),
  }),
);
export async function AdminPage({ searchParams }: PageProps<'/admin'>) {
  await requireModeratorAccess();
  const params = await searchParams;
  const query = typeof params.q === 'string' ? params.q.trim() : '';
  const status =
    typeof params.status === 'string' && Object.hasOwn(statuses, params.status)
      ? params.status
      : '';
  const result = await requestJson({
    path: '/places',
    checkResponseSchema: (data) => rows.parse(data),
  });
  if (result.state !== 'success')
    return (
      <main className="p-6" role="alert">
        Не удалось загрузить список мест.
      </main>
    );
  const visible = result.data.filter(
    (p) =>
      (!status || status === p.publishState.status) &&
      p.name.toLowerCase().includes(query.toLowerCase()),
  );
  const input =
    'min-w-0 rounded-md border border-border bg-background px-3 py-2';
  return (
    <main className="min-h-0 flex-1 overflow-auto px-5 py-8">
      <div className="mx-auto max-w-6xl space-y-5">
        <h1 className="text-3xl font-semibold">Управление местами</h1>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          {Object.entries(statuses).map(([key, label]) => (
            <span key={key}>
              {label}:{' '}
              <strong className="text-foreground">
                {
                  result.data.filter((p) => p.publishState.status === key)
                    .length
                }
              </strong>
            </span>
          ))}
        </div>
        <form
          action="/admin"
          key={JSON.stringify([query, status])}
          className="flex flex-wrap gap-2 text-sm"
        >
          <input
            type="search"
            className={input + ' flex-1 basis-60'}
            name="q"
            aria-label="Название места"
            placeholder="Название места"
            defaultValue={query}
          />
          <select
            className={input}
            name="status"
            defaultValue={status}
            aria-label="Статус"
          >
            <option value="">Все статусы</option>
            {Object.entries(statuses).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
          <button className="rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground">
            Найти
          </button>
          {(query || status) && (
            <Link className="p-2 text-primary" href="/admin">
              Сбросить
            </Link>
          )}
        </form>
        {!visible.length ? (
          <p>Мест не найдено</p>
        ) : (
          <div className="overflow-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface">
                <tr>
                  {[
                    'Место',
                    'Категория',
                    'ID автора',
                    'Статус',
                    'Действия',
                  ].map((h) => (
                    <th key={h} className="p-3">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-border hover:bg-surface"
                  >
                    <td className="min-w-48 p-3 font-medium">{p.name}</td>
                    <td className="p-3">{getPlaceCategoryLabel(p.category)}</td>
                    <td className="p-3">{p.user_id ?? '—'}</td>
                    <td className="whitespace-nowrap p-3">
                      {statuses[p.publishState.status]}
                    </td>
                    <td className="p-3">
                      {p.publishState.status === 'PUBLISHED' && (
                        <Link
                          prefetch={false}
                          href={
                            '/places/' +
                            encodeURIComponent(p.id) +
                            '#edit-place'
                          }
                          className="inline-flex items-center gap-2 text-primary hover:underline"
                        >
                          <Pencil size={14} />
                          Редактировать
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
