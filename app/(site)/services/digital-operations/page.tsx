import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttColumnRules } from "@/components/layout/AttColumnRules";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";

export const metadata: Metadata = pageMetadata({
  title: "Digital Operations",
  description:
    "Attlab designs and implements AI workflows, business automation, connected systems and digital tools that help organisations reduce manual work and operate with greater clarity.",
  path: "/services/digital-operations",
});

const capabilities = [
  {
    label: "AI & Workflow Automation",
    headline: "Let routine work run itself.",
    copy: [
      "We automate repeatable tasks across your existing tools, from capturing enquiries and routing requests to generating summaries, sending reminders and updating records.",
      "AI is introduced where it adds genuine value, with appropriate human oversight for decisions that require judgement.",
    ],
    deliverables: [
      "Automated workflows",
      "AI-assisted document processing",
      "Lead capture and routing",
      "Notifications and follow-up sequences",
      "Reporting and summarisation workflows",
    ],
  },
  {
    label: "CRM & Client Operations",
    headline: "Make every handover count.",
    copy: [
      "We design connected processes for managing enquiries, clients, projects and follow-ups, giving teams a clearer view of what needs attention and what happens next.",
    ],
    deliverables: [
      "CRM setup and configuration",
      "Lead and pipeline workflows",
      "Client onboarding systems",
      "Proposal and document workflows",
      "Follow-up and task management",
    ],
  },
  {
    label: "Systems Integration",
    headline: "Make your tools work together.",
    copy: [
      "We connect the platforms your team already uses so information moves between them without unnecessary manual intervention.",
    ],
    deliverables: [
      "API integrations",
      "Form-to-CRM connections",
      "Email and calendar integrations",
      "Data synchronisation",
      "Third-party software integrations",
    ],
  },
  {
    label: "Internal Tools & Dashboards",
    headline: "Bring the moving parts into view.",
    copy: [
      "When standard software does not quite fit, we design and build lightweight digital tools that make internal processes easier to manage.",
    ],
    deliverables: [
      "Operational dashboards",
      "Reporting interfaces",
      "Request and approval portals",
      "Custom internal applications",
      "Workflow visibility and status tracking",
    ],
  },
  {
    label: "Ongoing Systems Support",
    headline: "Built to work. Maintained to last.",
    copy: [
      "A system is only useful when it remains reliable. We provide ongoing support for the workflows and integrations we implement, with monitoring, troubleshooting and agreed improvements.",
    ],
    deliverables: [
      "Workflow monitoring",
      "Error investigation and resolution",
      "Performance reviews",
      "Documentation",
      "Monthly improvement cycles",
    ],
  },
];

const audiences = [
  {
    name: "Professional services",
    text: "Connect enquiries, client onboarding, documentation and reporting.",
  },
  {
    name: "Creative and marketing agencies",
    text: "Streamline briefs, approvals, project handovers and client communication.",
  },
  {
    name: "Logistics and operations",
    text: "Improve information flow, internal requests, status updates and reporting.",
  },
  {
    name: "Growing businesses",
    text: "Replace fragile manual processes with connected systems that can grow with the team.",
  },
  {
    name: "NGOs and impact organisations",
    text: "Improve programme documentation, reporting workflows, information management and internal coordination.",
  },
];

const steps = [
  {
    name: "Discover",
    text: "We map the existing workflow, understand the people involved and identify the points where time, information or accountability are being lost.",
  },
  {
    name: "Define",
    text: "We prioritise the right opportunities, establish requirements and agree on what success should look like.",
  },
  {
    name: "Design & Build",
    text: "We configure, integrate and develop the system using appropriate existing tools and custom technology where necessary.",
  },
  {
    name: "Test & Deploy",
    text: "We test real-world scenarios, exceptions, permissions and failure recovery before putting the system into use.",
  },
  {
    name: "Improve",
    text: "We document the solution, support adoption and monitor performance against the outcomes we agreed on.",
  },
];

