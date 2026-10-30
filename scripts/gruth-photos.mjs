#!/usr/bin/env node
/**
 * gruth-photos: fills the GRUTH case study's *photograph* slots with free
 * Pexels photos, by direct link. No account, no API key. Mockup slots (logos,
 * dashboards, wireframes, brand boards…) stay as the placeholders they are.
 *
 *   pnpm gruth:photos                  fetch every photo slot still empty
 *   pnpm gruth:photos --list           show slot → photo page, fetch nothing
 *   pnpm gruth:photos --force          also replace photos fetched earlier
 *   pnpm gruth:photos --only audience  only slots whose path contains this
 *
 * To swap a picture: open its Pexels page (--list prints it), copy the number
 * at the end of the address, and put it in PHOTOS below. Run with --force.
 *
 * Your own images are never touched: a file is replaced only if it is missing
 * or still one of our drawn placeholders (or a photo this script fetched, with
 * --force). Pexels photos are free to use; PHOTO-CREDITS.md lists each page.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ROOT = process.cwd();
const SLUG = "gruth-verification-platform";
const OUT = resolve(ROOT, "public/images/work", SLUG);
const PH_LEDGER = resolve(ROOT, "scripts/.gruth-placeholders.json");
const PHOTO_LEDGER = resolve(ROOT, "scripts/.gruth-photos.json");
const CREDITS = resolve(OUT, "PHOTO-CREDITS.md");

const args = process.argv.slice(2);
const FORCE = args.includes("--force");
const LIST = args.includes("--list");
const only = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;

/* ── slot → Pexels photo id (the number at the end of its page address) ──
   Chosen from each photo's title; look at them once and swap any you dislike. */
const PHOTOS = {
  // Challenge
  "challenge/01-the-gap.jpg": [6193633, "Man having a video call on his laptop"],
  "challenge/02-on-the-ground.jpg": [30661413, "Construction workers on scaffolding in Nairobi"],
  "challenge/03-the-evidence.jpg": [8369219, "A man in a grey suit reading documents"],
  // Discovery
  "discovery/01-research.jpg": [6285121, "Men reviewing architectonic plans together"],
  "discovery/categories/01-construction.jpg": [8470031, "People in hard hats looking at a big sheet of paper"],
  "discovery/categories/02-land.jpg": [30255135, "Aerial view of farmland in Mau Narok, Kenya"],
  "discovery/categories/04-business.jpg": [30848031, "Small shop interior with local shopkeeper"],
  "discovery/categories/05-materials.jpg": [12278566, "Wood stored on a construction site"],
  "discovery/categories/07-events.jpg": [32223290, "Traditional African wedding in Kano, Nigeria"],
  // Strategy · audience
  "strategy/audience/01-homeowner.jpg": [4692281, "A brick house under construction"],
  "strategy/audience/02-buyer.jpg": [3030296, "Aerial view of plots of farm land"],
  "strategy/audience/03-investor.jpg": [5648196, "Businessman reading documents near an old building"],
  "strategy/audience/04-family.jpg": [7705708, "A family having a video call"],
  // Report evidence
  "platform/report/evidence/01-reinforcement.jpg": [26107204, "A builder standing next to a hole filled with concrete"],
  "platform/report/evidence/02-materials.jpg": [29519165, "Stack of cement bags in warehouse setting"],
  "platform/report/evidence/03-structure.jpg": [10202865, "Construction workers on the building site"],
};
const src = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`;
const page = (id) => `https://www.pexels.com/photo/${id}/`;

const sha = (b) => createHash("sha1").update(b).digest("hex");
const readJson = (p) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : {});
const phLedger = readJson(PH_LEDGER);
const photoLedger = readJson(PHOTO_LEDGER);

function replaceable(rel) {
  const f = resolve(OUT, rel);
  if (!existsSync(f)) return "missing";
  const h = sha(readFileSync(f));
  if (phLedger[rel] === h) return "placeholder";
  if (photoLedger[rel]?.sha === h) return FORCE ? "ours" : "photo";
  return "yours";
}

const rows = Object.entries(PHOTOS)
  .filter(([rel]) => !only || rel.includes(only))
  .map(([rel, [id, title]]) => ({ rel, id, title, state: replaceable(rel) }));

if (LIST) {
  console.log("\n  Photo slots (everything else is a mockup and stays a placeholder):\n");
  for (const r of rows)
    console.log(`  ${r.state.padEnd(12)}${r.rel}\n  ${"".padEnd(12)}${r.title}\n  ${"".padEnd(12)}${page(r.id)}`);
  process.exit(0);
}

let done = 0;
for (const r of rows) {
  if (!["missing", "placeholder", "ours"].includes(r.state)) {
    console.log(`  skip     ${r.rel} (${r.state === "yours" ? "your image" : "already a photo; use --force"})`);
    continue;
  }
  try {
    const res = await fetch(src(r.id), { headers: { "User-Agent": "Mozilla/5.0 (gruth-photos)" } });
    const type = res.headers.get("content-type") || "";
    if (!res.ok || !type.startsWith("image/")) throw new Error(`${res.status} ${type || "no image"}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 10_000) throw new Error("file too small, probably not a photo");
    const file = resolve(OUT, r.rel);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, buf);
    photoLedger[r.rel] = { id: r.id, sha: sha(buf), title: r.title, page: page(r.id) };
    done++;
    console.log(`  fetched  ${r.rel} · ${r.title}`);
  } catch (e) {
    console.log(`  failed   ${r.rel} · ${e.message} (${page(r.id)}) — left as placeholder`);
  }
}

writeFileSync(PHOTO_LEDGER, JSON.stringify(photoLedger, null, 2) + "\n");
mkdirSync(OUT, { recursive: true });
writeFileSync(
  CREDITS,
  "# GRUTH · photo credits\n\nStock photographs from Pexels, free to use under the Pexels licence.\n\n" +
    Object.entries(photoLedger).map(([rel, v]) => `- \`${rel}\` · ${v.title} · ${v.page}`).join("\n") + "\n",
);
console.log(`\n  ${done} photo(s) fetched. Credits: public/images/work/${SLUG}/PHOTO-CREDITS.md`);
console.log("  Wrong picture? Edit its id in scripts/gruth-photos.mjs, then run with --force.\n");
