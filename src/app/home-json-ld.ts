/**
 * Structured data for the home page only. The application, the page and its
 * FAQ describe `/`; emitted from the root layout they were repeated on every
 * page, so an article carried the home page's FAQ beside its own and a
 * WebPage entry naming the wrong URL.
 */

export const homeAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "HealthLog",
  url: "https://healthlog.dev",
  applicationCategory: "HealthApplication",
  operatingSystem: "iOS, Web, Docker",
  description:
    "Self-hosted health tracker. Native iOS app with live Apple Health (HealthKit) two-way sync, Withings device sync, multi-provider AI insights, medication compliance, and a doctor-report PDF generated on your server. Notes, documents and tokens encrypted with AES-256-GCM. Free for noncommercial use, source available.",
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
    "OAuth-secured Model Context Protocol (MCP) server — connect your own record to MCP-compatible assistants (Claude, ChatGPT, and others); read-only by default, optional confirmed write scope, off until enabled",
    "Mental-wellbeing self-assessments (PHQ-9 and GAD-7) — opt-in screening, not diagnosis, with encrypted answers and locale-aware crisis-support contacts",
    "Grip strength, a 0–10 pain score, waist circumference and waist-to-height ratio, and respiratory rate as first-class tracked signals",
    "Longevity lab panel in the biomarker catalogue — ApoB, Lp(a), hs-CRP, HbA1c, fasting glucose and insulin, eGFR, GGT, ferritin, omega-3 index — with reference ranges",
    "Structured medical-history records for allergies and family history, with reactions and notes encrypted at rest, included in the health-record export",
    "Optional environment module, off by default: daily weather, daylight and temperature plus air quality, pollen and UV for each day, correlated against mood, sleep and vitals after the season and the trend are taken out; home and travel locations are stored encrypted, and Open-Meteo and Copernicus are credited next to the values",
    "Encrypted document vault (off by default) — store letters, reports and scans encrypted at rest; automatic reading by a local reader on your server, or by your AI provider with per-document consent; whole-word search over an encrypted blind index; grounded, cited per-document chat; and time-boxed, revocable QR share links with photo metadata stripped",
    "Two-factor authentication (TOTP and WebAuthn) with step-up checks for sensitive actions",
    "Shared access between two accounts on one instance: give a family member access to your record without sharing a login, to read it, to read it and add to it, or to manage it. The invitation confers nothing until accepted and names both the level and the sections of the record it opens (readings, medications, lab results, health background, illness, mood and mind, cycle, documents), with everything unpicked refused exactly as an unshared record is; managing always covers the whole record; deferring the owner's reminders and overturning a recorded dose stay with the owner at every level; a delegate's entry is stored as the owner's, with authorship in the audit trail and an activity feed that names each act by verb; credentials, integrations, notification channels, module and threshold configuration and exports stay out of reach; an invitation can name the day the access lapses, and either side can end it sooner with effect on the delegate's next request",
    "Managed profiles: a health record for somebody who does not sign in at all, such as a child or a person in your care. No login and no e-mail address, its own language and timezone, guardians who look after it at the manage level and can file its documents and confirm its lab values from their own account, reminders that reach the guardians rather than the record, and a floor that keeps the last guardian from leaving it unattended",
    "Native SwiftUI iOS app (on the App Store) with live two-way Apple Health (HealthKit) sync — steps, weight, blood pressure, glucose, sleep, body composition",
    "Weight, blood pressure, heart rate, body fat, sleep, steps tracking",
    "Body composition: total body water + bone mass via Withings auto-sync",
    "Pulse oximetry (SpO₂) tracking with personalisable target bands for COPD / chronic respiratory users",
    "Single-lead ECG recordings imported from a compatible watch and shown on a familiar ECG grid, with the recording device's own result preserved unchanged — HealthLog stores and displays the trace, it does not interpret or diagnose it",
    "Dashboard tiles for more of your synced signals — heart-rate variability, blood oxygen (SpO₂), breathing rate and body composition surface as at-a-glance tiles alongside the core vitals",
    "Today view — a daily companion at the top of the dashboard: a health score that finalises once last night's sleep syncs, the day's briefing, a short 'worth a look' list, and a coach check-in when a plan is due; reads the digest prepared overnight and never generates on open",
    "Optional once-a-day morning summary notification, off by default and opt-in per channel, carrying the day's read when sleep is in",
    "Milestones — calm markers for states you've reached (a steady stretch in your target range, a new personal best), not streaks to keep, so there is nothing to break and nothing to nag",
    "Intraday heart rate — your pulse drawn across the whole day, with a careful 'elevated at rest' note when it stays high while you are still, framed as possible tension and never a verdict",
    "Nutrition and vitamins — a water tile with quick-add amounts and a Nutrients page for hydration, caffeine and the vitamins and minerals your device records, each against its reference daily intake as context; dietary intake and hydration flow in from Apple Health",
    "Energy and macronutrients: calories, protein, carbohydrates, fat, sugar, fiber, sodium, potassium and alcohol, with your own daily targets; a food tracker can push its daily totals with a measurement token",
    "Seizure diary, off by default: a carer's quick log with a running timer, ILAE seizure types, the rescue plan and dose, clusters, and a seizure section in the doctor report",
    "Lab results from Apple Health's Health Records, imported with the Apple Health export and matched to your existing markers",
    "Activity file (FIT) import from Garmin, Wahoo, Coros, Polar and Strava exports, with the heart-rate, speed, power and cadence curve of each workout; Garmin activities bring their heart-rate curve on their own",
    "Metrics catalog — an 'All metrics' view listing every signal HealthLog can track and which device supplies each, so a metric you have no data for stays out of your daily views but is still discoverable in one place",
    "Assistant connector (MCP) covering your metric series, nutrition and vitamins, the intraday pulse curve, stored single-lead ECG recordings, sleep, workouts, labs, correlations, baselines and the preventive-care due-list. Read-only by default, with an optional write scope that logs measurements, blood pressure and mood through a confirm step, append-only. OAuth-secured, off by default, and unable to reach the admin surface",
    "Blood glucose tracking with fasting/postprandial/random/bedtime contexts",
    "Medication management with compliance analytics and reminders",
    "Mood tracking with 5-point scale and tags",
    "AI-powered health insights via OpenAI (BYOK or admin-shared key), Anthropic Claude, your ChatGPT subscription (one-click device-code Codex flow, no API plan needed), or local OpenAI-compatible providers (Ollama, LM Studio, vLLM)",
    "Multi-provider fallback chain — providers retry in user-defined order on hard failure, with last-working provider cached per user",
    "Named provider chains per AI task, for example documents only to a local model, each entry marked as staying on the machine or leaving it",
    "AI Coach with streaming chat and encrypted conversation history: reasons before it answers at a depth each person chooses, shows a live status line of what it is reading, compares two periods or two metrics in one chart, asks when a question is ambiguous, and remembers what you tell it with an undo, keeping health details only after you agree; same provider chain as AI Insights, per-user daily token budget",
    "Coach discusses your stored documents in its own document view, with its own separate history — grounded in the document, which is treated as untrusted input",
    "Personal Health Score (composite 0–100 with three bands) built from up to seven pillars across five areas of health, each graded against a published reference band (ESH, ADA, NICE, NSF, validated screeners, the laboratory's own ranges); scores from one area up and says how many areas it rests on",
    "Daily Briefing card",
    "Per-recommendation explainability with rationale (window + comparison + deviation), pinned mini-chart of the data window, and was-this-helpful feedback",
    "Server-computed 0–100 confidence score per recommendation (sample size + recency + signal strength) — no model-claimed values",
    "Medical-reference grounding — every normative recommendation cites a curated guideline (ESH, ESC, ACC/AHA, WHO, DGE) with source links",
    "Hardened AI insights with strict citation requirement — every recommendation must point at a real datapoint, no hallucinated numbers",
    "Inline charts inside AI findings and three years of context per metric (360 daily + 24 monthly means)",
    "Clean-line health charts with smooth animation, rich tooltips, and explicit empty states — plus per-chart toggles for trend indicator, trend arrow, and target-range overlay",
    "Comparison overlays — toggle vs. last month / vs. last year on every chart, tile, and the AI insights surface",
    "Personal health targets that override guideline defaults, audit-logged per change",
    "Customizable dashboard — show, hide, and reorder every widget",
    "Doctor report PDF generated on the server in the user's language, with a computed summary of the period",
    "Withings device synchronization (Body+, BPM Connect, ScanWatch)",
    "Native API clients with Bearer + refresh-token rotation and Idempotency-Key support",
    "Nightly encrypted off-host backups to any S3-compatible bucket, configured through BACKUP_* environment variables, with status, download, upload and restore in the admin panel and a full audit-log trail",
    "Worker / web split for scaling beyond a single container",
    "Versioned encryption keys with online rotation",
    "AES-256-GCM encryption at rest for notes and other free text, documents, questionnaire answers, AI-written text, Coach conversations, and tokens and provider keys",
    "Passkey (WebAuthn) authentication",
    "Day view: tap a day on any chart, list or calendar to see everything it held, readings against your usual range, doses, symptoms and events in order of the clock",
    "Optional timeline module: conditions, medications, vaccinations, visits, labs, documents and life events on one time axis, with a coverage check that shows where the record is thin",
    "Health Connect import for Android: upload a Health Connect export and its history arrives, with apps you already connect directly left out",
    "Offline-capable Progressive Web App",
    "CSV and JSON data export",
    "Notifications over Apple Push, Web Push, Telegram, ntfy, e-mail and webhooks; each one opens the page it is about, the mood reminder can be answered from ntfy, and no health figures appear on a lock screen unless you allow them",
    "Record search in the command palette (⌘K): visits, conditions, documents down to their text, vaccinations, lab results, medications, symptoms, workouts and notes, matched regardless of case and accents",
    "Medications that record their own doses: from the moment it is switched on, each scheduled dose is marked as taken, without reminders and never over a dose logged by hand",
    "One dose record for every device: a dose taken on the phone, the web, in Telegram or by a connected pill box counts once, a repeat report writes nothing, and the iPhone app withdraws its reminder once it learns of it",
    "Opt-in push relay for the App Store iPhone app: each notification is encrypted on your own server for one device, and the relay run by the HealthLog project cannot read it",
    "Daily energy balance: what you ate against resting and active energy, with a seven-day average and no guessed days",
    "Sleep night timeline with each stage in the order it happened",
    "Care calendar subscription for booked visits, check-ups and vaccination boosters, and a doctor report filed into your documents every month, quarter or year",
  ],
  screenshot: "https://healthlog.dev/og-image-source-available.png",
  // Tracks the latest stable HealthLog server release. Bumped by hand with
  // each release.
  softwareVersion: "1.49.0",
  license: "https://polyformproject.org/licenses/noncommercial/1.0.0/",
  // The landing page is English-only today (the /learn guides and the
  // privacy policy have their own locales). The app itself ships in seven
  // languages; that fact belongs in the feature copy, not here.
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
