import type { MetadataRoute } from "next";

import { CATEGORY_ORDER, LEARN_ARTICLES } from "@/content/learn";
import { LEARN_UPDATED } from "@/content/learn";
import lastmod from "@/content/lastmod.json";
import {
  LOCALES,
  SITE_ORIGIN,
  type Locale,
  hreflangMap,
  learnArticlePath,
  learnHubPath,
} from "@/content/learn/locales";
import {
  LAST_UPDATED as PRIVACY_UPDATED,
  PRIVACY_PATH_DE,
  PRIVACY_PATH_EN,
  privacyHreflang,
} from "@/content/privacy/meta";

// Static export: emit a build-time sitemap.xml. /learn entries derive from the
// article manifest × locales, so new guides and languages appear automatically.
export const dynamic = "force-static";

// The day each page's source last changed, written from git by
// scripts/gen-lastmod.mjs. A guide added since the last run falls back to the
// date in the manifest.
const pageDate = (path: keyof typeof lastmod.pages) => lastmod.pages[path];

function guideDate(locale: Locale, slug: string, fallback: string): string {
  const dates: Record<string, string> = lastmod.learn[locale];
  return dates[slug] ?? fallback;
}

const newest = (dates: string[]) =>
  dates.reduce((a, b) => (a > b ? a : b), LEARN_UPDATED);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_ORIGIN}/`, lastModified: pageDate("/"), changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_ORIGIN}/features`, lastModified: pageDate("/features"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_ORIGIN}/security`, lastModified: pageDate("/security"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_ORIGIN}${PRIVACY_PATH_EN}`, lastModified: PRIVACY_UPDATED, changeFrequency: "monthly", priority: 0.5, alternates: { languages: privacyHreflang() } },
    { url: `${SITE_ORIGIN}${PRIVACY_PATH_DE}`, lastModified: PRIVACY_UPDATED, changeFrequency: "monthly", priority: 0.4, alternates: { languages: privacyHreflang() } },
    { url: `${SITE_ORIGIN}/support`, lastModified: pageDate("/support"), changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_ORIGIN}/imprint`, lastModified: pageDate("/imprint"), changeFrequency: "yearly", priority: 0.3 },
  ];

  const guideDates = (locale: Locale, category?: string) =>
    LEARN_ARTICLES.filter((a) => !category || a.category === category).map((a) =>
      guideDate(locale, a.slug, a.updatedAt ?? LEARN_UPDATED),
    );

  const learnPages: MetadataRoute.Sitemap = LOCALES.flatMap((locale) => [
    {
      url: `${SITE_ORIGIN}${learnHubPath(locale)}`,
      lastModified: newest(guideDates(locale)),
      changeFrequency: "weekly" as const,
      priority: locale === "en" ? 0.8 : 0.7,
      alternates: { languages: hreflangMap((l) => learnHubPath(l)) },
    },
    ...LEARN_ARTICLES.map((a) => ({
      url: `${SITE_ORIGIN}${learnArticlePath(locale, a.slug)}`,
      lastModified: guideDate(locale, a.slug, a.updatedAt ?? LEARN_UPDATED),
      changeFrequency: "monthly" as const,
      priority: locale === "en" ? 0.7 : 0.6,
      alternates: { languages: hreflangMap((l) => learnArticlePath(l, a.slug)) },
    })),
  ]);

  const topicPages: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    CATEGORY_ORDER.map((category) => ({
      url: `${SITE_ORIGIN}${learnHubPath(locale)}/topic/${category}`,
      lastModified: newest(guideDates(locale, category)),
      changeFrequency: "monthly" as const,
      priority: locale === "en" ? 0.6 : 0.5,
      alternates: {
        languages: hreflangMap((l) => `${learnHubPath(l)}/topic/${category}`),
      },
    })),
  );

  return [...staticPages, ...learnPages, ...topicPages];
}
