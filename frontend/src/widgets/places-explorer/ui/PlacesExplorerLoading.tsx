import { Skeleton } from '@/src/shared/ui/skeleton';
export function PlacesExplorerLoading() {
  return (
    <main
      className="relative min-h-0 w-full flex-1 overflow-hidden bg-surface text-foreground"
      lang="ru"
      aria-busy="true"
    >
      <div className="absolute top-4 left-4 w-[min(18rem,calc(100%-2rem))] rounded-lg border border-border bg-background shadow-panel">
        <div className="flex items-center border-b border-border p-4">
          <h1 className="text-base font-semibold">Места для открытий</h1>
        </div>
        <div className="px-4">
          <Skeleton label="Загружаем места" />
        </div>
      </div>
    </main>
  );
}
