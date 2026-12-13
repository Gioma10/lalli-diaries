import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type PageInput } from "@/lib/api";

export const queryKeys = {
  diaries: ["diaries"] as const,
  diary: (diaryId: string) => ["diaries", diaryId] as const,
  pages: (diaryId: string) => ["diaries", diaryId, "pages"] as const,
  page: (diaryId: string, pageId: string) =>
    ["diaries", diaryId, "pages", pageId] as const,
};

export function useDiary(diaryId: string) {
  return useQuery({
    queryKey: queryKeys.diary(diaryId),
    queryFn: () => api.diaries.get(diaryId),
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

export function useCreatePage(diaryId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: PageInput) => api.pages.create(diaryId, body),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.pages(diaryId) }),
  });
}

export function useUpdatePage(diaryId: string, pageId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: Partial<PageInput>) =>
      api.pages.update(diaryId, pageId, body),

    onSuccess: async (updatedPage) => {
      // Aggiorna immediatamente la pagina aperta
      queryClient.setQueryData(queryKeys.page(diaryId, pageId), updatedPage);

      // Aggiorna l'elenco delle pagine
      await queryClient.invalidateQueries({
        queryKey: queryKeys.pages(diaryId),
      });
    },
  });
}

export function useDeletePage(diaryId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (pageId: string) => api.pages.remove(diaryId, pageId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.pages(diaryId) }),
  });
}

export function useDiaries() {
  return useQuery({
    queryKey: queryKeys.diaries,
    queryFn: api.diaries.list,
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
