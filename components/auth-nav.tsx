"use client";

import Link from "next/link";
import { LogIn } from "lucide-react";

import { UserAvatar } from "@/components/auth/user-avatar";
import { useAuthUser } from "@/hooks/use-auth-user";
import { getUserAvatarUrl } from "@/lib/auth";

export function AuthNav() {
  const { user, loading, configured } = useAuthUser();

  if (!configured) return null;

  if (loading) {
    return (
      <span
        aria-hidden="true"
        className="border-border bg-muted size-9 animate-pulse rounded-md border"
      />
    );
  }

  if (!user) {
    return (
      <Link
        href="/login"
        aria-label="Log in"
        className="border-border bg-card text-muted-foreground hover:border-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring focus-visible:ring-offset-background inline-flex h-9 items-center gap-2 rounded-md border px-2.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        <LogIn aria-hidden="true" className="size-3.5" />
        <span className="hidden lg:inline">Log in</span>
      </Link>
    );
  }

  const initial = user.email?.charAt(0).toUpperCase() ?? "?";
  const avatarUrl = getUserAvatarUrl(user);

  return (
    <Link
      href="/account"
      aria-label={user.email ? `Profile for ${user.email}` : "Profile"}
      title={user.email ?? "Profile"}
      className="border-border bg-card text-primary hover:border-foreground hover:bg-muted focus-visible:ring-ring focus-visible:ring-offset-background flex size-9 items-center justify-center overflow-hidden rounded-md border text-sm font-bold transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      <UserAvatar src={avatarUrl} fallback={initial} className="size-full rounded-md" />
    </Link>
  );
}
