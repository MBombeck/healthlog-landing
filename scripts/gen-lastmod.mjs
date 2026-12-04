// Writes src/content/lastmod.json: the day each page's source last changed,
// read from git, for the sitemap's <lastmod>. A file with uncommitted changes
// counts as changed today, so the script can run before the commit that
// carries the change.
//
//   node scripts/gen-lastmod.mjs
//
// Run by hand before a release; the build does not run it (the Docker build
// has no git history).
import { execFileSync } from "node:child_process";
import { readdirSync, writeFileSync } from "node:fs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const today = new Date().toISOString().slice(0, 10);

function lastChange(...paths) {
  if (git("status", "--porcelain", "--", ...paths)) return today;
  return git("log", "-1", "--format=%cs", "--", ...paths) || today;
}

const pages = {
  "/": lastChange("src/app/page.tsx", "src/app/home-json-ld.ts"),
  "/features": lastChange("src/app/features/page.tsx"),
  "/security": lastChange("src/app/security/page.tsx"),
  "/support": lastChange("src/app/support/page.tsx"),
  "/imprint": lastChange("src/app/imprint/page.tsx"),
};

const learn = {};
for (const locale of ["en", "de", "es", "fr", "it", "pl"]) {
  learn[locale] = {};
  for (const file of readdirSync(`src/content/learn/${locale}`).sort()) {
    if (!file.endsWith(".mdx")) continue;
    learn[locale][file.slice(0, -4)] = lastChange(
      `src/content/learn/${locale}/${file}`,
    );
  }
}

writeFileSync(
  "src/content/lastmod.json",
  JSON.stringify({ pages, learn }, null, 2) + "\n",
);
console.log(`gen-lastmod: ${Object.keys(pages).length} pages, ${Object.keys(learn.en).length} guides in 6 languages`);
