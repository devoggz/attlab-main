"use client";

import { useEffect } from "react";

/** Anything inside these is treated as protected project imagery. */
const PROTECTED = ".att-work-media, .att-plate, .att-lightbox";

/**
 * Mounted once. Stops the browser's image context menu ("Save image as…"),
 * dragging an image to the desktop, and iOS long-press save on project images.
 * Forms, links and text elsewhere on the page behave normally.
 */
export function AttImageGuard() {
  useEffect(() => {
    const inProtected = (t: EventTarget | null) =>
      t instanceof Element && t.closest(PROTECTED) !== null;

    const block = (e: Event) => {
      if (inProtected(e.target)) e.preventDefault();
    };

    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);

  return null;
}
