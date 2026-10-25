import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { faqItems } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Straight answers to the most common capstone questions: teams, topics, AI tools, failing the defense, and what to do when a teammate disappears.",
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl">
        <Badge variant="outline" className="gap-2">
          <HelpCircle aria-hidden="true" className="size-3" />
          Questions students actually ask
        </Badge>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Capstone FAQ
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          Short answers first. Where the answer depends on your school, the guide tells
          you what to confirm with your handbook or adviser.
        </p>
      </div>

      <div className="divide-border border-border bg-card mt-8 divide-y rounded-2xl border">
        {faqItems.map((item) => (
          <details key={item.question} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left">
              <span className="leading-snug font-medium">{item.question}</span>
              <ChevronDown
                aria-hidden="true"
                className="text-muted-foreground mt-0.5 size-4 shrink-0 transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="text-muted-foreground mt-3 max-w-3xl text-sm leading-relaxed">
              {item.answer}
            </p>
          </details>
        ))}
      </div>

      <div className="border-border bg-muted/40 mt-10 flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground text-sm">
          Still stuck on a specific phase? The roadmap is more useful than a general
          answer.
        </p>
        <Link
          href="/roadmap"
          className="text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
        >
          Open the roadmap
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