const reasons = [
  {
    lead: "Designed around people.",
    text: "A workflow should make work easier, not introduce another layer of complexity.",
  },
  {
    lead: "Built around your reality.",
    text: "We work with your existing tools and processes before recommending new infrastructure.",
  },
  {
    lead: "Practical by design.",
    text: "We prioritise useful outcomes over unnecessary complexity or technology for its own sake.",
  },
  {
    lead: "Made to evolve.",
    text: "We build with maintainability, documentation and future improvements in mind.",
  },
];

const faqs = [
  {
    q: "Do we need to use AI?",
    a: "No. Some problems are better solved with straightforward automation, clearer processes or better software configuration. We recommend AI only where it offers a meaningful advantage.",
  },
  {
    q: "Do you replace our existing software?",
    a: "Not by default. We first assess whether your existing tools can be connected or configured to meet your needs.",
  },
  {
    q: "Can you build custom software?",
    a: "Yes. Where off-the-shelf tools are insufficient, we can design and develop custom interfaces, dashboards and integrations.",
  },
  {
    q: "Can you maintain the systems after launch?",
    a: "Yes. Ongoing support can include monitoring, troubleshooting, documentation and agreed improvements under a monthly service arrangement.",
  },
  {
    q: "How do you price projects?",
    a: "Pricing depends on the process, number of integrations, technical complexity and ongoing support requirements. We establish the scope before implementation and provide a clear proposal.",
  },
  {
    q: "How do you handle sensitive business information?",
    a: "We consider access permissions, data handling, credentials, logging and third-party services during implementation. Requirements are agreed with the client, and sensitive data is not sent to AI services without appropriate review and authorisation.",
  },
];

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function DigitalOperationsPage() {
  return (
    <>
      <AttScrollFx />

      {/* HERO */}
      <AttSection>
        <AttContainer>
          <AttColumnRules>
            <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
              Digital Operations / 05
            </p>
            <h1 data-fx="title" className="att-mega text-balance">
              Better systems.{" "}
              <span className="att-mega-accent">Less friction</span>
              <span className="att-dot" aria-hidden="true" />
              <span className="sr-only">.</span>
            </h1>

            <div className="mt-(--att-sp-lg) grid gap-(--att-sp-md) md:grid-cols-4 lg:mt-(--att-sp-xl)">
              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:col-start-3 md:pl-2"
              >
                <p className="att-body text-[1.05rem]! font-medium!">
                  The best systems make good work easier to do.
                </p>
                <p className="att-body text-(--att-black)/80">
                  We design and implement connected digital workflows that help
                  organisations reduce manual work, improve visibility and get
                  more from the tools they already use.
                </p>
                <p className="att-body text-(--att-black)/80">
                  From automating routine tasks to connecting disconnected
                  platforms, we turn operational friction into practical,
                  working systems.
                </p>
                <div className="flex flex-wrap gap-3">
                  <AttButton href="/request-a-quote" arrow>
                    Discuss an automation project
                  </AttButton>
                  <AttButton href="#approach" variant="secondary">
                    Explore our approach
                  </AttButton>
                </div>
              </div>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* THE PROBLEM */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
              <div className="md:col-span-2">
                <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
                  The problem
                </p>
                <h2
                  data-fx="title"
                  className="att-mega att-mega-sm text-balance"
                >
                  Too much work happening{" "}
                  <span className="att-mega-accent">around the work</span>
                  <span className="att-dot" aria-hidden="true" />
                  <span className="sr-only">.</span>
                </h2>
              </div>

              <div
                data-fx="text"
                className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2"
              >
                <p className="att-body text-[1.05rem]!">
                  Leads get missed. Information sits in disconnected tools.
                  Teams spend hours chasing updates, moving data and repeating
                  tasks that should already be taken care of.
                </p>
                <p className="att-body text-(--att-black)/70">
                  Adding another tool rarely fixes a broken process.
                </p>
                <p className="att-body text-(--att-black)/70">
                  We look at how work actually moves through your organisation,
                  identify where time and information get lost, and build
                  systems that make the process work better.
                </p>
                <p className="att-body font-medium!">
                  Less repetition. Better visibility. More room to focus.
                </p>
              </div>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* CAPABILITIES */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <AttColumnRules>
            <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
              Our capabilities
            </p>
            <ul data-fx="stagger" className="border-b border-(--att-black)/15">
              {capabilities.map((c, i) => (
                <li
                  key={c.label}
                  className="group grid gap-(--att-sp-md) border-t border-(--att-black)/15 py-(--att-sp-lg) md:grid-cols-4 md:py-(--att-sp-xl)"
                >
                  <div className="md:col-span-2">
                    <span className="att-index block transition-colors duration-300 group-hover:text-(--att-signal)!">
                      {pad(i)} / {c.label}
                    </span>
                    <h3 className="att-mega att-mega-sm mt-1 text-balance transition-transform duration-500 ease-(--att-ease) group-hover:translate-x-2 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                      {c.headline}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:pl-2">
                    <div className="flex max-w-120 flex-col gap-(--att-sp-xs)">
                      {c.copy.map((p, j) => (
                        <p
                          key={j}
                          className={
                            j === 0
                              ? "att-body text-(--att-black)/80"
                              : "att-body text-(--att-black)/70"
                          }
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                    <ul
                      aria-label={`${c.label} deliverables`}
                      className="grid gap-x-4 gap-y-1.5 sm:grid-cols-2"
                    >
                      {c.deliverables.map((d) => (
                        <li
                          key={d}
                          className="att-label text-[0.65rem]! opacity-60"
                        >
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* WHO WE WORK WITH */}
      <AttSection>
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
              <div className="md:col-span-2">
                <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
                  Who we work with
                </p>
                <h2
                  data-fx="title"
                  className="att-mega att-mega-sm text-balance"
                >
                  For teams ready to{" "}
                  <span className="att-mega-accent">work differently</span>
                  <span className="att-dot" aria-hidden="true" />
                  <span className="sr-only">.</span>
                </h2>
                <p
                  data-fx="text"
                  className="att-body mt-(--att-sp-md) max-w-[26.18rem] text-(--att-black)/70"
                >
                  We work with organisations where operational complexity is
                  getting in the way of good work.
                </p>
              </div>

              <dl
                data-fx="stagger"
                className="divide-y divide-(--att-line) border-y border-(--att-line) md:col-span-2 md:ml-2"
              >
                {audiences.map((a) => (
                  <div key={a.name} className="py-4">
                    <dt className="att-heading text-[1rem]!">{a.name}</dt>
                    <dd className="att-body mt-1 text-(--att-black)/70">
                      {a.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* OUR APPROACH */}
      <AttSection
        id="approach"
        className="scroll-mt-20 border-t border-(--att-line)"
      >
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
              <div className="md:col-span-2">
                <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
                  Our approach
                </p>
                <h2
                  data-fx="title"
                  className="att-mega att-mega-sm text-balance"
                >
                  Understand the work.{" "}
                  <span className="att-mega-accent">Improve the system</span>
                  <span className="att-dot" aria-hidden="true" />
                  <span className="sr-only">.</span>
                </h2>
              </div>
              <p
                data-fx="text"
                className="att-body max-w-[26.18rem] text-(--att-black)/70 md:col-span-2 md:pl-2"
              >
                We do not automate for the sake of automation. We start with the
                problem, then build only what makes the process better.
              </p>
            </div>

            <ol
              data-fx="stagger"
              className="mt-(--att-sp-lg) border-b border-(--att-black)/15 lg:mt-(--att-sp-xl)"
            >
              {steps.map((s, i) => (
                <li
                  key={s.name}
                  className="group grid gap-(--att-sp-sm) border-t border-(--att-black)/15 py-(--att-sp-md) md:grid-cols-4 md:py-(--att-sp-lg)"
                >
                  <div className="md:col-span-2">
                    <span className="att-index block">{pad(i)}</span>
                    <h3 className="att-heading mt-1 text-[clamp(1.25rem,2.2vw,1.8rem)]! transition-colors duration-300 group-hover:text-(--att-signal)">
                      {s.name}
                    </h3>
                  </div>
                  <p className="att-body max-w-120 text-(--att-black)/70 md:col-span-2 md:pl-2">
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* WHY ATTLAB */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
              <div className="md:col-span-3">
                <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
                  Why Attlab
                </p>
                <h2
                  data-fx="title"
                  className="att-mega att-mega-sm text-balance"
                >
                  Creative thinking. Technical execution.{" "}
                  <span className="att-mega-accent">One partner</span>
                  <span className="att-dot" aria-hidden="true" />
                  <span className="sr-only">.</span>
                </h2>
                <p
                  data-fx="text"
                  className="att-body mt-(--att-sp-md) max-w-120 text-(--att-black)/70"
                >
                  We bring together design, technology and business thinking to
                  create systems that work for the people using them.
                </p>
              </div>
            </div>

            <ul
              data-fx="stagger"
              className="mt-(--att-sp-lg) grid border-t border-(--att-black)/15 md:grid-cols-4 lg:mt-(--att-sp-xl)"
            >
              {reasons.map((r, i) => (
                <li
                  key={r.lead}
                  className="border-b border-(--att-black)/15 py-(--att-sp-md) pr-(--att-sp-sm) md:border-b-0"
                >
                  <span className="att-index block">{pad(i)}</span>
                  <p className="att-heading mt-(--att-sp-sm) text-[1.05rem]!">
                    {r.lead}
                  </p>
                  <p className="att-body mt-2 text-(--att-black)/70">
                    {r.text}
                  </p>
                </li>
              ))}
            </ul>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* FAQS */}
      <AttSection className="border-t border-(--att-line)">
        <AttContainer>
          <AttColumnRules>
            <div className="grid gap-(--att-sp-lg) md:grid-cols-4">
              <div className="md:col-span-2">
                <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
                  FAQs
                </p>
                <h2
                  data-fx="title"
                  className="att-mega att-mega-sm text-balance"
                >
                  Questions, <span className="att-mega-accent">answered</span>
                  <span className="att-dot" aria-hidden="true" />
                  <span className="sr-only">.</span>
                </h2>
              </div>

              {/* Native <details>: keyboard and screen-reader support built in,
                  no client JS. Same quiet "+" → "−" control as the home
                  page's service accordion. */}
              <div
                data-fx="stagger"
                className="border-b border-(--att-line) md:col-span-2 md:ml-2"
              >
                {faqs.map((f) => (
                  <details
                    key={f.q}
                    className="group border-t border-(--att-line)"
                  >
                    <summary className="relative flex cursor-pointer list-none items-center py-(--att-sp-sm) pr-12 outline-offset-4 focus-visible:outline-2 focus-visible:outline-(--att-signal) [&::-webkit-details-marker]:hidden">
                      <span className="att-heading text-[1rem]! normal-case! tracking-normal!">
                        {f.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute right-0 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-(--att-black)/15 text-(--att-black)/50 transition-colors duration-300 group-hover:border-(--att-signal) group-hover:text-(--att-signal) group-open:border-(--att-signal) group-open:text-(--att-signal)"
                      >
                        <span className="absolute h-px w-3 bg-current" />
                        <span className="absolute h-3 w-px bg-current transition-transform duration-300 group-open:scale-y-0 motion-reduce:transition-none" />
                      </span>
                    </summary>
                    <p className="att-body max-w-120 pb-(--att-sp-md) text-(--att-black)/70">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </AttColumnRules>
        </AttContainer>
      </AttSection>

      {/* CLOSING CTA — same dark split as the project pages */}
      <AttSection className="att-on-dark">
        <AttContainer>
          <div className="att-split">
            <h2 data-fx="title" className="att-mega">
              Less friction.
              <br />
              More forward
              <span className="att-dot" aria-hidden="true" />
              <span className="sr-only">.</span>
            </h2>
            <div
              data-fx="text"
              className="max-w-[26.18rem] lg:justify-self-end"
            >
              <p className="att-body text-(--att-fs-1)! ">
                Tell us where work gets stuck. We will help you figure out what
                to improve, what to connect and what to automate.
              </p>
              <div className="mt-(--att-sp-md) flex flex-wrap gap-3">
                <AttButton href="/contact" arrow>
                  Start a conversation
                </AttButton>
                <AttButton href="/request-a-quote" variant="secondary">
                  Tell us about your workflow
                </AttButton>
              </div>
            </div>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}
