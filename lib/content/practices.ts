// Services architecture: two practices, ten services.
// Single source for the /services page. The About page links to the anchors.
// Items are shaped as `Expertise` so the existing accordion renders them
// unchanged. `tags` holds the deliverables.

import type { Expertise } from "@/lib/content/expertise";

export type Practice = {
  id: "visual-communication" | "digital-products-systems";
  label: string;
  headline: string;
  intro: string[];
  services: Expertise[];
};

export const visualCommunication: Practice = {
  id: "visual-communication",
  label: "Visual Communication",
  headline: "Make your message matter.",
  intro: [
    "We help businesses define how they look, what they say and how they connect with the people who matter to them. Through strategy, design and production, we create coherent brand experiences that carry from the first impression to every interaction that follows.",
    "Our work spans brand identity, advertising, campaign development, digital content, photography, film, print and brand collateral. Every element is considered as part of a larger communication system, giving brands the clarity and consistency to show up with purpose.",
  ],
  services: [
    {
      id: "advertising",
      title: "Advertising & Campaigns",
      copy: "Strategy and creative execution for campaigns that need to get noticed and communicate clearly.",
      href: "/request-a-quote",
      tone: "signal",
      tags: [
        "Campaign strategy and concepts",
        "Creative direction and art direction",
        "Advertising design and production",
        "Social media campaigns",
        "Event and promotional materials",
        "Integrated campaign collateral",
        "Visual storytelling",
      ],
    },
    {
      id: "branding",
      title: "Brand Strategy & Identity",
      copy: "Build a distinctive identity grounded in positioning, meaning and consistency.",
      href: "/request-a-quote",
      tone: "purple",
      tags: [
        "Brand discovery and positioning",
        "Brand naming and messaging",
        "Logo design and visual identity",
        "Brand guidelines and design systems",
        "Brand architecture",
        "Identity rollout and implementation",
      ],
    },
    {
      id: "digital",
      title: "Digital Content & Photography",
      copy: "Visual content that gives brands a consistent, credible and compelling presence.",
      href: "/visual-lab",
      tone: "blue",
      tags: [
        "Campaign and social content",
        "Product and commercial photography",
        "Corporate and executive portraits",
        "Team and workplace photography",
        "Editorial and documentary photography",
        "Short-form video production",
      ],
    },
    {
      id: "film",
      title: "Film & Motion",
      copy: "Moving images and visual narratives that make ideas tangible and stories memorable.",
      href: "/visual-lab",
      tone: "teal",
      tags: [
        "Corporate and brand films",
        "Documentary production",
        "Interviews and leadership films",
        "Impact and beneficiary stories",
        "Event filming and field documentation",
        "Motion graphics and animated content",
      ],
    },
    {
      id: "print",
      title: "Print & Brand Collateral",
      copy: "Bring brand identities into physical spaces and everyday business interactions.",
      href: "/print-lab",
      tone: "ink",
      tags: [
        "Corporate stationery and business documents",
        "Company profiles, brochures and reports",
        "Packaging and product collateral",
        "Corporate gifts and branded merchandise",
        "Signage and environmental graphics",
        "Event materials and print production",
      ],
    },
  ],
};

export const digitalProducts: Practice = {
  id: "digital-products-systems",
  label: "Digital Products & Systems",
  headline: "Make your business work better.",
  intro: [
    "We design and build the digital experiences and operational systems that help businesses function, grow and adapt. From user-focused websites and digital products to connected applications and automated workflows, we bring structure to the way people interact with technology and the way businesses get things done.",
    "Our work spans UX/UI design, web development, systems architecture, integrations, AI-powered automation and client operations. We focus on practical solutions that reduce friction, improve visibility and make technology useful in the context of real business needs.",
  ],
  services: [
    {
      id: "web",
      title: "Web Design & Development",
      copy: "Design and development of digital experiences that balance visual quality, usability and performance. Web design shapes visual presentation, information hierarchy and interaction. Web development builds it as functional, responsive and maintainable code.",
      href: "/request-a-quote",
      tone: "blue",
      tags: [
        "Corporate and portfolio websites",
        "Landing pages and campaign microsites",
        "E-commerce websites and digital storefronts",
        "Custom web applications and client portals",
        "Frontend development and CMS integration",
        "Website maintenance and optimisation",
      ],
    },
    {
      id: "ux-ui",
      title: "UX/UI & Digital Product Design",
      copy: "Turn user needs and business requirements into digital products that are intuitive, useful and coherent. Commission it on its own, or combine it with web development for an end-to-end digital product.",
      href: "/request-a-quote",
      tone: "purple",
      tags: [
        "User research and discovery",
        "Information architecture and user journeys",
        "UX strategy and interaction design",
        "Wireframes and interactive prototypes",
        "UI design for web and mobile",
        "Design systems and developer handoff",
      ],
    },
    {
      id: "systems",
      title: "Systems Design & Integration",
      copy: "Design the architecture, connections and workflows that allow business tools and digital products to work together. We map how the parts of a business fit together, how information moves between them and how the whole system should function.",
      href: "/services/digital-operations",
      tone: "teal",
      tags: [
        "Business and technical requirements mapping",
        "Systems architecture and solution design",
        "Process and workflow mapping",
        "API and third-party integrations",
        "Data flow and application integration",
        "Internal tools and operational dashboards",
      ],
    },
    {
      id: "ai",
      title: "AI & Workflow Automation",
      copy: "Reduce repetitive work and connect business processes through practical automation and AI-assisted workflows. The focus is less manual effort, more consistency and more reliable turnaround, shaped around each project.",
      href: "/services/digital-operations",
      tone: "signal",
      tags: [
        "Workflow audits and automation strategy",
        "AI-assisted business processes",
        "Workflow automation using tools such as n8n",
        "CRM and application integrations",
        "Automated reporting and notifications",
        "Process optimisation and ongoing improvement",
      ],
    },
    {
      id: "crm",
      title: "CRM & Client Operations",
      copy: "Create clearer, more consistent ways to manage leads, clients and service delivery. It complements systems design and automation, and stands as its own offering.",
      href: "/services/digital-operations",
      tone: "green",
      tags: [
        "CRM setup and configuration",
        "Lead management and sales pipelines",
        "Client onboarding and communication workflows",
        "Project and service delivery processes",
        "Operational dashboards and reporting",
        "Client portal and internal workflow design",
      ],
    },
  ],
};

export const practices: Practice[] = [visualCommunication, digitalProducts];
