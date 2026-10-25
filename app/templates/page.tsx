import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, FileText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { templates, templatesByCategory } from "@/content/templates";

export const metadata: Metadata = {
  title: "Templates",
  description:
    "Downloadable capstone templates: SCC SRS, SCC use case, SRS, SDD, STD, SPMP, traceability matrix, document control log, proposal, team charter, team contribution agreement, test plan, user manual, and defense deck outline.",
};

export default function TemplatesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <Badge variant="outline" className="gap-2">
          <FileText aria-hidden="true" className="size-3" />
          {templates.length} templates
        </Badge>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Steal the structure
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          Fill-in-the-blank documents for the parts of capstone that are easier to start
          when the page is not blank. All templates are Markdown: open them in any editor,
          or paste them into Google Docs or Word.
        </p>
      </div>

      <div className="border-border bg-muted/40 text-muted-foreground mt-8 rounded-2xl border p-4 text-sm leading-relaxed">
        <p>
          <span className="text-foreground font-medium">How to use them:</span> download a
          file, replace the bracketed prompts, and delete anything that does not apply.
          These are starting points, not official school forms. The standards templates
          reference common ISO/IEC/IEEE structures; if your handbook provides a required
          format, use that instead. The SCC templates mirror the BSIT SRS structure used
          by the College of Computing Studies; see the{" "}
          <Link href="/scc/srs" className="text-primary font-medium hover:underline">
            SCC IT edition
          </Link>
          .
        </p>
      </div>

      <div className="mt-10 space-y-10">
        {templatesByCategory
          .filter((group) => group.items.length > 0)
          .map((group) => (
            <section key={group.category} aria-labelledby={`cat-${group.category}`}>
              <div className="border-border flex items-end justify-between gap-3 border-b pb-3">
                <h2
                  id={`cat-${group.category}`}
                  className="font-serif text-2xl font-semibold"
                >
                  {group.category}
                </h2>
                <span className="text-muted-foreground text-xs">
                  {group.items.length}{" "}
                  {group.items.length === 1 ? "template" : "templates"}
                </span>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((template) => (
                  <article
                    key={template.slug}
                    className="border-border bg-card flex h-full flex-col rounded-2xl border p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-xl">
                        <FileText aria-hidden="true" className="size-4" />
                      </span>
                      <span className="text-muted-foreground text-[10px] tracking-[0.12em] uppercase">
                        {template.format}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-semibold">
                      {template.title}
                    </h3>
                    <p className="text-muted-foreground mt-1.5 flex-1 text-sm leading-relaxed">
                      {template.description}
                    </p>
                    <a
                      href={template.file}
                      download
                      className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                    >
                      <Download aria-hidden="true" className="size-3.5" />
                      Download
                    </a>
                  </article>
                ))}
              </div>
            </section>
          ))}
      </div>

      <div className="border-border bg-muted/40 mt-12 flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground text-sm">
          Want to know when to use each one? The roadmap maps templates to phases.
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
