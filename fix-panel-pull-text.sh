#!/usr/bin/env bash
# Lifts the panel pull-text above the paired portrait (reduced opacity).
# Run from the project root:  bash fix-panel-pull-text.sh
set -euo pipefail

FILE="components/projects/AttExhibitionPanel.tsx"
[ -f "$FILE" ] || { echo "Not found: $FILE (run from project root)"; exit 1; }

python3 - "$FILE" <<'PY'
import sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()

if "aln-pull-over" in s:
    print("Already applied, nothing to do."); sys.exit(0)

def swap(old, new):
    global s
    if s.count(old) != 1:
        sys.exit(f"Expected exactly one match, found {s.count(old)} for:\n{old[:80]}...")
    s = s.replace(old, new)

# 1) Frame keeps only the scrim; the text moves out.
swap('''                {panel.pull && (
                  <>
                    <div
                      aria-hidden="true"
                      className="aln-scrim pointer-events-none absolute inset-0"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-[clamp(1rem,2.4vw,2rem)]">
                      <p className="aln-pull">{panel.pull}</p>
                    </div>
                  </>
                )}
''','''                {panel.pull && (
                  <div
                    aria-hidden="true"
                    className="aln-scrim pointer-events-none absolute inset-0"
                  />
                )}
''')

# 2) Wrap the main figure so the text can be a sibling layer.
swap('''            <figure data-fx="text" className="att-plate att-work-card">''',
'''            <div className="relative">
            <figure data-fx="text" className="att-plate att-work-card">''')

# 3) Pull text above the paired portrait (z-20 > its z-10), softened.
swap('''            </figure>

            {pairedImage && (''','''            </figure>

            {panel.pull && (
              <div
                data-fx="text"
                className="aln-pull-over pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2 p-[clamp(1rem,2.4vw,2rem)] opacity-65"
              >
                <p className="aln-pull">{panel.pull}</p>
              </div>
            )}
            </div>

            {pairedImage && (''')

open(path, "w", encoding="utf-8").write(s)
print("Patched", path)
PY

echo "Done. Optional: pnpm exec prettier --write $FILE"
