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
