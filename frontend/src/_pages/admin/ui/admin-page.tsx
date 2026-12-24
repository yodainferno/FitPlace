import { requireModeratorAccess } from '@/src/shared/api';

export async function AdminPage() {
  await requireModeratorAccess();

  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-5 py-7 map:px-8">
      <h1 className="text-2xl font-semibold">Админка</h1>
    </main>
  );
}
