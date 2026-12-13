"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { usePages } from "@/hooks/use-diaries";

export default function DiaryHome() {
  const { diaryId } = useParams<{ diaryId: string }>();
  const router = useRouter();
  const { data: pages, isFetching } = usePages(diaryId);

  useEffect(() => {
    // le pagine arrivano ordinate per data, la prima è la più recente
    if (!isFetching && pages && pages.length > 0) {
      router.replace(`/diaries/${diaryId}/${pages[0].id}`);
    }
  }, [pages, isFetching, diaryId, router]);

  if (pages?.length === 0) {
    return <p>Questo diario non ha ancora pagine. Creane una dalla sidebar.</p>;
  }

  return <p>Caricamento...</p>;
}
