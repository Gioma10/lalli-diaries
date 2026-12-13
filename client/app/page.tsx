"use client";

import { Button, Glass } from "glisse";
import { useRouter } from "next/navigation";
import { match } from "ts-pattern";
import { DiaryCard } from "@/components/DiaryCard";
import { ListSkeleton } from "@/components/skeletons";
import { useDiaries } from "@/hooks/use-diaries";

export default function Home() {
  const router = useRouter();
  const diariesQuery = useDiaries();

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-8 p-8">
      <header className="flex items-center justify-between gap-3">
        <h1 className="text-4xl font-semibold uppercase tracking-wide">
          Lalli Daries
        </h1>
        <Button variant="filled" onClick={() => router.push("/diaries")}>
          Tutti i diari
        </Button>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm uppercase tracking-wide text-white/60">
          Ultimi diari
        </h2>

        {match(diariesQuery)
          .with({ status: "pending" }, () => <ListSkeleton />)
          .with({ status: "error" }, () => (
            <Glass style={{ borderRadius: 24, padding: 20 }}>
              <p className="text-red-300">Errore nel caricamento</p>
            </Glass>
          ))
          .with({ status: "success", data: [] }, () => (
            <Glass style={{ borderRadius: 24, padding: 20 }}>
              <p className="text-white/70">Nessun diario ancora</p>
            </Glass>
          ))
          .with({ status: "success" }, ({ data }) => (
            <div className="grid gap-3 sm:grid-cols-2">
              {data.slice(0, 6).map((diary) => (
                <DiaryCard key={diary.id} diary={diary} />
              ))}
            </div>
          ))
          .exhaustive()}
      </section>
    </main>
  );
}
