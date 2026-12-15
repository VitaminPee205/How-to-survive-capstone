import type { Metadata } from "next";
import Link from "next/link";

import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";
import { SupabaseSetupNotice } from "@/components/auth/setup-notice";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Create account",
  description: "Create an account for the Capstone Survival Guide.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <AuthShell
      badge="Account"
      title="Create your account"
      description="Continue with Google or use your email. If email confirmation is enabled, check your inbox after signing up."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="text-primary font-medium hover:underline">
            Log in
          </Link>
        </>
      }
    >
      {isSupabaseConfigured ? <RegisterForm /> : <SupabaseSetupNotice />}
    </AuthShell>
  );
}
