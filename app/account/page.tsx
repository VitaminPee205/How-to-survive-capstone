import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { ArrowRight, UserRound } from "lucide-react";

import { AccountSignOut } from "@/components/auth/account-sign-out";
import { SupabaseSetupNotice } from "@/components/auth/setup-notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Account",
  description: "Your Capstone Survival Guide account.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Badge variant="outline" className="gap-1.5">
        <UserRound aria-hidden="true" className="size-3" />
        Account
      </Badge>
      <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight">
        Your account
      </h1>
      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
        Manage your sign-in and keep your capstone setup in one place.
      </p>

      <div className="mt-8">
        {isSupabaseConfigured ? (
          <Suspense fallback={<AccountSkeleton />}>
            <AccountContent />
          </Suspense>
        ) : (
          <SupabaseSetupNotice />
        )}
      </div>
    </div>
  );
}

async function AccountContent() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/account");
  }

  const email = user.email ?? "Signed-in user";
  const initial = email.charAt(0).toUpperCase();

  return (
    <div className="border-border bg-card rounded-3xl border p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-2xl font-serif text-xl font-semibold">
          {initial}
        </span>
        <div className="min-w-0">
          <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.14em] uppercase">
            Signed in as
          </p>
          <p className="mt-0.5 truncate text-lg font-medium">{email}</p>
        </div>
      </div>

      <div className="border-border text-muted-foreground mt-6 border-t pt-5 text-sm leading-relaxed">
        Your account is connected. Profile data and cross-device saves are the next step
        after auth.
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Button asChild className="rounded-full">
          <Link href="/roadmap">
            Continue the roadmap
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Button>
        <AccountSignOut />
      </div>
    </div>
  );
}

function AccountSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="border-border bg-card h-56 animate-pulse rounded-3xl border"
    />
  );
}
