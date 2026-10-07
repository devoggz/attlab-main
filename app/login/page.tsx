"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttButton } from "@/components/buttons/AttButton";
import { login } from "@/lib/api/auth";
import { setSession } from "@/lib/auth/session";
import { ApiError } from "@/lib/api/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | undefined>();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(undefined);
    try {
      const session = await login(email);
      setSession(session);
      router.push("/portal");
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AttSection>
      <AttContainer className="max-w-md">
        <AttPageHeader
          eyebrow="CLIENT LOGIN"
          title="Welcome back."
          description="Enter the email you used for your quote request."
        />
        <form onSubmit={handleSubmit} className="mt-8">
          <label className="att-label mb-1.5 block" htmlFor="login-email">
            Email
          </label>
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="att-body w-full border border-[var(--att-line)] bg-[var(--att-white)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--att-black)]"
            placeholder="you@organisation.org"
          />
          {error && <p className="att-mono mt-2 text-xs text-red-700">{error}</p>}
          <div className="mt-6">
            <AttButton type="submit" disabled={submitting}>
              {submitting ? "Signing in…" : "Sign in"}
            </AttButton>
          </div>
        </form>
        <p className="att-body mt-8 text-sm text-[var(--att-black)]/50">
          No account yet? Submitting a quote request creates one automatically.
        </p>
      </AttContainer>
    </AttSection>
  );
}
