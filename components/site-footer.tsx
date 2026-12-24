"use client";

import Link from "next/link";

import { Logo } from "@/components/logo";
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
    <footer className="border-border bg-card/50 mt-20 border-t">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div className="max-w-sm">
          <Logo />
          <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
            A practical field guide for capstone students, with an SCC IT edition. Plan
            the work, build the smallest thing that proves the point, and walk into the
            defense prepared.
          </p>
          <p className="text-muted-foreground mt-4 text-xs leading-relaxed">
            Unofficial student resource. Not affiliated with or endorsed by {affiliation}.
            Always follow your official capstone handbook and your adviser&apos;s
            instructions.
          </p>
        </div>

        <nav aria-label="Explore">
          <h2 className="text-muted-foreground text-xs font-semibold tracking-[0.14em] uppercase">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5">
            {visibleExploreLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-foreground/80 hover:text-primary text-sm transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Resources">
          <h2 className="text-muted-foreground text-xs font-semibold tracking-[0.14em] uppercase">
            Resources
          </h2>
          <ul className="mt-4 space-y-2.5">
            {resourceLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-foreground/80 hover:text-primary text-sm transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-border border-t">
        <div className="text-muted-foreground mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            Created by{" "}
            <span className="text-foreground font-medium">Rendonn Clyde M. Pidor</span>.
          </p>
          <p>
            Open for collaboration —{" "}
            <a
              href="https://github.com/VitaminPee205/How-to-survive-capstone"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary underline underline-offset-4 transition-colors"
            >
              contribute on GitHub
            </a>{" "}
            or{" "}
            <a
              href="mailto:cpidor72@gmail.com"
              className="text-foreground hover:text-primary underline underline-offset-4 transition-colors"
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
