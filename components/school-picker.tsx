"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, Check, GraduationCap, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { customSchoolId, sccSchool, type School } from "@/content/schools";
import { useSchool } from "@/hooks/use-school";
import { cn } from "@/lib/utils";

const OPEN_EVENT = "csg:open-school-picker";

export function openSchoolPicker() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

type Choice = "scc" | "other";

function SchoolForm({
  school,
  onSave,
  onCancel,
}: {
  school: School | null;
  onSave: (school: School) => void;
  onCancel: () => void;
}) {
  const custom = Boolean(school && school.id !== sccSchool.id);
  const [choice, setChoice] = useState<Choice>(custom ? "other" : "scc");
  const [name, setName] = useState(custom ? (school?.name ?? "") : "");
  const [place, setPlace] = useState(custom ? (school?.place ?? "") : "");

  const canSave = choice === "scc" || (name.trim().length > 0 && place.trim().length > 0);

  function handleSave() {
    if (!canSave) return;

    onSave(
      choice === "scc"
        ? { ...sccSchool }
        : {
            id: customSchoolId,
            name: name.trim(),
            place: place.trim(),
            edition: "general",
          },
    );
  }

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
            Welcome
          </p>
          <Dialog.Title className="mt-2 font-serif text-2xl font-semibold tracking-tight">
            Which school are you from?
          </Dialog.Title>
        </div>
        <Dialog.Close asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Close"
            className="rounded-full"
          >
            <X aria-hidden="true" className="size-4" />
          </Button>
        </Dialog.Close>
      </div>

      <Dialog.Description className="text-muted-foreground mt-2 text-sm leading-relaxed">
        Choose your school and place so the guide shows the right edition. SCC students
        get the SCC IT edition; other schools get the general capstone track. This stays
        in your browser, and you can change it from the header anytime.
      </Dialog.Description>

      <fieldset className="mt-5">
        <legend className="sr-only">School</legend>
        <div className="space-y-2">
          <label
            className={cn(
              "border-border bg-background/60 focus-within:ring-ring focus-within:ring-offset-background relative flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors focus-within:ring-2 focus-within:ring-offset-2",
              choice === "scc"
                ? "border-primary bg-primary/5"
                : "hover:border-primary/40",
            )}
          >
            <input
              type="radio"
              name="school-choice"
              value="scc"
              checked={choice === "scc"}
              onChange={() => setChoice("scc")}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
            <span
              aria-hidden="true"
              className={cn(
                "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border",
                choice === "scc" ? "border-primary bg-primary" : "border-border",
              )}
            >
              {choice === "scc" && <Check className="text-primary-foreground size-3" />}
            </span>
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold">{sccSchool.name}</span>
                <span className="border-border bg-muted text-muted-foreground rounded-full border px-2 py-0.5 text-[10px] font-medium tracking-[0.08em] uppercase">
                  SCC edition
                </span>
              </span>
              <span className="text-muted-foreground mt-1 block text-xs leading-relaxed">
                BS Information Technology · {sccSchool.place}
              </span>
            </span>
          </label>

          <label
            className={cn(
              "border-border bg-background/60 focus-within:ring-ring focus-within:ring-offset-background relative flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors focus-within:ring-2 focus-within:ring-offset-2",
              choice === "other"
                ? "border-primary bg-primary/5"
                : "hover:border-primary/40",
            )}
          >
            <input
              type="radio"
              name="school-choice"
              value="other"
              checked={choice === "other"}
              onChange={() => setChoice("other")}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
            <span
              aria-hidden="true"
              className={cn(
                "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border",
                choice === "other" ? "border-primary bg-primary" : "border-border",
              )}
            >
              {choice === "other" && <Check className="text-primary-foreground size-3" />}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold">Another school</span>
              <span className="text-muted-foreground mt-1 block text-xs leading-relaxed">
                Type your school and place. You will get the general capstone track.
              </span>
            </span>
          </label>
        </div>
      </fieldset>

      {choice === "other" && (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="school-name" className="text-xs font-medium">
              School name
            </label>
            <input
              id="school-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={80}
              autoComplete="organization"
              placeholder="Your school"
              className="border-border bg-background focus-visible:ring-ring focus-visible:ring-offset-background mt-1.5 h-10 w-full rounded-xl border px-3 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
            />
          </div>
          <div>
            <label htmlFor="school-place" className="text-xs font-medium">
              City / place
            </label>
            <input
              id="school-place"
              value={place}
              onChange={(event) => setPlace(event.target.value)}
              maxLength={60}
              autoComplete="address-level2"
              placeholder="City or municipality"
              className="border-border bg-background focus-visible:ring-ring focus-visible:ring-offset-background mt-1.5 h-10 w-full rounded-xl border px-3 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
            />
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="text-muted-foreground hover:text-foreground focus-visible:ring-ring focus-visible:ring-offset-background rounded-md text-xs font-medium underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {school ? "Cancel" : "Skip for now"}
        </button>
        <Button
          type="button"
          onClick={handleSave}
          disabled={!canSave}
          className="rounded-full"
        >
          {school ? "Save school" : "Continue"}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </>
  );
}

export function SchoolPicker() {
  const { school, setSchool, promptDismissed, dismissPrompt, hydrated } = useSchool();
  const pathname = usePathname();
  const [openState, setOpenState] = useState<boolean | null>(null);
  const isAuthRoute =
    pathname === "/login" ||
    pathname === "/register" ||
    pathname.startsWith("/account") ||
    pathname.startsWith("/auth");
  const open = openState ?? (hydrated && !school && !promptDismissed && !isAuthRoute);

  useEffect(() => {
    function handleOpen() {
      setOpenState(true);
    }

    window.addEventListener(OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_EVENT, handleOpen);
  }, []);

  function handleOpenChange(next: boolean) {
    setOpenState(next);
    if (!next && !school) dismissPrompt();
  }

  function handleCancel() {
    if (!school) dismissPrompt();
    setOpenState(false);
  }

  function handleSave(next: School) {
    setSchool(next);
    setOpenState(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenState(true)}
        aria-label={
          school
            ? `${school.shortName ?? school.name}${
                school.shortName && school.shortName !== school.name
                  ? ` — ${school.name}`
                  : ""
              } — ${school.place} — change school`
            : "Choose school"
        }
        title={school ? `${school.name} · ${school.place}` : "Choose your school"}
        className="border-border bg-card/60 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring focus-visible:ring-offset-background hidden h-9 items-center gap-2 rounded-full border px-3 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none md:inline-flex"
      >
        <GraduationCap aria-hidden="true" className="size-4" />
        <span className="max-w-32 truncate">
          {school ? (school.shortName ?? school.name) : "Choose school"}
        </span>
      </button>

      <Dialog.Root open={open} onOpenChange={handleOpenChange}>
        <Dialog.Portal>
          <Dialog.Overlay className="bg-foreground/25 fixed inset-0 z-50 backdrop-blur-sm" />
          <Dialog.Content className="border-border bg-card fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border p-5 shadow-2xl focus:outline-none sm:p-6">
            <SchoolForm school={school} onSave={handleSave} onCancel={handleCancel} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
