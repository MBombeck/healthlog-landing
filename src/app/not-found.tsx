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
    <main className="bg-background text-foreground relative flex min-h-dvh flex-col items-center justify-center overflow-x-clip px-4 py-20 text-center">

      <div className="relative z-10 mx-auto max-w-lg">
        <p className="font-display text-muted-foreground text-7xl font-extrabold tracking-[-0.04em] sm:text-8xl">
          404
        </p>
        <h1 className="font-display text-foreground mt-6 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
          Page not found
        </h1>
        <p className="text-muted-foreground mx-auto mt-4 max-w-md text-base leading-relaxed">
          This page has moved or never existed.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/" className="cta-button group">
            <span>Back home</span>
          </Link>
          <Link href="/learn" className="cta-secondary group">
            <span>Browse the guides</span>
          </Link>
          <a
            href="https://docs.healthlog.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-secondary group"
          >
            <span>Read the docs</span>
          </a>
        </div>
      </div>
    </main>
  );
}
