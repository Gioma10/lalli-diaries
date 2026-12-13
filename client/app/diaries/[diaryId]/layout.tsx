"use client";

import {
  Button,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "glisse";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { match } from "ts-pattern";

import { ListSkeleton } from "@/components/skeletons";
import { Skeleton } from "@/components/ui/skeleton";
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

  const diaryQuery = useDiary(diaryId);
  const pagesQuery = usePages(diaryId);
  const createPage = useCreatePage(diaryId);

  const handleNewPage = () => {
    createPage.mutate(
      {
        title: "Senza titolo",
        content: "",
        date: new Date().toLocaleDateString("sv-SE"),
      },
      {
        onSuccess: (page) => {
          router.push(`/diaries/${diaryId}/${page.id}`);
        },
      },
    );
  };

  return (
    <SidebarProvider>
      <Sidebar>
        {/* HEADER */}
        <SidebarHeader className="gap-4">
          <Link
            href="/diaries"
            className="hidden text-xs text-white/50 transition-colors hover:text-white md:block"
          >
            ← Tutti i diari
          </Link>

          {match(diaryQuery)
            .with({ status: "success" }, ({ data }) => (
              <div className="min-w-0">
                <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Diario
                </p>
                <h1 className="truncate text-xl font-semibold text-white">
                  {data.title}
                </h1>
              </div>
            ))
            .with({ status: "error" }, () => (
              <h1 className="text-xl font-semibold text-red-300">
                Diario non trovato
              </h1>
            ))
            .with({ status: "pending" }, () => (
              <Skeleton className="h-7 w-40 bg-white/10" />
            ))
            .exhaustive()}
        </SidebarHeader>

        {/* PAGES */}
        <SidebarContent>
          <SidebarGroup>
            <div className="mb-3 px-2">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
                Le tue pagine
              </p>
            </div>

            <SidebarGroupContent>
              {match(pagesQuery)
                .with({ status: "pending" }, () => <ListSkeleton rows={5} />)
                .with({ status: "error" }, () => (
                  <p className="p-3 text-sm text-red-300">
                    Errore nel caricamento delle pagine
                  </p>
                ))
                .with({ status: "success", data: [] }, () => (
                  <p className="p-3 text-sm text-white/40">
                    Nessuna pagina ancora.
                    <br />
                    Creane una per iniziare.
                  </p>
                ))
                .with({ status: "success" }, ({ data }) => (
                  <SidebarMenu>
                    {data.map((page) => (
                      <SidebarMenuItem key={page.id}>
                        <SidebarMenuButton
                          render={
                            <Link href={`/diaries/${diaryId}/${page.id}`} />
                          }
                          isActive={pageId === page.id}
                          className="h-auto min-h-11 py-2"
                        >
                          <span className="flex min-w-0 flex-col gap-1 text-left">
                            <span className="truncate text-sm">
                              {page.title || "Senza titolo"}
                            </span>

                            <span className="text-[11px] text-white/40">
                              {page.date}
                            </span>
                          </span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                ))
                .exhaustive()}
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        {/* FOOTER */}
        <SidebarFooter>
          <Button
            variant="filled"
            className="w-full"
            loading={createPage.isPending}
            disabled={createPage.isPending}
            onClick={handleNewPage}
          >
            + Nuova pagina
          </Button>
        </SidebarFooter>
      </Sidebar>

      {/* MAIN CONTENT */}
      <SidebarInset>
        <div className="h-dvh overflow-y-auto">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
