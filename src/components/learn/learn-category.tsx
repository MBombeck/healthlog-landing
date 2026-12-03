import Link from "next/link";

import {
  LEARN_ARTICLES,
  type CategoryKey,
} from "@/content/learn";
import { getMeta } from "@/content/learn/meta";
import {
  SITE_ORIGIN,
  learnArticlePath,
  learnHubPath,
  type Locale,
} from "@/content/learn/locales";
import { LearnImage } from "./learn-image";

/** A single-category topic hub (crawlable, internally linked). */
export function LearnCategory({
  locale,
  category,
}: {
  locale: Locale;
  category: CategoryKey;
}) {
  const meta = getMeta(locale);
  const articles = LEARN_ARTICLES.filter((a) => a.category === category);
  const label = meta.categories[category];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${label}: ${meta.ui.hubTitle}`,
    inLanguage: locale,
    url: `${SITE_ORIGIN}${learnHubPath(locale)}/topic/${category}`,
    hasPart: articles.map((a) => ({
      "@type": "Article",
      headline: meta.articles[a.slug]?.title ?? a.slug,
      url: `${SITE_ORIGIN}${learnArticlePath(locale, a.slug)}`,
    })),
  };

  return (
    <main
      id="main-content"
      className="relative z-10 mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link
        href={learnHubPath(locale)}
        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {meta.ui.allGuides}
      </Link>

      <h1 className="font-display text-foreground mt-6 text-3xl font-bold tracking-tight md:text-4xl">
        {label}
      </h1>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => {
          const am = meta.articles[a.slug];
          return (
            <Link
              key={a.slug}
              href={learnArticlePath(locale, a.slug)}
              className="surface-card group flex flex-col gap-3 p-4 transition-colors hover:border-border-strong"
            >
              <LearnImage base={`/learn-img/${a.slug}`} alt="" thumb className="learn-card-thumb" />
              <h2 className="font-display text-foreground mt-1 text-lg font-semibold group-hover:underline">
                {am?.title ?? a.slug}
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{am?.dek}</p>
              <span className="text-muted-foreground mt-auto pt-2 text-xs tabular-nums">
                {meta.ui.minRead(a.readingTimeMin)}
              </span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
