import { Glass } from "glisse";
import Link from "next/link";
import type { Diary } from "@/lib/types";

export function DiaryCard({ diary }: { diary: Diary }) {
  return (
    <Link href={`/diaries/${diary.id}`} className="block">
      <Glass interactive style={{ borderRadius: 24, padding: 20 }}>
        <h3 className="truncate text-lg font-medium">{diary.title}</h3>
        <p className="text-xs text-white/60">
          Creato il {new Date(diary.createdAt).toLocaleDateString("it-IT")}
        </p>
      </Glass>
    </Link>
  );
}
