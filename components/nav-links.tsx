"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useSchool } from "@/hooks/use-school";
import { cn } from "@/lib/utils";

export const navItems = [
  { href: "/guides", label: "Guides" },
  { href: "/diagrams", label: "Diagrams" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/scc", label: "SCC" },
  { href: "/standards", label: "Standards" },
  { href: "/templates", label: "Templates" },
] as const;

export function NavLinks({ vertical = false }: { vertical?: boolean }) {
  const pathname = usePathname();
  const { school } = useSchool();
  const items = navItems.filter(
    (item) => item.href !== "/scc" || school?.edition === "scc",
  );

  return (
    <ul
      className={cn(
        "flex items-center gap-1",
        vertical && "flex-col items-stretch gap-1",
      )}
    >
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "text-muted-foreground hover:bg-muted hover:text-foreground block rounded-md px-3 py-1.5 text-sm font-semibold transition-colors",
                vertical && "px-4 py-3 text-base",
                active && "bg-primary text-primary-foreground",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
