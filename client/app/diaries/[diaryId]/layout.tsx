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
  SidebarTrigger,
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
        onSuccess: (page) => router.push(`/diaries/${diaryId}/${page.id}`),
      },
    );
  };

  const ellipsis = (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <circle cx="3" cy="8" r="1.4" />
      <circle cx="8" cy="8" r="1.4" />
      <circle cx="13" cy="8" r="1.4" />
    </svg>
  );

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link
            href="/diaries"
            className="text-xs hidden md:block text-white/60 hover:text-white"
          >
            ← Tutti i diari
          </Link>

          {match(diaryQuery)
            .with({ status: "success" }, ({ data }) => (
              <h1 className="truncate text-xl font-semibold">{data.title}</h1>
            ))
            .with({ status: "error" }, () => (
              <h1 className="text-xl font-semibold text-red-300">
                Non trovato
              </h1>
            ))
            .with({ status: "pending" }, () => (
              <Skeleton className="h-7 w-40 bg-white/10" />
            ))
            .exhaustive()}
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              {match(pagesQuery)
                .with({ status: "pending" }, () => <ListSkeleton rows={5} />)
                .with({ status: "error" }, () => (
                  <p className="p-3 text-sm text-red-300">
                    Errore nel caricamento
                  </p>
                ))
                .with({ status: "success", data: [] }, () => (
                  <p className="p-3 text-sm text-white/60">
                    Nessuna pagina ancora
                  </p>
                ))
                .with({ status: "success" }, ({ data }) => (
                  <SidebarMenu>
                    {data.map((item) => (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton
                          render={
                            <Link href={`/diaries/${diaryId}/${item.id}`} />
                          }
                          isActive={pageId === item.id}
                        >
                          <span className="flex min-w-0 flex-col text-left">
                            <span className="truncate">{item.title}</span>
                            <span className="text-xs text-white/50">
                              {item.date}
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

        <SidebarFooter>
          <Button
            variant="filled"
            className="w-full"
            loading={createPage.isPending}
            onClick={handleNewPage}
          >
            Nuova pagina
          </Button>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <div className="h-dvh overflow-y-auto">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
