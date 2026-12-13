"use client";

import { Button, Dialog, Glass, Input, SidebarTrigger, Toolbar } from "glisse";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { match } from "ts-pattern";
import { PageFormSkeleton } from "@/components/skeletons";
import { useDeletePage, usePage, useUpdatePage } from "@/hooks/use-diaries";
import type { DiaryPage } from "@/lib/types";
import { ArrowLeft } from "lucide-react";

export default function PageView() {
  const { diaryId, pageId } = useParams<{
    diaryId: string;
    pageId: string;
  }>();

  const pageQuery = usePage(diaryId, pageId);

  return match(pageQuery)
    .with({ status: "pending" }, () => <PageFormSkeleton />)
    .with({ status: "error" }, () => (
      <main className="flex h-dvh items-center justify-center bg-[#171714] p-5 text-red-300">
        Pagina non trovata
      </main>
    ))
    .with({ status: "success" }, ({ data }) => (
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

    updatePage.mutate(
      {
        title: title.trim(),
        date,
        content,
      },
      {
        onSuccess: () => {
          console.log("Pagina salvata correttamente");
        },
        onError: (error) => {
          console.error("Errore durante il salvataggio:", error);
        },
      },
    );
  };

  const handleDelete = () => {
    deletePage.mutate(page.id, {
      onSuccess: () => router.push(`/diaries/${diaryId}`),
    });
  };

  return (
    <main className="h-full min-h-0 overflow-hidden bg-[#171714] px-4 py-4 text-[#eae5da] sm:px-8 sm:py-6">
      <div className="mx-auto flex h-full w-full max-w-5xl flex-col gap-5">
        {/* Header */}

        {/* Header */}
        <header className="flex shrink-0 items-center justify-between">
          <Toolbar
            aria-label="Page navigation"
            items={[
              <div className="md:hidden">
                <SidebarTrigger />
              </div>,
              [
                {
                  label: "Back to diary",
                  icon: <ArrowLeft size={16} />,
                  onSelect: () => router.push(`/diaries`),
                },
              ],
              "spacer",
            ]}
          />
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#716e65]">
            Personal archive
          </span>
        </header>

        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col gap-4"
        >
          {/* Title and date */}
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1 space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-[#a69a80]">
                Page title
              </label>

              <Input
                aria-label="Titolo della pagina"
                placeholder="Untitled page"
                clearable
                value={title}
                onValueChange={setTitle}
              />
            </div>

            <div className="w-full space-y-2 sm:w-44">
              <label className="text-[10px] uppercase tracking-[0.2em] text-[#a69a80]">
                Date
              </label>

              <Input
                type="date"
                aria-label="Data della pagina"
                value={date}
                onValueChange={setDate}
              />
            </div>
          </div>

          {/* Writing area */}
          <Glass
            style={{
              borderRadius: 18,
              flex: 1,
              minHeight: 0,
              display: "flex",
              overflow: "hidden",
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start writing your thoughts..."
              aria-label="Contenuto della pagina"
              className="h-full min-h-0 w-full resize-none overflow-y-auto bg-transparent p-5 text-sm leading-7 text-[#eae5da] outline-none placeholder:text-[#716e65] sm:p-7"
            />
          </Glass>

          {/* Actions */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 text-xs">
              {match(updatePage)
                .with({ status: "error" }, () => (
                  <span className="text-red-300">Saving failed</span>
                ))
                .with({ status: "success" }, () =>
                  isDirty ? null : (
                    <span className="text-[#99958b]">
                      <span className="text-[#a69a80]">✓</span> Saved
                    </span>
                  ),
                )
                .otherwise(() => null)}
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                destructive
                onClick={() => setConfirmOpen(true)}
              >
                Delete
              </Button>

              <Button
                type="submit"
                variant="filled"
                loading={updatePage.isPending}
                disabled={!isDirty || !title.trim()}
              >
                Save changes
              </Button>
            </div>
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
      </div>
    </main>
  );
}
