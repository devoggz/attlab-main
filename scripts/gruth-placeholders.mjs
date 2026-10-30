#!/usr/bin/env node
/**
 * gruth-placeholders: a clearly marked placeholder for every picture slot in
 * the GRUTH case study, drawn at the right shape and pixel size, and stamped
 * with the presentation slide it comes from.
 *
 *   node scripts/gruth-placeholders.mjs           create any that are missing
 *   node scripts/gruth-placeholders.mjs --force   also redraw placeholders you
 *                                                 have NOT replaced yet (use
 *                                                 after changing a ratio/span)
 *   node scripts/gruth-placeholders.mjs --list    print the shot list only
 *
 * Slots are read from the GRUTH block in lib/server/projects-data.ts, so the
 * list always matches the page. A real image is never overwritten: the script
 * remembers a fingerprint of every placeholder it drew and only redraws files
 * that are still byte-for-byte its own.
 *
 * To replace one: generate the image at the size shown, save it at the same
 * path (same filename, same extension) and reload. Next/Image crops it to the
 * slot's frame.
 *
 * Also writes scripts/gruth-shotlist.md: path, size, slide and a one-line brief
 * for every slot, ready to paste into an image generator.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, resolve } from "node:path";

const ROOT = process.cwd();
const DATA = resolve(ROOT, "lib/server/projects-data.ts");
const SLUG = "gruth-verification-platform";
const OUT = resolve(ROOT, "public/images/work", SLUG);
const LEDGER = resolve(ROOT, "scripts/.gruth-placeholders.json");
const SHOTLIST = resolve(ROOT, "scripts/gruth-shotlist.md");

const FORCE = process.argv.includes("--force");
const LIST = process.argv.includes("--list");

/** Recommended export size per frame shape (2x for sharp screens). */
const DIMS = {
  "21/9": [2520, 1080],
  "16/9": [2400, 1350],
  "3/2": [2400, 1600],
  "4/3": [2400, 1800],
  "1/1": [2000, 2000],
  "4/5": [1600, 2000],
  "3/4": [1800, 2400],
  "9/16": [1350, 2400],
};
const SPAN_RATIO = { full: "16/9", wide: "3/2", half: "4/3", narrow: "4/5" };
const SPAN_WIDTH = {
  full: "full width",
  wide: "8 of 12 columns",
  half: "half width",
  narrow: "a third of the width",
};

