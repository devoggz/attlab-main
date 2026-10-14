#!/usr/bin/env node
/**
 * ensure-film-links — every project film gets a YouTube link that plays on the page.
 *
 *   node scripts/ensure-film-links.mjs          add missing links
 *   node scripts/ensure-film-links.mjs --check  report only, exit 1 if any film has no link
 *
 * For each `film` / `videos` entry in lib/server/projects-data.ts that has no
 * `youtubeUrl`, `embedUrl` or `src`, this adds:
 *
 *     youtubeUrl: PLACEHOLDER_FILM_URL, // ✎ replace with this film's YouTube link
 *
 * Safe to re-run — films that already have a link are left alone.
 * Swap PLACEHOLDER_FILM_URL for the real link whenever you have it.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const FILE = resolve(process.cwd(), "lib/server/projects-data.ts");
const CONSTANT = "PLACEHOLDER_FILM_URL";
const PLACEHOLDER = "https://youtu.be/uZ0NfZug9ns";
const check = process.argv.includes("--check");

let src = readFileSync(FILE, "utf8");

/* Live (non-comment) code only, for deciding whether a film already has a link */
const live = (text) =>
  text
    .split("\n")
    .filter((l) => !l.trim().startsWith("//"))
    .join("\n");

/* Every film object has a `poster:`; photo objects don't. */
const posterRe = /^([ \t]*)poster:\s*"[^"]*",[^\n]*$/gm;

const edits = [];
let total = 0;
let m;
while ((m = posterRe.exec(src))) {
  /* Skip posters inside commented-out projects */
  const lineStart = src.lastIndexOf("\n", m.index) + 1;
  if (src.slice(lineStart, m.index + m[1].length).trim().startsWith("//"))
    continue;
  if (src.slice(lineStart).trimStart().startsWith("//")) continue;

  total++;
  const open = src.lastIndexOf("{", m.index);
  const close = src.indexOf("}", m.index);
  const body = live(src.slice(open, close));
  if (/\b(youtubeUrl|embedUrl|src):/.test(body)) continue;

  edits.push({
    at: m.index + m[0].length,
    text: `\n${m[1]}youtubeUrl: ${CONSTANT}, // ✎ replace with this film's YouTube link`,
  });
}

console.log(`Films found: ${total} · missing a YouTube link: ${edits.length}`);
if (check) process.exit(edits.length ? 1 : 0);

for (const e of edits.sort((a, b) => b.at - a.at)) {
  src = src.slice(0, e.at) + e.text + src.slice(e.at);
}

if (edits.length && !src.includes(`const ${CONSTANT}`)) {
  const anchor = src.indexOf("const flipflopi = workImages");
  const block =
    `/** Stand-in film for any project whose own YouTube link isn't in yet. */\n` +
    `const ${CONSTANT} = "${PLACEHOLDER}"; // ✎\n\n`;
  src = src.slice(0, anchor) + block + src.slice(anchor);
}

if (edits.length) {
  writeFileSync(FILE, src);
  console.log(`Updated ${FILE}`);
} else {
  console.log("Nothing to change.");
}
