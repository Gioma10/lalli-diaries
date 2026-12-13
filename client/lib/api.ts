import type { Diary, DiaryPage } from "./types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });

  if (!res.ok) {
    throw new Error(`Errore ${res.status} su ${path}`);
  }

  // DELETE può rispondere 204 senza body
  return res.status === 204 ? (undefined as T) : res.json();
}

export const api = {
  diaries: {
    list: () => request<Diary[]>("/diaries"),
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
    create: (
      diaryId: string,
      body: { title: string; content: string; date: string },
    ) =>
      request<DiaryPage>(`/diaries/${diaryId}/pages`, {
        method: "POST",
        body: JSON.stringify(body),
      }),
  },
};
