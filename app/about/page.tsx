import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Heart,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why the Capstone Survival Guide exists, who it is for, and what it is not.",
};

const principles = [
  {
    title: "Useful beats impressive",
    body: "A smaller system that works and can be explained is worth more than a large system held together by hope. The same goes for this site.",
  },
  {
    title: "Write down the invisible work",
    body: "Decisions, meeting notes, scope changes, and test evidence are part of the project. If it only exists in a group chat, it will not survive the defense.",
  },
  {
    title: "Practice before it is comfortable",
    body: "The first demo, mock defense, and documentation read-through should happen while there is still time to fix what they expose.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <Badge variant="outline" className="gap-2">
          <Heart aria-hidden="true" className="size-3" />
          About this project
        </Badge>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          The guide I wish existed before capstone
        </h1>
        <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
          Capstone advice is usually scattered across group chats, upperclassmen lore, and
          a PDF nobody reads until week ten. This site puts the useful parts in one place
          and organizes them around the four phases every team goes through.
        </p>
      </div>

      <div className="border-phase-document/30 bg-phase-document/5 text-muted-foreground mt-8 rounded-2xl border p-5 text-sm leading-relaxed">
        <p className="flex items-start gap-2">
          <Shield
            aria-hidden="true"
            className="text-phase-document mt-0.5 size-4 shrink-0"
          />
          <span>
            <span className="text-foreground font-medium">
              This is an unofficial student resource.
            </span>{" "}
            It is not affiliated with or endorsed by SCC. Requirements change by program
            and term, so always follow your official capstone handbook and your
            adviser&apos;s instructions. If this site conflicts with the handbook, the
            handbook wins.
          </span>
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold">Who it is for</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="border-border bg-card rounded-2xl border p-5">
            <Users aria-hidden="true" className="text-primary size-5" />
            <h3 className="mt-3 font-medium">Students about to start</h3>
            <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
              Use the roadmap to understand what the next few months actually look like,
              then save the guide you need next.
            </p>
          </div>
          <div className="border-border bg-card rounded-2xl border p-5">
            <BookOpen aria-hidden="true" className="text-primary size-5" />
            <h3 className="mt-3 font-medium">Students in the middle</h3>
            <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
              Jump straight to the guide for your current problem: scope creep, git
              conflicts, a missing teammate, or a defense deck.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold">What this is not</h2>
        <ul className="mt-4 space-y-3">
          {[
            "Not a replacement for your capstone handbook, syllabus, or adviser.",
            "Not a promise that any topic, stack, or timeline will be approved.",
            "Not a collection of official SCC forms or policy documents.",
            "Not a place to post private team, student, or adviser information.",
          ].map((item) => (
            <li
              key={item}
              className="text-muted-foreground flex items-start gap-2.5 text-sm"
            >
              <CheckCircle2
                aria-hidden="true"
                className="text-primary mt-0.5 size-4 shrink-0"
              />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold">Principles</h2>
        <div className="mt-4 space-y-3">
          {principles.map((principle, index) => (
            <div
              key={principle.title}
              className="border-border bg-card flex gap-4 rounded-2xl border p-5"
            >
              <span className="text-primary font-mono text-xs">0{index + 1}</span>
              <div>
                <h3 className="font-medium">{principle.title}</h3>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  {principle.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold">How it is built</h2>
        <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
          Next.js, TypeScript, Tailwind CSS, and MDX. Content lives in the repository so
          every guide is versioned and reviewable. Saved guides stay in your browser;
          there is no account and no tracking. The project is intentionally small enough
          to maintain between terms.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold">Creator and updates</h2>
        <div className="border-border bg-card mt-4 rounded-2xl border p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-medium">Rendonn Clyde M. Pidor</p>
            <a
              href="https://github.com/VitaminPee205"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary text-xs font-medium underline underline-offset-4"
            >
              github.com/VitaminPee205
            </a>
          </div>
          <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
            This site is a student-maintained project, and it is open for collaboration,
            corrections, and updates. Open an issue or PR on{" "}
            <a
              href="https://github.com/VitaminPee205/How-to-survive-capstone"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4"
            >
              GitHub
            </a>
            , or email{" "}
            <a
              href="mailto:cpidor72@gmail.com"
              className="text-primary underline underline-offset-4"
            >
              cpidor72@gmail.com
            </a>{" "}
            when capstone requirements, templates, or the academic calendar change.
          </p>
        </div>
      </section>

      <div className="border-border bg-muted/40 mt-12 rounded-3xl border p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <Sparkles aria-hidden="true" className="text-primary mt-0.5 size-5 shrink-0" />
          <div>
            <h2 className="font-serif text-xl font-semibold">
              Start with one guide, not the whole site
            </h2>
            <p className="text-muted-foreground mt-1.5 max-w-xl text-sm leading-relaxed">
              Pick the phase that matches your week and read one guide. Then do one thing
              from it. That is enough for today.
            </p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button asChild className="rounded-full">
            <Link href="/roadmap">
              Open the roadmap
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/guides">Browse guides</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
