"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { GoogleOAuthButton } from "@/components/auth/google-oauth-button";
import { Button } from "@/components/ui/button";
import { friendlyAuthError, safeNextPath } from "@/lib/auth";
import { createClient } from "@/lib/supabase/client";

const inputClassName =
  "border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring focus-visible:ring-offset-background mt-1.5 h-11 w-full rounded-xl border px-3 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none";

export function LoginForm({
  initialError,
  initialNotice,
  nextPath,
}: {
  initialError?: string;
  initialNotice?: string;
  nextPath?: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(initialError ?? "");
  const [notice] = useState(initialNotice ?? "");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setError(friendlyAuthError(signInError.message));
      setLoading(false);
      return;
    }

    router.push(safeNextPath(nextPath));
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <GoogleOAuthButton nextPath={nextPath} />

      <div className="relative flex items-center gap-3 text-xs">
        <span className="bg-border h-px flex-1" aria-hidden="true" />
        <span className="text-muted-foreground uppercase">or</span>
        <span className="bg-border h-px flex-1" aria-hidden="true" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="login-email" className="text-xs font-medium">
            Email
          </label>
          <input
            id="login-email"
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
          <label htmlFor="login-password" className="text-xs font-medium">
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Your password"
            className={inputClassName}
          />
        </div>

        {error ? (
          <p role="alert" className="text-destructive text-sm leading-relaxed">
            {error}
          </p>
        ) : null}

        {notice ? (
          <p className="text-muted-foreground text-sm leading-relaxed">{notice}</p>
        ) : null}

        <Button type="submit" disabled={loading} className="w-full rounded-full">
          {loading ? "Logging in..." : "Log in"}
        </Button>
      </form>
    </div>
  );
}
