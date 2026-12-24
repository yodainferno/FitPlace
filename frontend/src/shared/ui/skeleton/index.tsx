export function Skeleton({ label }: { label: string }) {
  return (
    <div role="status" className="space-y-3 py-3 motion-safe:animate-pulse">
      <span className="sr-only">{label}</span>
      <div className="h-5 w-2/3 rounded bg-foreground/10" />
      <div className="h-3 rounded bg-foreground/10" />
      <div className="h-3 w-4/5 rounded bg-foreground/10" />
    </div>
  );
}
