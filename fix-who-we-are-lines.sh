#!/usr/bin/env bash
# Fixes the broken lines in the homepage "Who we are" paragraph.
# Run from the project root:  sh fix-who-we-are-lines.sh
# Patches: components/motion/AttHomeStack.tsx, app/globals.css
# Backups go to .att-lines-backup/ . Safe to re-run.
set -e

for f in components/motion/AttHomeStack.tsx app/globals.css; do
  [ -f "$f" ] || { echo "✗ $f not found — run this from the project root."; exit 1; }
done
command -v node >/dev/null 2>&1 || { echo "✗ node is required."; exit 1; }

BK=.att-lines-backup
mkdir -p "$BK"
cp -n components/motion/AttHomeStack.tsx "$BK/AttHomeStack.tsx" 2>/dev/null || true
cp -n app/globals.css "$BK/globals.css" 2>/dev/null || true

node - <<'NODE'
const fs = require("fs");

// ── AttHomeStack.tsx: give each split line a class we can lock down ──
let p = "components/motion/AttHomeStack.tsx";
let s = fs.readFileSync(p, "utf8");
if (s.includes('linesClass: "att-scrub-line"')) {
  console.log("• AttHomeStack.tsx already patched — skipped");
} else {
  const anchor = s.indexOf('"[data-scrub-text]"');
  const target = anchor < 0 ? -1 : s.indexOf('type: "lines",', anchor);
  if (target < 0) throw new Error("AttHomeStack.tsx: scrub-text SplitText block not found");
  s =
    s.slice(0, target) +
    'type: "lines",\n          linesClass: "att-scrub-line", // CSS keeps each line on one row' +
    s.slice(target + 'type: "lines",'.length);
  fs.writeFileSync(p, s);
  console.log("✓ AttHomeStack.tsx patched");
}

// ── globals.css: lines may never re-wrap after the split ─────────────
p = "app/globals.css";
s = fs.readFileSync(p, "utf8");
if (s.includes(".att-scrub-line")) {
  console.log("• globals.css already patched — skipped");
} else {
  s +=
`
/* ---------- Scroll-scrubbed paragraph (Who we are) ----------
   SplitText measures the lines, then wraps each one in its own block. Once a
   line sits in its own box, kerning / letter-spacing can make it a hair wider
   than the box it was measured in and the last word drops to a new row
   ("working", "help", "with" stranded on their own line). The lines were
   already decided by the split, so they must never wrap again. The split
   re-runs on resize and font load, so this stays correct on every width. */
[data-scrub-text] {
  text-wrap: wrap;
  font-kerning: normal;
}

.att-scrub-line {
  display: block;
  white-space: nowrap;
}
`;
  fs.writeFileSync(p, s);
  console.log("✓ globals.css patched");
}
NODE

echo
echo "Done. Originals saved in $BK/ — restart 'pnpm dev' and hard-refresh."
