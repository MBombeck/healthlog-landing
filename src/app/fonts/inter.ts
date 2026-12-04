/**
 * Inter, the app's typeface, self-hosted. The build fetches nothing for it.
 *
 * The two files are the Latin and Latin Extended subsets of Inter 4.001, the
 * same bytes the app ships, under their licence (`./inter/OFL.txt`). Each is
 * one variable file that carries every weight the site sets (400 to 700).
 * The site speaks English, German, Spanish, French, Italian and Polish, and
 * the two subsets cover all six.
 *
 * `next/font/local` emits one `unicode-range` per call, hence one call per
 * subset, both declaring the family `Inter`. The ranges are the ones Google
 * serves for these files. Only the Latin file is preloaded: it draws every
 * English page, and a page in another language asks for the second file when
 * it meets the first character outside the range.
 *
 * The fallback face and the font stack are in `globals.css`. The loader would
 * derive its own Arial overrides; the app's are used instead, so both text
 * boxes match while the font loads and nothing shifts when it swaps in.
 *
 * Imported by the root layout for its stylesheet only.
 */
import localFont from "next/font/local";

// `next/font/local` is evaluated at build time from the literal arguments of
// each call. The bindings are never read: importing this module is what
// attaches the faces.
const _interLatinExt = localFont({
  src: "./inter/inter-latin-ext.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "font-family", value: "Inter" },
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

const _interLatin = localFont({
  src: "./inter/inter-latin.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  declarations: [
    { prop: "font-family", value: "Inter" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

void _interLatinExt;
void _interLatin;
