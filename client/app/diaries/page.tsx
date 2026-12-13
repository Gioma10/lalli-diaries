"use client";

import Link from "next/link";
import { CreateDiaryForm } from "@/components/CreateDiaryForm";
import { useDiaries } from "@/hooks/use-diaries";

export default function DiariesPage() {
  const { data: diaries, isPending, isError } = useDiaries();

  return (
    <div>
      <Link href="/">← Home</Link>
      <h1>Tutti i diari</h1>

      {isPending && <p>Caricamento...</p>}
      {isError && <p>Errore nel caricamento dei diari</p>}

      <ul>
        {diaries?.map((diary) => (
          <li key={diary.id}>
            <Link href={`/diaries/${diary.id}`}>{diary.title}</Link>
          </li>
        ))}
      </ul>

      {diaries?.length === 0 && <p>Nessun diario ancora</p>}

      <CreateDiaryForm />
    </div>
  );
}
