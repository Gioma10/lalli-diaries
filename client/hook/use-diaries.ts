import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const queryKeys = {
  diaries: ["diaries"] as const,
  pages: (diaryId: string) => ["diaries", diaryId, "pages"] as const,
  page: (diaryId: string, pageId: string) =>
    ["diaries", diaryId, "pages", pageId] as const,
};

export function useDiaries() {
  return useQuery({
    queryKey: queryKeys.diaries,
    queryFn: api.diaries.list,
  });
}

export function usePages(diaryId: string) {
  return useQuery({
    queryKey: queryKeys.pages(diaryId),
    queryFn: () => api.pages.list(diaryId),
  });
}

export function usePage(diaryId: string, pageId: string) {
  return useQuery({
    queryKey: queryKeys.page(diaryId, pageId),
    queryFn: () => api.pages.get(diaryId, pageId),
  });
}

export function useCreateDiary() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: api.diaries.create,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.diaries }),
  });
}
