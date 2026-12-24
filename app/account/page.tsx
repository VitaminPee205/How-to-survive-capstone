import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  Bookmark,
  CalendarDays,
  GraduationCap,
  UserRound,
} from "lucide-react";

import { AccountSignOut } from "@/components/auth/account-sign-out";
import { SupabaseSetupNotice } from "@/components/auth/setup-notice";
import { UserAvatar } from "@/components/auth/user-avatar";
import { ProfileSettingsForm } from "@/components/profile/profile-settings-form";
import { ProfileSetupNotice } from "@/components/profile/profile-setup-notice";
import { RemoveBookmarkButton } from "@/components/profile/remove-bookmark-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { phaseMeta } from "@/content/phases";
import { getGuideBySlug } from "@/lib/content";
import { getUserAvatarUrl } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import type { Guide } from "@/lib/types";

export const metadata: Metadata = {
  title: "Profile",
  description: "Your profile and saved capstone guides.",
  robots: { index: false, follow: false },
};

function formatMemberSince(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export default function AccountPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Badge variant="outline" className="gap-1.5">
        <UserRound aria-hidden="true" className="size-3" />
        Profile
      </Badge>
      <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight">
        Your profile
      </h1>
      <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
        Your account, school, and saved guides in one place.
      </p>

      <div className="mt-8">
        {isSupabaseConfigured ? (
          <Suspense fallback={<ProfileSkeleton />}>
            <ProfileContent />
          </Suspense>
        ) : (
          <SupabaseSetupNotice />
        )}
      </div>
    </div>
  );
}

async function ProfileContent() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/account");
  }

  const [
    { data: profile, error: profileError },
    { data: bookmarkRows, error: bookmarksError },
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select("display_name, school_name, school_place, created_at")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("bookmarks")
      .select("guide_slug, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const setupMissing = Boolean(profileError || bookmarksError);
  const email = user.email ?? "Signed-in user";
  const displayName = profile?.display_name?.trim() || email.split("@")[0];
  const school = profile?.school_name?.trim() ?? "";
  const place = profile?.school_place?.trim() ?? "";
  const memberSince = formatMemberSince(profile?.created_at ?? user.created_at);
  const avatarUrl = getUserAvatarUrl(user);

  const savedGuides = (bookmarkRows ?? [])
    .map((row) => getGuideBySlug(row.guide_slug))
    .filter((guide): guide is Guide => Boolean(guide));

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-6">
        <div className="border-border bg-card rounded-3xl border p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <UserAvatar
              src={avatarUrl}
              fallback={displayName.charAt(0).toUpperCase()}
              className="bg-primary/10 text-primary size-12 rounded-2xl font-serif text-xl font-semibold"
            />
            <div className="min-w-0">
              <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.14em] uppercase">
                Signed in as
              </p>
              <h2 className="mt-0.5 truncate font-serif text-2xl font-semibold">
                {displayName}
              </h2>
              <p className="text-muted-foreground mt-0.5 truncate text-sm">{email}</p>
            </div>
          </div>

          <dl className="border-border mt-5 space-y-3 border-t pt-5 text-sm">
            <div className="flex items-start gap-2">
              <GraduationCap
                aria-hidden="true"
                className="text-muted-foreground mt-0.5 size-4 shrink-0"
              />
              <div>
                <dt className="text-muted-foreground text-[10px] font-semibold tracking-[0.12em] uppercase">
                  School
                </dt>
                <dd className="mt-0.5">
                  {school && place
                    ? `${school} · ${place}`
                    : school || place || "Not set"}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Bookmark
                aria-hidden="true"
                className="text-muted-foreground mt-0.5 size-4 shrink-0"
              />
              <div>
                <dt className="text-muted-foreground text-[10px] font-semibold tracking-[0.12em] uppercase">
                  Saved guides
                </dt>
                <dd className="mt-0.5">{savedGuides.length}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CalendarDays
                aria-hidden="true"
                className="text-muted-foreground mt-0.5 size-4 shrink-0"
              />
              <div>
                <dt className="text-muted-foreground text-[10px] font-semibold tracking-[0.12em] uppercase">
                  Member since
                </dt>
                <dd className="mt-0.5">{memberSince}</dd>
              </div>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-2">
            <Button asChild className="rounded-full">
              <Link href="/roadmap">
                Continue the roadmap
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            <AccountSignOut />
          </div>
        </div>

        {!setupMissing ? (
          <ProfileSettingsForm
            initialDisplayName={profile?.display_name ?? ""}
            initialSchool={school}
            initialPlace={place}
          />
        ) : null}
      </div>

      <section aria-labelledby="saved-guides-heading">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.14em] uppercase">
              Saved guides
            </p>
            <h2
              id="saved-guides-heading"
              className="mt-1 font-serif text-2xl font-semibold"
            >
              Your bookmarks
            </h2>
          </div>
          <span className="text-muted-foreground text-xs">
            {savedGuides.length} saved
          </span>
        </div>

        {setupMissing ? (
          <div className="mt-4">
            <ProfileSetupNotice />
          </div>
        ) : savedGuides.length === 0 ? (
          <div className="border-border bg-card mt-4 rounded-2xl border border-dashed p-6 text-center">
            <Bookmark
              aria-hidden="true"
              className="text-muted-foreground mx-auto size-5"
            />
            <p className="mt-3 font-medium">No saved guides yet</p>
            <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
              Open any guide and press Save to keep it here.
            </p>
            <Button asChild variant="outline" className="mt-4 rounded-full">
              <Link href="/guides">Browse guides</Link>
            </Button>
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {savedGuides.map((guide) => (
              <li
                key={guide.slug}
                className="border-border bg-card rounded-2xl border p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={guide.phase}>{phaseMeta[guide.phase].name}</Badge>
                      <span className="text-muted-foreground text-[11px]">
                        {guide.readingTime} min read
                      </span>
                    </div>
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="hover:text-primary mt-2 block font-serif text-lg leading-snug font-semibold"
                    >
                      {guide.title}
                    </Link>
                    <p className="text-muted-foreground mt-1 line-clamp-2 text-xs leading-relaxed">
                      {guide.description}
                    </p>
                  </div>
                  <RemoveBookmarkButton slug={guide.slug} title={guide.title} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div
        aria-hidden="true"
        className="border-border bg-card h-80 animate-pulse rounded-3xl border"
      />
      <div
        aria-hidden="true"
        className="border-border bg-card h-80 animate-pulse rounded-3xl border"
      />
    </div>
  );
}
