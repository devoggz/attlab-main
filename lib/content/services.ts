// Milestone 02 — local, typed content for the public site.
// No CMS yet (per brief §39). Kept out of page components (§39).

export type ServiceGroup = {
  id: string;
  title: string;
  items: string[];
};

export const printLabGroups: ServiceGroup[] = [
  {
    id: "stationery",
    title: "Corporate stationery",
    items: [
      "Business cards",
      "Letterheads",
      "Envelopes",
      "Folders",
      "Notebooks",
      "Certificates",
      "Presentation folders",
    ],
  },
  {
    id: "collateral",
    title: "Corporate collateral",
    items: [
      "Annual reports",
      "Impact reports",
      "Company profiles",
      "Brochures",
      "Booklets",
      "Newsletters",
      "Publications",
    ],
  },
  {
    id: "campaign-event",
    title: "Campaign & event production",
    items: [
      "Posters",
      "Banners",
      "Pull-ups",
      "Event programmes",
      "Signage",
      "Badges",
      "Wayfinding",
      "Event materials",
    ],
  },
  {
    id: "branded-materials",
    title: "Branded materials",
    items: [
      "Packaging",
      "Labels",
      "Stickers",
      "Promotional materials",
      "Merchandise",
    ],
  },
];

export type VisualLabGroup = {
  id: string;
  title: string;
  description: string;
  items: string[];
};

export const visualLabGroups: VisualLabGroup[] = [
  {
    id: "people",
    title: "People",
    description: "The faces behind the organisation.",
    items: [
      "Executive portraits",
      "Team photography",
      "Organisational photography",
      "Professional headshots",
    ],
  },
  {
    id: "places",
    title: "Places",
    description: "The rooms where the work happens.",
    items: [
      "Conferences",
      "Workshops",
      "Launches",
      "Corporate events",
      "Organisational environments",
    ],
  },
  {
    id: "stories",
    title: "Stories",
    description: "The evidence behind the impact.",
    items: [
      "Documentary photography",
      "Interviews",
      "Beneficiary stories",
      "Impact stories",
      "Field documentation",
    ],
  },
  {
    id: "content",
    title: "Content",
    description: "Made for screens, built to travel.",
    items: [
      "Corporate films",
      "Campaign photography",
      "Social content",
      "Product photography",
      "Short-form video",
      "Documentary video",
    ],
  },
];

export const impactServices = [
  "Impact photography",
  "Field documentation",
  "Beneficiary stories",
  "Interviews",
  "Documentary film",
  "Impact reports",
  "Campaign collateral",
  "Conference materials",
  "Publications",
  "Visual storytelling",
];

// Primary market-facing capability language (visual alignment pass).
// Existing exports above are untouched and still power their
// respective pages — this is additive, used by the homepage "What we
// make" section and referenced in copy elsewhere.
export type Capability = {
  id: string;
  title: string;
  copy: string;
  href: string;
};

export const capabilities: Capability[] = [
  {
    id: "advertising",
    title: "Advertising",
    copy: "Ideas built for brands — campaigns that hold together across every surface.",
    href: "/about",
  },
  {
    id: "print",
    title: "Print",
    copy: "Reports, publications, campaigns. Things worth touching.",
    href: "/print-lab",
  },
  {
    id: "digital",
    title: "Digital Media",
    copy: "Campaign content and social work built for how people actually scroll.",
    href: "/visual-lab",
  },
  // {
  //   id: "film",
  //   title: "Film",
  //   copy: "Documentary, corporate film, event coverage — stories people remember.",
  //   href: "/visual-lab",
  // },
  {
    id: "digital-operations",
    title: "Automated Systems",
    copy: "We connect the tools, workflows and digital experiences behind a business, reducing repetitive work and helping teams operate with greater clarity. Better systems. Less friction.",
    href: "/services/digital-operations",
  },
];