/* ── The presentation: slide titles and a one-line brief per slide ─────── */
const SLIDES = {
  1: ["Cover", "Full-bleed cinematic photograph of a Kenyan construction site. A field inspector documents it on a mobile device. Deep, understated composition with room for the GRUTH wordmark."],
  2: ["The Context", "Three-image editorial composition: a diaspora client reviewing a construction update, an active construction site in Kenya, and a close-up of building plans."],
  3: ["The Problem", "Aligned documentary photographs of incomplete progress updates, construction materials and a diaspora client reviewing project documents. Consistent proportions."],
  4: ["The Opportunity", "An inspector documenting a construction detail, with three evidence markers (location, timestamp, observation) and a small inset of a GRUTH verification report."],
  5: ["Introducing GRUTH", "Minimal brand reveal: the GRUTH wordmark and Datum symbol on the primary deep-green background."],
  6: ["Brand Purpose", "Large typographic composition beside an authentic photograph of a field inspector documenting a site. Subtle coordinate graphic."],
  7: ["Brand Vision", "Conceptual map of Kenya with observation points connected to a central GRUTH reporting interface. Only locations within the real service coverage."],
  9: ["Brand Positioning", "Diagram: DIASPORA CLIENT, GRUTH VERIFICATION LAYER, ON-THE-GROUND REALITY. Under the GRUTH layer: field observation, evidence capture, reporting."],
  10: ["Target Audience", "Image-led panel of authentic Kenyan and diaspora context for one audience (homeowner, buyer, investor, family). Same crop, restrained caption, minimal overlay across all four."],
  11: ["Brand Promise", "Full-bleed photograph of an inspector at work. The promise set in large type, with the Datum symbol as a subtle anchor."],
  12: ["Brand Values", "Four-column composition: simple consistent line icons, large numbers, generous whitespace."],
  13: ["Brand Personality", "Personality spectrum using contrasting words and photographic references: grounded not generic, precise not complicated, reassuring not sentimental."],
  14: ["Verbal Identity", "Typographic messaging board: the three brand statements applied to a website hero, a social post and a verification report cover."],
  15: ["Creative Concept", "A single reference point at the centre of a coordinate grid, fine lines connecting it to three surrounding points. The GRUTH symbol as the resolution."],
  16: ["The Symbol", "The actual Datum symbol at large scale with annotated construction diagrams: observing eye, coordinate reference, converging points. Preserve the original geometry."],
  17: ["Logo System", "Primary, reversed, single-colour and symbol-only signatures, with clear-space and minimum-size diagrams."],
  20: ["Graphic Language", "Toolkit board: coordinate grids, numbered evidence markers, reference frames, point-to-point connectors, metadata labels. One line weight, the brand palette."],
  21: ["Photography & Art Direction", "Art-direction board: construction site, close-up material inspection, inspector documenting a structural detail, property boundary, business premises, a report being reviewed."],
  22: ["Illustration & Iconography", "Six-icon specimen sheet (construction, land and property, material pricing, business investment, family events, reports) beside service cards, navigation and report labels."],
  23: ["Digital Identity", "Desktop browser showing the GRUTH homepage hero, with a phone showing the responsive layout. Service overview and a clear verification-request call to action."],
  26: ["The Verification Report", "Typeset GRUTH PDF report on a laptop beside printed pages: construction photograph, location and timestamp panel, numbered observations, findings summary. Illustrative data, labelled as a concept."],
  27: ["Client Dashboard", "Desktop dashboard with active requests, status labels, recent reports and project history, plus a mobile screen showing a report-ready notification."],
  28: ["Field Identity", "Neutral field vest or polo with the GRUTH symbol, inspector ID card, branded notebook, document folder and a phone showing the evidence-capture interface."],
  29: ["Corporate Stationery", "Business cards, letterhead, document folder, verification-request form and invoice on a warm neutral surface. The Datum symbol as a restrained detail."],
  30: ["Digital Communications", "Six coordinated Instagram and LinkedIn posts in a 3 x 2 grid. Site photography, strong type, Datum-inspired graphics, concise copy. Brand palette, no gradients."],
  31: ["Brand in Motion", "Four-frame storyboard. 1: a single point on dark green. 2: a coordinate grid appears. 3: three points converge into the Datum symbol. 4: wordmark and tagline resolve."],
  32: ["Brand Applications", "Four-part application grid: stationery, field materials, digital product screens, social campaigns. All sharing the same visual rules."],
  33: ["Brand Differentiation", "Split composition: loosely organised messages and photographs on one side, a structured GRUTH verification report on the other. Illustrative materials only."],
  34: ["Future Vision", "Conceptual future-state interface: multiple project locations, evidence timeline, market-price information, report access. Clearly marked as a concept."],
  35: ["Closing", "Minimal closing composition: GRUTH wordmark and Datum symbol on deep green, subtle coordinate grid, generous negative space, www.gruth.co.ke."],
};

