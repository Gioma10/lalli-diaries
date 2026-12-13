"use client";

import { Button, Glass } from "glisse";
import { useRouter } from "next/navigation";
import { match } from "ts-pattern";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { DiaryCard } from "@/components/DiaryCard";
import { ListSkeleton } from "@/components/skeletons";
import { useDiaries } from "@/hooks/use-diaries";

export default function Home() {
  const router = useRouter();
  const diariesQuery = useDiaries();

  return (
    <main className="flex h-full min-h-0 flex-col overflow-hidden bg-[#171714] px-5 py-5 text-[#eae5da] sm:px-8 sm:py-7">
      <div className="mx-auto flex h-full min-h-0 w-full max-w-5xl flex-col gap-8">
        {/* Top bar */}
        <header className="flex shrink-0 items-center justify-between gap-3">
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent">
            Personal archive
          </span>

          <ThemeSwitcher />
        </header>

        {/* Hero */}
        <section className="flex shrink-0 flex-col gap-4">
          <h1 className="font-serif text-5xl font-normal leading-[1.05] tracking-tight sm:text-6xl">
            Lalli
            <br />
            Diaries<span className="text-accent">.</span>
          </h1>

          <p className="max-w-xs text-sm leading-6 text-[#99958b]">
            A little place to keep thoughts, memories and moments that deserve
            to last.
          </p>

          <div>
            <Button variant="filled" onClick={() => router.push("/diaries")}>
              Explore all diaries →
            </Button>
          </div>
        </section>

        {/* Recent diaries */}
        <section className="flex min-h-0 flex-1 flex-col gap-4">
          <div className="flex shrink-0 items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-serif text-xl">Recent entries</h2>

            <button
              onClick={() => router.push("/diaries")}
              className="text-xs text-[#99958b] hover:text-accent"
            >
              View all ↗
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            {match(diariesQuery)
              .with({ status: "pending" }, () => <ListSkeleton />)
              .with({ status: "error" }, () => (
                <Glass style={{ borderRadius: 16, padding: 20 }}>
                  <p className="text-sm text-red-300">
                    Something went wrong while loading your diaries.
                  </p>
                </Glass>
              ))
              .with({ status: "success", data: [] }, () => (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-xl">Your story starts here.</p>
                  <p className="mt-2 text-sm text-[#99958b]">
                    No diaries have been written yet.
                  </p>
                </div>
              ))
              .with({ status: "success" }, ({ data }) => (
                <div className="grid gap-3 pb-2">
                  {data.slice(0, 6).map((diary) => (
                    <DiaryCard key={diary.id} diary={diary} />
                  ))}
                </div>
              ))
              .exhaustive()}
          </div>
        </section>

        {/* Footer */}
        <footer className="shrink-0 border-t border-white/10 pt-3">
          <p className="text-center text-[10px] tracking-[0.2em] text-[#716e65]">
            MADE TO REMEMBER · LALLI DIARIES
          </p>
        </footer>
      </div>
    </main>
  );
}
