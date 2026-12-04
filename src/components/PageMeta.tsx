/** A jump past the top bar for keyboard and screen-reader users. */
export function SkipLink({ label = "Skip to content" }: { label?: string }) {
  return (
    <a href="#main-content" className="skip-to-content">
      {label}
    </a>
  );
}

/** One structured-data block. The data is built from constants, never input. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
