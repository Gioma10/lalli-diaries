export type Diary = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
};

export type DiaryPage = {
  id: string;
  title: string;
  content: string;
  date: string; // "YYYY-MM-DD"
  createdAt: string;
  updatedAt: string;
};
