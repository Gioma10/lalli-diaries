"use client";

import { useState } from "react";
import { Glass, ScrollArea, Toolbar, ToolbarTitle, Sheet } from "glisse";
import Link from "next/link";
import { match } from "ts-pattern";
import { CreateDiaryForm } from "@/components/CreateDiaryForm";
import { DiaryCard } from "@/components/DiaryCard";
import { ListSkeleton } from "@/components/skeletons";
import { useDiaries } from "@/hooks/use-diaries";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DiariesPage() {
  const router = useRouter();

  const diariesQuery = useDiaries();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const diaryCount =
    diariesQuery.status === "success"
      ? `${diariesQuery.data.length} diari`
      : "La tua raccolta";

  return (
    <main className="flex h-full min-h-0 flex-col overflow-hidden bg-background px-5 py-5 text-foreground sm:px-8 sm:py-7">
      <div className="mx-auto flex h-full min-h-0 w-full max-w-6xl flex-col gap-6">
        {/* Intestazione */}
        <header className="flex shrink-0 items-center justify-between">
          <Toolbar
            aria-label="Page navigation"
            items={[
              [
                {
                  label: "Back to diary",
                  icon: <ArrowLeft size={16} />,
                  onSelect: () => router.push(`/`),
                },
              ],
              "spacer",
            ]}
          />
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent">
            Archivio personale
          </span>
        </header>

        {/* Layout principale */}
        <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-5 md:grid-cols-2 md:grid-rows-1 md:items-center md:gap-16">
          {/* Colonna sinistra */}
          <section className="flex flex-col items-start gap-5 md:gap-8">
            <div className="space-y-3">
              <h1 className="font-serif text-5xl font-normal leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                I miei diari<span className="text-accent">.</span>
              </h1>

              <p className="max-w-sm text-sm leading-7 text-muted-foreground">
                Una raccolta di pensieri, ricordi e momenti speciali. Il tuo
                piccolo spazio personale, tutto da riempire.
              </p>
            </div>

            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
              IL TUO SPAZIO · I TUOI RICORDI
            </p>
          </section>

          {/* Colonna destra */}
          <section className="relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] md:h-[min(65vh,600px)]">
            <Toolbar
              aria-label="La tua raccolta di diari"
              style={{
                position: "absolute",
                inset: "0 0 auto",
                zIndex: 1,
                padding: "14px 16px 10px",
              }}
              items={[
                <ToolbarTitle title="La tua raccolta" subtitle={diaryCount} />,
                "spacer",
                [
                  {
                    label: "Nuovo diario",
                    icon: <span className="text-lg leading-none">+</span>,
                    onSelect: () => setIsSheetOpen(true),
                  },
                ],
              ]}
            />

            <ScrollArea bar={64} className="min-h-0 flex-1">
              <div className="px-4 pb-4 pt-3">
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
                        Si è verificato un errore durante il caricamento dei
                        tuoi diari.
                      </p>
                    </Glass>
                  ))
                  .with({ status: "success", data: [] }, () => (
                    <div className="flex min-h-64 flex-col items-center justify-center text-center">
                      <p className="font-serif text-xl">
                        Non c'è ancora nulla.
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        I tuoi primi ricordi aspettano solo di essere scritti.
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
              </div>
            </ScrollArea>
          </section>
        </div>
      </div>

      {/* Sheet per la creazione */}
      <Sheet
        aria-label="Crea un nuovo diario"
        title="Crea un nuovo diario"
        open={isSheetOpen}
        onOpenChange={setIsSheetOpen}
        closeButton
      >
        <div className="p-5">
          <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
            Dai un nome al tuo nuovo diario e inizia a raccogliere i tuoi
            ricordi.
          </p>

          <CreateDiaryForm />
        </div>
      </Sheet>
    </main>
  );
}
