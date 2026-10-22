#!/usr/bin/env bash
# update-attlab-geist.sh
# Run from the project root (the folder that holds package.json and app/).
#   bash update-attlab-geist.sh
#
# What it does
#   1. Installs the `geist` package (self-hosted via next/font, builds offline)
#   2. app/layout.tsx   : loads Geist, removes the SF Pro preload links
#   3. app/globals.css  : removes every @font-face + Sofia/SF Pro reference,
#                         points both font tokens at Geist, tunes smoothing
#   4. Cleans leftover font mentions (AttTypeSystem comment, placeholder script)
#   5. Deletes the fonts folder (public/fonts)
set -euo pipefail

if [[ ! -f package.json || ! -f app/globals.css || ! -f app/layout.tsx ]]; then
  echo "✗ Run this from the project root (package.json + app/ not found)." >&2
  exit 1
fi

echo "→ 1/5  Installing Geist"
if [[ "${SKIP_INSTALL:-0}" != "1" ]]; then
  if command -v pnpm >/dev/null 2>&1; then
    pnpm add geist
  else
    npm install geist
  fi
else
  echo "   (skipped)"
fi

echo "→ 2-4/5  Updating source files"
node - <<'NODE'
const fs = require("fs");

const read = (p) => fs.readFileSync(p, "utf8");
const write = (p, s) => fs.writeFileSync(p, s);
const must = (cond, msg) => {
  if (!cond) {
    console.error("✗ " + msg);
    process.exit(1);
  }
};

/* ───────────── app/layout.tsx ───────────── */
{
  const p = "app/layout.tsx";
  let s = read(p);

  if (!s.includes('from "geist/font/sans"')) {
    s = s.replace(
      /(import "\.\/globals\.css";\n)/,
      `$1import { GeistSans } from "geist/font/sans";\n`,
    );
  }

  s = s.replace(
    /\/\/ NOTE: Sofia Pro is loaded[\s\S]*?so the app builds offline\.\n/,
    "// Geist (variable, 100–900) is self-hosted by the `geist` package through\n" +
      "// next/font, so there is no network request at build or run time.\n",
  );

  // remove the SF Pro preload links
  s = s.replace(
    /[ \t]*<link\s+rel="preload"\s+href="\/fonts\/[^"]*"[\s\S]*?\/>\n/g,
    "",
  );

  // attach the font variable class to <html>
  if (!s.includes("GeistSans.variable")) {
    s = s.replace(
      /<html\s+lang="en-KE"/,
      '<html\n      lang="en-KE"\n      className={GeistSans.variable}',
    );
  }

  must(!/SFPro|Sofia|\/fonts\//.test(s), "layout.tsx still has old font references");
  must(s.includes("GeistSans.variable"), "could not attach Geist to <html>");
  write(p, s);
}

/* ───────────── app/globals.css ───────────── */
{
  const p = "app/globals.css";
  let s = read(p);

  // 1. header comment + every @font-face block
  s = s.replace(
    /\/\* =+\n\s+FONTS — Sofia Pro[\s\S]*?\*\/\n\n(?:@font-face\s*\{[\s\S]*?\}\n\n?)+/,
    "",
  );
  must(!/@font-face/.test(s), "an @font-face block is still present");

  // 2. font tokens (both previously pointed at Sofia Pro)
  s = s.replace(
    /\/\* type — one family everywhere \*\/\n\s+--att-font-sans:[^\n]*\n\s+--att-font-mono:[^\n]*\n/,
    "/* type — one family everywhere: Geist (loaded in app/layout.tsx via next/font) */\n" +
      "  --att-font-sans: var(--font-geist-sans), sans-serif;\n" +
      "  --att-font-mono: var(--att-font-sans);\n",
  );
  must(
    s.includes("--att-font-sans: var(--font-geist-sans)"),
    "could not set the font tokens",
  );

  // 3. smoothing on <html>
  s = s.replace(
    /html \{\n  scroll-behavior: smooth;\n  text-rendering: optimizeLegibility;\n/,
    "html {\n  scroll-behavior: smooth;\n" +
      "  text-rendering: optimizeLegibility;\n" +
      "  /* Geist smoothing: grayscale AA on the root so text never flips between\n" +
      "     subpixel and grayscale when a layer is promoted during scroll. */\n" +
      "  -webkit-font-smoothing: antialiased;\n" +
      "  -moz-osx-font-smoothing: grayscale;\n" +
      "  font-optical-sizing: auto;\n" +
      "  font-kerning: normal;\n" +
      "  font-synthesis: none;\n",
  );
  must(s.includes("font-synthesis: none"), "could not add smoothing to html");

  // 4. comment that still names Sofia Pro
  s = s.replace(
    "One family (Sofia Pro, via --att-font-sans)",
    "One family (Geist, via --att-font-sans)",
  );

  must(
    !/Sofia|SF ?Pro|SFPro|\/fonts\//i.test(s),
    "globals.css still has old font references",
  );
  write(p, s);
}

/* ───────────── AttTypeSystem comment ───────────── */
{
  const p = "components/projects/AttTypeSystem.tsx";
  if (fs.existsSync(p)) {
    let s = read(p);
    s = s.replace(
      /For production, self-host the files in\s+\/public\/fonts and add @font-face to globals\.css instead\./,
      "For production, self-host the files with next/font instead.",
    );
    write(p, s);
  }
}

/* ───────────── placeholder SVG script ───────────── */
{
  const p = "scripts/aln-placeholders.mjs";
  if (fs.existsSync(p)) {
    let s = read(p);
    s = s.replace('"Helvetica, Arial, sans-serif"', '"Geist, sans-serif"');
    s = s.replace('"Menlo, Consolas, monospace"', '"Geist, sans-serif"');
    write(p, s);
  }
}
NODE

echo "→ 5/5  Deleting fonts folder"
removed=0
while IFS= read -r d; do
  rm -rf "$d"
  echo "   removed $d"
  removed=1
done < <(find . -type d -name fonts -not -path "./node_modules/*" -not -path "./.next/*" -not -path "./.git/*" 2>/dev/null)
if [[ $removed -eq 0 ]]; then
  echo "   (no fonts folder found, already gone)"
fi

# clear the stale build cache so the new font is picked up
rm -rf .next

echo
echo "── Leftover font references (should list nothing) ──"
grep -rnIE "Sofia|SF ?Pro|SFPro|@font-face|/fonts/" app components lib scripts \
  --include=*.ts --include=*.tsx --include=*.css --include=*.mjs || echo "   none ✓"

echo
echo "✓ Done. Start the app with:  pnpm dev"
