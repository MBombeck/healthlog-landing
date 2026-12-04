const DESKTOP = [
  { w: 1200, src: "/screenshots/theme/theme-split-desktop-1200.3701a9e6.webp" },
  { w: 2400, src: "/screenshots/theme/theme-split-desktop-2400.3701a9e6.webp" },
];
const PHONE = [
  { w: 585, src: "/screenshots/theme/theme-split-phone-585.61bcad28.webp" },
  // For phones around density 2, which would otherwise fetch the 1170 file.
  { w: 780, src: "/screenshots/theme/theme-split-phone-780.61bcad28.webp" },
  { w: 1170, src: "/screenshots/theme/theme-split-phone-1170.61bcad28.webp" },
];

const srcSet = (list: { w: number; src: string }[], type: "avif" | "webp") =>
  list
    .map((v) => `${type === "avif" ? v.src.replace(/\.webp$/, ".avif") : v.src} ${v.w}w`)
    .join(", ");

/**
 * The dashboard in both themes at once, split on the diagonal: dark in the
 * top-left half, light in the bottom-right. A phone gets the phone capture,
 * everything wider the desktop one. It is the page's largest paint, so AVIF
 * comes first and WebP is the fallback, each file at both names.
 */
export function ThemeSplitShot({ alt }: { alt: string }) {
  return (
    <picture>
      {(["avif", "webp"] as const).map((type) => (
        <source
          key={`phone-${type}`}
          media="(max-width: 639px)"
          type={`image/${type}`}
          srcSet={srcSet(PHONE, type)}
          sizes="100vw"
          width={1170}
          height={2532}
        />
      ))}
      {(["avif", "webp"] as const).map((type) => (
        <source
          key={`desktop-${type}`}
          type={`image/${type}`}
          srcSet={srcSet(DESKTOP, type)}
          sizes="(max-width: 1200px) 100vw, 1152px"
          width={2400}
          height={1500}
        />
      ))}
      <img
        src={DESKTOP[0].src}
        alt={alt}
        width={2400}
        height={1500}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="block h-auto w-full"
      />
    </picture>
  );
}
