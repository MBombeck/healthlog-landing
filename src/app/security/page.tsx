import type { Metadata } from "next";
import Link from "next/link";

import { SITE_ORIGIN } from "@/content/learn/locales";
import { SubFooter } from "@/components/SubFooter";
import { OG_IMAGE, pageJsonLd } from "@/content/site";
import { JsonLd, SkipLink } from "@/components/PageMeta";

/**
 * Marketing security & privacy page.
 *
 * The facts per topic, each with the one docs page that holds the reasons.
 * Server component.
 */

const TITLE = "Security and privacy: your data, your server";
const DESCRIPTION =
  "How HealthLog protects health data: AES-256-GCM at rest, passkeys and two-factor sign-in, hashed API tokens, no telemetry, all on your own server.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_ORIGIN}/security` },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_ORIGIN}/security`,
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

const DOCS = "https://docs.healthlog.dev";

/** One topic: a heading, the facts, and the one docs page with the reasons. */
function SecuritySection({
  id,
  title,
  docs,
  children,
}: {
  id: string;
  title: string;
  docs?: { label: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-display text-foreground mb-4 text-2xl font-bold tracking-tight md:text-3xl">
        {title}
      </h2>
      <div className="text-foreground space-y-4 text-base leading-relaxed">
        {children}
      </div>
      {docs && (
        <p className="mt-4">
          <a
            href={docs.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-sm font-medium"
          >
            {docs.label}
          </a>
        </p>
      )}
    </section>
  );
}

function Diagram({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure>
      <div className="surface-card overflow-hidden p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="h-auto w-full" />
      </div>
      <figcaption className="text-muted-foreground mt-3 text-sm">
        {caption}
      </figcaption>
    </figure>
  );
}

const TOC = [
  { id: "self-hosting", label: "Self-hosted by design" },
  { id: "encryption", label: "Encryption at rest" },
  { id: "auth", label: "Passkeys and passwords" },
  { id: "sessions", label: "Sessions and API tokens" },
  { id: "sharing", label: "Shared access" },
  { id: "connector", label: "AI assistant connector" },
  { id: "documents", label: "Document vault" },
  { id: "dedup", label: "Source priority" },
  { id: "telemetry", label: "No usage telemetry" },
  { id: "license", label: "Source available" },
];

export default function SecurityPage() {
  return (
    <div className="bg-background text-foreground relative min-h-dvh overflow-x-clip">
      <JsonLd
        data={pageJsonLd({
          path: "/security",
          name: TITLE,
          description: DESCRIPTION,
          crumb: "Security and privacy",
        })}
      />
      <SkipLink />

      {/* Top bar */}
      <header
        className="bg-background/80 sticky top-0 z-10 border-b border-border backdrop-blur"
        role="banner"
      >
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-2 md:px-6">
          <Link
            href="/"
            className="text-foreground font-display inline-flex min-h-11 items-center text-sm font-semibold tracking-tight transition-colors"
          >
            HealthLog
          </Link>
          <Link
            href="/privacy"
            className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center text-sm transition-colors"
          >
            Privacy policy
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        className="relative z-10 mx-auto max-w-3xl space-y-16 px-4 py-16 md:px-6 md:py-24"
      >
        {/* Intro */}
        <div>
          <p className="section-label mb-3">Security and privacy</p>
          <h1 className="font-display text-foreground text-4xl font-bold tracking-tight md:text-5xl">
            Your data, your server
          </h1>
          <p className="text-foreground mt-6 text-lg leading-relaxed">
            HealthLog keeps health data on a server you control, encrypts its
            sensitive text at rest and has no central cloud to leak from.
          </p>
          <nav aria-label="Security contents" className="mt-6 flex flex-wrap gap-2">
            {TOC.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="chip">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <SecuritySection
          id="self-hosting"
          title="No cloud in the middle"
          docs={{
            label: "Privacy architecture",
            href: `${DOCS}/explanation/privacy-architecture/`,
          }}
        >
          <p>
            HealthLog runs on your own infrastructure: one Docker setup backed
            by PostgreSQL, with no central HealthLog cloud and no shared
            database. Health data leaves your server only when you turn on a
            sync provider, an AI provider or a notification channel.
          </p>
          <p>
            Out of the box the server makes three requests that carry no health
            data: a Have I Been Pwned range query when a password is set, a
            check of the GitHub releases API for a newer version, and a
            location lookup for sign-in addresses the optional GeoLite2
            databases cannot place. Each has an off-switch:{" "}
            <code>PASSWORD_BREACH_CHECK_DISABLED</code>,{" "}
            <code>UPDATE_CHECK_DISABLED</code> and{" "}
            <code>IP_GEO_LOOKUP_DISABLED</code>.
          </p>
          <Diagram
            src="/diagrams/03-self-hosting-topology.svg?v=2"
            alt="Diagram of a self-hosting topology: the HealthLog app and PostgreSQL running on the operator's own server, with optional outbound integrations"
            caption="App and database on infrastructure you control, integrations opt-in."
          />
        </SecuritySection>

        <SecuritySection
          id="encryption"
          title="AES-256-GCM with versioned keys"
          docs={{
            label: "Encryption at rest",
            href: `${DOCS}/explanation/encryption-at-rest/`,
          }}
        >
          <p>
            Notes and other free text, documents with their extracted text,
            questionnaire answers, AI-written text, Coach conversations and
            every OAuth token and provider key are encrypted per column with
            AES-256-GCM, under a key kept apart from the database. API tokens
            are stored only as keyed hashes.
          </p>
          <p>
            Measurement and lab values, medication names, mood scores and
            allergy and condition names are stored unencrypted so they can be
            queried and charted. Protect the database volume and its backups
            like the host itself.
          </p>
          <p>
            Keys are versioned and rotate online. A missing or malformed key
            fails closed instead of falling back to plaintext.
          </p>
          <Diagram
            src="/diagrams/05-security-model.svg?v=2"
            alt="Diagram of the HealthLog security model: encrypted columns, key versioning, authentication, sessions, and hashed tokens"
            caption="What is encrypted, what is hashed, and how sign-in fits together."
          />
        </SecuritySection>

        <SecuritySection
          id="auth"
          title="Phishing-resistant sign-in first"
          docs={{
            label: "Sign-in and security",
            href: `${DOCS}/guides/sign-in-and-security/`,
          }}
        >
          <p>
            Passkeys (WebAuthn) are the primary sign-in, with Face ID or Touch
            ID on iOS. A password is hashed with Argon2id, checked for strength
            and never logged.
          </p>
          <p>
            A second factor comes from a TOTP authenticator app or a WebAuthn
            security key. Sensitive actions, changing your password among
            them, ask for it afresh.
          </p>
        </SecuritySection>

        <SecuritySection
          id="sessions"
          title="Server-side sessions, hashed tokens"
          docs={{ label: "API overview", href: `${DOCS}/reference/api-overview/` }}
        >
          <p>
            Sessions live server-side in PostgreSQL. The session cookie carries
            a random secret and only its keyed HMAC-SHA-256 hash is stored. API
            tokens are held the same way, so a database read alone never yields
            a usable credential.
          </p>
          <p>
            Each device gets its own refresh token with one-time-use rotation,
            and a reused token revokes that device&apos;s token family. An API
            token reaches only what its scope names, and every refusal is
            audited.
          </p>
        </SecuritySection>

        <SecuritySection
          id="sharing"
          title="A grant between two accounts, refused by default"
          docs={{
            label: "What a shared record is",
            href: `${DOCS}/explanation/record-sharing/`,
          }}
        >
          <p>
            One account can give another account on the same instance access to
            its record. It is a grant, never a shared login: both people keep
            their own password and second factor, and the server reads the
            grant on every request, so a revocation lands on the very next one.
          </p>
          <p>
            A grant names a level (read, read and add, or manage) and the
            sections of the record it opens. Credentials, connected services,
            exports and the sharing controls stay with the owner at every
            level. Every refusal a delegate can earn looks the same, and the
            reason goes to the owner&apos;s activity view.
          </p>
          <p>
            Ending access stamps the grant instead of deleting it, so who had
            access and when stays answerable. A record for somebody with no
            login of their own follows the same rules, and its last guardian
            cannot be removed.
          </p>
        </SecuritySection>

        <SecuritySection
          id="connector"
          title="Off by default, scoped by design"
          docs={{
            label: "How the MCP surface is secured",
            href: `${DOCS}/explanation/mcp-security/`,
          }}
        >
          <p>
            The optional Model Context Protocol server lets an MCP-compatible
            assistant read your record and, with a write-scoped token, log a
            confirmed entry. It is off until you enable the module.
          </p>
          <p>
            You mint the connector token yourself, read-only or read-and-write,
            over OAuth 2.1 with PKCE. The token is bound to the connector
            alone: it can never write or delete over the REST API and never
            reaches the admin surface. Writes are append-only and audited.
          </p>
        </SecuritySection>

        <SecuritySection
          id="documents"
          title="Encrypted, indexed blind, shared on a leash"
          docs={{ label: "The document vault", href: `${DOCS}/guides/document-vault/` }}
        >
          <p>
            The optional document vault keeps letters, reports and scans
            encrypted at rest. A document goes to an AI provider only for a
            read you consented to, and a local reader keeps it on your server.
          </p>
          <p>
            Search runs over an encrypted blind index that stores fingerprints
            of the words, never readable text. A share link is time-boxed and
            revocable, and photos lose their camera metadata, location
            included, before a copy leaves your server.
          </p>
          <p>
            A chat about a document treats it as untrusted input: it is fenced
            off from the rest of your record and given no tools, so a prompt
            hidden in a letter cannot reach your data.
          </p>
        </SecuritySection>

        <SecuritySection
          id="dedup"
          title="One canonical reading per day"
          docs={{
            label: "Why source priority works the way it does",
            href: `${DOCS}/explanation/source-priority/`,
          }}
        >
          <p>
            When several sources report the same metric on the same day, a
            source-priority resolver picks one reading instead of stacking
            three, so a merged history is not double-counted.
          </p>
          <Diagram
            src="/diagrams/04-source-priority.svg?v=2"
            alt="Diagram of source-priority dedup: multiple sources reporting the same day resolve to a single canonical reading"
            caption="Several sources, one day, one canonical reading."
          />
        </SecuritySection>

        <SecuritySection id="telemetry" title="Nothing watching over your shoulder">
          <p>
            HealthLog ships no usage telemetry, no analytics SDK and no
            third-party trackers. Page statistics and error reports exist only
            if the operator connects their own Umami or GlitchTip installation.
          </p>
        </SecuritySection>

        <SecuritySection id="license" title="Auditable, line by line">
          <p>
            Every line of HealthLog is published under the{" "}
            <a
              href="https://polyformproject.org/licenses/noncommercial/1.0.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              PolyForm Noncommercial License 1.0.0
            </a>
            , so you can check the claims on this page against the code.
          </p>
        </SecuritySection>

        {/* CTAs */}
        <section aria-labelledby="deeper-heading">
          <h2
            id="deeper-heading"
            className="font-display text-foreground mb-6 text-2xl font-bold tracking-tight md:text-3xl"
          >
            Go deeper
          </h2>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://docs.healthlog.dev/security/overview/"
              className="cta-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              Security docs
            </a>
            <Link href="/privacy" className="cta-secondary">
              Privacy policy
            </Link>
            <a
              href="https://github.com/MBombeck/HealthLog"
              className="cta-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Source on GitHub
            </a>
          </div>
        </section>

        <SubFooter
          links={[
            { href: "/", label: "Home" },
            { href: "/features", label: "Features" },
          ]}
        />
      </main>
    </div>
  );
}
