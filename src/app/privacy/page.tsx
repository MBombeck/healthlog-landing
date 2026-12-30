import type { Metadata } from "next";
import Link from "next/link";

import { SITE_ORIGIN } from "@/content/learn/locales";
import {
  LAST_UPDATED,
  POLICY_VERSION,
  PRIVACY_PATH_DE,
  PRIVACY_PATH_EN,
  privacyHreflang,
} from "@/content/privacy/meta";
import {
  Code,
  ExternalLink,
  PrivacyShell,
  Section,
  SubHeading,
  SubProcessor,
  type SubProcessorLabels,
} from "@/components/privacy/privacy-layout";
import { AnalyticsSettingsButton } from "@/components/analytics";
import { OG_IMAGE, pageJsonLd } from "@/content/site";

/**
 * Public privacy policy for the marketing site (English).
 *
 * The German rendering lives at `/de/privacy` and carries the same thirteen
 * sections under the same anchors, so a reader can switch language without
 * losing their place.
 *
 * Driving requirements:
 *
 *   1. Apple App Store Connect requires a publicly reachable Privacy-Policy
 *      URL before iOS submission. `https://healthlog.dev/privacy` is the
 *      stable, brand-aligned URL registered with ASC.
 *   2. GDPR Art. 13 / 14 + Art. 15-22: data-subject rights enumerated with
 *      concrete endpoints the user can hit.
 *   3. EU MDR 2017/745 + MDCG 2021-24: the "HealthLog is not a medical
 *      device" boundary is restated next to the AI Coach explanation.
 */

