#!/usr/bin/env bash
#
# install-cv.sh — adds the private /cv page to the ATTLAB site.
# Run from the project root:   bash install-cv.sh
#
# Adds:
#   app/(site)/cv/page.tsx            the private CV page (+ password gate)
#   app/api/cv/unlock/route.ts        POST = unlock, DELETE = lock
#   lib/server/cv-access.ts           password check + signed httpOnly cookie
#   lib/content/cv.ts                 CV content (edit this to update the CV)
#   components/cv/AttCvGate.tsx       password screen
#   components/cv/AttCvLock.tsx       "Lock page" button
#   components/cv/AttCvExperience.tsx experience accordion
# Edits:
#   app/robots.ts                     adds /cv to Disallow
#
# Existing files at those paths are backed up as <file>.bak before overwrite.
set -euo pipefail

if [ ! -f package.json ] || [ ! -d app ] || [ ! -f components/buttons/AttButton.tsx ]; then
  echo "✗ Run this from the root of the ATTLAB project (package.json + app/ + components/)." >&2
  exit 1
fi

write() {
  local path="$1"
  mkdir -p "$(dirname "$path")"
  if [ -f "$path" ]; then cp "$path" "$path.bak"; echo "  backed up  $path.bak"; fi
  cat > "$path"
  echo "  wrote      $path"
}

echo "Installing private CV page…"

write 'app/(site)/cv/page.tsx' <<'__ATT_CV_EOF__'
import type { Metadata } from "next";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttColumnRules } from "@/components/layout/AttColumnRules";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { AttHeroGrid } from "@/components/home/AttHeroGrid";
import { AttCvGate } from "@/components/cv/AttCvGate";
import { AttCvLock } from "@/components/cv/AttCvLock";
import { AttCvExperience } from "@/components/cv/AttCvExperience";
import { hasCvAccess } from "@/lib/server/cv-access";
import {
  cvAdditional,
  cvCapabilities,
  cvEducation,
  cvExperience,
  cvProfile,
  cvProjects,
  cvRecognition,
  cvTools,
} from "@/lib/content/cv";

// Private page: never indexed, never cached, no canonical / social card.
export const metadata: Metadata = {
  title: "Ken Govoga — CV",
  robots: { index: false, follow: false, nocache: true },
};
export const dynamic = "force-dynamic";

const rule = "border-t border-(--att-line)";

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
      {n} {children}
    </p>
  );
}

function Contact({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="att-label">{label}</span>
      {href ? (
        <a
          href={href}
          className="att-body break-all text-(--att-black) underline-offset-4 transition-colors hover:text-(--att-signal) hover:underline"
        >
          {value}
        </a>
      ) : (
        <span className="att-body text-(--att-black)">{value}</span>
      )}
    </div>
  );
}

