"use client";

import { Button, Dialog, Glass, Input } from "glisse";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { match } from "ts-pattern";
import { PageFormSkeleton } from "@/components/skeletons";
import { useDeletePage, usePage, useUpdatePage } from "@/hooks/use-diaries";
import type { DiaryPage } from "@/lib/types";

export default function PageView() {
  const { diaryId, pageId } = useParams<{
    diaryId: string;
    pageId: string;
  }>();
  const pageQuery = usePage(diaryId, pageId);

  return match(pageQuery)
    .with({ status: "pending" }, () => <PageFormSkeleton />)
    .with({ status: "error" }, () => (
      <p className="text-red-300">Pagina non trovata</p>
    ))
    .with({ status: "success" }, ({ data }) => (
      // key: cambiando pagina il form riparte con i dati nuovi
      <PageForm key={data.id} diaryId={diaryId} page={data} />
    ))
    .exhaustive();
}

function PageForm({ diaryId, page }: { diaryId: string; page: DiaryPage }) {
  const router = useRouter();
  const [title, setTitle] = useState(page.title);
  const [date, setDate] = useState(page.date);
  const [content, setContent] = useState(page.content);
  const [confirmOpen, setConfirmOpen] = useState(false);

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
    deletePage.mutate(page.id, {
      onSuccess: () => router.push(`/diaries/${diaryId}`),
    });
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-2xl flex-col gap-3"
      >
        <div className="flex flex-wrap items-center gap-2">
          <div className="min-w-0 flex-1">
            <Input
              aria-label="Titolo della pagina"
              placeholder="Titolo"
              clearable
              value={title}
              onValueChange={setTitle}
            />
          </div>
          <div className="w-44">
            <Input
              type="date"
              aria-label="Data della pagina"
              value={date}
              onValueChange={setDate}
            />
          </div>
        </div>

        <Glass style={{ borderRadius: 24 }}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Scrivi qui..."
            aria-label="Contenuto della pagina"
            className="min-h-96 w-full resize-y bg-transparent p-5 text-white outline-none placeholder:text-white/40"
          />
        </Glass>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="submit"
            variant="filled"
            loading={updatePage.isPending}
            disabled={!isDirty}
          >
            Salva
          </Button>

          <Button
            type="button"
            destructive
            onClick={() => setConfirmOpen(true)}
          >
            Elimina
          </Button>

          {match(updatePage)
            .with({ status: "error" }, () => (
              <span className="text-sm text-red-300">
                Salvataggio non riuscito
              </span>
            ))
            .with({ status: "success" }, () =>
              isDirty ? null : (
                <span className="text-sm text-white/60">Salvato</span>
              ),
            )
            .otherwise(() => null)}
        </div>
      </form>

      <Dialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Eliminare questa pagina?"
        description="L'operazione non si può annullare."
        actions={
          <>
            <Button onClick={() => setConfirmOpen(false)}>Annulla</Button>
            <Button
              destructive
              loading={deletePage.isPending}
              onClick={handleDelete}
            >
              Elimina
            </Button>
          </>
        }
      />
    </>
  );
}
