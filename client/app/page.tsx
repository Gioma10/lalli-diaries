"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export default function Home() {
  const {
    data: diaries,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["diaries"],
    queryFn: api.diaries.list,
  });

  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <h1 className="mb-10 text-7xl uppercase">Lalli Daries</h1>

      <div className="flex flex-col rounded-2xl border px-5 py-3">
        {isPending && <span>Caricamento...</span>}

        {isError && <span>Errore nel caricamento dei diari</span>}

        {diaries?.map((item) => (
          <span key={item.id}>{item.title}</span>
        ))}

        {diaries?.length === 0 && <span>Non c'è niente</span>}
      </div>
    </div>
  );
}
