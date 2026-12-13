"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useDeletePage, usePage, useUpdatePage } from "@/hooks/use-diaries";
import type { DiaryPage } from "@/lib/types";

export default function PageView() {
  const { diaryId, pageId } = useParams<{
    diaryId: string;
    pageId: string;
  }>();
  const { data: page, isPending, isError } = usePage(diaryId, pageId);

  if (isPending) return <p>Caricamento...</p>;
  if (isError) return <p className="text-red-500">Pagina non trovata</p>;

  // key: cambiando pagina il form riparte con i dati nuovi
  return <PageForm key={page.id} diaryId={diaryId} page={page} />;
}

function PageForm({ diaryId, page }: { diaryId: string; page: DiaryPage }) {
  const router = useRouter();
  const [title, setTitle] = useState(page.title);
  const [date, setDate] = useState(page.date);
  const [content, setContent] = useState(page.content);

  const updatePage = useUpdatePage(diaryId, page.id);
  const deletePage = useDeletePage(diaryId);

  const isDirty =
    title !== page.title || date !== page.date || content !== page.content;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    updatePage.mutate({ title: title.trim(), date, content });
  };

  const handleDelete = () => {
    if (!window.confirm("Eliminare questa pagina?")) return;
    deletePage.mutate(page.id, {
      onSuccess: () => router.push(`/diaries/${diaryId}`),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-2xl flex-col gap-4"
    >
      <div className="flex gap-3">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Titolo"
          className="text-lg font-medium"
        />
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-44"
        />
      </div>

      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Scrivi qui..."
        className="min-h-96"
      />

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={!isDirty || updatePage.isPending}>
          {updatePage.isPending ? "Salvataggio..." : "Salva"}
        </Button>

        <Button
          type="button"
          variant="destructive"
          onClick={handleDelete}
          disabled={deletePage.isPending}
        >
          Elimina
        </Button>

        {updatePage.isError && (
          <span className="text-sm text-red-500">Salvataggio non riuscito</span>
        )}
        {updatePage.isSuccess && !isDirty && (
          <span className="text-sm text-muted-foreground">Salvato</span>
        )}
      </div>
    </form>
  );
}
