#!/usr/bin/env node
/**
 * aln-brand-placeholders: a clearly-marked placeholder for every picture slot
 * in the ALN Brand Identity project, drawn at the right shape and pixel size,
 * and stamped with the page of aln-guidelines.pdf to export for that slot.
 *
 *   node scripts/aln-brand-placeholders.mjs           create any that are missing
 *   node scripts/aln-brand-placeholders.mjs --force   also redraw placeholders you
 *                                                     have NOT replaced yet (use
 *                                                     after changing a ratio/span)
 *   node scripts/aln-brand-placeholders.mjs --list    print the shot list only
 *
 * Slots are read from the ALNBRAND block in lib/server/projects-data.ts, so the
 * list always matches the page. A real image is never overwritten: the script
 * remembers a fingerprint of each placeholder it drew and only redraws files
 * that are still byte-for-byte its own.
 *
 * To replace one: export the PDF page, save it at the same path (same
 * filename) and reload. Next/Image crops it to the slot's frame.
 *
 * This is separate from scripts/aln-placeholders.mjs, which belongs to the
 * "Africa Re-examined" project.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ROOT = process.cwd();
const DATA = resolve(ROOT, "lib/server/projects-data.ts");
const SLUG = "aln-brand-identity";
const OUT = resolve(ROOT, "public/images/work", SLUG);
const LEDGER = resolve(ROOT, "scripts/.aln-brand-placeholders.json");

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

/* ── 1 · read the slots from the ALNBRAND block ─────────────────────────── */
const src = readFileSync(DATA, "utf8");
const a = src.indexOf("/* ALNBRAND:BEGIN");
const b = src.indexOf("/* ALNBRAND:END");
if (a < 0 || b < 0) {
  console.error(
    "Could not find the ALNBRAND block in lib/server/projects-data.ts.",
  );
  process.exit(1);
}
const block = src.slice(a, b);

const slots = new Map();
const call =
  /alnBrand\(\s*"([^"]+)"\s*,\s*"([^"]*)"\s*(?:,\s*(\{[^}]*\}))?\s*,?\s*\)\s*,?[ \t]*(?:\/\/\s*PDF\s*p\.?\s*([0-9][0-9,\s\u2013-]*))?/g;
for (let m; (m = call.exec(block)); ) {
  const [, rel, alt, opts = "", page = ""] = m;
  const ratio = /ratio:\s*"([^"]+)"/.exec(opts)?.[1];
  const span = /span:\s*"([^"]+)"/.exec(opts)?.[1];
  slots.set(rel, {
    rel,
    alt,
    ratio: ratio ?? SPAN_RATIO[span] ?? "3/2",
    span,
    page: page.trim().replace(/\s+/g, " "),
  });
}
if (slots.size === 0) {
  console.error("No alnBrand(...) image slots found in the ALNBRAND block.");
  process.exit(1);
}

/* ── 2 · where does each one sit on the page? ───────────────────────────── */
function placement({ rel, span }) {
  const width = SPAN_WIDTH[span] ?? "grid tile";
  const [top, ...rest] = rel.split("/");
  const leaf = rest.slice(0, -1).join(" / ");
  if (rel === "cover.jpg") return "Cover · hero + work grid tile";
  if (top === "overview") return `Overview · ${width}`;
  if (top === "discovery") return `Discovery · ${width}`;
  if (top === "strategy") return `Strategy · ${leaf} · ${width}`;
  if (top === "brand") return `Brand identity · ${leaf} · ${width}`;
  if (top === "system") return `Visual system · ${leaf} · ${width}`;
  if (top === "applications") return `Applications · ${leaf} · ${width}`;
  if (top === "digital") return `Digital · ${leaf} · ${width}`;
  return "";
}

/* ── 3 · draw ───────────────────────────────────────────────────────────── */
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

function drawSvg(slot, w, h) {
  const u = w / 1000;
  const bw = w * 0.74;
  const bh = Math.min(h * 0.58, w * 0.42);
  const bx = (w - bw) / 2;
  const by = (h - bh) / 2;
  const cx = w / 2;
  const line = (n) => by + bh * n;
  const orient = w > h ? "landscape" : w < h ? "portrait" : "square";
  const text = (
    n,
    size,
    weight,
    fill,
    s,
    extra = "",
    family = "Geist, sans-serif",
  ) =>
    `<text x="${cx}" y="${line(n)}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="middle" font-family="${family}" ${extra}>${esc(s)}</text>`;
  const pageLine = slot.page
    ? `EXPORT PDF PAGE ${slot.page}`
    : "EXPORT FROM THE PDF";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="#e8e8e4"/>
  <g stroke="#c9c9c9" stroke-width="${2 * u}">
    <line x1="0" y1="0" x2="${w}" y2="${h}"/><line x1="${w}" y1="0" x2="0" y2="${h}"/>
  </g>
  <rect x="${30 * u}" y="${30 * u}" width="${w - 60 * u}" height="${h - 60 * u}" fill="none" stroke="#9d2235" stroke-width="${4 * u}" stroke-dasharray="${26 * u} ${16 * u}"/>
  <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#fafaf8" fill-opacity="0.95"/>
  ${text(0.14, bh * 0.065, 700, "#9d2235", "PLACEHOLDER · REPLACE ME", `letter-spacing="${bh * 0.012}"`)}
  ${text(0.33, bh * 0.115, 700, "#9d2235", pageLine)}
  ${text(0.52, bh * 0.15, 700, "#0a0a0a", `${w} × ${h} px`)}
  ${text(0.64, bh * 0.06, 600, "#2e2e2e", `${slot.ratio.replace("/", ":")} · ${orient} · export as JPG`)}
  ${text(0.76, bh * 0.055, 500, "#2e2e2e", clip(placement(slot), 74))}
  ${text(0.86, bh * 0.05, 400, "#555", clip(slot.alt, 80))}
  ${text(0.95, bh * 0.045, 400, "#9d2235", slot.rel)}
</svg>`;
}

const sha = (buf) => createHash("sha1").update(buf).digest("hex");
const ledger = existsSync(LEDGER) ? JSON.parse(readFileSync(LEDGER, "utf8")) : {};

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
    const jpg = await sharp(Buffer.from(drawSvg(slot, w, h)))
      .jpeg({ quality: 82 })
      .toBuffer();
    writeFileSync(file, jpg);
    ledger[slot.rel] = sha(jpg);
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
  `\n  ${pad("status", 12)}${pad("PDF page", 10)}${pad("size (px)", 12)}${pad("shape", 7)}file`,
);
console.log("  " + "─".repeat(100));
for (const r of rows)
  console.log(
    `  ${pad(label[r.status], 12)}${pad(r.page ? `p.${r.page}` : "–", 10)}${pad(`${r.w}×${r.h}`, 12)}${pad(r.ratio, 7)}${r.rel}`,
  );

const count = (k) => rows.filter((r) => r.status === k).length;
console.log(
  `\n  ${rows.length} slots · ${count("create") + count("redraw")} drawn now · ${count("placeholder")} placeholders waiting · ${count("yours")} real images in place`,
);
console.log(`  Folder: public/images/work/${SLUG}/`);
console.log(
  `  Tip: PDF pages are 16:9. Export at 2400 px wide, then crop to the slot shape if you want a detail rather than the whole page.\n`,
);
