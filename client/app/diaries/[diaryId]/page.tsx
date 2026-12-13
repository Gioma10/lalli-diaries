"use client";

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
    // le pagine arrivano ordinate per data: la prima è la più recente
    if (!isFetching && pages && pages.length > 0) {
      router.replace(`/diaries/${diaryId}/${pages[0].id}`);
    }
  }, [pages, isFetching, diaryId, router]);

  return match(pagesQuery)
    .with({ status: "error" }, () => (
      <p className="text-red-300">Errore nel caricamento delle pagine</p>
    ))
    .with({ status: "success", data: [] }, () => (
      <p className="text-white/60">
        Questo diario non ha ancora pagine. Creane una dalla sidebar.
      </p>
    ))
    .otherwise(() => <PageFormSkeleton />);
}
