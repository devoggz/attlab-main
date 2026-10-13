import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttColumnRules } from "@/components/layout/AttColumnRules";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Advertising, brand identity, print, film, photography and digital experiences. Strategy, creativity and craft in one studio.",
};

/**
 * Each service keeps the colour it has on the home page accordion.
 */
type Service = {
  title: string;
  color: string;
  intro: string;
  copy: string;
  tags: string[];
  /** Optional: a dedicated page for this service. */
  href?: string;
};

const services: Service[] = [
  {
    title: "Advertising & Campaigns",
    color: "#2B8AD8",
    intro:
      "Ideas that get noticed. Campaigns that give people a reason to care.",
    copy: "We build creative concepts and advertising materials that turn business objectives into clear, compelling communication.",
    tags: [
      "Campaign concepts",
      "Creative direction",
      "Digital & print advertising",
      "Campaign collateral",
    ],
  },
  {
    title: "Brand Identity & Strategy",
    color: "#A126BF",
    intro: "A brand is more than a logo.",
    copy: "It is the impression you leave, the language you speak, and the experience people remember. We build distinctive identities and practical brand systems that hold together wherever your business shows up.",
    tags: [
      "Brand strategy",
      "Visual identity",
      "Brand guidelines",
      "Corporate profiles",
      "Brand applications",
    ],
  },
  {
    title: "Print & Production",
    color: "#61A253",
    intro: "Good ideas deserve good execution.",
    copy: "We take communication from screen to print, bringing consistency, precision, and attention to detail to every physical touchpoint.",
    tags: [
      "Corporate stationery",
      "Marketing collateral",
      "Publications",
      "Packaging",
      "Print management",
    ],
  },
  {
    title: "Film & Photography",
    color: "#CB7738",
    intro: "Some stories need to be seen in motion.",
    copy: "We create films and photographs that capture the people, places, and ideas behind a brand, giving your audience something real to connect with.",
    tags: [
      "Commercial photography",
      "Brand films",
      "Corporate video",
      "Event coverage",
      "Video editing",
    ],
  },
  {
    title: "Digital Experiences",
    color: "#00A892",
    intro: "Your digital presence should do more than look good.",
    copy: "We design and build thoughtful digital experiences that communicate clearly, work intuitively, and help businesses move forward.",
    tags: [
      "Website design & development",
      "UI/UX design",
      "Digital brand experiences",
      "Interactive communication",
    ],
  },
  {
    title: "Digital Operations",
    color: "var(--att-signal)",
    intro: "Better systems. Less friction.",
    copy: "We connect the tools, workflows and digital experiences behind a business, reducing repetitive work and helping teams operate with greater clarity.",
    tags: [
      "AI & Workflow Automation",
      "CRM & Client Operations",
      "Systems Integration",
      "Internal Tools & Dashboards",
      "Ongoing Systems Support",
    ],
    href: "/services/digital-operations",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Remove this line if <AttScrollFx /> already lives in your root layout */}
      <AttScrollFx />

      {/* INTRO */}
      <AttSection>
        <AttContainer>
          <AttColumnRules>
            <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
              Services
            </p>
            <h1 data-fx="title" className="att-mega text-balance">
              Good work deserves{" "}
              <span className="att-mega-accent">to be seen</span>
              <span className="att-dot" aria-hidden="true" />
              <span className="sr-only">.</span>
            </h1>

            <div className="mt-(--att-sp-lg) grid gap-(--att-sp-md) md:grid-cols-4 lg:mt-(--att-sp-xl)">
              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:col-start-3 md:pl-2"
              >
                <p className="att-body text-[1.05rem]! text-(--att-black)/80">
                  We turn ideas into visual experiences that make organisations
                  easier to recognise, understand, and remember. From the first
                  impression to the final execution, we bring strategy,
                  creativity, and craft together to make every touchpoint count.
                </p>
                <div>
                  <AttButton href="/request-a-quote" arrow>
                    Start a project
                  </AttButton>
                </div>
              </div>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* SERVICES */}
      <AttSection className="pt-0!">
        <AttContainer>
          <AttColumnRules>
            <ul data-fx="stagger" className="border-b border-(--att-black)/15">
              {services.map((s, i) => (
                <li
                  key={s.title}
                  style={{ "--svc": s.color } as CSSProperties}
                  className="group grid gap-(--att-sp-md) border-t border-(--att-black)/15 py-(--att-sp-lg) md:grid-cols-4 md:py-(--att-sp-xl)"
                >
                  <div className="md:col-span-2">
                    <span className="att-index block transition-colors duration-300 group-hover:text-(--svc)!">
                      {String(i + 1).padStart(2, "0")}.
                    </span>
                    <h2 className="att-mega att-mega-sm mt-1 text-(--svc)! transition-transform duration-500 ease-(--att-ease) group-hover:translate-x-2 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                      {s.title}
                    </h2>
                  </div>

                  <div className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2">
                    <div className="flex max-w-[30rem] flex-col gap-(--att-sp-xs)">
                      <p className="att-body text-[1.05rem]! font-medium!">
                        {s.intro}
                      </p>
                      <p className="att-body text-(--att-black)/70">{s.copy}</p>
                    </div>

                    <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                      {s.tags.map((tag) => (
                        <li
                          key={tag}
                          className="att-label text-[0.65rem]! opacity-60"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {s.href && (
                      <AttButton
                        href={s.href}
                        variant="secondary"
                        arrow
                        className="self-start border-(--svc)! text-(--svc)! hover:border-(--svc)! hover:bg-(--svc)! hover:text-white!"
                      >
                        Explore {s.title}
                      </AttButton>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* ONE PARTNER */}
      <AttSection>
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
              <div className="md:col-span-2">
                <h2 data-fx="title" className="att-mega">
                  One partner.
                  <br />
                  <span className="att-mega-accent">
                    A more connected brand
                  </span>
                  <span className="att-dot" aria-hidden="true" />
                  <span className="sr-only">.</span>
                </h2>
              </div>

              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2"
              >
                <p className="att-body text-[1.05rem]!">
                  Different channels. One clear direction.
                </p>
                <p className="att-body text-(--att-black)/70">
                  We bring strategy, design, and production together so your
                  communication feels like it comes from the same place, because
                  it does.
                </p>
                <div className="mt-(--att-sp-xs)">
                  <AttButton href="/request-a-quote" arrow>
                    Send a brief
                  </AttButton>
                </div>
              </div>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>
    </>
  );
}
