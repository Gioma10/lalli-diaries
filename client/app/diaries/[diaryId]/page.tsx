"use client";

import { Button } from "glisse";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { match } from "ts-pattern";
import { PageFormSkeleton } from "@/components/skeletons";
import { usePages } from "@/hooks/use-diaries";

export default function DiaryHome() {
  const { diaryId } = useParams<{ diaryId: string }>();
  const router = useRouter();
  const pagesQuery = usePages(diaryId);

  const { data: pages, isFetching } = pagesQuery;

  useEffect(() => {
    if (!isFetching && pages && pages.length > 0) {
      router.replace(`/diaries/${diaryId}/${pages[0].id}`);
    }
  }, [pages, isFetching, diaryId, router]);

  return match(pagesQuery)
    .with({ status: "error" }, () => (
      <main className="flex h-dvh items-center justify-center bg-[#171714] p-5 text-center">
        <div className="space-y-3">
          <p className="font-serif text-2xl text-[#eae5da]">
            Something went wrong.
          </p>
          <p className="text-sm text-[#99958b]">
            Unable to load your diary pages.
          </p>
          <Button variant="filled" onClick={() => router.refresh()}>
            Try again
          </Button>
        </div>
      </main>
    ))
    .with({ status: "success", data: [] }, () => (
      <main className="flex h-dvh items-center justify-center overflow-hidden bg-[#171714] px-6 text-[#eae5da]">
        <div className="flex w-full max-w-sm flex-col items-center gap-6 text-center">
          <span className="text-4xl text-[#a69a80]">✳</span>

          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#a69a80]">
              A new beginning
            </p>

            <h1 className="font-serif text-3xl">An empty diary.</h1>

            <p className="text-sm leading-6 text-[#99958b]">
              This diary doesn't have any pages yet. Start writing and make it
              yours.
            </p>
          </div>

          <p className="text-xs text-[#716e65]">
            Create your first page from the diary sidebar.
          </p>
        </div>
      </main>
    ))
    .otherwise(() => (
      <main className="h-dvh overflow-hidden bg-[#171714] p-5">
        <PageFormSkeleton />
      </main>
    ));
}
