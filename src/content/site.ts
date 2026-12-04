import { SITE_ORIGIN } from "@/content/learn/locales";

/** The HealthLog server release the site describes. Bumped with each release. */
export const RELEASE_VERSION = "1.50.0";

/**
 * Social cards. PNG files are served as immutable for a year, so a redrawn
 * card gets a new file name instead of new bytes under the old one.
 */
export const OG_IMAGE = {
  url: `${SITE_ORIGIN}/og-healthlog.png`,
  width: 1200,
  height: 630,
  alt: "HealthLog: your health record on your own server",
};

export const OG_IMAGE_LEARN = {
  url: `${SITE_ORIGIN}/og-healthlog-learn.png`,
  width: 1200,
  height: 630,
  alt: "HealthLog guides: understand the numbers your devices record",
};

/**
 * WebPage and BreadcrumbList for a page below the home page. The site and its
 * publisher are declared once in the root layout and referenced by id here.
 */
export function pageJsonLd({
  path,
  name,
  description,
  crumb,
  lang = "en",
}: {
  path: string;
  name: string;
  description: string;
  crumb: string;
  lang?: string;
}) {
  const url = `${SITE_ORIGIN}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "HealthLog", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: crumb, item: url },
        ],
      },
    ],
  };
}
