// Builds the hero picture: one capture in both themes, split on the diagonal,
// dark in the top-left half and light in the bottom-right.
//
//   node scripts/theme-split.mjs <desktop-dark.png> <desktop-light.png> <phone-dark.png> <phone-light.png>
//
// Writes AVIF and WebP at the widths ThemeSplitShot.tsx lists, under
// public/screenshots/theme/, named with a hash of the composed picture, and
// prints the names to put into the component. Files of the previous hero are
// removed. Run by hand after a recapture; the build does not run it.
import { createHash } from "node:crypto";
import { mkdir, readdir, rm } from "node:fs/promises";
import sharp from "sharp";

const [desktopDark, desktopLight, phoneDark, phoneLight] = process.argv.slice(2);
if (!phoneLight) {
  console.error("usage: node scripts/theme-split.mjs <desktop-dark> <desktop-light> <phone-dark> <phone-light>");
  process.exit(1);
}
const OUT = new URL("../public/screenshots/theme/", import.meta.url).pathname;
await mkdir(OUT, { recursive: true });
for (const f of await readdir(OUT)) await rm(OUT + f);

async function split(dark, light, width, height) {
  const fit = (file) => sharp(file).resize(width, height, { kernel: "lanczos3" });
  // The dark capture, kept only above the diagonal from bottom-left to top-right.
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><polygon points="0,0 ${width},0 0,${height}" fill="#fff"/></svg>`,
  );
  const top = await fit(dark)
    .ensureAlpha()
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
  return fit(light).composite([{ input: top }]).png().toBuffer();
}

for (const [name, dark, light, width, height, widths] of [
  ["desktop", desktopDark, desktopLight, 2400, 1500, [1200, 2400]],
  ["phone", phoneDark, phoneLight, 1170, 2532, [585, 780, 1170]],
]) {
  const png = await split(dark, light, width, height);
  const hash = createHash("sha256").update(png).digest("hex").slice(0, 8);
  for (const w of widths) {
    const base = `theme-split-${name}-${w}.${hash}`;
    const img = () => sharp(png).resize(w, null, { kernel: "lanczos3" });
    await img().avif({ quality: 60, effort: 6 }).toFile(`${OUT}${base}.avif`);
    await img().webp({ quality: 82, effort: 6 }).toFile(`${OUT}${base}.webp`);
    console.log(`/screenshots/theme/${base}.webp`);
  }
}
