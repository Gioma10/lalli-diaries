"use client";

import Link from "next/link";
import { useDiaries } from "@/hooks/use-diaries";

export default function Home() {
  const { data: diaries, isPending, isError } = useDiaries();

  return (
    <div>
      <h1>Lalli Daries</h1>
      <Link href="/diaries">Tutti i diari</Link>

      <h2>Ultimi diari</h2>
      {isPending && <p>Caricamento...</p>}
      {isError && <p>Errore nel caricamento dei diari</p>}

      <ul>
        {diaries?.slice(0, 5).map((diary) => (
          <li key={diary.id}>
            <Link href={`/diaries/${diary.id}`}>{diary.title}</Link>
          </li>
        ))}
      </ul>

      {diaries?.length === 0 && <p>Nessun diario ancora</p>}
    </div>
  );
}
