"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";

export type LightboxItem = {
  src: string;
  alt: string;
  caption?: string;
  fit?: "cover" | "contain";
};

type Props = {
  items: LightboxItem[];
  /** null = closed */
  index: number | null;
  onClose: () => void;
  onIndexChange: (next: number) => void;
};

const pill =
  "att-button att-button-secondary gap-0! px-4! py-2! text-[0.78rem]! leading-none!";

/**
 * Full-screen viewer. Esc closes, ← / → step through, Tab stays inside, the
 * page behind doesn't scroll, and focus returns to the tile you opened.
 */
export function AttLightbox({ items, index, onClose, onIndexChange }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;

  // Lock scroll + manage focus while open.
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [isOpen]);

  // Keyboard.
  useEffect(() => {
    if (index === null) return;
    const last = items.length - 1;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key === "ArrowRight")
        return onIndexChange(index >= last ? 0 : index + 1);
      if (e.key === "ArrowLeft")
        return onIndexChange(index <= 0 ? last : index - 1);

      if (e.key === "Tab" && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll<HTMLElement>("button");
        if (nodes.length === 0) return;
        const first = nodes[0];
        const end = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          end.focus();
        } else if (!e.shiftKey && document.activeElement === end) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onIndexChange]);

  if (index === null || !items[index]) return null;

  const item = items[index];
  const last = items.length - 1;
  const many = items.length > 1;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="att-lightbox fixed inset-0 z-50 flex flex-col bg-(--att-paper)/95 backdrop-blur-md"
    >
      <div className="flex items-center justify-between px-(--att-gutter) py-4">
        <p className="att-index">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className={pill}>
          Close
        </button>
      </div>

      {/* Stage — clicking the empty space closes, like most viewers. */}
      <div
        className="relative min-h-0 flex-1 px-(--att-gutter)"
        onClick={onClose}
      >
        <div className="att-lightbox-stage relative size-full">
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            fill
            sizes="100vw"
            quality={85}
            className={cn(
              "att-lightbox-img rounded-sm object-contain",
              item.fit === "contain" && "bg-white",
            )}
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-6 px-(--att-gutter) py-4">
        <p className="att-body min-w-0 text-[0.9rem]! text-(--att-black)/70!">
          {item.caption ?? ""}
        </p>
        {many && (
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => onIndexChange(index <= 0 ? last : index - 1)}
              className={pill}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => onIndexChange(index >= last ? 0 : index + 1)}
              className={pill}
            >
              →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
