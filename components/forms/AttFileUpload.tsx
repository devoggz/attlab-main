"use client";

import { useRef, useState } from "react";
import { CircleAlert, FileText, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const ACCEPTED = ".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.zip";
const ALLOWED_EXT = ACCEPTED.split(",");
const MAX_SIZE_BYTES = 25 * 1024 * 1024;

// Readable in both themes: a darkened red on light, a lightened red on dark.
const ERROR_COLOR =
  "text-[color-mix(in_srgb,var(--att-signal)_65%,var(--att-black))]";

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const extOf = (name: string) => name.slice(name.lastIndexOf(".")).toLowerCase();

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
  const [dragging, setDragging] = useState(false);
  const [rejected, setRejected] = useState<string[]>([]);

  function addFiles(incoming: FileList | File[] | null) {
    if (!incoming) return;
    const next = [...files];
    const problems: string[] = [];

    for (const file of Array.from(incoming)) {
      if (!ALLOWED_EXT.includes(extOf(file.name))) {
        problems.push(`${file.name} isn't a supported file type.`);
      } else if (file.size > MAX_SIZE_BYTES) {
        problems.push(`${file.name} is larger than 25 MB.`);
      } else if (
        next.some(
          (f) =>
            f.name === file.name &&
            f.size === file.size &&
            f.lastModified === file.lastModified,
        )
      ) {
        // already added — ignore silently
      } else {
        next.push(file);
      }
    }

    setRejected(problems);
    onChange(next);
    if (inputRef.current) inputRef.current.value = ""; // allow re-picking the same file
  }

  function removeFile(index: number) {
    onChange(files.filter((_, i) => i !== index));
  }

  const messages = [...(error ? [error] : []), ...rejected];

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex w-full flex-col items-center gap-3 rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors",
          dragging
            ? "border-[var(--att-signal)] bg-[var(--att-signal)]/10"
            : "border-[var(--att-black)]/45 bg-[var(--att-paper)] hover:border-[var(--att-black)]",
        )}
      >
        <span
          aria-hidden="true"
          className="grid size-12 place-items-center rounded-full bg-[var(--att-black)] text-[var(--att-paper)]"
        >
          <Upload size={20} />
        </span>
        <span className="text-base font-semibold text-[var(--att-black)]">
          Drop files here, or <span className="underline">browse</span>
        </span>
        <span className="max-w-sm text-sm text-[var(--att-black)]/70">
          PDF, DOC, DOCX, XLS, XLSX, JPG, PNG or ZIP — up to 25 MB each.
        </span>
      </button>

      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ACCEPTED}
        className="hidden"
        tabIndex={-1}
        aria-label="Upload brief files"
        onChange={(e) => addFiles(e.target.files)}
      />

      {messages.length > 0 && (
        <ul role="alert" className={cn("mt-3 space-y-1 text-sm", ERROR_COLOR)}>
          {messages.map((m) => (
            <li key={m} className="flex items-start gap-1.5">
              <CircleAlert
                size={16}
                className="mt-0.5 flex-none"
                aria-hidden="true"
              />
              {m}
            </li>
          ))}
        </ul>
      )}

      {files.length > 0 && (
        <ul className="mt-5 space-y-2" aria-label="Attached files">
          {files.map((file, i) => (
            <li
              key={`${file.name}-${file.size}-${i}`}
              className="flex items-center gap-3 rounded-lg border border-[var(--att-line)] bg-[var(--att-paper)] px-3.5 py-2.5"
            >
              <FileText
                size={18}
                className="flex-none text-[var(--att-black)]/70"
                aria-hidden="true"
              />
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-[var(--att-black)]">
                {file.name}
              </span>
              <span className="flex-none text-sm text-[var(--att-black)]/70">
                {formatSize(file.size)}
              </span>
              <button
                type="button"
                onClick={() => removeFile(i)}
                aria-label={`Remove ${file.name}`}
                className="grid size-8 flex-none place-items-center rounded-full text-[var(--att-black)] transition-colors hover:bg-[var(--att-black)]/10"
              >
                <X size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
