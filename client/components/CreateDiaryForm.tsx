"use client";

import { useState } from "react";
import { useCreateDiary } from "@/hooks/use-diaries";

export function CreateDiaryForm() {
  const [title, setTitle] = useState("");
  const createDiary = useCreateDiary();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    createDiary.mutate({ title: trimmed }, { onSuccess: () => setTitle("") });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nuovo diario..."
        disabled={createDiary.isPending}
      />
      <button type="submit" disabled={createDiary.isPending}>
        {createDiary.isPending ? "..." : "Aggiungi"}
      </button>

      {createDiary.isError && <p>Impossibile creare il diario</p>}
    </form>
  );
}
