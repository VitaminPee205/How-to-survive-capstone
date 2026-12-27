"use client";

import Link from "next/link";

import { useSchool } from "@/hooks/use-school";

const exploreLinks = [
  { href: "/guides", label: "All guides" },
  { href: "/diagrams", label: "Diagram reference" },
  { href: "/roadmap", label: "Phase roadmap" },
  { href: "/scc", label: "SCC IT edition" },
  { href: "/scc/srs", label: "SCC SRS" },
  { href: "/scc/timeline", label: "SCC timeline" },
  { href: "/standards", label: "Standards track" },
  { href: "/templates", label: "Templates" },
];

const resourceLinks = [
  { href: "/roles", label: "Role playbooks" },
  { href: "/standards/traceability", label: "Traceability matrix" },
  { href: "/quiz", label: "Readiness quiz" },
  { href: "/faq", label: "FAQ" },
  { href: "/glossary", label: "Glossary" },
  { href: "/about", label: "About this project" },
  { href: "/privacy", label: "Privacy policy" },
];

export function SiteFooter() {
  const { school } = useSchool();
  const showScc = school?.edition === "scc";
  const affiliation = showScc ? "SCC" : (school?.name ?? "SCC or your school");
  const visibleExploreLinks = showScc
    ? exploreLinks
    : exploreLinks.filter((link) => !link.href.startsWith("/scc"));

  return (
    <footer className="bg-spine text-spine-foreground mt-20">
      <div className="riso-registration-bar h-1.5 w-full" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-none gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.45fr_1fr_1fr] lg:px-8">
        <div className="max-w-sm">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="border-spine-border bg-spine-elevated relative flex h-8 items-center overflow-hidden rounded-md border px-2 font-mono text-[11px] font-bold tracking-[0.08em] text-white"
            >
              <span className="bg-spine-accent absolute inset-y-0 left-0 w-1.5" />
              <span className="pl-1.5">CSG</span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                Capstone Survival Guide
              </span>
              <span className="text-spine-muted mt-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase">
                Print-Row Bindery Edition
              </span>
            </span>
          </Link>

          <p className="text-spine-muted mt-4 text-sm leading-relaxed">
            A practical field manual for capstone students, with an SCC IT edition. Scope
            the real problem, bind verifiable documents, and walk into defense prepared.
          </p>

          <p className="border-spine-border bg-spine-elevated text-spine-muted mt-4 rounded-lg border p-3 text-xs leading-relaxed">
            Unofficial student resource. Not affiliated with or endorsed by {affiliation}.
            Always follow your official capstone handbook and your adviser&apos;s
            instructions.
          </p>
        </div>

        <nav aria-label="Explore">
          <h2 className="border-spine-border border-b pb-2 font-mono text-xs font-bold tracking-[0.12em] text-white uppercase">
            Explore
          </h2>
          <ul className="mt-3.5 space-y-2">
            {visibleExploreLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-spine-muted block text-sm transition-colors hover:text-white hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Resources">
          <h2 className="border-spine-border border-b pb-2 font-mono text-xs font-bold tracking-[0.12em] text-white uppercase">
            Resources
          </h2>
          <ul className="mt-3.5 space-y-2">
            {resourceLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-spine-muted block text-sm transition-colors hover:text-white hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-spine-border border-t">
        <div className="text-spine-muted mx-auto flex w-full max-w-none flex-col gap-2 px-4 py-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            Created by{" "}
            <span className="font-semibold text-white">Rendonn Clyde M. Pidor</span>.
          </p>
          <p>
            Open for collaboration —{" "}
            <a
              href="https://github.com/VitaminPee205/How-to-survive-capstone"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-4 transition-colors hover:opacity-80"
            >
              contribute on GitHub
            </a>{" "}
            or{" "}
            <a
              href="mailto:cpidor72@gmail.com"
              className="text-white underline underline-offset-4 transition-colors hover:opacity-80"
            >
              email me
            </a>{" "}
            when requirements change.
          </p>
        </div>
      </div>
    </footer>
  );
}
