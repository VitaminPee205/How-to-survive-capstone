import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import "@fontsource-variable/archivo";
import "@fontsource-variable/onest";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSearchIndex } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Capstone Survival Guide",
    template: "%s | Capstone Survival Guide",
  },
  description:
    "A practical field guide for capstone students, with an SCC IT edition: scoping, building, documenting, and defending a project without losing your mind.",
  keywords: [
    "capstone",
    "SCC",
    "student guide",
    "capstone defense",
    "capstone documentation",
    "capstone project",
  ],
  authors: [{ name: "Rendonn Clyde M. Pidor", url: "mailto:cpidor72@gmail.com" }],
  creator: "Rendonn Clyde M. Pidor",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Capstone Survival Guide",
    title: "Capstone Survival Guide",
    description:
      "From proposal to defense: the practical field guide for capstone students, with an SCC IT edition.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Capstone Survival Guide",
    description:
      "From proposal to defense: the practical field guide for capstone students, with an SCC IT edition.",
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeScript,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-background text-foreground flex min-h-dvh flex-col font-sans antialiased"
      >
        <a
          href="#main"
          className="bg-primary text-primary-foreground sr-only z-50 rounded-lg px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <SiteHeader entries={getSearchIndex()} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
