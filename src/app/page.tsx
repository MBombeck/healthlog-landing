import Link from "next/link";

import { DemoPopupLink } from "@/components/DemoPopupLink";
import { InstallBlock } from "@/components/InstallBlock";
import { AppScreen } from "@/components/AppScreen";
import { BrowserFrame } from "@/components/BrowserFrame";
import { IntroVideo } from "@/components/IntroVideo";
import { PhoneFrame } from "@/components/PhoneFrame";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { AnalyticsSettingsButton } from "@/components/analytics";
import { LearnImage } from "@/components/learn/learn-image";
import { LEARN_ARTICLES } from "@/content/learn";
import { getMeta } from "@/content/learn/meta";
import { learnArticlePath } from "@/content/learn/locales";
import {
  homeAppJsonLd,
  homeFaqJsonLd,
  homeWebPageJsonLd,
} from "./home-json-ld";

/* ── SVG Icons ──────────────────────────────────── */

/* The brand mark, the same geometry as the app's: a heart with a pulse line
   through it, outline and pulse one stroked path, drawn in the ink. */
const HEART =
  "M12 22L3.95 13.95A5.5 6.5 0 1 1 12 5.263A5.5 6.5 0 1 1 20.05 13.95z";
const PULSE = "M3.165 13H8l1-3 1.5 7 2-9 1.5 5h6.835";

function LogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`text-primary ${className}`}
      aria-hidden="true"
    >
      <path d={HEART} fill="currentColor" fillOpacity="0.15" stroke="none" />
      <path d={`${HEART} ${PULSE}`} />
    </svg>
  );
}

function FileIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="14,2 14,8 20,8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="8"
        y1="13"
        x2="16"
        y2="13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="8"
        y1="17"
        x2="13"
        y2="17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LockFooterIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function ShieldFooterIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SlidersIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LifeBuoyIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <line
        x1="4.93"
        y1="4.93"
        x2="9.17"
        y2="9.17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="14.83"
        y1="14.83"
        x2="19.07"
        y2="19.07"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="14.83"
        y1="9.17"
        x2="19.07"
        y2="4.93"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="4.93"
        y1="19.07"
        x2="9.17"
        y2="14.83"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GitHubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function BookIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="9"
        y1="7"
        x2="16"
        y2="7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="9"
        y1="11"
        x2="14"
        y2="11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AppleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.05 12.04c-.03-2.78 2.27-4.11 2.37-4.18-1.29-1.89-3.3-2.15-4.02-2.18-1.71-.17-3.34 1.01-4.21 1.01-.86 0-2.2-.99-3.62-.96-1.86.03-3.58 1.08-4.54 2.75-1.94 3.36-.5 8.34 1.39 11.07.92 1.33 2.02 2.83 3.46 2.78 1.39-.06 1.91-.9 3.59-.9 1.68 0 2.15.9 3.62.87 1.49-.03 2.44-1.36 3.36-2.7 1.06-1.55 1.5-3.05 1.52-3.13-.03-.01-2.92-1.12-2.95-4.44zM14.28 4.03c.76-.93 1.27-2.21 1.13-3.49-1.1.05-2.42.73-3.21 1.65-.71.81-1.32 2.12-1.16 3.37 1.22.1 2.48-.62 3.24-1.53z" />
    </svg>
  );
}

function PlayIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="10,8 16,12 10,16" fill="currentColor" />
    </svg>
  );
}

function RssIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="5" cy="19" r="1.5" fill="currentColor" />
    </svg>
  );
}

function HeartIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TagIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="7"
        y1="7"
        x2="7.01"
        y2="7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ── Feature Data ───────────────────────────────── */

/* ── Compact icons for the "everything else" grid (24px stroke set) ── */