/** Which slide does a slot come from? First match wins. */
const SLIDE_OF = [
  [/^overview\//, 1],
  [/^challenge\/01/, 2],
  [/^challenge\//, 3],
  [/^strategy\/opportunity\/01/, 4],
  [/^strategy\/opportunity\/02/, 5],
  [/^strategy\/purpose\/01/, 6],
  [/^strategy\/purpose\/02/, 7],
  [/^strategy\/positioning\//, 9],
  [/^strategy\/audience\//, 10],
  [/^character\/promise\//, 11],
  [/^character\/values\//, 12],
  [/^character\/personality\//, 13],
  [/^character\/voice\//, 14],
  [/^brand\/concept\//, 15],
  [/^brand\/primary-mark\//, 16],
  [/^brand\/logo\//, 17],
  [/^brand\/graphic-language\//, 20],
  [/^brand\/photography\//, 21],
  [/^brand\/iconography\//, 22],
  [/^platform\/marketing-page\//, 23],
  [/^platform\/report\//, 26],
  [/^platform\/dashboards\//, 27],
  [/^brand\/applications\/(07|09)/, 28],
  [/^brand\/applications\/01/, 29],
  [/^brand\/applications\/02/, 30],
  [/^brand\/motion\//, 31],
  [/^brand\/applications\//, 32],
  [/^system\/differentiation\//, 33],
  [/^system\/future\//, 34],
  [/^promise\//, 35],
];
const slideOf = (rel) => SLIDE_OF.find(([re]) => re.test(rel))?.[1] ?? null;

/* ── 1 · read the slots from the GRUTH block ────────────────────────────── */
const src = readFileSync(DATA, "utf8");
const a = src.indexOf("/* GRUTH:BEGIN");
const b = src.indexOf("/* GRUTH:END");
if (a < 0 || b < 0) {
  console.error(
    "Could not find the GRUTH:BEGIN / GRUTH:END block in lib/server/projects-data.ts.",
  );
  process.exit(1);
}
// Drop comments so commented-out gruth(...) calls are not counted.
const block = src
  .slice(a, b)
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/^\s*\/\/.*$/gm, "");

const slots = new Map();
const call =
  /\bgruth\(\s*"([^"]+)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*(?:,\s*(\{[^}]*\}))?\s*,?\s*\)/g;
for (let m; (m = call.exec(block)); ) {
  const [, rel, alt, opts = ""] = m;
  const ratio = /ratio:\s*"([^"]+)"/.exec(opts)?.[1];
  const span = /span:\s*"([^"]+)"/.exec(opts)?.[1];
  const fit = /fit:\s*"([^"]+)"/.exec(opts)?.[1];
  // The Discovery board frames its pictures at 4:3.
  const fallback = rel.startsWith("discovery/") ? "4/3" : "3/2";
  slots.set(rel, {
    rel,
    alt,
    ratio: ratio ?? SPAN_RATIO[span] ?? fallback,
    span,
    fit,
    slide: slideOf(rel),
  });
}
if (slots.size === 0) {
  console.error("No gruth(...) image slots found in the GRUTH block.");
  process.exit(1);
}

/* ── 2 · where does each one sit on the page? ───────────────────────────── */
const NAMES = {
  overview: "Overview",
  challenge: "Challenge",
  discovery: "Discovery",
  strategy: "Strategy",
  character: "Character",
  brand: "Identity",
  platform: "Product design",
  system: "System",
  promise: "Promise",
};
function placement({ rel, span }) {
  if (rel === "cover.jpg") return "Cover · hero + work-grid tile";
  const width = SPAN_WIDTH[span] ?? "grid tile";
  const [top, ...rest] = rel.split("/");
  const leaf = rest.slice(0, -1).join(" / ");
  let where = NAMES[top] ?? top;
  if (top === "brand" && rest[0] === "applications") where = "Applications";
  if (top === "brand" && rest[0] === "motion") where = "Applications";
  return [where, leaf, width].filter(Boolean).join(" · ");
}

/* ── 3 · draw ───────────────────────────────────────────────────────────── */
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

// GRUTH palette: Ground Green, Earth Neutral, Muted Gold.
const GREEN = "#202D12";
const EARTH = "#DED6C4";
const GOLD = "#B89848";

function drawSvg(slot, w, h) {
  const u = w / 1000;
  const bw = w * 0.74;
  const bh = Math.min(h * 0.62, w * 0.44);
  const bx = (w - bw) / 2;
  const by = (h - bh) / 2;
  const cx = w / 2;
  const line = (n) => by + bh * n;
  const orient = w > h ? "landscape" : w < h ? "portrait" : "square";
  const text = (n, size, weight, fill, s, extra = "") =>
    `<text x="${cx}" y="${line(n)}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="middle" font-family="Satoshi, Geist, Helvetica, Arial, sans-serif" ${extra}>${esc(s)}</text>`;
  const slideTitle = slot.slide
    ? `SLIDE ${String(slot.slide).padStart(2, "0")} · ${SLIDES[slot.slide][0].toUpperCase()}`
    : "EXISTING SLOT · NOT A PRESENTATION SLIDE";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${EARTH}"/>
  <g stroke="${GOLD}" stroke-opacity="0.35" stroke-width="${2 * u}">
    <line x1="0" y1="0" x2="${w}" y2="${h}"/><line x1="${w}" y1="0" x2="0" y2="${h}"/>
    <line x1="${cx}" y1="0" x2="${cx}" y2="${h}"/><line x1="0" y1="${h / 2}" x2="${w}" y2="${h / 2}"/>
  </g>
  <rect x="${30 * u}" y="${30 * u}" width="${w - 60 * u}" height="${h - 60 * u}" fill="none" stroke="${GOLD}" stroke-width="${4 * u}" stroke-dasharray="${26 * u} ${16 * u}"/>
  <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${GREEN}"/>
  ${text(0.13, bh * 0.058, 700, GOLD, "PLACEHOLDER · REPLACE ME", `letter-spacing="${bh * 0.012}"`)}
  ${text(0.28, bh * 0.082, 700, EARTH, clip(slideTitle, 46))}
  ${text(0.5, bh * 0.16, 700, "#fafaf8", `${w} × ${h} px`)}
  ${text(0.62, bh * 0.058, 600, EARTH, `${slot.ratio.replace("/", ":")} · ${orient} · save as ${extname(slot.rel).slice(1).toUpperCase()}${slot.fit === "contain" ? " · logo, never cropped" : ""}`)}
  ${text(0.75, bh * 0.052, 500, EARTH, clip(placement(slot), 72))}
  ${text(0.85, bh * 0.047, 400, "#b9b49f", clip(slot.alt, 78))}
  ${text(0.94, bh * 0.043, 400, GOLD, slot.rel)}
</svg>`;
}

const sha = (buf) => createHash("sha1").update(buf).digest("hex");
const ledger = existsSync(LEDGER)
  ? JSON.parse(readFileSync(LEDGER, "utf8"))
  : {};

let sharp;
if (!LIST) {
  try {
    sharp = (await import("sharp")).default;
  } catch {
    console.error(
      "Needs `sharp` (a devDependency of this project). Run `pnpm install` first.",
    );
    process.exit(1);
  }
}

const rows = [];
for (const slot of [...slots.values()]) {
  const [w, h] = DIMS[slot.ratio] ?? DIMS["3/2"];
  const file = resolve(OUT, slot.rel);
  const exists = existsSync(file);
  const mine =
    exists && ledger[slot.rel] && sha(readFileSync(file)) === ledger[slot.rel];

  let status;
  if (!exists) status = "create";
  else if (mine && FORCE) status = "redraw";
  else status = mine ? "placeholder" : "yours";

  if (!LIST && (status === "create" || status === "redraw")) {
    mkdirSync(dirname(file), { recursive: true });
    const img = sharp(Buffer.from(drawSvg(slot, w, h)));
    // Match the format to the extension so a .png really is a PNG.
    const buf =
      extname(slot.rel).toLowerCase() === ".png"
        ? await img.png().toBuffer()
        : await img.jpeg({ quality: 82 }).toBuffer();
    writeFileSync(file, buf);
    ledger[slot.rel] = sha(buf);
  }
  rows.push({ ...slot, w, h, status });
}

if (!LIST) writeFileSync(LEDGER, JSON.stringify(ledger, null, 2) + "\n");

/* ── 4 · the shot list ──────────────────────────────────────────────────── */
const label = {
  create: "created",
  redraw: "redrawn",
  placeholder: "placeholder",
  yours: "your image",
};
const pad = (s, n) => String(s).padEnd(n);
console.log(
  `\n  ${pad("status", 12)}${pad("slide", 8)}${pad("size (px)", 12)}${pad("shape", 7)}file`,
);
console.log("  " + "─".repeat(104));
for (const r of rows)
  console.log(
    `  ${pad(label[r.status], 12)}${pad(r.slide ? `s.${r.slide}` : "–", 8)}${pad(`${r.w}×${r.h}`, 12)}${pad(r.ratio, 7)}${r.rel}`,
  );

const count = (k) => rows.filter((r) => r.status === k).length;
console.log(
  `\n  ${rows.length} slots · ${count("create") + count("redraw")} drawn now · ${count("placeholder")} placeholders waiting · ${count("yours")} real images in place`,
);
console.log(`  Folder: public/images/work/${SLUG}/`);

if (!LIST) {
  const md = [
    "# GRUTH · image shot list",
    "",
    `Generated by \`pnpm gruth:placeholders\` from the GRUTH block in lib/server/projects-data.ts. Images live in \`public/images/work/${SLUG}/\`. Save each one at the same path and filename.`,
    "",
    "| Status | Slide | Size (px) | Shape | File |",
    "| --- | --- | --- | --- | --- |",
    ...rows.map(
      (r) =>
        `| ${label[r.status]} | ${r.slide ?? "–"} | ${r.w}×${r.h} | ${r.ratio} | \`${r.rel}\` |`,
    ),
    "",
    "## Briefs",
    "",
    ...rows
      .filter((r) => r.status !== "yours")
      .flatMap((r) => [
        `### \`${r.rel}\``,
        `${r.w}×${r.h} px · ${r.ratio} · ${placement(r)}${r.fit === "contain" ? " · logo on white, never cropped" : ""}`,
        "",
        r.slide
          ? `Slide ${r.slide} · ${SLIDES[r.slide][0]}: ${SLIDES[r.slide][1]}`
          : `Alt: ${r.alt}`,
        "",
      ]),
  ].join("\n");
  writeFileSync(SHOTLIST, md + "\n");
  console.log("  Shot list with briefs: scripts/gruth-shotlist.md");
}
console.log(
  "  Tip: generate at the size shown, or any larger size in the same shape.\n",
);
