"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MailCheck } from "lucide-react";

import { GoogleOAuthButton } from "@/components/auth/google-oauth-button";
import { Button } from "@/components/ui/button";
import { friendlyAuthError } from "@/lib/auth";
import { createClient } from "@/lib/supabase/client";

const inputClassName =
  "border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring focus-visible:ring-offset-background mt-1.5 h-11 w-full rounded-xl border px-3 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none";

export function RegisterForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Use a password with at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/account`,
      },
    });

    if (signUpError) {
      setError(friendlyAuthError(signUpError.message));
      setLoading(false);
      return;
    }

    if (data.session) {
      router.push("/account");
      router.refresh();
      return;
    }

    setLoading(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border-primary/20 bg-primary/5 rounded-2xl border p-5 text-center">
        <MailCheck aria-hidden="true" className="text-primary mx-auto size-7" />
        <h2 className="mt-3 font-serif text-xl font-semibold">Check your email</h2>
        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
          We sent a confirmation link to <span className="text-foreground">{email}</span>.
          Open it to finish creating your account, then log in.
        </p>
        <p className="text-muted-foreground mt-3 text-xs">
          Already confirmed?{" "}
          <Link href="/login" className="text-primary font-medium hover:underline">
            Log in
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <GoogleOAuthButton />

      <div className="relative flex items-center gap-3 text-xs">
        <span className="bg-border h-px flex-1" aria-hidden="true" />
        <span className="text-muted-foreground uppercase">or</span>
        <span className="bg-border h-px flex-1" aria-hidden="true" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="register-email" className="text-xs font-medium">
            Email
          </label>
          <input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@school.edu"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="register-password" className="text-xs font-medium">
            Password
          </label>
          <input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 8 characters"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="register-confirm-password" className="text-xs font-medium">
            Confirm password
          </label>
          <input
            id="register-confirm-password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Type it again"
            className={inputClassName}
          />
        </div>

        {error ? (
          <p role="alert" className="text-destructive text-sm leading-relaxed">
            {error}
          </p>
        ) : null}

        <Button type="submit" disabled={loading} className="w-full rounded-full">
          {loading ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </div>
  );
}
