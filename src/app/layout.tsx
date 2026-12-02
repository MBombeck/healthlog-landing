import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { Analytics } from "@/components/analytics";

import { SITE_ORIGIN } from "@/content/learn/locales";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://healthlog.dev"),
  title: {
    default: "HealthLog: Self-Hosted Health Tracker and Health Record",
    template: "%s | HealthLog",
  },
  description:
    "A self-hosted health record: Apple Health, Withings, Garmin, labs, medications and doctor visits on one timeline on your own server. Free for noncommercial use.",
  keywords: [
    "self-hosted health tracker",
    "health tracking app",
    "source available health app",
    "Apple Health sync",
    "HealthKit self-hosted",
    "iOS health app self-hosted",
    "medication management",
    "medication compliance tracker",
    "blood pressure tracker",
    "blood glucose tracker",
    "weight tracker",
    "mood tracker",
    "self-hosted PWA",
    "health dashboard",
    "Withings integration",
    "Withings self-hosted",
    "AI health insights",
    "doctor report PDF",
    "privacy-first health app",
    "Docker health app",
  ],
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.svg",
    apple: [{ rel: "apple-touch-icon", url: "/apple-touch-icon.png" }],
  },
  alternates: {
    canonical: "https://healthlog.dev",
    // The home page exists in English only; the learn articles carry their
    // own per-locale alternates. Naming the language here keeps crawlers from
    // guessing, and x-default points them at the same page.
    languages: {
      en: "https://healthlog.dev",
      "x-default": "https://healthlog.dev",
    },
    types: {
      "application/rss+xml": `${SITE_ORIGIN}/learn/feed.xml`,
    },
  },
  openGraph: {
    title: "HealthLog — Self-Hosted Health Tracking with Full Data Ownership",
    description:
      "Track weight, blood pressure, glucose, medications, and mood on your own server. Native iOS app with live Apple Health sync, Withings devices, AI insights. AES-256-GCM encrypted, source available.",
    type: "website",
    url: "https://healthlog.dev",
    siteName: "HealthLog",
    locale: "en_US",
    images: [
      {
        url: "https://healthlog.dev/og-image-source-available.png",
        width: 1200,
        height: 630,
        alt: "HealthLog dashboard with the health score, today's medications, sleep and cycle, and tiles for weight, blood pressure, resting heart rate, heart-rate variability and mood",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HealthLog — Self-Hosted Health Tracking App",
    description:
      "Track weight, blood pressure, glucose, medications, and mood on your own server. Native iOS app with live Apple Health sync. AES-256-GCM encrypted, source available, Docker-ready.",
    images: ["https://healthlog.dev/og-image-source-available.png"],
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
  themeColor: "#0a0b10",
  colorScheme: "dark",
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
          url: "https://healthlog.dev/icon-512.png",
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
    <html lang="en">
      <head>
        {/*
          Render-blocking, runs before the body paints: selects the matching
          /learn locale on first visit (browser language) and honours an
          explicit switcher choice on return visits, with no flash. Static
          export has no server/edge layer, so detection lives here. The
          synchronous (render-blocking) load is deliberate — it must resolve
          before the body paints, otherwise the wrong language flashes first.
        */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/locale-redirect.js" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
      </head>
      <body
        className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable} antialiased`}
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
