import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { AuthFormSkeleton, AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { SupabaseSetupNotice } from "@/components/auth/setup-notice";
import { safeNextPath } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to your Capstone Survival Guide account.",
  robots: { index: false, follow: false },
};

type LoginPageProps = {
  searchParams: Promise<{
    error?: string | string[];
    message?: string | string[];
    next?: string | string[];
  }>;
};

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <AuthShell
      badge="Account"
      title="Welcome back"
      description="Log in to your Capstone Survival Guide account."
      footer={
        <>
          New here?{" "}
          <Link href="/register" className="text-primary font-medium hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      {isSupabaseConfigured ? (
        <Suspense fallback={<AuthFormSkeleton />}>
          <LoginPageContent searchParams={searchParams} />
        </Suspense>
      ) : (
        <SupabaseSetupNotice />
      )}
    </AuthShell>
  );
}

async function LoginPageContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <LoginForm
      initialError={firstValue(params.error)}
      initialNotice={firstValue(params.message)}
      nextPath={safeNextPath(firstValue(params.next))}
    />
  );
}
