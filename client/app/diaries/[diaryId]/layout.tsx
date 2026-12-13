"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useCreatePage, useDiary, usePages } from "@/hooks/use-diaries";

export default function DiaryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { diaryId, pageId } = useParams<{
    diaryId: string;
    pageId?: string;
  }>();
  const router = useRouter();

  const { data: diary } = useDiary(diaryId);
  const { data: pages, isPending, isError } = usePages(diaryId);
  const createPage = useCreatePage(diaryId);

  const handleNewPage = () => {
    createPage.mutate(
      {
        title: "Senza titolo",
        content: "",
        // data locale in formato YYYY-MM-DD
        date: new Date().toLocaleDateString("sv-SE"),
      },
      {
        onSuccess: (page) => router.push(`/diaries/${diaryId}/${page.id}`),
      },
    );
  };

  return (
    <div className="flex h-screen">
      <aside className="flex w-72 shrink-0 flex-col border-r">
        <header className="flex flex-col gap-1 border-b p-4">
          <Link href="/" className="text-xs text-muted-foreground">
            ← Tutti i diari
          </Link>
          <h1 className="text-xl font-semibold">{diary?.title ?? "..."}</h1>
        </header>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-2">
          {isPending && <p className="p-3 text-sm">Caricamento...</p>}
          {isError && (
            <p className="p-3 text-sm text-red-500">Errore nel caricamento</p>
          )}

          {pages?.map((item) => (
            <Link
              key={item.id}
              href={`/diaries/${diaryId}/${item.id}`}
              className={`flex flex-col rounded-lg px-3 py-2 text-sm hover:bg-muted ${
                pageId === item.id ? "bg-muted font-medium" : ""
              }`}
            >
              <span className="truncate">{item.title}</span>
              <span className="text-xs text-muted-foreground">{item.date}</span>
            </Link>
          ))}

          {pages?.length === 0 && (
            <p className="p-3 text-sm text-muted-foreground">
              Nessuna pagina ancora
            </p>
          )}
        </nav>

        <div className="border-t p-3">
          <Button
            className="w-full"
            onClick={handleNewPage}
            disabled={createPage.isPending}
          >
            {createPage.isPending ? "Creazione..." : "Nuova pagina"}
          </Button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-8">{children}</main>
    </div>
  );
}
