"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock } from "lucide-react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttButton } from "@/components/buttons/AttButton";

/** Password screen for the private CV page. Verified on the server. */
export function AttCvGate() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(undefined);
    try {
      const res = await fetch("/api/cv/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.success) {
        setError(json?.error?.message ?? "Something went wrong.");
        return;
      }
      router.refresh();
    } catch {
      setError("Couldn't reach the server. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AttSection className="relative isolate flex min-h-[calc(100svh-4rem)] items-center">
      <AttContainer className="max-w-3xl">
        <p className="att-eyebrow mb-(--att-sp-md)">Private</p>
        <h1 className="att-mega text-balance">
          This page is
          <br />
          <span className="att-mega-accent">by invitation</span>
          <span className="att-dot" aria-hidden="true" />
          <span className="sr-only">.</span>
        </h1>
        <p className="att-body mt-(--att-sp-md) max-w-120 text-(--att-black)/70">
          Enter the password you were given to view the CV.
        </p>

        <form
          onSubmit={submit}
          className="mt-(--att-sp-lg) flex max-w-xl flex-col gap-(--att-sp-sm) sm:flex-row sm:items-start"
        >
          <div className="flex-1">
            <label htmlFor="cv-password" className="sr-only">
              Password
            </label>
            <div
              className={`group flex items-center gap-2 rounded-full border bg-(--att-white) px-5 transition-colors focus-within:border-(--att-black) ${
                error ? "border-(--att-signal)" : "border-(--att-line)"
              }`}
            >
              <Lock
                size={16}
                aria-hidden="true"
                className="shrink-0 text-(--att-black)/50 transition-colors group-focus-within:text-(--att-signal)"
              />
              <input
                id="cv-password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                autoFocus
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(undefined);
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "cv-password-error" : undefined}
                placeholder="Password"
                className="att-body min-w-0 flex-1 bg-transparent py-3 outline-none placeholder:text-(--att-black)/40"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? "Hide password" : "Show password"}
                className="shrink-0 p-1 text-(--att-black)/55 transition-colors hover:text-(--att-black)"
              >
                {show ? (
                  <EyeOff size={16} aria-hidden="true" />
                ) : (
                  <Eye size={16} aria-hidden="true" />
                )}
              </button>
            </div>
            <p
              id="cv-password-error"
              role="alert"
              className="att-mono mt-2 min-h-5 pl-5 text-xs text-(--att-signal)"
            >
              {error}
            </p>
          </div>
          <AttButton
            type="submit"
            arrow
            disabled={busy || !password}
            className="sm:mt-px"
          >
            {busy ? "Checking…" : "View CV"}
          </AttButton>
        </form>
      </AttContainer>
    </AttSection>
  );
}
