import { readFileSync } from "node:fs";
import { join } from "node:path";

import type { Metadata, Viewport } from "next";
// Inter's faces, self-hosted; see the module. Before globals.css, where the
// stack that names them lives.
import "./fonts/inter";
import "./globals.css";

import { Analytics } from "@/components/analytics";

import { SITE_ORIGIN } from "@/content/learn/locales";
import { OG_IMAGE } from "@/content/site";

// public/locale-redirect.js stays the single source (its test imports it);
// comments are dropped here so the inline copy is small.
const localeRedirect = readFileSync(
  join(process.cwd(), "public/locale-redirect.js"),
  "utf8",
)
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/^\s*\/\/.*$/gm, "")
  .replace(/\n\s*\n/g, "\n");

// See ThemeSwitch: "light" or "dark" in localStorage overrides the system.
const THEME_BOOT =
  'try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}';

const TITLE = "HealthLog: Self-Hosted Health Tracker and Health Record";
const DESCRIPTION =
  "A self-hosted health record: Apple Health, Withings, Garmin, labs, medications and doctor visits on one timeline on your own server. Free for noncommercial use.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: TITLE,
    template: "%s | HealthLog",
  },
  description: DESCRIPTION,
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/heart.svg", type: "image/svg+xml" },
    ],
    apple: [{ rel: "apple-touch-icon", url: "/heart-touch.png" }],
  },
  alternates: {
    canonical: SITE_ORIGIN,
    // The home page exists in English only; the learn articles carry their
    // own per-locale alternates. Naming the language here keeps crawlers from
    // guessing, and x-default points them at the same page.
    languages: {
      en: SITE_ORIGIN,
      "x-default": SITE_ORIGIN,
    },
    types: {
      "application/rss+xml": `${SITE_ORIGIN}/learn/feed.xml`,
    },
  },
  // Search result, link preview and card say the same thing.
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: SITE_ORIGIN,
    siteName: "HealthLog",
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "application-name": "HealthLog",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // The page colour of each scheme, so the browser chrome matches it.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f0eb" },
    { media: "(prefers-color-scheme: dark)", color: "#101113" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://healthlog.dev/#org",
        name: "HealthLog",
        url: "https://healthlog.dev",
        logo: {
          "@type": "ImageObject",
          url: "https://healthlog.dev/heart-512.png",
          width: 512,
          height: 512,
        },
        sameAs: ["https://github.com/MBombeck/HealthLog"],
      },
      {
        "@type": "WebSite",
        "@id": "https://healthlog.dev/#website",
        name: "HealthLog",
        url: "https://healthlog.dev",
        publisher: { "@id": "https://healthlog.dev/#org" },
        inLanguage: "en",
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/*
          Selects the matching /learn locale on first visit (browser language)
          and honours an explicit switcher choice on return visits. It has to
          run before the body paints or the wrong language flashes first, so
          it is inlined: the same script as a file cost every page a
          render-blocking request. The build hashes it into the CSP like every
          other inline script.
        */}
        <script dangerouslySetInnerHTML={{ __html: localeRedirect }} />
        {/*
          A scheme picked with the header switch, set before the first paint
          so the page never flashes the other one. Hashed into the CSP too.
        */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
      </head>
      <body
        className="antialiased"
      >
        {children}
        {/*
          Visit counting with the self-hosted Rybbit server: page views and
          outbound-link clicks only, sent first-party to /insight/ (proxied to
          the Rybbit API by nginx in the Dockerfile). Rybbit's own script is
          not loaded and nothing is stored on the device for counting, so no
          consent banner is needed; see analytics.tsx for the full contract.
        */}
        <Analytics />
      </body>
    </html>
  );
}
