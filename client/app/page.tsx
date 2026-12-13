"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";

export default function Home() {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");

  const {
    data: diaries,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["diaries"],
    queryFn: api.diaries.list,
  });

  const createDiary = useMutation({
    mutationFn: api.diaries.create,
    onSuccess: () => {
      setTitle("");
      queryClient.invalidateQueries({ queryKey: ["diaries"] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    createDiary.mutate({ title: trimmed });
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <h1 className="mb-10 text-7xl uppercase">Lalli Daries</h1>

      <div className="flex w-80 flex-col gap-3 rounded-2xl border px-5 py-4">
        {isPending && <span>Caricamento...</span>}
        {isError && <span>Errore nel caricamento dei diari</span>}

        {diaries?.map((item) => (
          <span key={item.id}>{item.title}</span>
        ))}

        {diaries?.length === 0 && <span>Non c'è niente</span>}

        <form onSubmit={handleSubmit} className="mt-2 flex gap-2 border-t pt-3">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Nuovo diario..."
            disabled={createDiary.isPending}
          />
          <Button type="submit" disabled={createDiary.isPending}>
            {createDiary.isPending ? "..." : "Aggiungi"}
          </Button>
        </form>

        {createDiary.isError && (
          <span className="text-sm text-red-500">
            Impossibile creare il diario
          </span>
        )}
      </div>
    </div>
  );
}
