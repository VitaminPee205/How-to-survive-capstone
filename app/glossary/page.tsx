import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { glossaryLetters, glossaryTerms } from "@/content/glossary";

export const metadata: Metadata = {
  title: "Glossary",
  description:
    "Capstone jargon decoded: adviser, panel, defense, methodology, scope creep, ERD, staging, turnover, and more.",
};

export default function GlossaryPage() {
  const grouped = glossaryTerms.reduce<Record<string, typeof glossaryTerms>>(
    (accumulator, entry) => {
      const letter = entry.term[0].toUpperCase();
      accumulator[letter] = [...(accumulator[letter] ?? []), entry];
      return accumulator;
    },
    {},
  );

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-border-strong border-b-2 pb-6">
        <h1 className="font-display text-4xl font-black tracking-tight sm:text-5xl">
          Capstone, decoded
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          The words your adviser and panel use, translated into plain language. Skim the
          list before your first proposal meeting.
        </p>
        <div className="mt-4">
          <Badge variant="secondary">{glossaryTerms.length} INDEXED TERMS</Badge>
        </div>
      </div>

      <nav
        aria-label="Jump to letter"
        className="border-border bg-card mt-8 flex flex-wrap gap-1.5 rounded-xl border p-3"
      >
        {glossaryLetters.map((letter) => (
          <a
            key={letter}
            href={`#letter-${letter}`}
            className="border-border bg-background text-foreground hover:bg-primary hover:text-primary-foreground flex size-8 items-center justify-center rounded-md border font-mono text-xs font-bold transition-colors"
          >
            {letter}
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-10">
        {glossaryLetters.map((letter) => (
          <section
            key={letter}
            id={`letter-${letter}`}
            className="scroll-mt-24"
            aria-labelledby={`heading-${letter}`}
          >
            <h2
              id={`heading-${letter}`}
              className="border-border-strong text-primary border-b-2 pb-2 font-display text-2xl font-extrabold"
            >
              {letter}
            </h2>
            <dl className="mt-4 space-y-3">
              {grouped[letter].map((entry) => (
                <div
                  key={entry.term}
                  className="border-border bg-card rounded-xl border p-4"
                >
                  <dt className="font-display font-bold">{entry.term}</dt>
                  <dd className="text-muted-foreground mt-1 text-sm leading-relaxed">
                    {entry.definition}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <div className="border-border bg-card text-muted-foreground mt-12 rounded-xl border p-5 text-sm leading-relaxed">
        Missing a term your panel uses? Add it to your team&apos;s shared notes and define
        it the same way in every chapter.
      </div>
    </div>
  );
}
