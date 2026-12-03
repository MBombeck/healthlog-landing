/**
 * Structured data for the home page only. The application, the page and its
 * FAQ describe `/`; emitted from the root layout they were repeated on every
 * page, so an article carried the home page's FAQ beside its own and a
 * WebPage entry naming the wrong URL.
 */

import screens from "@/content/app-screens.json";
import { SITE_ORIGIN } from "@/content/learn/locales";
import { RELEASE_VERSION } from "@/content/site";

export const homeAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "HealthLog",
  url: "https://healthlog.dev",
  applicationCategory: "HealthApplication",
  operatingSystem: "Web, iOS, Android, Docker",
  description:
    "A self-hosted health record: Apple Health, Withings, Garmin, labs, medications and doctor visits on one timeline on your own server. Free for noncommercial use.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
  },
  author: {
    "@type": "Person",
    name: "Marc-André Bombeck",
    url: "https://bombeck.io/en/",
    sameAs: ["https://github.com/MBombeck"],
  },
  featureList: [
    "Weight, blood pressure, pulse, glucose, sleep, mood and cycle on one timeline",
    "Sync with Apple Health, Withings, WHOOP, Oura, Polar, Garmin, Strava, Google Health and Nightscout",
    "HealthLog Sync for Android phones, in preview, through Health Connect",
    "Medication schedules, reminders and adherence, with one dose record across devices",
    "Lab results on their reference ranges, with unit conversion",
    "Sleep night timeline with pulse and HRV drawn over the stages",
    "Meals and nutrients imported from a food tracker",
    "WHO-5, PHQ-9 and GAD-7 questionnaires with encrypted answers",
    "Encrypted document vault with search",
    "Doctor report PDF, FHIR R4 export and time-limited share links",
    "Optional AI briefing and coach with your own key or a local model",
    "MCP server for AI assistants, off until enabled",
    "Passkeys, two-factor sign-in and OpenID Connect",
    "AES-256-GCM encryption at rest and no telemetry",
    "One docker compose up, images for amd64 and arm64",
  ],
  // The dashboard capture the page shows.
  screenshot: `${SITE_ORIGIN}${screens.dashboard.light.webp[1].src}`,
  softwareVersion: RELEASE_VERSION,
  license: "https://polyformproject.org/licenses/noncommercial/1.0.0/",
  // The landing page is English-only today (the /learn guides and the
  // privacy policy have their own locales).
  inLanguage: "en",
  downloadUrl: "https://github.com/MBombeck/HealthLog",
  installUrl: "https://docs.healthlog.dev",
};

export const homeWebPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "HealthLog: Self-Hosted Health Tracker and Health Record",
  description:
    "A self-hosted health record: Apple Health, Withings, Garmin, labs, medications and doctor visits on one timeline on your own server. Free for noncommercial use.",
  url: "https://healthlog.dev",
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    name: "HealthLog",
    url: "https://healthlog.dev",
  },
};

/** FAQPage built from the questions the page shows, so the two cannot differ. */
export function homeFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
