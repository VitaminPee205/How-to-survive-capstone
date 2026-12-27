import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Capstone Survival Guide handles account data, Google sign-in, local browser storage, and analytics.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <article className="border-t-primary border-border bg-card border border-t-4 p-6 sm:p-10">
        <header className="border-border-strong border-b-2 pb-5">
          <h1 className="font-display text-4xl font-black tracking-tight sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground mt-2 font-mono text-xs">
            Effective December 15, 2026 · Capstone Survival Guide
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-extrabold">1. Overview</h2>
            <p className="text-muted-foreground">
              Capstone Survival Guide is an unofficial educational resource for capstone
              students. You can read all guides, use the roadmap, take the readiness quiz,
              and download PDF templates without creating an account.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-extrabold">
              2. Information we collect
            </h2>
            <ul className="text-muted-foreground list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Account &amp; Google sign-in:</strong>{" "}
                When you register or sign in with email/password or Google OAuth, we
                receive your email address and basic profile name (from Google&apos;s{" "}
                <code>email</code> and <code>profile</code> scopes) to create and
                authenticate your account.
              </li>
              <li>
                <strong className="text-foreground">Profile &amp; saved guides:</strong>{" "}
                If you sign in, we store your display name, optional school/city, and
                saved guide bookmarks in Supabase Postgres protected by Row Level Security
                so only you can access or update your rows.
              </li>
              <li>
                <strong className="text-foreground">Browser-only storage:</strong> Your
                selected school, roadmap checklist progress, and quiz answers are stored
                locally in your browser&apos;s <code>localStorage</code> and are not
                uploaded to a server.
              </li>
              <li>
                <strong className="text-foreground">Aggregate metrics:</strong> When
                hosted on Vercel, Vercel Web Analytics and Speed Insights collect
                cookie-less, aggregate pageview and Core Web Vitals performance metrics
                without personal identifiers.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-extrabold">
              3. How we use your information
            </h2>
            <p className="text-muted-foreground">
              Account data is used solely to authenticate your session, display your
              profile on{" "}
              <Link href="/account" className="text-primary font-semibold hover:underline">
                /account
              </Link>
              , and sync your saved guides across devices. We do not sell, rent, or share
              your personal data with advertisers or third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-extrabold">
              4. Third-party services
            </h2>
            <ul className="text-muted-foreground list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-foreground">Supabase:</strong> Hosts
                authentication, session cookies, and Postgres storage for profiles and
                bookmarks.
              </li>
              <li>
                <strong className="text-foreground">Google OAuth:</strong> Used only when
                you choose &ldquo;Continue with Google&rdquo; to verify your identity.
              </li>
              <li>
                <strong className="text-foreground">Vercel:</strong> Hosts the application
                and privacy-friendly aggregate analytics.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-extrabold">
              5. Data retention &amp; deletion
            </h2>
            <p className="text-muted-foreground">
              You can clear local progress at any time by clearing site data in your
              browser. To request deletion of your account and associated profile or
              bookmark records, email{" "}
              <a
                href="mailto:cpidor72@gmail.com"
                className="text-primary font-semibold underline underline-offset-4"
              >
                cpidor72@gmail.com
              </a>{" "}
              from your registered email address.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
