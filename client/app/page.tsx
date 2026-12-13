"use client";

import { Button } from "glisse";
import { useRouter } from "next/navigation";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

export default function Home() {
  const router = useRouter();

  return (
    <main className="flex h-full min-h-0 flex-col overflow-hidden bg-background px-5 py-5 text-foreground sm:px-8 sm:py-7">
      <div className="mx-auto flex h-full w-full max-w-6xl flex-col">
        <header className="flex shrink-0 items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent">
            Archivio personale
          </span>
          <ThemeSwitcher />
        </header>

        <section className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
          <div className="space-y-5">
            <h1 className="whitespace-nowrap font-serif text-[clamp(2.8rem,10vw,8rem)] font-normal leading-none tracking-tight">
              Lalli Diaries<span className="text-accent">.</span>
            </h1>

            <p className="mx-auto max-w-md px-2 text-sm leading-7 text-muted-foreground sm:text-base">
              Uno spazio tutto tuo dove custodire pensieri, ricordi e momenti
              speciali.
            </p>
          </div>

          <Button variant="filled" onClick={() => router.push("/diaries")}>
            Esplora i diari →
          </Button>
        </section>

        <footer className="shrink-0 pb-2 text-center">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
            Il tuo spazio · I tuoi ricordi
          </p>
        </footer>
      </div>
    </main>
  );
}