const MINI: Record<string, string> = {
  heart:
    "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
  activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  drop: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z",
  pill: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z M8.5 8.5l7 7",
  flask: "M9 3h6 M10 3v7.4L4.6 19a1.5 1.5 0 0 0 1.3 2h12.2a1.5 1.5 0 0 0 1.3-2L14 10.4V3",
  smile: "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20 M8 14s1.5 2 4 2 4-2 4-2 M9 9h.01 M15 9h.01",
  spark: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z M19 17v4 M17 19h4",
  thermo: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z",
  calendar:
    "M8 2v4 M16 2v4 M3 10h18 M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  syringe:
    "m18 2 4 4 M17 7l3-3 M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5 M9 11l4 4 M5 19l-3 3 M14 4l6 6",
  file: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z M14 2v4a2 2 0 0 0 2 2h4 M8 13h8 M8 17h5",
  search: "M11 3a8 8 0 1 0 0 16a8 8 0 1 0 0-16 M21 21l-4.3-4.3",
  wind: "M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2 M9.6 4.6A2 2 0 1 1 11 8H2 M12.6 19.4A2 2 0 1 0 14 16H2",
  qr: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h-3z M20 20h1v1h-1z M20 14v3",
  users:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
  user: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2 M12 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8",
  watch:
    "M12 9v3l1.5 1.5 M16.5 6.5 16 3H8l-.5 3.5 M7.5 17.5 8 21h8l.5-3.5 M12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12",
  link: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71 M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
  phone: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M12 18h.01",
  bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9 M10.3 21a1.94 1.94 0 0 0 3.4 0",
  globe:
    "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20 M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
};

function MiniIcon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={MINI[name]} />
    </svg>
  );
}

/* One message per section, one picture and one link each. */
const stories: {
  id: string;
  kicker: string;
  title: string;
  body: string;
  link: string;
  href: string;
  shot: "timeline" | "day-panel" | "coach";
  alt: string;
}[] = [
  {
    id: "timeline",
    kicker: "Timeline",
    title: "Every source on one timeline",
    body: "Apple Health, Withings, WHOOP, Oura, Polar, Garmin, Google Health, Nightscout and your own entries share one axis with your medications, lab results and visits. When two devices report the same day, you pick the one that counts.",
    link: "The timeline",
    href: "https://docs.healthlog.dev/guides/timeline/",
    shot: "timeline",
    alt: "HealthLog timeline over three months with lanes for life events, conditions, medications, vaccinations, labs and cycle above blood pressure, weight and resting heart rate",
  },
  {
    id: "day",
    kicker: "Any day",
    title: "Open any day in one tap",
    body: "Tap a date on a chart, in a list or on the calendar strip and the day opens beside the page: what you were taking, every reading against your usual range, and what happened.",
    link: "The day view",
    href: "https://docs.healthlog.dev/guides/day-view/",
    shot: "day-panel",
    alt: "HealthLog blood-pressure chart with one day marked and that day open in a panel on the right: medications running that day, values against the 30 days before, and scores",
  },
  {
    id: "ai",
    kicker: "AI, optional",
    title: "Ask your record, or don't",
    body: "The Coach answers from your own numbers and shows the steps it took. Bring an OpenAI or Anthropic key, run a local model on Ollama, LM Studio or vLLM, or leave AI off. Everything else works without it.",
    link: "AI providers",
    href: "https://docs.healthlog.dev/guides/ai-providers/",
    shot: "coach",
    alt: "HealthLog Coach answering how the week's recovery went, with its five steps folded above the answer and earlier conversations listed on the right",
  },
];

