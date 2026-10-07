"use client";

import { useRef } from "react";
import { X } from "lucide-react";

const ACCEPTED = ".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.zip";
const MAX_SIZE_BYTES = 25 * 1024 * 1024;

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AttFileUpload({
  files,
  onChange,
  error,
}: {
  files: File[];
  onChange: (files: File[]) => void;
  error?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  function addFiles(incoming: FileList | null) {
    if (!incoming) return;
    const next = [...files];
    for (const file of Array.from(incoming)) {
      if (file.size > MAX_SIZE_BYTES) continue;
      next.push(file);
    }
    onChange(next);
  }

  function removeFile(index: number) {
    onChange(files.filter((_, i) => i !== index));
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="att-card w-full border-dashed p-8 text-center transition-colors hover:border-[var(--att-black)]"
      >
        <p className="att-eyebrow mb-2">UPLOAD BRIEF</p>
        <p className="att-body text-[var(--att-black)]/60">
          Click to choose files — PDF, DOCX, XLSX, JPG, PNG, ZIP (max 25MB each)
        </p>
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ACCEPTED}
        className="hidden"
        onChange={(e) => addFiles(e.target.files)}
      />

      {error && <p className="att-mono mt-2 text-xs text-red-700">{error}</p>}

      {files.length > 0 && (
        <ul className="mt-4 space-y-2">
          {files.map((file, i) => (
            <li
              key={`${file.name}-${i}`}
              className="att-mono flex items-center justify-between border border-[var(--att-line)] px-3 py-2 text-xs"
            >
              <span className="truncate">{file.name}</span>
              <span className="flex items-center gap-3 text-[var(--att-black)]/50">
                {formatSize(file.size)}
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  aria-label={`Remove ${file.name}`}
                  className="text-[var(--att-black)] hover:text-[var(--att-signal)]"
                >
                  <X size={14} />
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
