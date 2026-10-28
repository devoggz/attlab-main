"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AttButton } from "@/components/buttons/AttButton";

/** Clears the access cookie and returns to the password screen. */
export function AttCvLock({ className }: { className?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function lock() {
    setBusy(true);
    try {
      await fetch("/api/cv/unlock", { method: "DELETE" });
    } finally {
      router.refresh();
      setBusy(false);
    }
  }

  return (
    <AttButton
      variant="secondary"
      onClick={lock}
      disabled={busy}
      className={className}
    >
      {busy ? "Locking…" : "Lock page"}
    </AttButton>
  );
}
