"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttButton } from "@/components/buttons/AttButton";
import { adminLogin } from "@/lib/api/admin";
import { setAdminSession } from "@/lib/auth/adminSession";
import { ApiError } from "@/lib/api/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | undefined>();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(undefined);
    try {
      const session = await adminLogin(email, password);
      setAdminSession(session);
      router.push("/admin");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AttSection>
      <AttContainer className="max-w-md">
        <AttPageHeader
          eyebrow="STAFF LOGIN"
          title="ATTLAB admin."
          description="Sign in with your staff email and password."
        />
        <form onSubmit={handleSubmit} className="mt-8">
          <label className="att-label mb-1.5 block" htmlFor="admin-email">
            Email
          </label>
          <input
            id="admin-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="att-body w-full border border-(--att-line) bg-(--att-white) px-3 py-2.5 outline-none transition-colors focus:border-(--att-black)"
            placeholder="you@attlab.studio"
          />
          <label className="att-label mt-4 mb-1.5 block" htmlFor="admin-password">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="att-body w-full border border-(--att-line) bg-(--att-white) px-3 py-2.5 outline-none transition-colors focus:border-(--att-black)"
          />
          {error && <p className="att-mono mt-2 text-xs text-red-700">{error}</p>}
          <div className="mt-6">
            <AttButton type="submit" disabled={submitting}>
              {submitting ? "Signing in…" : "Sign in"}
            </AttButton>
          </div>
        </form>
      </AttContainer>
    </AttSection>
  );
}
