import type { Metadata } from "next";
import Link from "next/link";

// A missing page is not the home page: no canonical pointing there, and one
// robots answer instead of the layout's "index" beside the built-in "noindex".
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: {},
};

/**
 * The 404 for the marketing site, drawn with the same tokens as every other
 * page, so a missing URL never drops the visitor onto an unstyled one.
 */
export default function NotFound() {
  return (
    <main className="bg-background text-foreground flex min-h-dvh flex-col justify-center overflow-x-clip px-4 py-16 md:px-6">
      <div className="mx-auto w-full max-w-3xl">
        <p className="section-label mb-3">404</p>
        <h1 className="font-display text-foreground text-4xl font-bold tracking-tight md:text-5xl">
          Page not found
        </h1>
        <p className="text-foreground mt-6 text-lg leading-relaxed">
          This page has moved or never existed.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="cta-button">
            Home
          </Link>
          <Link href="/learn" className="cta-secondary">
            Guides
          </Link>
          <a
            href="https://docs.healthlog.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-secondary"
          >
            Docs
          </a>
        </div>
      </div>
    </main>
  );
}
