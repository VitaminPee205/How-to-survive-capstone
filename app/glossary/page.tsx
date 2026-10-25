import type { Metadata } from "next";
import { BookOpen } from "lucide-react";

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
      <div className="max-w-3xl">
        <Badge variant="outline" className="gap-2">
          <BookOpen aria-hidden="true" className="size-3" />
          {glossaryTerms.length} terms
        </Badge>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Capstone, decoded
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          The words your adviser and panel use, translated into plain language. Skim the
          list before your first proposal meeting.
        </p>
      </div>

      <nav
        aria-label="Jump to letter"
        className="border-border bg-card mt-8 flex flex-wrap gap-1.5 rounded-2xl border p-3"
      >
        {glossaryLetters.map((letter) => (
          <a
            key={letter}
            href={`#letter-${letter}`}
            className="text-muted-foreground hover:bg-muted hover:text-foreground flex size-8 items-center justify-center rounded-lg text-xs font-medium transition-colors"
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
              className="border-border text-primary border-b pb-2 font-serif text-2xl font-semibold"
            >
              {letter}
            </h2>
            <dl className="mt-4 space-y-4">
              {grouped[letter].map((entry) => (
                <div
                  key={entry.term}
                  className="border-border bg-card rounded-xl border p-4"
                >
                  <dt className="font-medium">{entry.term}</dt>
                  <dd className="text-muted-foreground mt-1 text-sm leading-relaxed">
                    {entry.definition}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <div className="border-border bg-muted/40 text-muted-foreground mt-12 rounded-2xl border p-5 text-sm leading-relaxed">
        Missing a term your panel uses? Add it to your team&apos;s shared notes and define
        it the same way in every chapter.
      </div>
    </div>
  );
}
