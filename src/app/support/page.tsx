import type { Metadata } from "next";
import Link from "next/link";

import { SITE_ORIGIN } from "@/content/learn/locales";
import { SubFooter } from "@/components/SubFooter";
import { OG_IMAGE, pageJsonLd } from "@/content/site";
import { JsonLd, SkipLink } from "@/components/PageMeta";

/**
 * Public support landing.
 *
 * Apple App Store Connect requires a publicly reachable Support URL before
 * iOS submission. `https://healthlog.dev/support` is the stable URL
 * registered with ASC.
 *
 * Short and action-oriented: the docs for installing, GitHub Issues for
 * bugs, GitHub Discussions for questions, and the project mailbox
 * (support@healthlog.dev, also named on /privacy and /imprint) for what
 * cannot be public.
 */

const LAST_UPDATED = "2026-12-03";
const SUPPORT_EMAIL = "support@healthlog.dev";

const TITLE = "Support: install, configure and get help";
const DESCRIPTION =
  "How to install and configure HealthLog, the self-hosted health record, where to ask questions and how to report a problem.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://healthlog.dev/support" },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_ORIGIN}/support`,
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

interface ResourceCardProps {
  title: string;
  body: string;
  href: string;
  cta: string;
}

/** A card is a title, one sentence and one link that says where it leads. */
function ResourceCard({ title, body, href, cta }: ResourceCardProps) {
  return (
    <article className="surface-card flex flex-col p-4 md:p-6">
      <h3 className="font-display text-foreground flex min-h-10 items-center text-lg font-semibold">
        {title}
      </h3>
      <p className="text-foreground mt-2 mb-4 text-sm leading-relaxed">{body}</p>
      <p className="mt-auto">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link text-sm font-medium"
        >
          {cta}
        </a>
      </p>
    </article>
  );
}

const H2 = "font-display text-foreground mb-4 text-2xl font-bold tracking-tight";

export default function SupportPage() {
  return (
    <div className="bg-background text-foreground relative min-h-dvh overflow-x-clip">
      <JsonLd
        data={pageJsonLd({
          path: "/support",
          name: TITLE,
          description: DESCRIPTION,
          crumb: "Support",
        })}
      />
      <SkipLink />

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
            Privacy
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        className="relative z-10 mx-auto max-w-3xl space-y-10 px-4 py-16 md:px-6 md:py-24"
      >
        <div>
          <p className="section-label mb-3">Support</p>
          <h1 className="font-display text-foreground text-4xl font-bold tracking-tight md:text-5xl">
            Get help with HealthLog
          </h1>
          <p className="text-foreground mt-6 text-lg leading-relaxed">
            HealthLog is a source-available side project without a paid support
            plan. Replies usually take a few days, and security reports come
            first.
          </p>
        </div>

        <section aria-labelledby="resources-heading">
          <h2 id="resources-heading" className={H2}>
            Where to go
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ResourceCard
              title="How do I install HealthLog?"
              body="Docker Compose, the environment file and the encryption keys, step by step."
              href="https://docs.healthlog.dev/getting-started/self-host-in-10-minutes/"
              cta="Self-host in 10 minutes"
            />
            <ResourceCard
              title="Where do I report a bug?"
              body="Include the version from the in-app About page, the steps to reproduce, and any browser-console or server-log output."
              href="https://github.com/MBombeck/HealthLog/issues"
              cta="GitHub Issues"
            />
            <ResourceCard
              title="How do I get help with self-hosting?"
              body="Self-hosting questions, integration tips and longer discussions have their own place."
              href="https://github.com/MBombeck/HealthLog/discussions"
              cta="GitHub Discussions"
            />
            <ResourceCard
              title="Want to read the code first?"
              body="HealthLog is source available under the PolyForm Noncommercial License 1.0.0."
              href="https://github.com/MBombeck/HealthLog"
              cta="Repository on GitHub"
            />
          </div>
        </section>

        <section aria-labelledby="contact-heading">
          <h2 id="contact-heading" className={H2}>
            Direct contact
          </h2>
          <p className="text-foreground text-base leading-relaxed">
            For what cannot be discussed in public (security disclosures, GDPR
            data-subject requests or App Store review correspondence), write to{" "}
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=HealthLog%20support`}
              className="text-link"
            >
              {SUPPORT_EMAIL}
            </a>
            . Bug reports and feature requests go through GitHub, so others
            find the answers.
          </p>
        </section>

        <section aria-labelledby="status-heading">
          <h2 id="status-heading" className={H2}>
            Releases
          </h2>
          <p className="text-foreground mb-4 text-base leading-relaxed">
            A feature release ships on the first Saturday of each month, fixes
            on the other Saturdays when there is something to fix. A fix for a
            security problem, lost data or an install that does not start ships
            as soon as it is ready. The in-app About page shows the version
            your own instance runs.
          </p>
          <a
            href="https://github.com/MBombeck/HealthLog/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-sm font-medium"
          >
            Releases on GitHub
          </a>
        </section>

        <SubFooter
          links={[
            { href: "/", label: "Home" },
            { href: "/privacy", label: "Privacy policy" },
          ]}
          note={`Last updated ${LAST_UPDATED}.`}
        />
      </main>
    </div>
  );
}
