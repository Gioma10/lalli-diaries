"use client";

import { Button, Input } from "glisse";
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
    <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
      <div className="min-w-0 flex-1">
        <Input
          aria-label="Titolo del nuovo diario"
          placeholder="Nuovo diario..."
          clearable
          value={title}
          onValueChange={setTitle}
        />
      </div>
      <Button type="submit" variant="filled" loading={createDiary.isPending}>
        Aggiungi
      </Button>

      {createDiary.isError && (
        <p className="w-full text-sm text-red-300">
          Impossibile creare il diario
        </p>
      )}
    </form>
  );
}