const TITLE = "Privacy Policy";
const DESCRIPTION =
  "What happens when you visit healthlog.dev, and how the HealthLog software handles personal-health data: outside services, encryption, GDPR rights, and the EU MDR medical-device boundary.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: `${SITE_ORIGIN}${PRIVACY_PATH_EN}`,
    languages: privacyHreflang(),
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_ORIGIN}${PRIVACY_PATH_EN}`,
    type: "website",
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
};

const LABELS: SubProcessorLabels = {
  role: "Role.",
  data: "Data transferred.",
  location: "Storage.",
  policy: "Privacy policy",
};

const TOC = [
  { href: "#intro", label: "1. Overview" },
  { href: "#self-hosted", label: "2. Self-hosted by design" },
  { href: "#website-analytics", label: "3. This website (healthlog.dev)" },
  { href: "#data-we-collect", label: "4. Data collected" },
  { href: "#purpose", label: "5. Why each category is collected" },
  {
    href: "#sub-processors",
    label: "6. Outside services the software can contact",
  },
  { href: "#storage", label: "7. Storage, encryption, retention" },
  { href: "#rights", label: "8. Your rights (GDPR Art. 15-22)" },
  { href: "#medical-boundary", label: "9. Medical-device boundary (EU MDR)" },
  {
    href: "#apple-categories",
    label: "10. Apple App Store privacy categories",
  },
  { href: "#children", label: "11. Children" },
  { href: "#changes", label: "12. Changes to this policy" },
  { href: "#contact", label: "13. Contact" },
];

export default function PrivacyPage() {
  return (
    <PrivacyShell
      skipLabel="Skip to content"
      jsonLd={pageJsonLd({
        path: PRIVACY_PATH_EN,
        name: TITLE,
        description: DESCRIPTION,
        crumb: "Privacy policy",
        lang: "en",
      })}
      supportLabel="Support"
      switchHref={PRIVACY_PATH_DE}
      switchLabel="Deutsch"
      switchHrefLang="de"
      versionLine={`Policy version ${POLICY_VERSION}`}
      heading="Privacy Policy"
      updatedLine={`Last updated: ${LAST_UPDATED}`}
      tocLabel="Contents"
      tocAriaLabel="Privacy policy contents"
      toc={TOC}
      footer={
        <p>
          HealthLog, source available under{" "}
          <a
            href="https://github.com/MBombeck/HealthLog/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            PolyForm Noncommercial 1.0.0
          </a>
          . Policy version {POLICY_VERSION}. Last updated {LAST_UPDATED}.
        </p>
      }
    >
      <Section id="intro" title="1. Overview">
        <p>
          HealthLog is a source-available, self-hostable
          personal-health-tracking application released under the{" "}
          <ExternalLink href="https://polyformproject.org/licenses/noncommercial/1.0.0">
            PolyForm Noncommercial License 1.0.0
          </ExternalLink>
          . Source code is published at{" "}
          <ExternalLink href="https://github.com/MBombeck/HealthLog">
            github.com/MBombeck/HealthLog
          </ExternalLink>
          .
        </p>
        <p>
          HealthLog is software, not a hosted service. The maintainer does not
          host anybody&apos;s health records, and there is no central HealthLog
          server that receives data from the instances people install. The one
          service the project runs for instances is the optional push relay
          (section 6), which carries encrypted notifications it cannot read.
          Whoever runs an instance decides which data it holds and which outside
          services it uses, and is the controller for that data.
        </p>
        <p>
          This page has two parts. Section 3 covers this website, healthlog.dev,
          which the maintainer runs and is responsible for. Sections 2 and 4 to
          11 describe what the software does with personal data, in the web
          application version {POLICY_VERSION}, the companion iOS application{" "}
          <em className="text-foreground not-italic">HealthLog for iOS</em>{" "}
          (bundle identifier <Code>dev.healthlog.app</Code>) version 0.3 and
          later, and the companion Android application{" "}
          <em className="text-foreground not-italic">HealthLog Sync</em>{" "}
          (package name <Code>dev.healthlog.sync</Code>) version 0.6 and later,
          and <em className="text-foreground not-italic">HealthLog for Android</em>{" "}
          (package name <Code>dev.healthlog.android</Code>) version 0.1 and later,
          so that a user can see what an instance does and an operator
          has a basis for their own privacy policy. Questions about data held in
          a particular instance go to the operator of that instance.
        </p>
      </Section>

      <Section id="self-hosted" title="2. Self-hosted by design">
        <p>
          HealthLog runs on infrastructure the operator controls. There is no
          central HealthLog cloud, no shared multi-tenant database, and no
          third-party analytics back-end. When somebody installs HealthLog on
          their own server, no health data leaves that server unless the
          operator or the user explicitly configures an outbound integration (an
          AI provider, a device sync, a Telegram bot, ntfy, push notifications, a connected AI assistant, an
          off-host backup target). By default the server also sends a
          password hash prefix to Have I Been Pwned, asks the GitHub releases
          API for the current version, and looks up the location of sign-in
          addresses; none of these carries health data, and each can be switched
          off. Section 6 lists every such destination.
        </p>
        <p>
          A user may also give another account on the same instance access to
          their own record. That disclosure happens only on the user&apos;s own
          instruction, only once the other person has accepted it, only at the
          level the invitation named and only over the parts of the record it
          named, stays inside the same server, and can be withdrawn by either
          party at any time with effect on the recipient&apos;s next request.
          Neither the level nor the extent can be raised on an access already
          granted; a wider access requires a new invitation, accepted again. It
          adds no recipient outside the instance and no sub-processor.
        </p>
        <p>
          The second level lets the recipient add entries to the record from a
          closed list, and does not let them change or remove anything already
          recorded. The third lets them change and remove entries as well,
          including ones the record owner made, and record the health background
          held with the record. No level widens what the recipient may read
          beyond the parts the invitation named, and no level reaches the
          account around the record: credentials, second factor, connected
          services, API tokens, notification routing, module and threshold
          configuration, exports, and who else has access all stay with the
          account holder. Entries made under an access are stored as the record
          owner&apos;s own data, since they describe the owner rather than the
          person who entered them, and the identity of that person is retained
          in the audit log, which the owner can inspect and which is deleted on
          the instance&apos;s configured audit-retention schedule. The interface
          states that retention period to the owner rather than implying an
          unlimited one.
        </p>
        <p>
          An instance may also hold a record for a person who has no account of
          their own, such as a child or somebody in the user&apos;s care. Such a
          record has no login, no e-mail address and no authentication
          credential of any kind, and it is administered by one or more
          guardians who each hold an access of the third level over it. Data in
          it is processed on the same basis and on the same infrastructure as
          any other record on the instance. Notifications it generates are
          delivered to its guardians on the channels those guardians have
          themselves enabled, because the record has no contact channel of its
          own. A guardian can also file documents in such a record, have them
          read and confirm the lab values found in them; the files and values
          belong to the record, its activity log names the guardian who added or
          confirmed them, and any AI reading follows the record&apos;s own
          settings and consent. Deleting the record erases the data held in it.
        </p>
        <p>
          The operator of an instance is the data controller in the GDPR sense.
          The software sets defaults, described below; the operator chooses the
          server, the retention periods, the backups and which outside services
          are switched on.
        </p>
      </Section>

      <Section id="website-analytics" title="3. This website (healthlog.dev)">
        <p>
          This website is run by the maintainer, whose name and postal address
          are on the{" "}
          <Link
            href="/imprint"
            className="text-link"
          >
            imprint
          </Link>
          . It is a set of static pages. It sets no cookies and no advertising
          or cross-site identifiers, and it counts visits without storing
          anything on your device. It keeps at most two entries in the
          browser&apos;s local storage, each written only when you ask for
          something and therefore exempt from consent under TDDDG § 25 (2) no.
          2: an explicit language choice made with the switcher on the guides,
          so it holds on the next visit, and, if you turn visit counting off,
          that request (<Code>hl-analytics-optout</Code>), so it holds on every
          page.
        </p>
        <p>
          The pages are served from a server the maintainer rents from{" "}
          <ExternalLink href="https://www.hetzner.com/legal/privacy-policy">
            Hetzner Online GmbH
          </ExternalLink>{" "}
          in Nuremberg, Germany, which acts as hosting provider and processes
          data on the maintainer&apos;s behalf under a data processing agreement
          (Art. 28 GDPR). Requests reach it through{" "}
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/">
            Cloudflare
          </ExternalLink>
          , which provides DNS for the domain and sits in front of the website
          as a reverse proxy. Cloudflare therefore processes every request to
          this website, including the IP address, the requested address and the
          browser&apos;s request headers, on its global network. Legal basis:
          GDPR Art. 6 (1) (f), the legitimate interest in delivering the website
          reliably and protecting it against attacks.
        </p>
        <p>
          Fonts and images are part of the website itself and load from its own
          address. No font, script or image is fetched from a third-party
          content network, and the page&apos;s content security policy only
          allows this website&apos;s own address for scripts, styles, fonts and
          connections.
        </p>
        <p>
          Visits are counted with{" "}
          <ExternalLink href="https://rybbit.com">Rybbit</ExternalLink>, an
          open-source analytics tool running on a server the maintainer runs.
          Rybbit&apos;s own tracking script is not used. Instead, a few lines of
          this website&apos;s own code send two kinds of event to the
          website&apos;s own address under <Code>/insight/</Code>, and the
          website forwards them to the analytics server, passing through
          Cloudflare like any other request. No analytics provider receives the
          data. The events are:
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            a page view, including a change of page without a reload, with the
            page address without URL parameters except the campaign tags{" "}
            <Code>ref</Code>, <Code>utm_source</Code>, <Code>utm_medium</Code>{" "}
            and <Code>utm_campaign</Code>, which say where a link was shared,
            the page title and, for the first page of a visit, the address of
            the referring website reduced to its domain;
          </li>
          <li>
            a click on a link that leads to another website, with the target
            address without URL parameters.
          </li>
        </ul>
        <p>
          The analytics server derives browser, operating system and device type
          from the browser identification your browser sends with every request,
          and country, region and city from your IP address. Your IP address is
          not stored; storing IP addresses is switched off for this site. To
          tell visitors apart, the server forms a short hash of IP address and
          browser identification with a key that changes every day, so visits
          cannot be linked from one day to the next and nothing on your device
          is needed for it. No cookie is set, nothing is stored in or read from
          your browser for counting, and there are no session replays, no
          records of clicks within the page, copied text, form use or errors.
          The data stays on the maintainer&apos;s analytics server and is used
          only to see which pages are read and which links lead on.
        </p>
        <p>
          Legal basis: GDPR Art. 6 (1) (f), the legitimate interest in knowing
          how the website is used, so it can be improved. Nothing is stored on
          your device for this, so no consent under TDDDG § 25 (1) is asked for.
          You can object at any time (GDPR Art. 21): open{" "}
          <AnalyticsSettingsButton className="text-link cursor-pointer">
            Analytics settings
          </AnalyticsSettingsButton>{" "}
          (also at the bottom of every page) and choose not to be counted. That
          request is kept in this browser as described above; clearing this
          website&apos;s data removes it. A browser that sends Global Privacy
          Control or Do Not Track is not counted at all.
        </p>
        <p>
          The same server, behind the same Cloudflare setup, also runs two
          related sites. docs.healthlog.dev is the static documentation. It sets
          no cookies; it keeps a light or dark theme choice, and the tab you
          picked in code examples, in the browser&apos;s local storage. It
          counts visits the same way as described above, with the same objection
          in its footer, except that its few lines of code send the events
          directly to the analytics server at rybbit.bombeck.io rather than
          through its own address. demo.healthlog.dev is a public demo instance
          of the software, signed in with shared demo credentials and filled
          with generated sample data. It works like any instance described in
          sections 4 to 7, so signing in creates a session and an audit entry in
          the demo&apos;s own database on that server. Do not enter real health
          data there.
        </p>
        <p>
          If you write to the contact address in section 13, the message and
          your e-mail address are kept to answer you and to follow up on the
          request. Legal basis: GDPR Art. 6 (1) (f), the legitimate interest in
          answering the message, or (b) where it concerns a purchase of the iOS
          application.
        </p>
        <p>
          Nothing on this website connects to a HealthLog instance, and no
          HealthLog instance contacts this website.
        </p>
      </Section>

      <Section id="data-we-collect" title="4. Data collected">
        <p>
          HealthLog records observations the user enters themselves and the
          health signals the user has explicitly connected through a third-party
          integration. The categories below are exhaustive for the released
          feature set.
        </p>

        <SubHeading>4.1 Account and authentication</SubHeading>
        <ul className="list-disc space-y-1 pl-6">
          <li>Email address and chosen username.</li>
          <li>
            Password hash (Argon2id; the plain-text password is never stored or
            logged).
          </li>
          <li>
            Optional WebAuthn / passkey credentials (public key, credential ID,
            sign counter).
          </li>
          <li>
            Session identifiers (HTTP-only cookie on the web; opaque API tokens
            on iOS, stored in the device Keychain).
          </li>
          <li>
            Profile metadata: locale, timezone, date of birth (optional),
            biological sex (optional), height (optional). Used to compute
            age-adjusted target ranges and BMI.
          </li>
          <li>
            When a password is set or changed, the first five characters of its
            SHA-1 hash are checked against the Have I Been Pwned range API. See
            section 6 for what that means in practice.
          </li>
        </ul>

        <SubHeading>4.2 Manually entered health data</SubHeading>
        <p>
          Any value entered through the in-app forms, including timestamp,
          optional note, and the metric type. Categories include body weight,
          body-fat percentage, body temperature, BMI (derived); blood pressure
          with pulse rate; blood glucose with measurement context; resting heart
          rate, heart-rate variability, VO₂ max, oxygen saturation; sleep
          duration with per-stage breakdown (Awake / REM / Core / Deep); step
          count, distance, active-energy burned, flights climbed; environmental
          and headphone audio-exposure levels; time in daylight; mood (1-5
          scale) with optional free-text note; workout sessions with an optional
          GPS route attached manually; dietary energy, macronutrients (protein,
          carbohydrates, fat, sugar, fiber), sodium, potassium and alcohol as
          daily totals, with the user&apos;s own daily targets; entries in the
          optional seizure diary (seizure type, start and duration, rescue
          medication given, circumstances, and who logged it); and personal
          records derived automatically from these values. A food tracker the
          user sets up may post daily nutrient totals with a measurement token;
          that token can write to the owner&apos;s own record only and cannot
          read anything back.
        </p>
        <p>
          Files the user uploads for import are read on the instance and do not
          reach any outside service: an Apple Health export (including, since
          version 1.48.0, the lab results among its Health Records clinical
          records), a Health Connect export, a Gadgetbridge database export, a
          patient record as a FHIR R4 Bundle from a patient portal, and activity
          files in the FIT format from a watch or bike computer, whose sessions
          become workouts with their heart-rate, speed, power and cadence curve
          and, where the user has switched workout routes on, their GPS track
          stored encrypted. An uploaded Gadgetbridge, FHIR or FIT file is
          deleted as soon as its import ends. Since version 1.49.0 the user can
          also let the instance fetch the scheduled Health Connect export from a
          WebDAV or Nextcloud folder the user names (section 6).
        </p>

        <SubHeading>4.3 Apple Health (iOS application)</SubHeading>
        <p>
          The iOS application asks for Apple Health access through Apple&apos;s
          own permission screen, type by type, and the user decides for each
          type whether to allow it. Apple Health keeps its data on the
          user&apos;s device and in the user&apos;s iCloud-backed Health store.
          The app copies samples of the allowed types to the user&apos;s own
          HealthLog instance so the web surface can show the same trends. It
          sends a type only once that instance accepts it.
        </p>
        <p>The permission screen shown during setup asks to read these types:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            Heart and vitals: heart rate, resting heart rate, walking heart rate
            average, heart rate recovery after one minute, heart rate
            variability (SDNN, and RMSSD on iOS 27 and later), atrial
            fibrillation burden, blood pressure (systolic and diastolic), blood
            oxygen, respiratory rate, body temperature, blood glucose, VO₂ max,
            sleeping wrist temperature and breathing disturbances during sleep.
          </li>
          <li>
            Heart and safety notifications: irregular rhythm, high and low heart
            rate, walking steadiness, sleep apnea, and loud environmental or
            headphone audio.
          </li>
          <li>ECG: electrocardiogram recordings made with Apple Watch.</li>
          <li>
            Body measurements: weight, body mass index, body fat percentage,
            lean body mass and waist circumference.
          </li>
          <li>
            Activity: steps, active energy, resting energy, exercise minutes,
            stand minutes and stand hours, flights climbed, walking and running
            distance, cycling distance, rowing distance and speed, running
            speed, power, stride length, ground contact time and vertical
            oscillation, physical effort, workout effort (rated and estimated)
            and time in daylight.
          </li>
          <li>
            Mobility: walking speed, step length, walking asymmetry, double
            support time, walking steadiness, stair ascent and descent speed,
            six-minute walk distance and number of falls.
          </li>
          <li>Workouts: workout sessions.</li>
          <li>Sleep: sleep analysis with each sleep stage.</li>
          <li>
            Mood and mindfulness: State of Mind entries and mindful sessions.
          </li>
          <li>
            Breathing and treatment: inhaler usage, forced expiratory volume in
            one second, forced vital capacity, peak expiratory flow and insulin
            delivery.
          </li>
          <li>Hearing: environmental and headphone sound levels.</li>
        </ul>
        <p>
          Other types are asked for only after the user switches the matching
          feature on, each in a permission request of its own:
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            Workout routes: the GPS track of a workout, when the user switches
            on sending routes.
          </li>
          <li>
            Cycle, when cycle tracking is on: menstrual flow, spotting, cervical
            mucus, ovulation, pregnancy and progesterone test results, sexual
            activity, contraception, basal body temperature, and the cycle
            symptoms Apple Health records (abdominal cramps, acne, appetite
            changes, bloating, breast pain, fatigue, headache, lower back pain,
            mood changes, nausea and sleep changes).
          </li>
          <li>
            Nutrition and macronutrients, when the nutrients module is on:
            dietary energy, protein, carbohydrates, fat, saturated fat, sugar,
            fiber, cholesterol, sodium, potassium, water, caffeine and 24
            vitamins and minerals.
          </li>
          <li>
            Medications, on iOS 26 and later: the medications in the Apple
            Health medications list and the doses logged for them. Apple lets
            the user pick which medications to share.
          </li>
        </ul>
        <p>
          The iOS application also reads lab results from Apple Health Records,
          the clinical records a provider makes available in the Health app, but
          only after the user taps Connect for them in the app and grants read
          access. The lab results it reads are sent to the user&apos;s own
          HealthLog instance and nowhere else, and are stored there like any
          other lab result. The other clinical record types are not read.
        </p>
        <p>
          The app writes to Apple Health only the types the user has allowed it
          to write in the same permission screens. It writes back what the user
          records in HealthLog: measurements entered by hand or taken with a
          paired Bluetooth device (weight, body mass index, body fat
          percentage, blood pressure, blood glucose, heart rate, resting heart
          rate, heart rate variability, VO₂ max, body temperature and blood
          oxygen), mood check-ins as State of Mind entries and, with cycle
          tracking on, the cycle entries the user logs. In HealthLog&apos;s
          Apple Health settings the user can switch writing off for each type;
          heart rate is not written by default. Values that came from Apple
          Health or from another connected service are not written back. The
          app never writes workouts, routes, ECG recordings, nutrition,
          medications or lab results. The user can change or revoke every
          permission at any time in the Health app or in the iOS Settings app.
        </p>
        <p>
          Since version 1.7.1 the iOS application has a demo mode. &quot;Try
          without a server&quot; on the server address screen during setup
          opens the app with
          invented sample data. That data stays on the device, the app sends no
          requests while the demo runs, and ending the demo erases the sample
          data.
        </p>

        <SubHeading>4.4 Connected devices and services (optional)</SubHeading>
        <p>
          Each connection is opt-in and is established by the user through that
          provider&apos;s own OAuth consent screen. HealthLog stores the OAuth
          refresh and access tokens (encrypted at the column level) and the
          identifier the provider assigns to the account, then pulls the data
          the granted scope covers: Withings (body weight and composition, blood
          pressure, blood glucose, body temperature, activity totals, sleep
          sessions, SpO₂, heart-rate variability, ECG recordings where
          available), WHOOP (recovery, sleep, workouts, cycles, profile, body
          measurements), Google Health (activity and fitness, health metrics and
          measurements, sleep, profile), Oura (daily summaries and profile),
          Polar (the Accesslink read collections), Strava (activities, including
          those marked private), and Nightscout (sensor glucose values from the
          user&apos;s own Nightscout instance). Garmin works without OAuth: the
          user creates a Personal API key in Garmin Connect and pastes it into
          HealthLog, which stores it encrypted, sends it only to the Garmin
          service the user picked, and pulls daily summaries, sleep, heart-rate
          variability, weigh-ins, activities with the original file of each new
          activity (for its heart-rate curve) and logged period days. A
          connection can be revoked in HealthLog and at the provider; revoking
          stops further syncing. Google switched the Fitbit Web API off on 30
          October 2026, and since version 1.48.0 HealthLog has no Fitbit
          connection and stores no Fitbit tokens or credentials; data imported
          from Fitbit before then stays in the record. Fitbit and Pixel devices
          connect through Google Health. Two more connect to a server the user
          names, with an API key instead of OAuth: Dawarich (distances, places
          visited as a number, time away from home and the country of each day)
          and, from version 1.51.0, SparkyFitness (meals, water and nutrients).
        </p>

        <SubHeading>4.5 Medications</SubHeading>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            Active prescriptions: drug name, strength, route, schedule,
            treatment-class flag.
          </li>
          <li>
            Intake events: scheduled time, actual time, status (taken, skipped,
            missed).
          </li>
          <li>
            For GLP-1 treatments: dose-change history, injection events with
            optional injection site and pen identifier, side-effect logs against
            a fixed taxonomy, pen-and-vial inventory.
          </li>
        </ul>

        <SubHeading>4.6 AI Coach and Insights</SubHeading>
        <p>
          Coach and Insights are switched on in a new account, but they reach a
          language model only once a provider is available for it. That happens
          when the user sets up a provider of their own (an API key, their own
          ChatGPT account, a local model or an OpenAI-compatible endpoint), or
          when the operator has stored a shared API key for the instance, or
          connected a shared ChatGPT account that the user then chooses to use.
          Without one of these, nothing described in this subsection or the next
          is sent to a language model. Once a provider is available, a model is
          reached on one of three paths.
        </p>
        <p>
          Explicit AI consent is asked for where the data leaves through a
          credential the operator holds. Before the Coach or Insights send
          anything through the operator&apos;s shared API key or the
          operator&apos;s shared ChatGPT account, the server checks for the
          user&apos;s active AI consent for that feature and refuses the request
          without it. This applies as soon as one of those credentials is
          anywhere in the user&apos;s provider list, even behind a provider of
          the user&apos;s own, because a request can fall through to it. A
          provider the user set up themselves, meaning their own API key, their
          own ChatGPT account or a local model, is used without a separate
          consent step, because setting it up was the user&apos;s own choice.
          Reading a stored document is stricter: it needs consent for every
          provider except a local model (section 4.7).
        </p>
        <p>
          <span className="text-foreground font-medium">
            Through the HealthLog server.
          </span>
          The user picks a provider set up on the instance: Anthropic, OpenAI
          with an API key, the user&apos;s own linked ChatGPT account, a local
          model, or an OpenAI-compatible endpoint the user or the operator
          configured. The app or browser sends the request to the HealthLog
          server, which builds the snapshot bundle and forwards it to that
          provider.
        </p>
        <p>
          <span className="text-foreground font-medium">
            Directly from the iOS app with the user&apos;s own key.
          </span>
          In the iOS app the user can instead enter their own API key for
          OpenAI, Anthropic or Google Gemini, or the HTTPS address of any
          OpenAI-compatible <Code>/chat/completions</Code> endpoint, such as a
          self-hosted gateway. The app then sends the request straight from the
          phone to that provider, not through the HealthLog server. The key is
          stored in the device Keychain and is never sent to the HealthLog
          server. Only https:// addresses are accepted.
        </p>
        <p>
          <span className="text-foreground font-medium">On the device.</span>
          On an iPhone with Apple Intelligence, the daily briefing and short
          Coach replies can run on Apple&apos;s on-device Foundation Models. In
          that mode the health context and the reply stay on the phone.
        </p>
        <p>
          On both paths that leave the device, what is sent is built fresh for
          each request: health context derived from the data above (per-metric
          aggregates, recent daily values, target and reference ranges, optional
          medication context), leaving out every metric and module the user
          excluded or switched off, and the user&apos;s prompt with the
          conversation so far. Through the HealthLog server the request also
          carries what the user wrote about themselves for the Coach, their age
          in years and gender (not the date of birth), and the first name taken
          from the display name; older turns of a long conversation go as the
          rolling summary described below. The email address is not sent. See
          section 6 for what each provider does with the data. Consent and each
          provider can be withdrawn at any time in the AI settings.
        </p>
        <p>
          The user can bind each AI task to a named chain of the providers they
          have set up, for example document reading to a local model only. A
          task bound to a chain sends data only to the providers in that chain,
          and stops with a reason when none of them can answer rather than
          falling back to another provider. The consent rule above and the
          operator&apos;s switches apply to every chain the same way.
        </p>
        <p>
          Coach conversations are stored on the instance. Each message is held
          in the database encrypted at rest with AES-256-GCM, under a key
          separate from the database itself, and is decrypted only to render the
          thread to the user or to continue it. Three further artefacts are
          derived from a conversation and stored the same way: a rolling summary
          of the older turns of that thread, so a long conversation keeps its
          own context without every turn being re-sent; short durable facts the
          user has stated about themselves, such as a standing preference or
          goal; and if-then plans the user has agreed to, which are recorded as
          proposals and only become active when the user confirms them. These
          are produced in the background by the same language-model provider the
          user configured, from the turns of that conversation, and they are
          used only to continue the Coach conversation. HealthLog does not use
          them to train a model, does not share them with other users and sends
          them to no one but the configured provider. Whether a provider may
          train on what it receives is set by that provider&apos;s terms; see
          section 6.
        </p>
        <p>
          Deleting a conversation removes it and all its messages from the
          database. Deleting a single fact, plan or reminder, or forgetting all
          facts at once, hides it from the Coach straight away, but the row is
          kept, still encrypted, until the user deletes all their data or the
          account. There is no single action that deletes every conversation at
          once; deleting all data does. A daily job deletes Coach messages older
          than 365 days; an operator can change that window with{" "}
          <Code>COACH_MESSAGE_RETENTION_DAYS</Code>, and a value under 30 days
          falls back to 365. Until v1.38 this section claimed the Coach kept no
          long-term conversation state, which was never what the software did.
        </p>

        <SubHeading>4.7 Lab scanning and document AI</SubHeading>
        <p>
          Scanning a lab report or a medication label in the iOS app happens on
          the device. The camera capture and the text recognition use
          Apple&apos;s on-device Vision framework, and neither the photo nor the
          recognised text is sent anywhere. The user reviews the recognised
          lines, and only the values the user saves are written to their
          HealthLog account, like a value entered by hand. No AI provider is
          involved in this step.
        </p>
        <p>
          A filing suggestion, a summary or a chat about a stored document is
          different: it sends the stored text of that document to the AI
          provider configured on the instance, through the HealthLog server. For
          every provider except a local model this needs the user&apos;s consent
          to document reading. It happens only when the user asks for it, or
          when the user has turned on automatic reading of new documents, which
          is off by default.
        </p>

        <SubHeading>4.8 Device and integration metadata</SubHeading>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            A device identifier (random UUID generated client-side, stored in
            the iOS Keychain) sent as the <Code>X-Device-Id</Code> request
            header. Used for multi-device sync and abuse prevention.
          </li>
          <li>
            Apple Push Notification service (APNs) device token and environment
            flag, recorded only when the user enables push notifications.
          </li>
          <li>
            Web Push subscription details (the endpoint URL the browser issues
            and its two public keys), recorded only when the user subscribes a
            browser.
          </li>
          <li>
            Telegram chat identifier, ntfy server address and topic, or an
            outbound webhook URL, each only when the user has explicitly
            connected that notification channel.
          </li>
          <li>
            Home location for the optional environmental-context module: a place
            the user picks, stored as coordinates rounded to one
            decimal place (about 11 kilometres from north to south) together
            with its timezone. From version 1.51.0 a user can save several homes.
            Travel periods the user enters are stored with the same rounding.
          </li>
        </ul>

        <SubHeading>4.9 Security and audit</SubHeading>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            Authentication events: login success / failure, passkey
            registration, password change, session revocation. Retained for
            security forensics.
          </li>
          <li>
            Request logs: timestamp, request path, status code, user-agent and
            IP address, with secrets removed, written to the server&apos;s log
            output for rate limiting and debugging. How long they are kept
            depends on the operator&apos;s log setup.
          </li>
          <li>
            The IP address of a sign-in is resolved to a coarse location and
            network operator so the security page can show the user where their
            sessions came from. Unless the operator supplies the offline
            GeoLite2 databases, that resolution is an outbound lookup; see
            section 6.
          </li>
        </ul>

        <SubHeading>4.10 Data not collected</SubHeading>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            No third-party advertising identifiers, fingerprints, or cross-app
            tracking.
          </li>
          <li>
            No payment information. The iOS application is a one-time purchase
            in the App Store, with no subscription and no in-app purchase. Apple
            handles the payment, and neither the developer nor a HealthLog
            instance receives payment details.
          </li>
          <li>
            No precise background location (workouts carry GPS only when the
            user attaches a route, switches on sending routes from Apple Health
            or allows them in Health Connect, and the environmental module stores only a coarse home
            location).
          </li>
          <li>No social-network identifiers or contact-list scrapes.</li>
          <li>
            No third-party product analytics and no usage telemetry. The
            application ships no analytics SDK. An operator can connect their
            own Umami installation for page statistics: the instance then serves
            a cookieless Umami script from its own address and forwards the
            events to that installation. It is off until the operator turns it
            on.
          </li>
        </ul>

        {/* HealthLog Sync links to this anchor from its own privacy screen. */}
        <SubHeading id="android">4.11 Health Connect (Android application)</SubHeading>
        <p>
          HealthLog Sync reads health data from Health Connect on the
          user&apos;s phone and sends it to the HealthLog instance the user
          connected, over HTTPS. It sends nothing to the maintainer.
        </p>
        <p>
          Before Health Connect asks for access, the app says which server the
          data goes to, that it also sends while it is closed, and that the
          first sync brings the whole history. On the same screen the user
          picks groups of data, and then single types in Health Connect. The app
          offers only what the instance takes. In a new connection the group for
          cycle and sexual activity is off until the user switches it on. A
          connection made with an earlier version of the app, which did not ask
          by group, goes on with what the user had allowed in Health Connect
          until a group is switched off.
        </p>
        <p>With the user&apos;s permission the app sends:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            Activity and workouts: steps, distance, flights climbed, active
            energy, wheelchair pushes, VO₂ max, and workouts with their sport,
            time, energy, distance, steps, elevation gained, heart rate and
            pauses.
          </li>
          <li>
            Body and vitals: weight, height, body fat, lean body mass, body
            water, bone mass, resting energy, heart rate, resting heart rate,
            heart rate variability, blood pressure, blood glucose, blood oxygen,
            respiratory rate, body temperature and skin temperature.
          </li>
          <li>Sleep with its stages, and mindfulness sessions.</li>
          <li>
            Hydration, and meals with their name, kind, energy and nutrients.
          </li>
          <li>
            Cycle and sexual activity: menstruation, spotting, basal body
            temperature, ovulation tests, cervical mucus, and sexual activity
            with whether protection was used.
          </li>
          <li>
            Workout routes: the GPS track of a workout, only when the user
            allows it in Health Connect and the instance says that it keeps
            routes. Otherwise the track stays on the phone. The app never uses
            the phone&apos;s own location.
          </li>
        </ul>
        <p>
          Each entry carries its time and time zone, when it was last changed,
          how it was recorded, the app that wrote it and, where Health Connect
          knows them, the kind of device that measured it (a watch or a scale,
          for example) with its maker and model. Sleep, workouts and mindfulness
          sessions keep the title and note they have in Health Connect. Some
          types go out as totals per day or averages per hour instead. From
          version 0.6.1 on, a total also carries the one this phone last sent
          for the same day, so the instance can tell a correction from an
          incomplete total. When an
          entry is deleted in Health Connect, its identifier goes to the
          instance so the entry can be deleted there too.
        </p>
        <p>
          When the phone is connected, the instance also receives the
          phone&apos;s maker and model and a random identifier of the
          installation. With every request it sees the app&apos;s version and,
          as with any connection, the IP address the phone calls from.
        </p>
        <p>
          The app reads and sends about once an hour, also when it is closed or
          not in use. Health Connect asks the user separately for this and for
          the history; without the history the app sends the last 30 days.
        </p>
        <p>
          The build from GitHub can also send screen time, when the user allows
          usage access in Android&apos;s settings and the instance takes it:
          minutes per day and after 21:00, the number of unlocks, and minutes
          per app category. The names and package names of apps and the minutes
          per app go along only when the user switches that on. The build from
          Google Play has no screen time.
        </p>
        <p>
          The app keeps no single readings on the phone. In its own storage,
          which is left out of Android&apos;s backups, it keeps the connection,
          the sync progress with counts of what was sent, the list of apps that
          write to Health Connect, and the identifiers of recent workouts and of
          those whose route is still to come, with their start time.
        </p>
        <p>
          Version 0.6.1 and later also keeps the last total it sent for each day
          (steps, distance, energy or water, for example), and for each meal a
          mark from the instance. This way only the phone that sent a value can
          lower it later. A meal itself, with its name, time and nutrients, is
          kept only until the instance has confirmed it.
        </p>
        <p>
          All of this is deleted from the phone when the user disconnects it or
          uninstalls the app. The random identifier stays until the app is
          uninstalled.
        </p>
        <p>
          Data on the instance stays until the user deletes it there, as single
          entries or with the whole account. Disconnecting the phone deletes
          nothing on the instance. Permissions can be withdrawn in Health
          Connect at any time, groups can be switched off in the app, and the
          connection can be revoked in HealthLog.
        </p>
        <p>
          The app contains no analytics, advertising or crash reporting. When it
          is installed from Google Play, Google counts installations and may
          show the maintainer crash reports from phones that share them with
          developers. They contain no data from Health Connect.
        </p>
        <p>
          The full text for the app is in its repository:{" "}
          <ExternalLink href="https://github.com/MBombeck/healthlog-android-sync/blob/main/docs/privacy.md">
            docs/privacy.md
          </ExternalLink>
          .
        </p>

        {/* The Play listing and the app link to this anchor. */}
        <SubHeading id="android-app">4.12 HealthLog for Android</SubHeading>
        <p>
          HealthLog for Android (package name <Code>dev.healthlog.android</Code>)
          shows and edits the account on the instance the user signs in to. It
          talks to that instance only, over HTTPS, and sends nothing to the
          maintainer. What is entered in the app is stored on the instance like
          an entry in the web application (sections 4.1 to 4.9).
        </p>
        <p>
          Health Connect is optional. What the app reads there, how often, and
          what goes along with an entry is the same as in section 4.11, without
          screen time. The group for cycle and sexual activity starts switched
          off unless the account tracks a cycle.
        </p>
        <p>The app asks for these permissions when they are needed:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            Camera, to photograph a document, a lab report or a label and to
            scan the code of an instance. The picture goes to the instance. If
            the instance uses an outside AI service to read it, section 4.7
            applies.
          </li>
          <li>
            Microphone, to dictate a question to the Coach. The phone itself
            turns speech into text; the app neither stores nor sends the
            recording.
          </li>
          <li>
            Notifications and exact alarms, for reminders. The phone creates
            them itself, without a push service. The user can hide the name of
            the medication and the content of notifications.
          </li>
          <li>Fingerprint or face, to lock the app. Android does the check.</li>
        </ul>
        <p>
          So that it also works offline, the app keeps copies of what it has
          shown in its private storage on the phone, together with entries that
          have not reached the instance yet. Those entries are encrypted, and so
          are the sign-in tokens. Android&apos;s backups leave all of it out.
        </p>
        <p>
          Signing out deletes the copies, the reminders and exported files, and
          Health Connect is no longer read. Entries not sent yet stay encrypted
          on the phone until the same account signs in again. Switching to
          another instance, deleting the account or uninstalling the app removes
          them too.
        </p>
        <p>
          The account and all its data can be deleted in the app under{" "}
          <em className="not-italic">Settings &gt; Account</em> or in the web
          application of the instance. Section 7 says when the data is erased.
          Somebody who can no longer sign in asks the operator of the instance.
        </p>
        <p>
          The app contains no analytics, advertising or crash reporting. For
          installations from Google Play, what section 4.11 says about
          Google&apos;s own figures applies here as well.
        </p>
      </Section>

      <Section id="purpose" title="5. Why each category is collected">
        <p>
          The purposes are the ones the software is built for. The legal bases
          given are the ones that match those purposes under the GDPR; the
          operator of an instance is the one who relies on them.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <span className="text-foreground font-medium">
              Authentication data
            </span>
            : identifying the user and securing the session. Legal basis: GDPR
            Art. 6 (1) (b) performance of contract.
          </li>
          <li>
            <span className="text-foreground font-medium">Health data</span>:
            displaying trends, computing target adherence, generating the Coach
            context bundle when the user invokes it. Legal basis: GDPR Art. 9
            (2) (a) explicit consent for special-category data.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Coach context bundles and stored conversations
            </span>
            : generating personalised written feedback and continuing a thread
            the user started. The bundle is transmitted to the configured
            provider for the duration of the request; the conversation stays on
            the instance, encrypted.
          </li>
          <li>
            <span className="text-foreground font-medium">Device data</span>:
            push notifications, abuse prevention, and multi-device session
            hygiene.
          </li>
          <li>
            <span className="text-foreground font-medium">Audit logs</span>:
            security-event tracing and rate-limiting. Legal basis: GDPR Art. 6
            (1) (f) legitimate interest in operating the service securely.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Password-breach check and sign-in geolocation
            </span>
            : protecting accounts against credential stuffing and letting a user
            recognise a session that is not theirs. Legal basis: GDPR Art. 6 (1)
            (f) legitimate interest in operating the service securely. Both are
            defaults rather than user choices, and both can be switched off by
            the operator.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Weather context
            </span>
            : relating self-tracked values to the conditions of the day, for the
            users who enable the environmental module.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Product analytics
            </span>
            : none collected by a third party.
          </li>
        </ul>
      </Section>

      <Section id="sub-processors" title="6. Third-party sub-processors">
        <p>
          The following outside services receive personal data from an instance
          when the matching feature is in use. The list is exhaustive for the released feature
          set; whom a user gives access to with a share link or an API token of
          their own is up to that user. Every connected device or service and every AI
          provider is used only for a feature the user has explicitly enabled,
          and the off-host backup only when the operator configures it. The
          password-breach check, the update check and the sign-in geolocation
          are defaults that apply without a per-user choice, and the operator
          can switch each of them off. Where an instance runs, and which hosting
          provider it uses, is the operator&apos;s choice and part of the
          operator&apos;s own disclosure.
        </p>
        <ul className="grid gap-3">
          <SubProcessor
            labels={LABELS}
            name="Anthropic, PBC"
            role="AI Coach and Insights provider when the user selects Anthropic Claude. Reached through the HealthLog server, or directly from the iOS app when the user enters their own Anthropic key; in that case the request does not pass through the HealthLog server. With the user's own key no separate consent step is asked for, because the user set the key up. When the operator points the instance's shared API key at Anthropic, Coach and Insights use it only after the user's explicit AI consent."
            data="Coach snapshot bundle (health-data context) and the turns of the conversation, for the duration of the request."
            location="United States. Anthropic states a 30-day retention window for abuse-monitoring."
            policyUrl="https://www.anthropic.com/legal/privacy"
          />
          <SubProcessor
            labels={LABELS}
            name="OpenAI, L.L.C. (API key)"
            role="Alternative AI Coach and Insights provider when the user selects an OpenAI model. Reached through the HealthLog server, or directly from the iOS app when the user enters their own OpenAI key. With the user's own key no separate consent step is asked for, because the user set the key up. The operator's shared API key, which by default points at OpenAI, is used by Coach and Insights only after the user's explicit AI consent."
            data="Coach snapshot bundle, same shape as the Anthropic variant."
            location="United States. Retention governed by OpenAI's policy applicable to the configured API key."
            policyUrl="https://openai.com/policies/privacy-policy"
          />
          <SubProcessor
            labels={LABELS}
            name="OpenAI, L.L.C. (ChatGPT account)"
            role="Third way to reach a model: instead of an API key, the user signs in to their own ChatGPT account and HealthLog talks to the ChatGPT backend on that account's behalf. The sign-in itself runs against auth.openai.com. The user's own account is used without a separate consent step, because the user connected it. The operator can also connect one shared ChatGPT account for the instance; a user's data goes there only if the user chooses to use it and has given explicit AI consent. Requests on this path are sent with storage at OpenAI turned off (store: false)."
            data="The OAuth tokens of that ChatGPT account (encrypted at rest on the instance), the ChatGPT account identifier, and the same Coach snapshot bundle and conversation turns as above."
            location="United States. Usage falls under the terms of the user's own ChatGPT plan."
            policyUrl="https://openai.com/policies/privacy-policy"
          />
          <SubProcessor
            labels={LABELS}
            name="Google LLC (Gemini API)"
            role="AI Coach and Insights provider when the user enters their own Google Gemini key in the iOS app. The request goes directly from the iOS app to Gemini and does not pass through the HealthLog server. Used only with a key the user enters themselves. Separate from the Google Health entry below."
            data="The same snapshot bundle and conversation turns as above, for the duration of the request."
            location="United States and other countries where Google operates infrastructure."
            policyUrl="https://policies.google.com/privacy"
          />
          <SubProcessor
            labels={LABELS}
            name="An OpenAI-compatible endpoint the user names"
            role="AI Coach and Insights provider when the user points the iOS app, or the instance, at their own OpenAI-compatible HTTPS endpoint, such as a self-hosted gateway. This is not a fixed company: the destination is the address the user enters. Used without a separate consent step, because the user set the endpoint up; an endpoint the operator configured as the instance's shared key needs the user's explicit AI consent first."
            data="The same snapshot bundle and conversation turns as above, and the API key if the user set one."
            location="Wherever the configured endpoint runs."
            policyUrl="https://docs.healthlog.dev/"
          />
          <SubProcessor
            labels={LABELS}
            name="Withings SAS"
            role="Device data sync when the user connects a Withings account."
            data="OAuth refresh and access tokens, Withings user identifier, webhook notifications about new measurements, and the measurements themselves."
            location="France (European Union)."
            policyUrl="https://www.withings.com/de/de/legal/privacy-policy"
          />
          <SubProcessor
            labels={LABELS}
            name="WHOOP, Inc."
            role="Device data sync when the user connects a WHOOP account. Scope requested: recovery, sleep, workouts, cycles, profile, body measurements."
            data="OAuth tokens, the WHOOP user identifier, and the records covered by that scope."
            location="Provider-operated infrastructure. The integration does not pin a region."
            policyUrl="https://www.whoop.com/privacy/"
          />
          <SubProcessor
            labels={LABELS}
            name="Google LLC (Google Health)"
            role="Device data sync when the user connects Google Health. Scope requested: activity and fitness, health metrics and measurements, sleep, profile, all read-only."
            data="OAuth tokens, the Google account identifier used for the grant, and the records covered by that scope."
            location="Provider-operated infrastructure. The integration does not pin a region."
            policyUrl="https://policies.google.com/privacy"
          />
          <SubProcessor
            labels={LABELS}
            name="Oura Health Oy"
            role="Device data sync when the user connects an Oura account. Scope requested: daily summaries and profile."
            data="OAuth tokens, the Oura user identifier, and the records covered by that scope."
            location="Provider-operated infrastructure. The integration does not pin a region."
            policyUrl="https://ouraring.com/privacy-policy"
          />
          <SubProcessor
            labels={LABELS}
            name="Garmin (Garmin Connect)"
            role="Device data sync when the user pastes a Garmin Personal API key. Read only, pulled every hour."
            data="The Personal API key, short-lived access tokens bought with it, and the daily summaries, sleep, heart-rate variability, weigh-ins, activities (with the original file of each new activity) and logged period days of that account."
            location="Provider-operated infrastructure: Garmin Connect, or Garmin Connect China if the user picks it."
            policyUrl="https://www.garmin.com/privacy/"
          />
          <SubProcessor
            labels={LABELS}
            name="Polar Electro Oy"
            role="Device data sync when the user connects a Polar account through Polar AccessLink."
            data="OAuth tokens, the Polar user identifier, and the training and activity records AccessLink returns."
            location="Provider-operated infrastructure. The integration does not pin a region."
            policyUrl="https://www.polar.com/en/legal/privacy-policy"
          />
          <SubProcessor
            labels={LABELS}
            name="Strava, Inc."
            role="Workout sync when the user connects a Strava account. Scope requested: read all activities, including those the user has marked private."
            data="OAuth tokens, the Strava athlete identifier, and the activities themselves."
            location="Provider-operated infrastructure. The integration does not pin a region."
            policyUrl="https://www.strava.com/legal/privacy"
          />
          <SubProcessor
            labels={LABELS}
            name="Nightscout instance (operated by the user)"
            role="Continuous-glucose sync when the user points HealthLog at a Nightscout server. Nightscout is not a company: the address is the one the user enters, usually a server they run themselves."
            data="The Nightscout API secret or access token (encrypted at rest on the instance) and, on each sync, a read request for sensor glucose values."
            location="Wherever the user hosts that Nightscout instance."
            policyUrl="https://nightscout.github.io/"
          />
          <SubProcessor
            labels={LABELS}
            name="WebDAV or Nextcloud server (address supplied by the user)"
            role="Optional fetch of the scheduled Health Connect export, when the user enters a folder address. The instance reads one file from that folder about every six hours and when the user asks for it. The server is the one the user names, usually their own Nextcloud."
            data="The WebDAV user name and the password or app password (encrypted at rest on the instance, sent only to the server it was entered for), and on each fetch a read request for the export file. Nothing is written to the folder."
            location="Wherever the user hosts that server."
            policyUrl="https://docs.healthlog.dev/guides/import-health-connect/"
          />
          <SubProcessor
            labels={LABELS}
            name="SparkyFitness instance (address supplied by the user)"
            role="From version 1.51.0: nutrition sync when the user connects a SparkyFitness server. SparkyFitness is self-hosted software: the address is the one the user enters, usually a server they run themselves. The instance reads it every hour."
            data="The user's read-only SparkyFitness API key (encrypted at rest on the instance) and, on each sync, read requests with a date range for food entries, water and custom nutrients. Nothing is written to SparkyFitness."
            location="Wherever the user hosts that SparkyFitness instance."
            policyUrl="https://docs.healthlog.dev/guides/connect-sparkyfitness/"
          />
          <SubProcessor
            labels={LABELS}
            name="Dawarich instance (address supplied by the user)"
            role="Movement sync when the user connects a Dawarich server, a self-hosted location history. The address is the one the user enters. The instance reads it once a night and when the user asks for a sync."
            data="The user's Dawarich API key (encrypted at rest on the instance) and read requests for a range of days, for the visits in it, for the countries of a year and for the list of saved places. HealthLog keeps distances, the number of places visited, time away from home and the country of a day, and does not store the coordinates or place names in the answers. Nothing is written to Dawarich."
            location="Wherever the user hosts that Dawarich instance."
            policyUrl="https://docs.healthlog.dev/guides/connect-dawarich/"
          />
          <SubProcessor
            labels={LABELS}
            name="Paperless-ngx or Papra server (address supplied by the user)"
            role="Optional import of documents from a document archive. Available only for servers the operator has approved, and used only when the user connects one and then tests, searches or imports. There is no scheduled fetch."
            data="The user's access token for that server (encrypted at rest on the instance), for Papra also the organisation identifier, the search words and tags the user enters, and download requests for the documents they pick. Nothing is written to the archive."
            location="Wherever that server is hosted."
            policyUrl="https://docs.healthlog.dev/guides/import-documents/"
          />
          <SubProcessor
            labels={LABELS}
            name="The AI assistant the user connects over MCP (optional)"
            role="Lets an assistant such as Claude or ChatGPT read the user's record. Off until the user turns on the MCP module for their account and then approves the connection or creates a token for it. The assistant asks the instance, and the instance answers. The user can revoke a connection at any time in the settings."
            data="What the assistant asks for, for example readings, sleep, workouts, laboratory values, medications and doses, visits, conditions, vaccinations, and for a document its name, its summary and an excerpt of its text, as well as cycle and seizure entries where those modules are on. Mental-health questionnaires are never given out. Access is read-only unless the user creates a token that may add entries. When a connection is set up, the instance may fetch the assistant's public description from the provider's website, a request without personal data."
            location="The provider of the assistant receives the answers and processes them under its own terms, for a hosted assistant on its own servers. HealthLog has no influence on how long they are kept there."
            policyUrl="https://docs.healthlog.dev/guides/mcp-server/"
          />
          <SubProcessor
            labels={LABELS}
            name="Google LLC (Google Drive)"
            role="From version 1.51.0: optional import of documents and a Health Connect export from one Google Drive folder, when the user names the folder and stores the key of a Google service account that can read it. The instance reads the folder about every six hours and when the user asks for it."
            data="The address of the service account, a request signed with its key, the folder identifier, and read requests for the files in it. The key itself is encrypted at rest on the instance and never sent. The access requested is read-only, and nothing is written to the folder."
            location="Provider-operated infrastructure. The integration does not pin a region."
            policyUrl="https://policies.google.com/privacy"
          />
          <SubProcessor
            labels={LABELS}
            name="Apple, Inc."
            role="HealthKit (on-device store; samples never leave the user's device or iCloud unless the user grants read access to HealthLog) and Apple Push Notification service (when notifications are enabled)."
            data="HealthKit access is local to the device. APNs receives a device token, the application bundle identifier, and the notification payload. For an app that registered an encryption key, the payload is an envelope encrypted for that device with a neutral text. For an emergency card in Apple Wallet, Apple receives the push token of the pass and an empty push when the pass changes."
            location="United States. HealthKit data lives on the user's device and iCloud-encrypted backups under the user's Apple ID."
            policyUrl="https://www.apple.com/legal/privacy/"
          />
          <SubProcessor
            labels={LABELS}
            name="HealthLog push relay (push.healthlog.dev)"
            role="Optional delivery of notifications to the HealthLog iPhone app from the App Store, for an instance without its own Apple push key, and signing of the emergency card for Apple Wallet. Off until the operator of an instance switches it on, and then used only for people who turn it on in the app or, for Wallet, accept the notice on the card page. Run by the maintainer of the HealthLog project, as an independent controller for the relay's metadata."
            data="An envelope encrypted on the instance for one device, which the relay cannot open, and the delivery metadata described in section 6.1. For a Wallet pass, the names and checksums of its files, never their content. No health data, names or account data."
            location="Germany."
            policyUrl="https://push.healthlog.dev/privacy"
          />
          <SubProcessor
            labels={LABELS}
            name="Telegram FZ-LLC"
            role="Optional notification channel when the user enables the Telegram-bot integration."
            data="Telegram chat identifier and the notification payload."
            location="United Arab Emirates / Telegram global infrastructure."
            policyUrl="https://telegram.org/privacy"
          />
          <SubProcessor
            labels={LABELS}
            name="ntfy server (address supplied by the user)"
            role="Optional notification channel. HealthLog posts each notification to the server address and topic the user entered, which may be the public ntfy.sh service or an ntfy instance the user or the operator runs."
            data="The notification text (title and message, stripped of markup), its priority and tags, and the topic name. An optional access token the user stored is sent as the authorisation header."
            location="Wherever the entered server is hosted. Anyone who knows a public topic name can read messages posted to it, so the notification text is kept short and the discreet mode omits detail."
            policyUrl="https://docs.ntfy.sh/privacy/"
          />
          <SubProcessor
            labels={LABELS}
            name="Web Push service of the user's browser vendor"
            role="Optional notification channel when the user subscribes a browser. The browser itself names the push endpoint (Mozilla, Google, Apple or Microsoft, depending on the browser), and HealthLog can only deliver to the endpoint it was given."
            data="The notification payload, encrypted for that subscription with the browser-supplied keys before it leaves the server, plus the VAPID signature identifying this instance as the sender. The push service can see the endpoint and the size and timing of the message, not its content."
            location="Operated by the browser vendor."
            policyUrl="https://datatracker.ietf.org/doc/html/rfc8291"
          />
          <SubProcessor
            labels={LABELS}
            name="Outbound webhook (address supplied by the user)"
            role="Optional notification channel for a relay the user runs or subscribes to, such as Gotify, a chat bridge or a home-automation system."
            data="A small JSON envelope with the notification title, plain-text message and event type, plus one optional header the user configured (typically a shared secret)."
            location="Wherever the entered URL points. Private and loopback addresses are refused."
            policyUrl="https://github.com/MBombeck/HealthLog"
          />
          <SubProcessor
            labels={LABELS}
            name="Have I Been Pwned (Pwned Passwords range API)"
            role="Checks a new password against known breach corpora when an account is registered, when a user changes their password, and when an administrator resets one. Nobody enables this: it is a default, which an operator can switch off with PASSWORD_BREACH_CHECK_DISABLED=1. The check is fail-open, so an unreachable service never blocks a password change."
            data="The first five characters of the SHA-1 hash of the password, and nothing else. The remaining 35 characters are compared on the server, so neither the full hash nor the password leaves the instance, and the request asks for padding so the response size does not reveal which bucket was queried. No account identifier is sent."
            location="Provider-operated infrastructure."
            policyUrl="https://haveibeenpwned.com/Privacy"
          />
          <SubProcessor
            labels={LABELS}
            name="ipwho.is, or the provider the operator sets (sign-in geolocation)"
            role="Places the IP address of a sign-in on a map, so the security page can show the user where their sessions came from. Nobody enables this: it runs for every sign-in the instance cannot place from a local database. An operator can switch it off entirely with IP_GEO_LOOKUP_DISABLED=1, point IP_GEO_LOOKUP_URL at another provider such as ip-api.com, or supply the offline databases below and keep the lookup on the host."
            data="The IP address of the sign-in, and nothing else. No account identifier, no session, no health data."
            location="Provider-operated infrastructure. The free default endpoint publishes no data-processing agreement."
            policyUrl="https://ipwho.is/"
          />
          <SubProcessor
            labels={LABELS}
            name="MaxMind, Inc. (GeoLite2, optional)"
            role="The offline alternative to the lookup above. An operator who supplies a MaxMind licence key has the instance download the GeoLite2 City and ASN databases; from then on sign-in addresses are resolved locally and are consulted first, so the online provider is asked only about an address the databases could not place."
            data="The licence key and the download request. Sign-in IP addresses are never sent: the databases are files, and the lookup happens on the host."
            location="Downloads come from MaxMind's own distribution host. The databases themselves live on the operator's server."
            policyUrl="https://www.maxmind.com/en/privacy_policy"
          />
          <SubProcessor
            labels={LABELS}
            name="Open-Meteo"
            role="Historical weather, air quality, pollen and UV index, and place lookup, for the optional environmental-context module, which is off until the user enables it and sets a home location. A nightly job then fetches the days in the lookback window. The operator can switch off the air-quality part, which includes pollen and UV, with ENVIRONMENT_AIR_QUALITY_DISABLED=1."
            data="The coarse coordinates of the home, or of the travel destination for days the user entered as travel (rounded to one decimal place, about 11 kilometres from north to south), the timezone, the date range and the names of the requested values. No account identifier and no health data. Picking a location sends the search term the user typed to the same provider's geocoding endpoint."
            location="Provider-operated infrastructure. The hosted endpoints are the default; an operator can point the module at a self-hosted Open-Meteo instance instead."
            policyUrl="https://open-meteo.com/en/terms"
          />
          <SubProcessor
            labels={LABELS}
            name="GitHub, Inc."
            role="Update check: the instance asks the GitHub releases API which version is current, at most once a day per browser, when a signed-in user opens the About page or the admin overview. An operator can switch it off with UPDATE_CHECK_DISABLED=1. GitHub also hosts the public source repository and the issue tracker described in section 13."
            data="The server's IP address and a request for the latest release. No account data and no health data."
            location="United States."
            policyUrl="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
          />
          <SubProcessor
            labels={LABELS}
            name="The calendar service the user subscribes with (optional)"
            role="Cycle forecast, and since version 1.49.0 booked visits, check-ups coming due and vaccination boosters, as calendar subscriptions, each off until the record's owner, or a managed profile's guardian, turns it on. The user adds a private feed link to a calendar app of their choice, such as Google Calendar, Apple iCloud Calendar or Microsoft Outlook, and that service fetches the feed from the instance on its own schedule and keeps a copy. The link can be rotated or turned off at any time; a password change or a deletion request turns it off."
            data="For the cycle feed, the estimated start windows of the next cycles and, if the user opts in, past cycles and the fertile window. For the care feed, the dates of booked visits, check-ups and boosters, never a visit's reason or outcome. Event titles are a neutral dot unless the user chooses descriptive titles. No symptoms, notes or other log details, and no account identifier beyond the secret link itself."
            location="Wherever the chosen calendar service stores calendars. HealthLog does not contact the service; it only answers the service's requests for the feed."
            policyUrl="https://docs.healthlog.dev/guides/cycle-calendar-feed/"
          />
          <SubProcessor
            labels={LABELS}
            name="Off-host backup storage (address supplied by the operator)"
            role="Optional nightly backup of every account and of the whole database to an S3-compatible bucket, such as AWS S3, Cloudflare R2 or a MinIO server the operator runs. Off until the operator sets the BACKUP_* environment variables."
            data="A copy of each account's record and a dump of the whole database, both encrypted on the instance with AES-256-GCM under a key separate from the database key before it is uploaded. The storage provider holds no key that can read it."
            location="Wherever the operator's bucket is hosted."
            policyUrl="https://docs.healthlog.dev"
          />
        </ul>

        <p>
          One kind of link leads outside without the instance sending anything: on
          a medication, the user can open the official leaflet search of a
          national medicines authority. The user&apos;s own browser opens that page,
          and the address can contain the name and strength of the medication.
        </p>
        <p>
          The software supports further outbound destinations, each off unless
          an operator configures it: error reports to a GlitchTip installation
          (the error message and stack trace, the request path, the user-agent
          and a request identifier, passed through a redaction step that strips
          secrets, and no health data), page statistics to an Umami
          installation, the structured logs to a Loki endpoint, notification
          e-mail through an SMTP relay, and sign-in through an OpenID Connect
          identity provider. Which of them an instance uses is the
          operator&apos;s choice and their disclosure to make.
        </p>
        <SubHeading>6.1 The HealthLog push relay</SubHeading>
        <p>
          The push relay at <Code>push.healthlog.dev</Code> delivers
          notifications from a self-hosted instance to the HealthLog iPhone app
          from the App Store, which Apple accepts only when they are signed with
          the key of the account that publishes the app. It is run by the
          maintainer of the HealthLog project (see the imprint), as an
          independent controller for the relay&apos;s metadata, on a server in
          Germany rented from Hetzner Online GmbH, which processes it under a
          data processing agreement (Art. 28 GDPR). Its own privacy notice at{" "}
          <ExternalLink href="https://push.healthlog.dev/privacy">
            push.healthlog.dev/privacy
          </ExternalLink>{" "}
          is the authoritative text; this section summarises it.
        </p>
        <p>
          It is opt-in twice. Nothing goes over the relay until the
          administrator of an instance switches it on, which requires accepting
          the relay terms and confirming that the instance is run privately for
          a person or a household. After that each person decides on their own
          iPhone, and only that person&apos;s devices are bound. A person
          withdraws by turning the relay off in the app, which tells the relay
          directly and deletes the device&apos;s binding at once, even while the
          instance is unreachable. An administrator who switches the relay off
          deletes the instance at the relay together with every device binding.
        </p>
        <p>
          What the relay receives: the device&apos;s APNs token while it
          forwards a notification, a hash of the binding key the app created,
          the version and day of the person&apos;s consent for that instance,
          the instance&apos;s id, public key and reported software version, and
          for every notification its kind, its fixed size and when it was sent.
          The content of every alert and every background notification is
          encrypted end to end on the instance for the one device it is meant
          for, and the relay holds no key that opens it. The address of the
          instance, and of the device when the app talks to the relay directly,
          is held in memory only and is not stored or logged.
        </p>
        <p>
          A Live Activity on the lock screen cannot be encrypted that way.
          Starting and updating one from the instance over the relay needs a
          second, separate consent on the device and a setting by the
          administrator; both are off by default. With it, the relay and Apple
          can read the content state of each start and update: the state of a
          dose, its countdown and the time format, never a medication name, a
          dose or any free text. Without it, the instance can only end a Live
          Activity, and the relay sees nothing of its content.
        </p>
        <p>
          Apple delivers every notification and sees the device token, the type
          of push and when it was delivered, and can link the token to an Apple
          account. Timing is the one thing encryption cannot hide: the moment of
          a notification can reveal, for example, that a dose was recorded on
          another device at that moment.
        </p>
        <p>
          Apple Wallet: since version 1.50.0 the relay also signs the emergency
          card for Apple Wallet, unless the operator has set up a Wallet
          certificate of their own. The owner of the card first accepts a notice
          that says so. The pass is built on the instance. The relay receives
          the list of the file names in the pass with a SHA-1 checksum of each
          file, the instance&apos;s id and the time of the request. It never
          receives the content of the card, its link or the serial number of the
          pass, and a random value in every pass keeps a checksum from
          confirming a guess at the content. For 400 days the relay keeps a
          SHA-256 checksum of each signed list with the instance&apos;s id and the
          day, so that a misused pass can be traced to the instance that had it
          signed. When a pass changes, the relay forwards an empty push and sees
          the push token of the pass only while it does so. From version 1.51.0
          the owner chooses whether the pass carries the QR code that links to
          the full card.
        </p>
        <p>
          Retention: at rest the relay keeps the token only as a keyed hash. A
          device binding is deleted when the person opts out, when the instance
          removes it or leaves the relay, when Apple reports the token as no
          longer valid, or after about 13 weeks without a notification. A record
          of an instance that never delivered a notification is deleted after
          two days, and one without contact after about 13 weeks. Day counters
          per instance are kept for 7 days; relay-wide daily totals without any
          instance or device for 400 days. After a person opts out directly, a
          keyed hash of the device token and that instance is kept for 365 days,
          so the instance cannot bind the device again unless the person turns
          the relay on for it once more. The relay keeps no access log. In the
          app, &quot;My data at the relay&quot; shows what the relay holds about
          the device. Questions about the relay go to{" "}
          <a
            href="mailto:privacy@healthlog.dev"
            className="text-link"
          >
            privacy@healthlog.dev
          </a>
          .
        </p>
      </Section>

      <Section id="storage" title="7. Storage, encryption, retention">
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <span className="text-foreground font-medium">
              No iCloud, no CloudKit.
            </span>{" "}
            HealthLog stores none of its own data in iCloud or CloudKit. The
            server database stays on the operator&apos;s server. The iOS
            app&apos;s local stores (caches, the offline queue, Coach messages)
            are kept in app storage with CloudKit switched off, and sensitive
            local files are excluded from device backups. Apple Health may sync
            HealthKit data through the user&apos;s own iCloud settings; that is
            Apple&apos;s behaviour, not storage by HealthLog.
          </li>
          <li>
            Primary data store: PostgreSQL on the operator&apos;s server.
            Sensitive columns are individually encrypted at the column level
            using AES-256-GCM with a key separate from the database: integration
            secrets and provider keys, notes and other free text, documents with
            their extracted text and summaries, questionnaire answers,
            AI-written text, Coach conversations and the memory derived from
            them, allergy reactions and family-history notes. Measurement and
            lab values, medication names, mood scores and allergy and condition
            names are stored unencrypted so they can be queried and charted.
            Whether the disk itself is encrypted is up to the operator.
          </li>
          <li>
            Encryption keys are versioned and rotatable online without a
            maintenance window.
          </li>
          <li>
            API tokens are stored as keyed HMAC-SHA-256 hashes, never in
            plaintext.
          </li>
          <li>
            Backups: the application keeps a weekly encrypted copy of each
            account in its own database. By default it also writes a dump of the
            whole database, with every account in it, to the server&apos;s backup
            volume every night. It keeps the last seven, or the number the
            operator sets with <Code>DB_BACKUP_KEEP</Code>, and up to two from
            before an update. In a dump on the server the columns named above
            stay encrypted; the rest is as readable as in the database. Once the
            operator configures a bucket through the BACKUP_* environment
            variables, the application also writes a copy of each account and
            that dump to an S3-compatible target every night, both encrypted
            under a key separate from the database key. The software does not
            remove these copies by age. Only the lifecycle rule of the
            operator&apos;s bucket does; without one that covers them, they are
            kept for good. What the server
            or the hosting provider backs up at their own level is outside the
            software and up to the operator.
          </li>
          <li>
            Retention: account data is retained until the user requests erasure
            (see section 8) or the account is administratively closed. Audit
            logs are retained for 365 days by default; Coach messages for 365
            days (section 4.6); notification-delivery attempts for 90 days; request logs as long as the operator&apos;s
            log setup keeps them. This page said 90 days for the audit log until
            August 2026, which was never what the software did: 365 days is the
            built-in default, and every operator sets their own window with{" "}
            <Code>AUDIT_LOG_RETENTION_DAYS</Code>.
          </li>
          <li>
            Deletion: the account-deletion endpoint cascades through every
            user-scoped table, including health observations, sessions, audit
            log, integration tokens, notification subscriptions, Coach
            conversations, facts and plans, achievements, uploaded files and the
            weekly copies in the database. Deleting the account locks it at once,
            revoking every credential and refusing sign-in, and the data is
            erased when a grace window ends: 14 days by default, which the
            operator can set anywhere from 0, for immediate erasure, to 30 days.
            Until then an admin can undo the deletion. Where the operator has configured
            off-host backups, a background job deletes the account&apos;s own
            copies from the bucket after the deletion, and retries every night
            until none is left. Dumps of the whole database are not rewritten: a
            deleted account stays in them until they age out, on the server
            after seven nights by default (longer in a dump from before an
            update), in the bucket under its lifecycle rule.
          </li>
        </ul>
      </Section>

      <Section id="rights" title="8. Your rights (GDPR Art. 15-22)">
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <span className="text-foreground font-medium">
              Right of access (Art. 15)
            </span>
            : every value the application has stored is reachable through the
            in-app history surfaces. A consolidated JSON export is offered under{" "}
            <em className="not-italic">Settings &gt; Data &amp; export</em>.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Right to rectification (Art. 16)
            </span>
            : every record carries an in-app edit and delete action.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Right to erasure (Art. 17)
            </span>
            :{" "}
            <em className="not-italic">Settings &gt; Account &gt; Delete account</em>.
            The action locks the account at once and erases it through every
            user-scoped table when the grace window ends; see section 7 for the
            window and for how backups are handled.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Right to restriction of processing (Art. 18)
            </span>
            : request an administrative suspension at the contact address in
            section 13.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Right to withdraw consent (Art. 7 (3))
            </span>
            : AI consent, where it is asked for (section 4.6), is withdrawable
            on the same surface that grants it, under{" "}
            <em className="not-italic">Settings &gt; AI</em>. Withdrawal takes
            effect immediately: the server checks for an active consent again
            right before anything is sent, so no further data leaves through the
            operator&apos;s shared credentials, and no document goes to an
            external provider. Withdrawing also deletes the AI-written insight
            texts it no longer covers. Coach conversations, Coach memory and
            document summaries stay until the user deletes them, which is the
            erasure path above.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Right to data portability (Art. 20)
            </span>
            : the JSON export under{" "}
            <em className="not-italic">Settings &gt; Data &amp; export</em> returns
            the full record set in a structured, machine-readable format.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Right to object to automated decision-making (Art. 22)
            </span>
            : the AI Coach does not make automated decisions in the Art. 22
            sense. It generates written suggestions for the user to read; no
            action is taken on the user&apos;s behalf without explicit
            confirmation.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Right to lodge a complaint
            </span>
            : with the data-protection authority of the user&apos;s habitual
            residence, or the one responsible for the operator of the instance.
            For this website, that includes the Federal Commissioner for Data
            Protection and Freedom of Information (BfDI) at the German federal
            level.
          </li>
        </ul>
      </Section>

      <Section
        id="medical-boundary"
        title="9. Medical-device boundary (EU MDR 2017/745, MDCG 2021-24)"
      >
        <p>
          HealthLog is{" "}
          <strong className="text-foreground">not a medical device</strong>{" "}
          within the meaning of EU Regulation 2017/745 (MDR). The application
          records and displays observations the user has entered; it does not
          diagnose, treat, prescribe, or monitor a specific medical condition.
          The same holds for the iOS and Android applications: they are not
          medical devices and do not diagnose, treat, cure, or prevent any
          medical condition.
        </p>
        <p>
          The AI Coach surface is constrained by explicit ground rules in its
          system prompt: it does not recommend GLP-1 doses, and it does not
          produce drug-level estimates. It does not issue clinical
          recommendations.
        </p>
        <p>
          For medical advice the user must consult a licensed clinician.
          HealthLog is intended to support that conversation by surfacing
          self-tracked data, not to replace it.
        </p>
      </Section>

      <Section
        id="apple-categories"
        title="10. Apple App Store privacy categories"
      >
        <p>
          The iOS application&apos;s Privacy Nutrition Labels in App Store
          Connect map to the following categories:
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <span className="text-foreground font-medium">
              Health &amp; Fitness
            </span>
            : linked to the user; used for app functionality.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Sensitive Info
            </span>{" "}
            (blood pressure, glucose, medications): linked to the user; used for
            app functionality.
          </li>
          <li>
            <span className="text-foreground font-medium">Contact Info</span>{" "}
            (email address): linked to the user; used for app functionality and
            account management.
          </li>
          <li>
            <span className="text-foreground font-medium">User Content</span>{" "}
            (notes attached to measurements, mood notes, Coach conversations,
            bug-report text): linked to the user; used for app functionality.
          </li>
          <li>
            <span className="text-foreground font-medium">Identifiers</span>{" "}
            (device identifier, user identifier): linked to the user; used for
            app functionality.
          </li>
          <li>
            <span className="text-foreground font-medium">Diagnostics</span>:
            not collected.
          </li>
          <li>
            <span className="text-foreground font-medium">Usage Data</span>:
            not collected.
          </li>
          <li>
            <span className="text-foreground font-medium">Location</span>: not
            collected, except for an optional workout GPS route the user
            attaches or sends from Apple Health, and the coarse home location of
            the optional environmental module.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Browsing History
            </span>
            : not collected.
          </li>
          <li>
            <span className="text-foreground font-medium">
              Search History
            </span>
            : not collected.
          </li>
          <li>
            <span className="text-foreground font-medium">Other Data</span>:
            not collected.
          </li>
        </ul>
      </Section>

      <Section id="children" title="11. Children">
        <p>
          HealthLog is not directed at children under the age of 16. The
          application should not be used by anyone under 16 without verifiable
          parental supervision. The operator does not knowingly collect personal
          data from children under 16; if such data is discovered, it will be
          deleted on detection. A guardian may keep a record for a child as
          described in section 2, in which case the guardian is responsible for
          what is entered.
        </p>
      </Section>

      <Section id="changes" title="12. Changes to this policy">
        <p>
          This document is version-stamped at the top. Material changes are
          summarised in the in-app release notes and on the public changelog.
          The published policy version is bound to the application release
          version that introduced it.
        </p>
      </Section>

      <Section id="contact" title="13. Contact">
        <p>
          Requests about data held in a HealthLog instance go to the operator of
          that instance, who controls it. The maintainer has no access to
          instances run by other people.
        </p>
        <p>
          For privacy questions about this website, the software or the iOS and
          Android applications, write to{" "}
          <a
            href="mailto:support@healthlog.dev?subject=GDPR%20request"
            className="text-link"
          >
            support@healthlog.dev
          </a>
          . This mailbox reaches the maintainer directly and is the route to use
          for anything containing personal data.
        </p>
        <p>
          As an alternative, a request can be raised as a public issue at{" "}
          <ExternalLink href="https://github.com/MBombeck/HealthLog/issues">
            github.com/MBombeck/HealthLog/issues
          </ExternalLink>
          . GitHub, Inc. hosts the issue tracker under its own{" "}
          <ExternalLink href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            privacy statement
          </ExternalLink>
          . Do not include personal data in a public issue; a private channel
          for the actual exchange is provided in the first response.
        </p>
        <p>
          General support questions belong on the{" "}
          <Link
            href="/support"
            className="text-link"
          >
            support page
          </Link>
          . The postal address of the operator is on the{" "}
          <Link
            href="/imprint"
            className="text-link"
          >
            imprint
          </Link>
          .
        </p>
      </Section>
    </PrivacyShell>
  );
}
