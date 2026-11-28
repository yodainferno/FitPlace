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
        <p
          className="px-4 py-6 text-[13px] text-muted-foreground"
          role="status"
        >
          Загружаем места...
        </p>
      </div>
    </main>
  );
}
