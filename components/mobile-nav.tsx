"use client";

import { useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { GraduationCap, Menu, X } from "lucide-react";

import { Logo } from "@/components/logo";
import { navItems } from "@/components/nav-links";
import { openSchoolPicker } from "@/components/school-picker";
import { Button } from "@/components/ui/button";
import { useAuthUser } from "@/hooks/use-auth-user";
import { useSchool } from "@/hooks/use-school";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const { school } = useSchool();
  const { user, loading, configured } = useAuthUser();
  const showScc = school?.edition === "scc";
  const items = navItems.filter((item) => item.href !== "/scc" || showScc);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Open menu"
          className="rounded-md lg:hidden"
        >
          <Menu aria-hidden="true" className="size-4.5" />
        </Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="bg-foreground/35 fixed inset-0 z-50 lg:hidden" />
        <Dialog.Content className="border-border-strong bg-background fixed inset-y-0 right-0 z-50 flex w-[min(21rem,88vw)] flex-col overflow-y-auto border-l-2 p-5 shadow-2xl lg:hidden">
          <div className="riso-registration-bar -mx-5 -mt-5 mb-4 h-1.5" aria-hidden="true" />
          <div className="border-border flex items-center justify-between gap-4 border-b pb-4">
            <Logo />
            <Dialog.Close asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Close menu"
                className="rounded-md"
              >
                <X aria-hidden="true" className="size-4.5" />
              </Button>
            </Dialog.Close>
          </div>

          <Dialog.Title className="sr-only">Site menu</Dialog.Title>
          <Dialog.Description className="sr-only">
            Navigate to the main sections of the Capstone Survival Guide.
          </Dialog.Description>

          <nav className="mt-5" aria-label="Mobile navigation">
            <ul className="divide-border divide-y border-y">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-foreground hover:bg-muted block px-2 py-3 text-sm font-semibold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {configured && !loading && user ? (
                <li>
                  <Link
                    href="/account"
                    onClick={() => setOpen(false)}
                    className="text-foreground hover:bg-muted block px-2 py-3 text-sm font-semibold transition-colors"
                  >
                    Profile
                  </Link>
                </li>
              ) : null}
              {configured && !loading && !user ? (
                <>
                  <li>
                    <Link
                      href="/login"
                      onClick={() => setOpen(false)}
                      className="text-foreground hover:bg-muted block px-2 py-3 text-sm font-semibold transition-colors"
                    >
                      Log in
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/register"
                      onClick={() => setOpen(false)}
                      className="text-foreground hover:bg-muted block px-2 py-3 text-sm font-semibold transition-colors"
                    >
                      Create account
                    </Link>
                  </li>
                </>
              ) : null}
              <li>
                <Link
                  href="/roles"
                  onClick={() => setOpen(false)}
                  className="text-foreground hover:bg-muted block px-2 py-3 text-sm font-semibold transition-colors"
                >
                  Role playbooks
                </Link>
              </li>
              {showScc && (
                <>
                  <li>
                    <Link
                      href="/scc/srs"
                      onClick={() => setOpen(false)}
                      className="text-foreground hover:bg-muted block px-2 py-3 text-sm font-semibold transition-colors"
                    >
                      SCC SRS
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/scc/timeline"
                      onClick={() => setOpen(false)}
                      className="text-foreground hover:bg-muted block px-2 py-3 text-sm font-semibold transition-colors"
                    >
                      SCC timeline
                    </Link>
                  </li>
                </>
              )}
              <li>
                <Link
                  href="/quiz"
                  onClick={() => setOpen(false)}
                  className="text-foreground hover:bg-muted block px-2 py-3 text-sm font-semibold transition-colors"
                >
                  Readiness quiz
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  onClick={() => setOpen(false)}
                  className="text-foreground hover:bg-muted block px-2 py-3 text-sm font-semibold transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={() => setOpen(false)}
                  className="text-foreground hover:bg-muted block px-2 py-3 text-sm font-semibold transition-colors"
                >
                  About
                </Link>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openSchoolPicker();
            }}
            className="border-border bg-card hover:border-primary focus-visible:ring-ring focus-visible:ring-offset-background mt-6 flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <GraduationCap aria-hidden="true" className="text-primary size-4 shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">
                {school
                  ? `${school.shortName ?? school.name} · ${school.place}`
                  : "Choose your school"}
              </span>
            </span>
            <span className="text-primary font-mono text-xs font-semibold">
              {school ? "CHANGE" : "SET"}
            </span>
          </button>

          <div className="border-border bg-muted text-muted-foreground mt-3 rounded-lg border p-3.5 text-xs leading-relaxed">
            Unofficial student resource. Always follow your official capstone handbook and
            adviser.
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
