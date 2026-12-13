"use client";

import { Glass } from "glisse";
import Link from "next/link";
import { match } from "ts-pattern";
import { CreateDiaryForm } from "@/components/CreateDiaryForm";
import { DiaryCard } from "@/components/DiaryCard";
import { ListSkeleton } from "@/components/skeletons";
import { useDiaries } from "@/hooks/use-diaries";

export default function DiariesPage() {
  const diariesQuery = useDiaries();

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-8 p-8">
      <header className="flex flex-col gap-1">
        <Link href="/" className="text-sm text-white/60 hover:text-white">
          ← Home
        </Link>
        <h1 className="text-3xl font-semibold">Tutti i diari</h1>
      </header>

      <CreateDiaryForm />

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
            {data.map((diary) => (
              <DiaryCard key={diary.id} diary={diary} />
            ))}
          </div>
        ))
        .exhaustive()}
    </main>
  );
}
