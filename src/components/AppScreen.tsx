import screens from "@/content/app-screens.json";

export type AppScreenName = keyof typeof screens;

type Variant = { w: number; src: string };

const srcSet = (list: Variant[]) =>
  list.map((v) => `${v.src} ${v.w}w`).join(", ");

/**
 * One app capture in the active colour scheme. Both captures are in the
 * markup and CSS displays the one that matches the scheme (the system's, or
 * the header switch's), so a manual switch swaps the picture too, which a
 * <picture> media query cannot do. The hidden one is display: none and lazy,
 * so it is never fetched. Both have the same dimensions: no shift on a switch.
 * Below the film, so they never compete with it: lazy and low priority.
 * AVIF first, WebP as the fallback. Files and dimensions come from
 * src/content/app-screens.json, which scripts/optimize-screens.mjs writes.
 */
export function AppScreen({
  name,
  alt,
  sizes,
  className,
}: {
  name: AppScreenName;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const s = screens[name];
  return (
    <>
      {(["light", "dark"] as const).map((scheme) => {
        const v = s[scheme];
        return (
          <span key={scheme} className={`theme-${scheme}-only`}>
            <picture>
              <source type="image/avif" srcSet={srcSet(v.avif)} sizes={sizes} />
              <source type="image/webp" srcSet={srcSet(v.webp)} sizes={sizes} />
              <img
                src={v.webp[Math.min(1, v.webp.length - 1)].src}
                alt={alt}
                width={s.width}
                height={s.height}
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                className={className}
              />
            </picture>
          </span>
        );
      })}
    </>
  );
}
