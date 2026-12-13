"use client";

import { Glass } from "glisse";
import Link from "next/link";
import { match } from "ts-pattern";
import { CreateDiaryForm } from "@/components/CreateDiaryForm";
import { DiaryCard } from "@/components/DiaryCard";
import { ListSkeleton } from "@/components/skeletons";
import { useDiaries } from "@/hooks/use-diaries";

export default function DiariesPage() {
  const diariesQuery = useDiaries();

  return (
    <main className="mx-auto flex h-full w-full max-w-5xl flex-col gap-8 overflow-hidden px-6 py-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-10">
        <header className="flex flex-col gap-5">
          <Link
            href="/"
            className="w-fit text-xs tracking-wide text-[#99958b] transition-colors hover:text-[#eae5da]"
          >
            ← Back home
          </Link>

          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#a69a80]">
              Personal archive
            </p>

            <h1 className="font-serif text-4xl font-normal tracking-tight sm:text-5xl">
              My diaries<span className="text-[#a69a80]">.</span>
            </h1>

            <p className="max-w-sm text-sm leading-relaxed text-[#99958b]">
              A collection of thoughts, memories and moments worth keeping.
            </p>
          </div>
        </header>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-[#c5bba9]">
              Create a new diary
            </h2>
          </div>

          <CreateDiaryForm />
        </section>

        <section className="space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-serif text-xl">Your collection</h2>

            {match(diariesQuery)
              .with({ status: "success" }, ({ data }) => (
                <span className="text-xs text-[#99958b]">
                  {data.length.toString().padStart(2, "0")} entries
                </span>
              ))
              .otherwise(() => null)}
          </div>

          {match(diariesQuery)
            .with({ status: "pending" }, () => <ListSkeleton />)
            .with({ status: "error" }, () => (
              <Glass
                style={{
                  borderRadius: 16,
                  padding: 20,
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                <p className="text-sm text-red-300">
                  Something went wrong while loading your diaries.
                </p>
              </Glass>
            ))
            .with({ status: "success", data: [] }, () => (
              <div className="rounded-2xl border border-dashed border-white/10 px-5 py-12 text-center">
                <p className="font-serif text-xl text-[#d5cbbb]">
                  Nothing here yet.
                </p>
                <p className="mt-2 text-sm text-[#99958b]">
                  Your first memories are waiting to be written.
                </p>
              </div>
            ))
            .with({ status: "success" }, ({ data }) => (
              <div className="grid gap-3">
                {data.map((diary) => (
                  <DiaryCard key={diary.id} diary={diary} />
                ))}
              </div>
            ))
            .exhaustive()}
        </section>

        <footer className="border-t border-white/10 pt-5">
          <p className="text-center text-[10px] tracking-[0.2em] text-[#716e65]">
            YOUR SPACE · YOUR MEMORIES
          </p>
        </footer>
      </div>
    </main>
  );
}
