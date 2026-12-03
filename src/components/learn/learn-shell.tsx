import Link from "next/link";
import type { ReactNode } from "react";

import { getMeta } from "@/content/learn/meta";
import {
  LOCALES,
  UI_EXTRA,
  learnArticlePath,
  learnHubPath,
  type Locale,
} from "@/content/learn/locales";
import { LanguageSwitcher } from "./language-switcher";
import { AnalyticsSettingsButton } from "@/components/analytics";

/**
 * Shared chrome for every /learn page (hub + articles), in every language.
 * `paths` maps each locale to the equivalent URL of the current page so the
 * language switcher keeps the reader on the same content.
 */
export function LearnShell({
  locale,
  paths,
  children,
}: {
  locale: Locale;
  paths: Record<Locale, string>;
  children: ReactNode;
}) {
  const { ui } = getMeta(locale);
  const extra = UI_EXTRA[locale];

  return (
    <div className="learn-shell bg-background text-foreground relative min-h-dvh overflow-x-clip">
      <a href="#main-content" className="skip-to-content">
        {extra.skipToContent}
      </a>

      <header
        className="bg-background/80 sticky top-0 z-50 border-b border-border backdrop-blur"
        role="banner"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 md:px-6">
          <Link
            href={learnHubPath(locale)}
            className="text-foreground font-display inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold tracking-tight transition-colors"
          >
            HealthLog <span className="text-muted-foreground font-normal">Learn</span>
          </Link>
          <nav className="flex items-center gap-4 md:gap-5" aria-label="Learn">
            <a
              href="https://docs.healthlog.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground hidden min-h-11 items-center text-sm transition-colors sm:inline-flex"
            >
              {ui.docs}
            </a>
            <LanguageSwitcher
              current={locale}
              paths={paths}
              label={ui.languageLabel}
            />
          </nav>
        </div>
      </header>

      {children}

      <footer className="border-t border-border">
        <div className="text-muted-foreground mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm md:flex-row md:items-center md:justify-between md:px-6">
          <p>{ui.footerDisclaimer}</p>
          <div className="flex gap-5">
            <Link href="/" className="hover:text-foreground transition-colors">
              {ui.home}
            </Link>
            <Link
              href={learnHubPath(locale)}
              className="hover:text-foreground transition-colors"
            >
              {ui.allGuides}
            </Link>
            <AnalyticsSettingsButton className="hover:text-foreground cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>
    </div>
  );
}

/** All-locale path map for the hub, used by the switcher on hub pages. */
export function hubPaths(): Record<Locale, string> {
  return Object.fromEntries(
    LOCALES.map((l) => [l, learnHubPath(l)]),
  ) as Record<Locale, string>;
}

/** All-locale path map for one article, used by the switcher on article pages. */
export function articlePaths(slug: string): Record<Locale, string> {
  return Object.fromEntries(
    LOCALES.map((l) => [l, learnArticlePath(l, slug)]),
  ) as Record<Locale, string>;
}
