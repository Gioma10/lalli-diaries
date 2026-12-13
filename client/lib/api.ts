import type { Diary, DiaryPage } from "./types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

export type PageInput = { title: string; content: string; date: string };

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    // Content-Type solo se c'è un body: Fastify rifiuta una DELETE
    // con "application/json" e body vuoto
    headers: init?.body
      ? { "Content-Type": "application/json", ...init.headers }
      : init?.headers,
  });

  if (!res.ok) {
    throw new Error(`Errore ${res.status} su ${path}`);
  }

  return res.status === 204 ? (undefined as T) : res.json();
}

export const api = {
  diaries: {
    list: () => request<Diary[]>("/diaries"),
    get: (diaryId: string) => request<Diary>(`/diaries/${diaryId}`),
    create: (body: { title: string }) =>
      request<Diary>("/diaries", {
        method: "POST",
        body: JSON.stringify(body),
      }),
  },
  pages: {
    list: (diaryId: string) =>
      request<DiaryPage[]>(`/diaries/${diaryId}/pages`),
    get: (diaryId: string, pageId: string) =>
      request<DiaryPage>(`/diaries/${diaryId}/pages/${pageId}`),
    create: (diaryId: string, body: PageInput) =>
      request<DiaryPage>(`/diaries/${diaryId}/pages`, {
        method: "POST",
        body: JSON.stringify(body),
      }),
    update: (diaryId: string, pageId: string, body: Partial<PageInput>) =>
      request<DiaryPage>(`/diaries/${diaryId}/pages/${pageId}`, {
        method: "PATCH",
        body: JSON.stringify(body),
      }),
    remove: (diaryId: string, pageId: string) =>
      request<void>(`/diaries/${diaryId}/pages/${pageId}`, {
        method: "DELETE",
      }),
  },
};
