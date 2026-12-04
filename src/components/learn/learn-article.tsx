import Link from "next/link";
import { notFound } from "next/navigation";

import {
  articleDates,
  getArticle,
  relatedArticles,
} from "@/content/learn";
import { LEARN_CONTENT } from "@/content/learn/content-map";
import { getFaq } from "@/content/learn/faq";
import { getMeta } from "@/content/learn/meta";
import {
  SITE_ORIGIN,
  UI_EXTRA,
  learnArticlePath,
  learnHubPath,
  type Locale,
} from "@/content/learn/locales";
import { DemoLink } from "./demo-link";
import { FootnotesEnhancer } from "./footnotes-enhancer";
import { LearnImage } from "./learn-image";
import { LearnRelatedCarousel } from "./learn-related-carousel";
import { LearnShare } from "./learn-share";
import { LearnToc } from "./learn-toc";

export async function LearnArticle({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const article = getArticle(slug);
  const loader = LEARN_CONTENT[locale]?.[slug];
  if (!article || !loader) notFound();

  const meta = getMeta(locale);
  const am = meta.articles[slug];
  const { default: Content } = await loader();
  const related = relatedArticles(slug, 6);
  const extra = UI_EXTRA[locale];
  const dates = articleDates(article);
  const faq = getFaq(locale, slug);

  // Serializable data only — the carousel is a client component, so no functions
  // cross the boundary.
  const relatedCards = related.map((r) => ({
    slug: r.slug,
    href: learnArticlePath(locale, r.slug),
    title: meta.articles[r.slug]?.title ?? r.slug,
    categoryLabel: meta.categories[r.category],
  }));

  const url = `${SITE_ORIGIN}${learnArticlePath(locale, slug)}`;
  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: am?.title ?? slug,
      description: am?.description,
      url,
      inLanguage: locale,
      isAccessibleForFree: true,
      image: `${SITE_ORIGIN}/learn-img/${slug}.jpg`,
      datePublished: dates.published,
      dateModified: dates.updated,
      author: { "@type": "Organization", name: "HealthLog", url: SITE_ORIGIN },
      publisher: { "@type": "Organization", name: "HealthLog", url: SITE_ORIGIN },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      articleSection: meta.categories[article.category],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "HealthLog", item: SITE_ORIGIN },
        { "@type": "ListItem", position: 2, name: meta.ui.hubKicker, item: `${SITE_ORIGIN}${learnHubPath(locale)}` },
        { "@type": "ListItem", position: 3, name: am?.title ?? slug, item: url },
      ],
    },
  ];

  if (faq.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return (
    <main
      id="main-content"
      className="relative z-10 mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-10">
        <div className="max-w-[46rem]">
        <Link
          href={learnHubPath(locale)}
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
          {meta.ui.allGuides}
        </Link>

        {/* Dark in both schemes: the illustration is drawn on black. */}
        <div className="learn-head on-dark mt-6">
        <header className="space-y-4">
          <p className="section-label flex flex-wrap gap-x-4">
            <span>{meta.categories[article.category]}</span>
            <span>{meta.ui.minRead(article.readingTimeMin)}</span>
          </p>
          <h1 className="font-display text-foreground text-3xl font-bold tracking-tight md:text-4xl">
            {am?.title ?? slug}
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">{am?.dek}</p>
          {article.tags.length > 0 && (
            <ul className="flex flex-wrap gap-2 pt-1" aria-label="Topics">
              {article.tags.map((tag) => (
                <li
                  key={tag}
                  className="chip"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </header>

        {/* Shared illustration (same image across all languages). Decorative — the
            headline beside it already states the topic, so alt is empty. */}
        <LearnImage
          base={`/learn-img/${slug}`}
          alt=""
          eager
          className="mt-8 w-full rounded-xl border border-border"
        />
        </div>

        <LearnToc label={extra.onThisPage} variant="inline" />

        <article className="prose-learn mt-10">
          <Content />
        </article>
        <FootnotesEnhancer label={extra.footnotes} />

        {faq.length > 0 && (
          <section className="mt-10" aria-labelledby="faq-heading">
            <h2
              id="faq-heading"
              className="font-display text-foreground mb-4 text-2xl font-bold tracking-tight"
            >
              {extra.faqTitle}
            </h2>
            <div className="faq-list">
              {faq.map((f, i) => (
                <details key={i} className="learn-faq">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        <LearnShare
          url={url}
          title={am?.title ?? slug}
          shareLabel={extra.share}
          copiedLabel={extra.linkCopied}
        />

        {/* Quiet product CTA — connects the reader back to HealthLog. */}
        <aside className="surface-card mt-10 flex flex-col gap-3 p-4 md:p-6">
          <h2 className="font-display text-foreground text-lg font-semibold">
            {extra.ctaTitle}
          </h2>
          <p className="text-foreground text-sm leading-relaxed">
            {extra.ctaBody}
          </p>
          <div className="mt-1 flex flex-wrap gap-4">
            <DemoLink
              locale={locale}
              className="text-link cursor-pointer text-sm font-medium"
            >
              {extra.ctaDemo}
            </DemoLink>
            <a
              href="https://github.com/MBombeck/HealthLog"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-sm font-medium"
            >
              {extra.ctaSelfHost}
            </a>
          </div>
        </aside>

        {article.knowledgeSlug && (
          <aside className="surface-card mt-4 flex flex-col gap-3 p-4 md:p-6">
            <h2 className="font-display text-foreground text-lg font-semibold">
              {meta.ui.goDeeperLabel}
            </h2>
            <p className="text-foreground text-sm leading-relaxed">
              {meta.ui.goDeeperBody(am?.title ?? slug)}
            </p>
            <a
              href={`https://docs.healthlog.dev/knowledge/${article.knowledgeSlug}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link w-fit text-sm font-medium"
            >
              {meta.ui.goDeeperCta}
            </a>
          </aside>
        )}

        {relatedCards.length > 0 && (
          <LearnRelatedCarousel
            cards={relatedCards}
            heading={extra.continueReading}
          />
        )}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <LearnToc label={extra.onThisPage} variant="rail" />
          </div>
        </aside>
      </div>
    </main>
  );
}
