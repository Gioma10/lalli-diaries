import { Skeleton } from "@/components/ui/skeleton";

const ROW_IDS = ["a", "b", "c", "d", "e"];

// Righe di una lista (diari, pagine nella sidebar)
export function ListSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div
      className="flex flex-col gap-2"
      aria-busy="true"
      aria-label="Caricamento"
    >
      {ROW_IDS.slice(0, rows).map((id) => (
        <Skeleton key={id} className="h-9 w-full bg-white/10" />
      ))}
    </div>
  );
}

// Titolo + data, area di testo e bottoni dell'editor
export function PageFormSkeleton() {
  return (
    <div
      className="mx-auto flex max-w-2xl flex-col gap-3"
      aria-busy="true"
      aria-label="Caricamento"
    >
      <div className="flex flex-wrap gap-2">
        <Skeleton className="h-10 w-96 max-w-full rounded-full bg-white/10" />
        <Skeleton className="h-10 w-44 rounded-full bg-white/10" />
      </div>
      <Skeleton className="h-96 w-full rounded-2xl bg-white/10" />
      <div className="flex gap-2">
        <Skeleton className="h-10 w-20 rounded-full bg-white/10" />
        <Skeleton className="h-10 w-24 rounded-full bg-white/10" />
      </div>
    </div>
  );
}
