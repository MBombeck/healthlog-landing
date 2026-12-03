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
 * Branded 404 for the marketing site. Self-contained server component that
 * reuses the dark Dracula chrome (noise overlay + aurora) defined in
 * globals.css, so a missing URL never drops the visitor onto an unstyled page.
 */
export default function NotFound() {
  return (
    <main className="bg-void text-text-primary relative flex min-h-dvh flex-col items-center justify-center overflow-x-clip px-4 py-20 text-center">
      <div className="noise-overlay" />
      <div className="aurora" aria-hidden="true" />
      <div className="aurora-pink" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-lg">
        <p
          className="font-display font-extrabold text-7xl sm:text-8xl tracking-[-0.04em] bg-clip-text text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #bd93f9 0%, #8be9fd 50%, #ff79c6 100%)",
            WebkitTextFillColor: "transparent",
          }}
        >
          404
        </p>
        <h1 className="font-display text-text-primary mt-6 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
          Page not found
        </h1>
        <p className="text-text-secondary mx-auto mt-4 max-w-md text-base leading-relaxed">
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