export default async function CvPage() {
  if (!(await hasCvAccess())) return <AttCvGate />;

  const p = cvProfile;

  return (
    <>
      <AttScrollFx />

      {/* 01 INTRODUCTION */}
      <AttSection data-glow-host className="relative isolate overflow-hidden">
        <AttHeroGrid />
        <AttContainer>
          <Eyebrow n="01">Curriculum vitae</Eyebrow>
          <h1 data-fx="title" className="att-mega text-balance">
            {p.name}
            <br />
            <span className="att-mega-accent">{p.title}</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h1>

          <div className="mt-(--att-sp-lg) grid gap-(--att-sp-md) md:grid-cols-4 lg:mt-(--att-sp-xl)">
            <div
              data-fx="text"
              className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:col-start-3 md:pl-2"
            >
              <p className="att-body max-w-136 text-[1.15rem]! leading-snug! md:text-[1.3rem]!">
                {p.summary[0]}
              </p>
              <p className="att-body max-w-136 text-(--att-black)/70">
                {p.summary[1]}
              </p>
            </div>
          </div>

          <div
            data-fx="text"
            className="mt-(--att-sp-lg) grid grid-cols-2 gap-(--att-sp-md) border-t border-(--att-black)/15 pt-(--att-sp-md) md:grid-cols-4"
          >
            <Contact label="Based" value={p.location} />
            <Contact label="Focus" value={p.disciplines.join(" · ")} />
            {p.email && (
              <Contact label="Email" value={p.email} href={`mailto:${p.email}`} />
            )}
            {p.phone && (
              <Contact
                label="Phone"
                value={p.phone}
                href={`tel:${p.phone.replace(/\s+/g, "")}`}
              />
            )}
            {p.portfolio && (
              <Contact label="Portfolio" value={p.portfolio} href={p.portfolio} />
            )}
            <Contact
              label="LinkedIn"
              value={p.linkedinLabel}
              href={p.linkedin}
            />
          </div>

          <div
            data-fx="text"
            className="mt-(--att-sp-lg) flex flex-wrap items-center gap-(--att-sp-sm)"
          >
            {/* Download action intentionally not wired yet. */}
            <AttButton type="button" arrow>
              Download CV
            </AttButton>
            <AttCvLock />
          </div>
        </AttContainer>
      </AttSection>

      {/* 02 CORE CAPABILITIES */}
      <AttSection className={rule}>
        <AttContainer>
          <Eyebrow n="02">Core capabilities</Eyebrow>
          <h2 data-fx="title" className="att-mega text-balance">
            Brand, product
            <br />
            <span className="att-mega-accent">and the systems between</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h2>

          <ul
            data-fx="stagger"
            className="mt-(--att-sp-lg) grid sm:grid-cols-2 lg:mt-(--att-sp-xl) lg:grid-cols-3"
          >
            {cvCapabilities.map((c, i) => (
              <li
                key={c}
                className="group flex items-baseline gap-(--att-sp-sm) border-t border-(--att-black)/15 py-(--att-sp-md) transition-colors duration-300 hover:bg-(--att-black)/4 sm:pr-(--att-sp-md)"
              >
                <span className="att-index transition-colors duration-300 group-hover:text-(--att-signal)">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="att-heading text-[clamp(1.05rem,1.3vw,1.3rem)]! transition-transform duration-300 group-hover:translate-x-1">
                  {c}
                </span>
              </li>
            ))}
          </ul>
        </AttContainer>
      </AttSection>

      {/* 03 EXPERIENCE */}
      <AttSection className={rule}>
        <AttContainer>
          <Eyebrow n="03">Professional experience</Eyebrow>
          <h2 data-fx="title" className="att-mega text-balance">
            Where the work
            <br />
            <span className="att-mega-accent">has happened</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h2>
          <div className="mt-(--att-sp-lg) lg:mt-(--att-sp-xl)">
            <AttCvExperience roles={cvExperience} />
          </div>
        </AttContainer>
      </AttSection>

      {/* 04 SELECTED DIGITAL PROJECTS */}
      <AttSection className={rule}>
        <AttContainer>
          <Eyebrow n="04">Selected digital projects</Eyebrow>
          <h2 data-fx="title" className="att-mega text-balance">
            Built, not
            <br />
            <span className="att-mega-accent">just designed</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h2>

          <div
            data-fx="stagger"
            className="mt-(--att-sp-lg) grid gap-(--att-sp-md) lg:mt-(--att-sp-xl) lg:grid-cols-3"
          >
            {cvProjects.map((pr, i) => (
              <article
                key={pr.name}
                className="att-card group flex flex-col gap-(--att-sp-sm) p-(--att-sp-md) transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-(--att-signal)"
              >
                <span className="att-index transition-colors group-hover:text-(--att-signal)">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="att-heading">{pr.name}</h3>
                <p className="att-label">{pr.kind}</p>
                <p className="att-body text-(--att-black)/75">{pr.body}</p>
              </article>
            ))}
          </div>
        </AttContainer>
      </AttSection>

      {/* 05 TOOLS & TECHNOLOGIES */}
      <AttSection className={rule}>
        <AttContainer>
          <Eyebrow n="05">Tools &amp; technologies</Eyebrow>
          <AttColumnRules>
            <div
              data-fx="stagger"
              className="grid grid-cols-2 md:grid-cols-4"
            >
              {cvTools.map((t, i) => (
                <div
                  key={t.group}
                  className={`flex flex-col gap-(--att-sp-sm) py-(--att-sp-md) ${
                    i % 2 === 0 ? "pr-(--att-sp-sm)" : "pl-2"
                  } md:px-(--att-sp-sm) md:first:pl-0`}
                >
                  <h3 className="att-label">{t.group}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {t.items.map((it) => (
                      <li
                        key={it}
                        className="cursor-default rounded-full border border-(--att-black)/20 px-3 py-1 text-[0.78rem] text-(--att-black) transition-colors duration-200 hover:border-(--att-signal) hover:bg-(--att-signal) hover:text-[#0a0a0a]"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* 06 RECOGNITION · EDUCATION · ADDITIONAL */}
      <AttSection className={rule}>
        <AttContainer>
          <div data-fx="stagger" className="grid gap-(--att-sp-lg) md:grid-cols-3">
            <div className="flex flex-col gap-(--att-sp-xs) border-t border-(--att-black)/15 pt-(--att-sp-md)">
              <p className="att-eyebrow">06 Recognition</p>
              <h3 className="att-heading">{cvRecognition.award}</h3>
              <p className="att-body text-(--att-black)/80">
                {cvRecognition.category}
              </p>
              <p className="att-label">{cvRecognition.body}</p>
            </div>

            <div className="flex flex-col gap-(--att-sp-xs) border-t border-(--att-black)/15 pt-(--att-sp-md)">
              <p className="att-eyebrow">07 Education</p>
              {cvEducation.map((e) => (
                <div key={e.title} className="flex flex-col gap-(--att-sp-xs)">
                  <h3 className="att-heading">{e.title}</h3>
                  <p className="att-label">{e.body}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-(--att-sp-xs) border-t border-(--att-black)/15 pt-(--att-sp-md)">
              <p className="att-eyebrow">08 Additional</p>
              {cvAdditional.map((a) => (
                <p key={a} className="att-heading">
                  {a}
                </p>
              ))}
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {/* CLOSING */}
      <AttSection className={rule}>
        <AttContainer className="flex flex-col items-center text-center">
          <h2
            data-fx="title"
            className="att-mega text-balance text-center"
          >
            Take it
            <br />
            <span className="att-mega-accent">with you</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">.</span>
          </h2>
          <div
            data-fx="text"
            className="mt-(--att-sp-lg) flex flex-wrap items-center justify-center gap-(--att-sp-sm)"
          >
            {/* Download action intentionally not wired yet. */}
            <AttButton type="button" arrow>
              Download CV
            </AttButton>
            <AttCvLock />
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}
__ATT_CV_EOF__
write 'app/api/cv/unlock/route.ts' <<'__ATT_CV_EOF__'
import { cookies } from "next/headers";
import { route, ok, readJson, HttpError } from "@/lib/server/http";
import {
  CV_COOKIE,
  checkCvPassword,
  cvCookieOptions,
  issueCvToken,
} from "@/lib/server/cv-access";

export const dynamic = "force-dynamic";

/** POST { password } → sets the access cookie. */
export const POST = route(async (req) => {
  const body = await readJson<{ password?: string }>(
    req,
    "INVALID_BODY",
    "Password is required.",
  );
  const password = body.password ?? "";
  if (!password) {
    throw new HttpError(400, "INVALID_BODY", "Password is required.");
  }

  if (!checkCvPassword(password)) {
    // Small delay makes guessing slow without blocking real use.
    await new Promise((r) => setTimeout(r, 600));
    throw new HttpError(401, "WRONG_PASSWORD", "That password isn't right.");
  }

  (await cookies()).set(CV_COOKIE, issueCvToken(), cvCookieOptions);
  return ok({ unlocked: true });
});

/** DELETE → clears the access cookie (lock the page again). */
export const DELETE = route(async () => {
  (await cookies()).set(CV_COOKIE, "", { ...cvCookieOptions, maxAge: 0 });
  return ok({ unlocked: false });
});
__ATT_CV_EOF__
write 'components/cv/AttCvExperience.tsx' <<'__ATT_CV_EOF__'
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { CvRole } from "@/lib/content/cv";

/**
 * Experience as an accordion, reusing the site's .att-acc-* rows so the
 * hover, signal-red and open/close motion match the services accordion.
 * The most recent role starts open; "Expand all" opens the lot.
 */
export function AttCvExperience({ roles }: { roles: readonly CvRole[] }) {
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set([0]));
  const allOpen = open.size === roles.length;

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div>
      <div className="mb-(--att-sp-sm) flex justify-end">
        <button
          type="button"
          onClick={() =>
            setOpen(allOpen ? new Set() : new Set(roles.map((_, i) => i)))
          }
          className="att-label cursor-pointer transition-colors hover:text-(--att-signal)"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <ul className="border-b border-(--att-black)/15">
        {roles.map((r, i) => {
          const isOpen = open.has(i);
          return (
            <li
              key={`${r.org}-${i}`}
              data-open={isOpen}
              className="att-acc-row border-t border-(--att-black)/15"
            >
              <button
                type="button"
                id={`cv-role-${i}`}
                aria-expanded={isOpen}
                aria-controls={`cv-role-panel-${i}`}
                onClick={() => toggle(i)}
                className="grid w-full cursor-pointer grid-cols-[1fr_auto] items-start gap-x-(--att-sp-md) gap-y-(--att-sp-2xs) py-(--att-sp-md) text-left md:grid-cols-[1fr_2fr_1fr_auto]"
              >
                <span className="att-index order-2 col-span-2 flex items-baseline gap-3 md:order-none md:col-span-1">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span className="att-label">{r.period ?? ""}</span>
                </span>

                <span className="col-start-1 md:col-start-auto">
                  <span className="att-mega att-mega-sm att-acc-title block">
                    {r.org}
                  </span>
                  <span className="att-body mt-1 block text-(--att-black)/75">
                    {r.role}
                  </span>
                </span>

                <span className="att-label hidden self-center md:block">
                  {r.note ?? ""}
                </span>

                <span
                  aria-hidden="true"
                  className="att-acc-toggle col-start-2 row-start-1 flex size-9 shrink-0 items-center justify-center self-center rounded-full border border-(--att-black)/25 md:col-start-auto md:row-start-auto"
                >
                  <ChevronDown size={16} />
                </span>
              </button>

              <div
                id={`cv-role-panel-${i}`}
                role="region"
                aria-labelledby={`cv-role-${i}`}
                className="att-acc-panel"
                data-open={isOpen}
              >
                <div>
                  <ul className="grid gap-(--att-sp-xs) pb-(--att-sp-lg) md:grid-cols-[1fr_2fr_1fr_auto] md:gap-x-(--att-sp-md)">
                    {r.note && (
                      <li className="att-label md:hidden">{r.note}</li>
                    )}
                    {r.points.map((p, j) => (
                      <li
                        key={j}
                        className="att-body relative max-w-136 pl-5 text-(--att-black)/80 before:absolute before:top-[0.6em] before:left-0 before:size-[0.4em] before:bg-(--att-signal) md:col-start-2"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
__ATT_CV_EOF__
write 'components/cv/AttCvGate.tsx' <<'__ATT_CV_EOF__'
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
__ATT_CV_EOF__
write 'components/cv/AttCvLock.tsx' <<'__ATT_CV_EOF__'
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
__ATT_CV_EOF__
write 'lib/content/cv.ts' <<'__ATT_CV_EOF__'
/**
 * Ken Govoga — CV content. Single source of truth for the /cv page and,
 * later, the downloadable CV. Edit here; nothing else needs to change.
 *
 * Leave `email` / `phone` / `portfolio` empty to hide them on the page.
 */
type CvProfile = {
  name: string;
  title: string;
  disciplines: readonly string[];
  location: string;
  email: string;
  phone: string;
  portfolio: string;
  linkedin: string;
  linkedinLabel: string;
  summary: readonly [string, string];
};

export const cvProfile: CvProfile = {
  name: "Ken Govoga",
  title: "Brand & Digital Product Architect",
  disciplines: ["UX/UI", "AI & Workflow Automation"],
  location: "Kenya",
  email: "", // TODO: add
  phone: "", // TODO: add
  portfolio: "", // TODO: add
  linkedin: "https://linkedin.com/in/ken-govoga-4a18b7101",
  linkedinLabel: "linkedin.com/in/ken-govoga-4a18b7101",
  summary: [
    "Multidisciplinary creative and digital professional working at the intersection of brand identity, visual communication, digital product design and business automation.",
    "Translates complex organisational needs into clear brand systems, useful digital experiences and more efficient workflows — blending design leadership, hands-on execution and technical problem-solving, from concept through delivery.",
  ],
};

export const cvCapabilities = [
  "Brand strategy & identity systems",
  "Art direction & visual communication",
  "UX/UI & digital product design",
  "Web design & development",
  "AI & workflow automation",
  "CRM & client operations",
  "Systems integration & internal tools",
  "Creative production — print, photo, film",
  "Stakeholder collaboration",
  "Project delivery",
] as const;

export type CvRole = {
  org: string;
  role: string;
  note?: string;
  period?: string;
  points: readonly string[];
};

export const cvExperience: readonly CvRole[] = [
  {
    org: "Attlab",
    role: "Founder / Brand & Digital Systems Lead",
    note: "Independent visual communication and digital systems studio",
    period: "Present",
    points: [
      "Lead brand, digital and communication solutions spanning identity, advertising, web experiences and creative production.",
      "Design and develop digital platforms, interfaces and operational workflows that help organisations communicate clearly and work more efficiently.",
      "Explore AI-enabled automation, CRM workflows, systems integration and internal tools to reduce repetitive work and improve delivery.",
      "Manage projects from discovery and concept through design, implementation and handover.",
    ],
  },
  {
    org: "ALN Africa",
    role: "Lead Graphic & Web Designer",
    points: [
      "Led graphic and web design supporting regional communications, business development and professional-services marketing.",
      "Developed visual assets and digital experiences aligned with brand standards and the needs of lawyers, business development teams and other stakeholders.",
      "Paired design craft with practical process improvements to make recurring communication work more consistent and efficient.",
    ],
  },
  {
    org: "Anjarwalla & Khanna",
    role: "Senior Graphic & Web Designer",
    period: "Dec 2020 – Feb 2024",
    note: "3 years, 3 months",
    points: [
      "Delivered graphic and web design across a leading law firm's communications and business development needs.",
      "Produced branded marketing and communication materials for a range of audiences and business priorities.",
      "Worked with internal stakeholders to turn complex information into clear, professional visual communication.",
    ],
  },
  {
    org: "Nilepay PLC",
    role: "Senior Graphic & Web Designer",
    points: [
      "Created visual communication and digital design assets supporting brand presence and business communication.",
      "Applied design thinking across digital and print touchpoints to improve clarity, consistency and usability.",
    ],
  },
  {
    org: "Tazama Digital Studios",
    role: "Graphic Designer & Photographer",
    points: [
      "Produced graphic design and photography for client communication and creative projects.",
      "Supported visual production from concept and capture through editing and final delivery.",
    ],
  },
  {
    org: "Ligent",
    role: "Junior Graphic Designer",
    points: [
      "Supported design production and the development of visual assets for client and business needs.",
      "Built foundational experience in visual design, creative execution and collaborative delivery.",
    ],
  },
];

export const cvProjects = [
  {
    name: "GRUTH",
    kind: "Ground Truth Verification Platform",
    body: "A platform that helps diaspora clients independently verify projects and investments on the ground in Kenya — evidence-led reporting, clear request workflows and visibility for people managing projects remotely.",
  },
  {
    name: "ALN Legal Publishing Hub",
    kind: "Workflow concept",
    body: "A workflow for creating and managing branded legal alerts, insights and event invitations, with review and publishing controls that keep the brand consistent while cutting repetitive production work.",
  },
  {
    name: "Attlab Platforms & Automation",
    kind: "Digital platforms",
    body: "Digital experiences and workflow concepts that connect brand communication with practical operational systems — client-facing platforms and internal process automation.",
  },
] as const;

export const cvTools = [
  {
    group: "Design",
    items: ["Figma", "Adobe Creative Suite", "InDesign", "Photoshop", "Illustrator"],
  },
  {
    group: "Web",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    group: "Automation",
    items: ["AI-assisted workflows", "Workflow automation", "Systems integration"],
  },
  {
    group: "Backend / delivery",
    items: ["Go", "APIs", "PostgreSQL / Prisma", "Deployment workflows"],
  },
] as const;

export const cvRecognition = {
  award: "Silver award",
  category: "Best Visual Identity in Professional Services",
  body: "Transform Awards MEA, Dubai", // TODO: confirm award year + exact category wording
} as const;

export const cvEducation = [
  {
    title: "BA, Creative Brand Communication",
    body: "AAA School of Advertising, Cape Town",
  },
] as const;

export const cvAdditional = ["References available on request"] as const;
__ATT_CV_EOF__
write 'lib/server/cv-access.ts' <<'__ATT_CV_EOF__'
/**
 * Private CV access. A shared password is exchanged (server-side) for a
 * signed, httpOnly cookie; the /cv page only renders the CV when that
 * cookie verifies, so the content never ships to a locked visitor.
 *
 * Password: set CV_PASSWORD in your host's env vars to change it. When it
 * is not set, the built-in default (stored only as a SHA-256 hash, never in
 * plain text) applies. Cookies are signed with AUTH_SECRET + the password
 * hash, so changing the password signs everyone out.
 */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const CV_COOKIE = "att_cv_access";
export const CV_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const DEFAULT_HASH =
  "0b6f64f947c35c38d573b59674783eb541976dae05bde8c7443fa75b864d96bf";
const DEV_SECRET = "attlab-preview-secret-change-me";

const sha = (s: string) => createHash("sha256").update(s).digest("hex");

const expectedHash = () =>
  process.env.CV_PASSWORD ? sha(process.env.CV_PASSWORD) : DEFAULT_HASH;

const sign = (body: string) =>
  createHmac("sha256", (process.env.AUTH_SECRET || DEV_SECRET) + expectedHash())
    .update(`cv.${body}`)
    .digest("base64url");

const safeEqual = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export function checkCvPassword(input: string): boolean {
  return safeEqual(sha(input), expectedHash());
}

export function issueCvToken(): string {
  const body = String(Date.now() + CV_TTL_SECONDS * 1000);
  return `${body}.${sign(body)}`;
}

function verifyCvToken(token: string | undefined): boolean {
  if (!token) return false;
  const [body, sig] = token.split(".");
  if (!body || !sig || !safeEqual(sig, sign(body))) return false;
  return Number(body) > Date.now();
}

export async function hasCvAccess(): Promise<boolean> {
  const jar = await cookies();
  return verifyCvToken(jar.get(CV_COOKIE)?.value);
}

export const cvCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: CV_TTL_SECONDS,
};
__ATT_CV_EOF__


# Keep the page out of crawlers (the page also sends noindex itself).
if [ -f app/robots.ts ]; then
  if grep -q '"/cv"' app/robots.ts; then
    echo "  robots.ts  already lists /cv"
  elif grep -q '"/api"\]' app/robots.ts; then
    cp app/robots.ts app/robots.ts.bak
    sed -i.tmp 's#"/api"\]#"/api", "/cv"]#' app/robots.ts && rm -f app/robots.ts.tmp
    echo "  patched    app/robots.ts (+ /cv)"
  else
    echo "  ! robots.ts has a different shape — add \"/cv\" to its disallow list by hand."
  fi
fi

cat <<'DONE'

✓ Done.

  Run:        pnpm dev   →   http://localhost:3000/cv
  Password:   ken@folio

  Production: optionally set CV_PASSWORD (changes the password and signs
  everyone out) and make sure AUTH_SECRET is set on your host.

  To fill in: email / phone / portfolio and the award year in lib/content/cv.ts
DONE
