import { AuthNav } from "@/components/auth-nav";
import { SearchDialog } from "@/components/search-dialog";
import { Logo } from "@/components/logo";
import { MobileNav } from "@/components/mobile-nav";
import { NavLinks } from "@/components/nav-links";
import { SchoolPicker } from "@/components/school-picker";
import { ThemeToggle } from "@/components/theme-toggle";
import type { SearchEntry } from "@/lib/types";

export function SiteHeader({ entries }: { entries: SearchEntry[] }) {
  return (
    <header className="border-border/80 bg-background/85 supports-[backdrop-filter]:bg-background/70 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Main navigation" className="ml-4 hidden lg:block">
          <NavLinks />
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <AuthNav />
          <SchoolPicker />
          <SearchDialog entries={entries} />
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
