import type { CollectionReference } from "firebase-admin/firestore";
import { db } from "./firebase.js";

export type DiaryData = {
  title: string;
  createdAt: string;
  updatedAt: string;
};

export type PageData = {
  title: string;
  content: string;
  date: string; // "YYYY-MM-DD"
  createdAt: string;
  updatedAt: string;
};

export const diariesCol = db.collection(
  "diaries",
) as CollectionReference<DiaryData>;

export const pagesCol = (diaryId: string) =>
  diariesCol.doc(diaryId).collection("pages") as CollectionReference<PageData>;
