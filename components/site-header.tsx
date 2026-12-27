import { AuthNav } from "@/components/auth-nav";
import { Logo } from "@/components/logo";
import { MobileNav } from "@/components/mobile-nav";
import { NavLinks } from "@/components/nav-links";
import { SchoolPicker } from "@/components/school-picker";
import { SearchDialog } from "@/components/search-dialog";
import { ThemeToggle } from "@/components/theme-toggle";
import type { SearchEntry } from "@/lib/types";

export function SiteHeader({ entries }: { entries: SearchEntry[] }) {
  return (
    <header className="border-border-strong bg-background/95 supports-[backdrop-filter]:bg-background/90 sticky top-0 z-40 border-b-2 backdrop-blur">
      <div className="riso-registration-bar h-1 w-full" aria-hidden="true" />
      <div className="mx-auto flex h-15 w-full max-w-none items-center gap-3 px-4 sm:px-6 lg:px-8">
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
