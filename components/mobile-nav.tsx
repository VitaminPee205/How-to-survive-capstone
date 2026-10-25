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
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          className="rounded-full lg:hidden"
        >
          <Menu aria-hidden="true" className="size-5" />
        </Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="bg-foreground/25 fixed inset-0 z-50 backdrop-blur-sm lg:hidden" />
        <Dialog.Content className="border-border bg-background fixed inset-y-0 right-0 z-50 flex w-[min(20rem,85vw)] flex-col overflow-y-auto border-l p-5 shadow-2xl lg:hidden">
          <div className="flex items-start justify-between gap-4">
            <Logo />
            <Dialog.Close asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Close menu"
                className="rounded-full"
              >
                <X aria-hidden="true" className="size-5" />
              </Button>
            </Dialog.Close>
          </div>

          <Dialog.Title className="sr-only">Site menu</Dialog.Title>
          <Dialog.Description className="sr-only">
            Navigate to the main sections of the Capstone Survival Guide.
          </Dialog.Description>

          <nav className="mt-8" aria-label="Mobile navigation">
            <ul className="flex flex-col gap-1">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-foreground hover:bg-muted block rounded-xl px-4 py-3 text-base font-medium transition-colors"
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
                    className="text-foreground hover:bg-muted block rounded-xl px-4 py-3 text-base font-medium transition-colors"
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
                      className="text-foreground hover:bg-muted block rounded-xl px-4 py-3 text-base font-medium transition-colors"
                    >
                      Log in
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/register"
                      onClick={() => setOpen(false)}
                      className="text-foreground hover:bg-muted block rounded-xl px-4 py-3 text-base font-medium transition-colors"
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
                  className="text-foreground hover:bg-muted block rounded-xl px-4 py-3 text-base font-medium transition-colors"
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
                      className="text-foreground hover:bg-muted block rounded-xl px-4 py-3 text-base font-medium transition-colors"
                    >
                      SCC SRS
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/scc/timeline"
                      onClick={() => setOpen(false)}
                      className="text-foreground hover:bg-muted block rounded-xl px-4 py-3 text-base font-medium transition-colors"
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
                  className="text-foreground hover:bg-muted block rounded-xl px-4 py-3 text-base font-medium transition-colors"
                >
                  Readiness quiz
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  onClick={() => setOpen(false)}
                  className="text-foreground hover:bg-muted block rounded-xl px-4 py-3 text-base font-medium transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={() => setOpen(false)}
                  className="text-foreground hover:bg-muted block rounded-xl px-4 py-3 text-base font-medium transition-colors"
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
            className="border-border bg-card hover:border-primary/40 focus-visible:ring-ring focus-visible:ring-offset-background mt-auto flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <GraduationCap aria-hidden="true" className="text-primary size-4 shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="text-muted-foreground block text-[10px] font-medium tracking-[0.14em] uppercase">
                School
              </span>
              <span className="mt-0.5 block truncate text-sm font-medium">
                {school
                  ? `${school.shortName ?? school.name} · ${school.place}`
                  : "Choose your school"}
              </span>
            </span>
            <span className="text-muted-foreground text-xs">
              {school ? "Change" : "Choose"}
            </span>
          </button>

          <div className="border-border bg-card text-muted-foreground mt-3 rounded-xl border p-4 text-xs leading-relaxed">
            Unofficial student resource. Always follow your official capstone handbook and
            adviser.
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