/* Everything else, one short line each. Nothing here repeats a section above. */
const everythingElse: { group: string; items: [string, string][] }[] = [
  {
    group: "Track",
    items: [
      ["heart", "Vitals, sleep and naps, body composition"],
      ["heart", "Blood pressure week with reminders"],
      ["activity", "ECG recordings"],
      ["drop", "Blood glucose and CGM"],
      ["smile", "Mood and wellbeing check-ins"],
      ["drop", "Cycle tracking"],
      ["drop", "Meals, energy and macronutrients"],
      ["drop", "Daily energy balance"],
      ["wind", "Weather, air quality, pollen"],
      ["spark", "Health score and correlations"],
    ],
  },
  {
    group: "Records",
    items: [
      ["pill", "Medication schedules and stock"],
      ["pill", "Supplements that log themselves"],
      ["pill", "One dose, every device"],
      ["flask", "Lab results with unit conversion"],
      ["thermo", "Illness journal and symptoms"],
      ["activity", "Seizure diary"],
      ["calendar", "Doctor visits, your questions, check-ups"],
      ["calendar", "Care dates in your calendar"],
      ["syringe", "Vaccination record"],
      ["file", "Encrypted document vault"],
      ["search", "Record search with ⌘K"],
    ],
  },
  {
    group: "Share",
    items: [
      ["file", "Doctor report PDF"],
      ["qr", "Share links with a QR code"],
      ["qr", "SMART Health Card for Apple Health"],
      ["users", "Family access, read or write"],
      ["user", "Records for a child"],
      ["globe", "11 languages"],
    ],
  },
  {
    group: "Connect",
    items: [
      ["watch", "Withings, WHOOP, Oura, Polar"],
      ["watch", "Fitbit and Pixel through Google Health"],
      ["link", "Strava, Nightscout, Dawarich"],
      ["link", "Meals from SparkyFitness"],
      ["phone", "Health Connect on Android"],
      ["file", "FIT files from your watch"],
      ["file", "Daylio and openScale exports"],
      ["watch", "Garmin, directly"],
      ["bell", "Push, Telegram, ntfy, e-mail"],
      ["bell", "Encrypted push to the iPhone app"],
    ],
  },
];

// The FAQPage structured data is built from this array (home-json-ld.ts), so
// the visible answers and the schema answers are the same text.
const faqs = [
  {
    question: "Is HealthLog free?",
    answer:
      "Yes, for noncommercial use. HealthLog is source available under the PolyForm Noncommercial 1.0.0 licence and runs on your own server, with no subscription and no paid tier. The iPhone app is a small one-time purchase on the App Store; the TestFlight beta and a copy you build yourself are free.",
  },
  {
    question: "Does HealthLog sync with Apple Health?",
    answer:
      "Yes. The native iPhone app keeps Apple Health (HealthKit) in two-way sync with your own server: steps, weight, blood pressure, blood glucose, sleep and body composition. On any platform you can also upload an Apple Health export.zip.",
  },
  {
    question: "Where is my health data stored?",
    answer:
      "On your own server, in PostgreSQL. Notes, documents, questionnaire answers, Coach conversations and tokens are encrypted at rest with AES-256-GCM. Measurement and lab values, medication names and mood scores stay unencrypted so they can be queried and charted. There is no usage telemetry and no third-party analytics.",
  },
  {
    question: "Which devices and services does HealthLog integrate with?",
    answer:
      "Withings, WHOOP, Oura, Polar, Garmin, Google Health (Fitbit and Pixel), Strava, Nightscout, Dawarich and SparkyFitness sync directly. Apple Health syncs through the iPhone app or an export, lab results from Health Records included. On Android, the native app or the smaller HealthLog Sync (both in beta) sends Health Connect data as it arrives, or you upload an export. FIT files from Garmin, Wahoo, Coros, Polar or Strava and the CSV exports of Daylio and openScale import directly, and another food tracker can push daily nutrition totals with a measurement token.",
  },
  {
    question: "Can I connect HealthLog to an AI assistant?",
    answer:
      "Yes. An OAuth-secured Model Context Protocol (MCP) server lets assistants such as Claude or ChatGPT read your record. It is off by default. You mint the token yourself, read-only or read-and-write, and every write is previewed, confirmed and audited.",
  },
  {
    question: "Can HealthLog store and search my medical documents?",
    answer:
      "Yes. An optional document vault keeps letters, reports and scans encrypted on your own server. Each upload is read by a local reader or, with your consent per document, by your AI provider, and you can search the words inside over an encrypted index that stores nothing readable. A single document can go to a clinician through a time-boxed, revocable QR link.",
  },
  {
    question: "Can I let a family member see my health record?",
    answer:
      "Yes, if they have an account on the same instance. You send an invitation that names a level (read, read and add, or manage) and the sections of your record it opens. Everything else stays closed. They never reach your password, your second factor or your exports, and either of you can end the access at any time.",
  },
  {
    question: "Can I keep a record for my child, or for somebody I care for?",
    answer:
      "Yes. A managed profile is a health record for a person who does not sign in, with you as its guardian. Its reminders go to the guardians, you can invite a second one, and a one-time link later turns the profile into the person's own account with all of its history.",
  },
  {
    question: "Is there an Android app?",
    answer:
      "Yes, a native one, in early beta. It has the home screen, charts, medication reminders, your health record and the Health Connect sync in one app, runs on Android 9 or newer and talks to your own server. The signed APK is on GitHub, and testers for the Google Play version are welcome. If you use HealthLog in the browser and only want the background sync, take the smaller HealthLog Sync app instead.",
  },
  {
    question: "Is HealthLog a medical device?",
    answer:
      "No. HealthLog is a personal health-tracking tool, not a medical device, and it does not diagnose. Screening questionnaires like PHQ-9 and GAD-7 are for self-awareness, and the AI Coach summarises your own data rather than giving medical advice. Ask a qualified clinician about medical decisions.",
  },
];

