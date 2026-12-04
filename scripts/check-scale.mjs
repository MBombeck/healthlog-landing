// The site keeps the app's scale: its type sizes, its spacing steps, its radii
// and its plain punctuation. This reads every component and page and fails on
// a class or a character from outside it, so a new section cannot drift.
//
//   node scripts/check-scale.mjs
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";

const files = execSync("git ls-files --cached --others --exclude-standard src", {
  encoding: "utf8",
})
  .trim()
  .split("\n")
  .filter((f) => /\.(tsx?|mdx)$/.test(f));

// A class token is bounded by a quote, a backtick or white space.
const token = (re) => new RegExp(`(?<=["'\`\\s])(?:[a-z]+:)*(?:${re})(?=["'\`\\s])`, "g");

const RULES = [
  ["a free type size", token("text-\\[\\d[^\\]]*\\]")],
  ["a type size off the scale (12 14 16 18 24 30 36 48)", token("text-(?:xl|[6-9]xl)")],
  ["a spacing step off the scale", token("-?(?:p|m|gap|space)[xytblr]?(?:-[xy])?-(?:5|14|20|28)")],
  ["a radius the app does not use here", token("rounded-(?:lg|2xl|3xl)")],
  ["a weight or tracking off the scale", token("font-(?:light|extrabold|black)|tracking-\\[[^\\]]+\\]|leading-\\[[^\\]]+\\]")],
];

// Comments may use any punctuation; what a visitor reads may not.
const stripComments = (s) =>
  s
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/(^|[^:"'`])\/\/.*$/gm, (m, p) => p + " ".repeat(m.length - p.length));

const PUNCTUATION = /[\u00b7\u2192\u2190]/g;
// Dashes are refused everywhere, the guides included. Middle dots and arrows
// are refused in the pages and components.
const copyChecked = (f) => !f.startsWith("src/content/");

let failures = 0;
for (const f of files) {
  const lines = stripComments(readFileSync(f, "utf8")).split("\n");
  lines.forEach((line, i) => {
    for (const [what, re] of RULES) {
      for (const m of line.matchAll(re)) {
        console.error(`${f}:${i + 1}: ${what}: ${m[0]}`);
        failures++;
      }
    }
    for (const m of line.matchAll(/[\u2014\u2013]/g)) {
      console.error(`${f}:${i + 1}: a dash in copy: ${m[0]}`);
      failures++;
    }
    if (copyChecked(f)) {
      for (const m of line.matchAll(PUNCTUATION)) {
        console.error(`${f}:${i + 1}: a middle dot or arrow in copy: ${m[0]}`);
        failures++;
      }
    }
  });
}

if (failures > 0) {
  console.error(`\ncheck-scale: ${failures} off the scale`);
  process.exit(1);
}
console.log(`check-scale: ${files.length} files on the scale`);
