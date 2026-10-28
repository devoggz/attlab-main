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