/* The Learn teaser at the foot of the page: six guides, one per topic. */
const learnMeta = getMeta("en");
const learnTeaser = [
  "resting-heart-rate",
  "heart-rate-variability",
  "sleep-consistency",
  "blood-sugar-beyond-diabetes",
  "vo2max-and-longevity",
  "beyond-the-scale",
].map((slug) => {
  const article = LEARN_ARTICLES.find((a) => a.slug === slug);
  const meta = learnMeta.articles[slug];
  if (!article || !meta) throw new Error(`Learn teaser: no guide "${slug}"`);
  return { slug, title: meta.title, dek: meta.dek, minutes: article.readingTimeMin };
});

/* One left edge for the whole page: the bar, every heading and every card. */
const CONTAINER = "mx-auto max-w-6xl";
const SECTION = "scroll-mt-20 px-4 py-16 md:px-6 md:py-24";
const H2 =
  "font-display text-foreground text-3xl font-bold tracking-tight md:text-4xl";
const NAV_LINK =
  "text-muted-foreground hover:text-foreground min-h-11 items-center text-sm transition-colors";
const FOOT_LINK =
  "text-muted-foreground hover:text-foreground flex min-h-11 items-center gap-2 text-sm transition-colors";

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className="text-link text-sm font-medium"
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      {[homeAppJsonLd, homeWebPageJsonLd, homeFaqJsonLd(faqs)].map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      {/* ─── STICKY HEADER NAV ────────────────────── */}
      <nav
        className="bg-background/80 sticky top-0 z-50 border-b border-border px-4 backdrop-blur md:px-6"
        aria-label="Primary"
      >
        <div className={`${CONTAINER} flex items-center justify-between gap-4 py-2`}>
          <a
            href="#main-content"
            className="text-foreground font-display inline-flex min-h-11 items-center gap-2 text-sm font-semibold tracking-tight transition-colors"
          >
            <LogoIcon className="h-6 w-6" />
            HealthLog
          </a>
          <div className="flex items-center gap-4 md:gap-6">
            <Link href="/features" className={`${NAV_LINK} hidden sm:inline-flex`}>
              Features
            </Link>
            <a href="#self-hosted" className={`${NAV_LINK} hidden sm:inline-flex`}>
              Self-hosting
            </a>
            <a href="#faq" className={`${NAV_LINK} hidden sm:inline-flex`}>
              FAQ
            </a>
            <a href="#demo" className={`${NAV_LINK} inline-flex`}>
              Demo
            </a>
            <Link
              href="/learn"
              target="_blank"
              rel="noopener noreferrer"
              className={`${NAV_LINK} inline-flex`}
            >
              Learn
            </Link>
            <a
              href="https://docs.healthlog.dev"
              target="_blank"
              rel="noopener noreferrer"
              className={`${NAV_LINK} inline-flex`}
            >
              Docs
            </a>
            <ThemeSwitch className="-mr-3" />
          </div>
        </div>
      </nav>

      <main id="main-content">
        {/* ─── HERO ─────────────────────────────────── */}
        <section
          aria-labelledby="hero-heading"
          className="px-4 pt-16 pb-16 md:px-6 md:pt-24 md:pb-24"
        >
          <div className={CONTAINER}>
            <h1
              id="hero-heading"
              className="font-display text-4xl font-bold tracking-tight md:text-5xl"
            >
              <span className="text-foreground">Your Health.</span>
              <br />
              <span className="text-muted-foreground">Your Server.</span>
            </h1>

            <p className="text-foreground mt-6 max-w-2xl text-lg leading-relaxed">
              A self-hosted health record: what your devices, your doctors and
              you write down, on one timeline on your own server.
            </p>

            <nav
              className="mt-10 flex flex-wrap items-center gap-3"
              aria-label="Primary actions"
            >
              <a href="#demo" className="cta-button">
                <PlayIcon className="h-4 w-4" />
                <span>Try the live demo</span>
              </a>
              <a
                href="https://github.com/MBombeck/HealthLog"
                className="cta-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://docs.healthlog.dev"
                className="cta-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <BookIcon className="h-4 w-4" />
                <span>Docs</span>
              </a>
            </nav>

            <figure id="intro" className="mt-16 scroll-mt-24">
              <div className="showcase-frame">
                <div className="showcase-frame-inner">
                  <IntroVideo />
                </div>
              </div>
              <figcaption className="text-muted-foreground mt-3 text-sm">
                One minute. Captions in the player.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ─── STORIES: one message, one picture ────── */}
        {stories.map((st, i) => (
          <section
            key={st.id}
            id={st.id}
            className={SECTION}
            aria-labelledby={`${st.id}-heading`}
          >
            <div
              className={`${CONTAINER} grid grid-cols-1 items-center gap-10 lg:gap-16 ${i % 2 === 1 ? "lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]" : "lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"}`}
            >
              <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <p className="section-label mb-3">{st.kicker}</p>
                <h2 id={`${st.id}-heading`} className={`${H2} mb-4`}>
                  {st.title}
                </h2>
                <p className="text-foreground mb-4 text-base leading-relaxed">
                  {st.body}
                </p>
                <TextLink href={st.href}>{st.link}</TextLink>
              </div>
              <div
                className={`${i % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <BrowserFrame>
                  <AppScreen
                    name={st.shot}
                    alt={st.alt}
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="block h-auto w-full"
                  />
                </BrowserFrame>
              </div>
            </div>
          </section>
        ))}

        {/* ─── ON THE PHONE ─────────────────────────── */}
        <section id="mobile" className={SECTION} aria-labelledby="mobile-heading">
          <div
            className={`${CONTAINER} grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16`}
          >
            <div className="lg:order-2">
              <p className="section-label mb-3">Mobile / PWA</p>
              <h2 id="mobile-heading" className={`${H2} mb-4`}>
                In your pocket
              </h2>
              <p className="text-foreground mb-6 text-base leading-relaxed">
                The iPhone app keeps Apple Health in two-way sync with your
                server. The new Android app brings charts, medication reminders
                and Health Connect sync to your phone. Both apps need your own
                HealthLog server, reachable over HTTPS. Everywhere else, install
                the web app from the browser.
              </p>
              <p className="text-foreground mb-6 text-base leading-relaxed">
                Help us get HealthLog on Google Play: Google wants at least 12
                testers for 14 days before an app can go public. Join the test
                group with the Google account you use in the Play Store.
                HealthLog Sync comes first, and the install link follows in the
                group as soon as Google has approved the test.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://apps.apple.com/app/id6769501341"
                  className="cta-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <AppleIcon className="h-4 w-4" />
                  <span>App Store</span>
                </a>
                <a
                  href="https://testflight.apple.com/join/bucuTBpa"
                  className="cta-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <AppleIcon className="h-4 w-4" />
                  <span>TestFlight beta</span>
                </a>
                <a
                  href="https://github.com/MBombeck/healthlog-android"
                  className="cta-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MiniIcon name="phone" className="h-4 w-4" />
                  <span>Android beta</span>
                </a>
                <a
                  href="https://groups.google.com/g/healthlog-android-beta"
                  className="cta-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MiniIcon name="phone" className="h-4 w-4" />
                  <span>Join the test group</span>
                </a>
              </div>
            </div>
            <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-4 md:gap-6 lg:order-1">
              {(
                [
                  {
                    name: "phone-dashboard",
                    alt: "HealthLog on a phone: the dashboard with a visit tomorrow, the health, sleep and readiness scores, and tiles for blood pressure, weight, resting heart rate and HRV",
                  },
                  {
                    name: "phone-day",
                    alt: "HealthLog on a phone: a day opened as a bottom sheet, with the medications running that day and blood pressure and resting heart rate against their usual range",
                  },
                ] as const
              ).map((shot, i) => (
                <div key={shot.name}>
                  <PhoneFrame>
                    <AppScreen
                      name={shot.name}
                      alt={shot.alt}
                      sizes="(max-width: 768px) 45vw, 260px"
                      className="block h-auto w-full"
                    />
                  </PhoneFrame>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── EVERYTHING ELSE ──────────────────────── */}
        <section id="more" className={SECTION} aria-labelledby="more-heading">
          <div className={CONTAINER}>
            <h2 id="more-heading" className={`${H2} mb-10`}>
              And everything else
            </h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {everythingElse.map((g) => (
                <div key={g.group}>
                  <h3 className="section-label mb-3">{g.group}</h3>
                  <ul className="space-y-3">
                    {g.items.map(([icon, label]) => (
                      <li
                        key={label}
                        className="text-foreground flex items-center gap-3 text-sm"
                      >
                        <MiniIcon
                          name={icon}
                          className="text-muted-foreground h-4 w-4 flex-shrink-0"
                        />
                        {label}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-10">
              <Link href="/features" className="text-link text-sm font-medium">
                All features
              </Link>
            </p>
          </div>
        </section>

        {/* ─── DEMO + QUICK START ───────────────────── */}
        <section id="demo" className={SECTION} aria-labelledby="demo-heading">
          <div className={CONTAINER}>
            <h2 id="demo-heading" className={`${H2} mb-10`}>
              Try it, then run it
            </h2>
            <InstallBlock />
          </div>
        </section>

        {/* ─── FAQ ──────────────────────────────────── */}
        <section id="faq" className={SECTION} aria-labelledby="faq-heading">
          <div className={CONTAINER}>
            <div className="mb-10">
              <h2 id="faq-heading" className={`${H2} mb-4`}>
                Questions
              </h2>
              <TextLink href="https://docs.healthlog.dev">
                Everything else is in the docs
              </TextLink>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details key={faq.question} className="learn-faq">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ─── LEARN ────────────────────────────────── */}
        <section id="learn" className={SECTION} aria-labelledby="learn-heading">
          <div className={CONTAINER}>
            <div className="mb-10">
              <p className="section-label mb-3">Learn</p>
              <h2 id="learn-heading" className={`${H2} mb-4`}>
                Understand your numbers
              </h2>
              <p className="text-foreground max-w-2xl text-base leading-relaxed">
                Plain guides to the metrics HealthLog tracks: what they mean,
                what moves them, and when a change is worth a closer look.
                Every claim has a source.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {learnTeaser.map(({ slug, title, dek, minutes }, i) => (
                <Link
                  key={slug}
                  href={learnArticlePath("en", slug)}
                  className={`surface-card group flex flex-col gap-3 p-4`}
                >
                  <LearnImage
                    base={`/learn-img/${slug}`}
                    alt=""
                    thumb
                    className="learn-card-thumb"
                  />
                  <h3 className="font-display text-foreground mt-1 text-lg font-semibold group-hover:underline">
                    {title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {dek}
                  </p>
                  <p className="text-muted-foreground mt-auto pt-2 text-xs tabular-nums">
                    {learnMeta.ui.minRead(minutes)}
                  </p>
                </Link>
              ))}
            </div>
            <p className="mt-10">
              <Link href="/learn" className="text-link text-sm font-medium">
                All guides
              </Link>
            </p>
          </div>
        </section>
      </main>

      {/* ─── FOOTER ───────────────────────────────── */}
      <footer
        className="border-t border-border px-4 py-10 md:px-6"
        role="contentinfo"
      >
        <div className={CONTAINER}>
          <div className="flex flex-wrap items-center gap-x-6">
            <a
              href="https://docs.healthlog.dev"
              target="_blank"
              rel="noopener noreferrer"
              className={FOOT_LINK}
            >
              <BookIcon className="h-4 w-4" />
              Docs
            </a>
            <DemoPopupLink className={FOOT_LINK}>
              <PlayIcon className="h-4 w-4" />
              Demo
            </DemoPopupLink>
            <a
              href="https://github.com/MBombeck/HealthLog"
              target="_blank"
              rel="noopener noreferrer"
              className={FOOT_LINK}
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://github.com/MBombeck/HealthLog/releases"
              target="_blank"
              rel="noopener noreferrer"
              className={FOOT_LINK}
            >
              <TagIcon className="h-4 w-4" />
              Releases
            </a>
            <a
              href="https://github.com/sponsors/MBombeck"
              target="_blank"
              rel="noopener noreferrer"
              className={FOOT_LINK}
            >
              <HeartIcon className="h-4 w-4" />
              Sponsor
            </a>
            <Link href="/learn" className={FOOT_LINK}>
              <BookIcon className="h-4 w-4" />
              Learn
            </Link>
            <a href="/learn/feed.xml" className={FOOT_LINK}>
              <RssIcon className="h-4 w-4" />
              RSS
            </a>
            <Link href="/security" className={FOOT_LINK}>
              <LockFooterIcon className="h-4 w-4" />
              Security
            </Link>
            <Link href="/privacy" className={FOOT_LINK}>
              <ShieldFooterIcon className="h-4 w-4" />
              Privacy
            </Link>
            <Link href="/imprint" className={FOOT_LINK}>
              <FileIcon className="h-4 w-4" />
              Imprint
            </Link>
            <Link href="/support" className={FOOT_LINK}>
              <LifeBuoyIcon className="h-4 w-4" />
              Support
            </Link>
            <AnalyticsSettingsButton className={`${FOOT_LINK} cursor-pointer`}>
              <SlidersIcon className="h-4 w-4" />
              Analytics settings
            </AnalyticsSettingsButton>
          </div>
          <p className="text-muted-foreground mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs">
            <span>
              © 2026 HealthLog by{" "}
              <a href="https://bombeck.io/en/" className="text-link">
                Marc-André Bombeck
              </a>
            </span>
            <a
              href="https://polyformproject.org/licenses/noncommercial/1.0.0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              PolyForm Noncommercial 1.0.0
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
