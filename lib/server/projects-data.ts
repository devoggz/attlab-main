/**
 * Public portfolio content (the "Work" archive). Kept in its own module so
 * server-rendered pages and the browser-facing code path can import it
 * without pulling in the private seed data (staff accounts, clients, etc.).
 */
import type { Project, ProjectImage } from "@/types/project";

/**
 * Image helper — builds paths under /public/images/work/<slug>/.
 *
 *   const img = workImages("my-project-slug");
 *   img("brand/01-logo.jpg", "Primary logo", { span: "full", fit: "contain" })
 *
 * The folder name must match the project's `slug`.
 */
const workImages =
  (slug: string) =>
  (
    file: string,
    alt: string,
    extra: Partial<ProjectImage> = {},
  ): ProjectImage => ({
    src: `/images/work/${slug}/${file}`,
    alt,
    ...extra,
  });

const flipflopi = workImages("the-flipflopi-project");
const gruth = workImages("gruth-verification-platform");

export const flipflopiProject: Project = {
  id: "proj-007",
  slug: "the-flipflopi-project",
  projectNumber: "ATT / 042", // ✎ your numbering
  client: "The Flipflopi Project",
  year: 2023, // ✎ confirm
  category: "Impact",
  title: "The Flipflopi Project",
  // ✎ Replace with your own brief / approach from the Behance write-up.
  brief:
    "Tell the story of a plastic-recycling movement from Lamu, Kenya — in a report built to be read, and in photography and film made on the water.",
  approach:
    "One story told three ways: a report that gives the programme's impact a clear, editorial voice, photography that stays close to the people and the boats, and film that carries the movement beyond the page.",
  production: ["Report design", "Photography", "Videography"],
  specifications: [
    { label: "LOCATION", value: "LAMU, KENYA" },
    { label: "SECTOR", value: "ENVIRONMENT" },
    { label: "DELIVERABLES", value: "REPORT / PHOTO / FILM" },
  ],
  gallery: [],
  featured: true,
  cover: flipflopi("cover.jpg", "The Flipflopi dhow under sail"),
  galleries: {
    // 5 tiles → rows: full · half+half · wide+narrow (no gaps)
    report: [
      flipflopi("report/01-cover.jpg", "Report cover", {
        span: "full",
        caption: "Cover",
      }),
      flipflopi("report/02-contents.jpg", "Contents and introduction spread", {
        span: "half",
        caption: "Contents & introduction",
      }),
      flipflopi("report/03-impact-data.jpg", "Impact data spread", {
        span: "half",
        caption: "Impact in numbers",
      }),
      flipflopi("report/04-story-spread.jpg", "Photo story spread", {
        span: "wide",
        caption: "Photo story",
      }),
      flipflopi("report/05-single-page.jpg", "Single report page", {
        span: "narrow",
        caption: "Page detail",
      }),
    ],

    // 8 tiles → the automatic rhythm fills every row exactly
    photography: [
      flipflopi("photography/01-dhow-under-sail.jpg", "The dhow under sail", {
        caption: "Under sail", // ✎
      }),
      flipflopi("photography/02-lamu-waterfront.jpg", "Lamu waterfront", {
        caption: "Lamu waterfront", // ✎
      }),
      flipflopi("photography/03-workshop.jpg", "Boat-building workshop", {
        caption: "The workshop", // ✎
      }),
      flipflopi("photography/04-recycling.jpg", "Sorting recycled plastic", {
        caption: "Sorting plastic", // ✎
      }),
      flipflopi("photography/05-crew.jpg", "The crew on board", {
        caption: "The crew", // ✎
      }),
      flipflopi("photography/06-community.jpg", "Community on the shore", {
        caption: "Community", // ✎
      }),
      flipflopi("photography/07-detail.jpg", "Detail of recycled flip-flops", {
        caption: "Detail", // ✎
      }),
      flipflopi("photography/08-cleanup.jpg", "Beach clean-up", {
        caption: "Clean-up", // ✎
      }),
    ],

    // Posters only until you add an embedUrl (Vimeo/YouTube) or src (mp4).
    film: [
      {
        title: "Main film", // ✎
        poster: "/images/work/the-flipflopi-project/film/01-main-film.jpg",
        // embedUrl: "https://player.vimeo.com/video/000000000",
        // src: "/videos/work/the-flipflopi-project/01-main-film.mp4",
        duration: "02:30", // ✎
        span: "full",
      },
      {
        title: "Behind the scenes", // ✎
        poster:
          "/images/work/the-flipflopi-project/film/02-behind-the-scenes.jpg",
        // embedUrl: "https://player.vimeo.com/video/000000000",
        duration: "01:10", // ✎
        span: "half",
      },
      {
        title: "Short cut", // ✎
        poster: "/images/work/the-flipflopi-project/film/03-short-cut.jpg",
        // embedUrl: "https://player.vimeo.com/video/000000000",
        duration: "00:45", // ✎
        span: "half",
      },
    ],
  },
  links: [
    // {
    //   label: "View on Behance",
    //   href: "https://www.behance.net/gallery/170781403/The-Flipflopi-Project",
    // },
  ],
};

export const gruthProject: Project = {
  id: "proj-008",
  slug: "gruth-verification-platform",
  projectNumber: "ATT / 043", // ✎ your numbering
  client: "GRUTH",
  year: 2026, // ✎ confirm
  category: "Digital",
  title: "GRUTH",
  brief:
    "Build the identity and the platform for independent, on-the-ground verification of diaspora-funded projects across Kenya.",
  // ✎ Replace with the about-company text for GRUTH.
  about:
    "Build the identity and the platform for independent, on-the-ground verification of diaspora-funded projects across Kenya.",
  approach:
    "A brand built on one promise — real evidence, from real people, at the real location — carried from identity through wireframes and interface design into a production platform: client dashboard, inspector portal and admin console, with payments, reports and live market prices behind it.",
  problem:
    "Diaspora investors often fund projects from thousands of miles away, relying on updates they cannot independently verify. Without reliable evidence from the ground, every payment carries uncertainty.",
  solution:
    "We positioned GRUTH around one clear promise: real evidence, verified on the ground. A cohesive brand identity and intuitive digital experience bring that promise to life, connecting clients, field inspectors and administrators through a single platform for verification requests, field reports, payments and live market prices.",
  production: [
    "Brand identity",
    "Wireframes",
    "UX / UI design",
    "Web platform development",
  ],
  specifications: [
    { label: "PLATFORM", value: "WEB APP" },
    { label: "STACK", value: "TYPESCRIPT + GO" },
    { label: "COVERAGE", value: "47 COUNTIES" },
    { label: "SURFACES", value: "CLIENT / INSPECTOR / ADMIN" },
  ],
  gallery: [],
  featured: true,
  cover: gruth("cover.jpg", "GRUTH client dashboard on desktop and mobile"),
  galleries: {
    brand: [
      gruth("brand/01-logo.png", "GRUTH primary logo", {
        span: "full",
        ratio: "21/9",
        fit: "contain",
        caption: "Primary mark",
      }),
      gruth("brand/02-colour.jpg", "Colour palette", { caption: "Colour" }),
      gruth("brand/03-type.jpg", "Typography", { caption: "Typography" }),
      gruth("brand/04-applications.jpg", "Brand applications", {
        caption: "Applications",
      }),
      gruth("brand/05-applications.jpg", "Brand applications", {
        caption: "Applications",
      }),
    ],
    wireframes: [
      gruth("wireframes/01-request-flow.jpg", "Verification request flow", {
        span: "full",
        caption: "Request flow — from brief to payment",
      }),
      gruth(
        "wireframes/02-client-dashboard.jpg",
        "Client dashboard wireframe",
        {
          span: "half",
          caption: "Client dashboard",
        },
      ),
      gruth("wireframes/03-report.jpg", "Inspection report wireframe", {
        span: "half",
        caption: "Inspection report",
      }),
      gruth("wireframes/04-admin.jpg", "Admin console wireframe", {
        caption: "Admin console",
      }),
    ],
    ui: [
      gruth("ui/01-landing.jpg", "Landing page design", {
        span: "full",
        caption: "Landing page",
      }),
      gruth("ui/02-request-form.jpg", "Request form design", {
        span: "half",
        caption: "Request form",
      }),
      gruth("ui/03-dashboard.jpg", "Dashboard design", {
        span: "half",
        caption: "Dashboard",
      }),
      gruth("ui/04-report.jpg", "Report view design", {
        caption: "Report view",
      }),
      gruth("ui/05-components.jpg", "Component library", {
        caption: "Component library",
      }),
    ],
    web: [
      gruth("web/01-home.jpg", "GRUTH home page", {
        span: "full",
        caption: "Home",
      }),
      gruth("web/02-request.jpg", "Live request form", {
        span: "half",
        caption: "Request a verification",
      }),
      gruth("web/03-dashboard.jpg", "Live client dashboard", {
        span: "half",
        caption: "Client dashboard",
      }),
      gruth("web/04-report.jpg", "Live inspection report", {
        caption: "Inspection report",
      }),
      gruth("web/05-market-prices.jpg", "Market prices view", {
        caption: "Live market prices",
      }),
      gruth("web/06-mobile.jpg", "Mobile experience", {
        ratio: "9/16",
        caption: "Mobile",
      }),
    ],
  },
  links: [
    // { label: "Visit GRUTH", href: "https://your-gruth-url" },
  ],
};

export const projects: Project[] = [
  flipflopiProject,
  gruthProject,
  {
    id: "proj-001",
    slug: "example-foundation-impact-report",
    projectNumber: "ATT / 026",
    client: "Example Foundation",
    year: 2026,
    category: "Print",
    title: "Annual Impact Report",
    brief:
      "Create a publication that communicates the organisation's annual impact.",
    approach:
      "An editorial layout built around field photography and a clear data hierarchy, produced as a perfect-bound publication meant to be kept, not filed.",
    production: ["Editorial design", "Print production", "Photography"],
    specifications: [
      {
        label: "FORMAT",
        value: "A4",
      },
      {
        label: "EDITION",
        value: "250",
      },
      {
        label: "COVER",
        value: "350 GSM",
      },
      {
        label: "INNER",
        value: "120 GSM",
      },
      {
        label: "FINISH",
        value: "MATTE",
      },
      {
        label: "BINDING",
        value: "PERFECT",
      },
    ],
    gallery: [
      {
        caption: "Cover — matte laminate, spot varnish",
        spec: "350 GSM / MATTE",
      },
      {
        caption: "Data spread — impact figures by programme",
        spec: "120 GSM / INNER",
      },
      {
        caption: "Field photography spread",
        spec: "FULL BLEED",
      },
    ],
    featured: true,
  },
  {
    id: "proj-002",
    slug: "kilele-trust-field-documentation",
    projectNumber: "ATT / 031",
    client: "Kilele Trust",
    year: 2026,
    category: "Impact",
    title: "Field Documentation — Turkana Water Access",
    brief:
      "Document a water-access programme across three counties for donor reporting.",
    approach:
      "A five-day field shoot pairing documentary photography with beneficiary interviews, edited into a short film and a photo library for ongoing reporting use.",
    production: [
      "Field photography",
      "Beneficiary interviews",
      "Short documentary",
    ],
    specifications: [
      {
        label: "LOCATIONS",
        value: "3 COUNTIES",
      },
      {
        label: "DELIVERABLES",
        value: "PHOTO + FILM",
      },
      {
        label: "RUNTIME",
        value: "6 MIN",
      },
    ],
    gallery: [
      {
        caption: "Interview setup — community water point",
        spec: "SYNC SOUND",
      },
      {
        caption: "Documentary photography — daily use",
        spec: "35MM EQUIV",
      },
      {
        caption: "Wide establishing plates — three sites",
        spec: "FIELD / 3 LOCATIONS",
      },
    ],
    featured: true,
  },
  {
    id: "proj-003",
    slug: "nyati-holdings-rebrand-stationery",
    projectNumber: "ATT / 034",
    client: "Nyati Holdings",
    year: 2025,
    category: "Print",
    title: "Corporate Stationery Suite",
    brief: "Produce a full stationery system following a corporate rebrand.",
    approach:
      "Specification-led production across cards, letterhead and folders, matched to the new identity's foil and finish standards.",
    production: ["Print production", "Finishing"],
    specifications: [
      {
        label: "ITEMS",
        value: "CARDS / LETTERHEAD / FOLDER",
      },
      {
        label: "STOCK",
        value: "300 GSM",
      },
      {
        label: "FINISH",
        value: "SOFT-TOUCH + FOIL",
      },
    ],
    gallery: [
      {
        caption: "Business card — soft-touch with gold foil edge",
        spec: "300 GSM",
      },
      {
        caption: "Letterhead — single colour + foil crest",
        spec: "120 GSM",
      },
    ],
    featured: false,
  },
  {
    id: "proj-004",
    slug: "amani-collective-conference",
    projectNumber: "ATT / 029",
    client: "Amani Collective",
    year: 2025,
    category: "Photography",
    title: "Regional Conference Coverage",
    brief:
      "Photograph a two-day regional convening for use across reporting and comms.",
    approach:
      "Two photographers covering plenary, breakout and networking moments, with a same-day edit delivered each evening.",
    production: ["Event photography", "Same-day edit"],
    specifications: [
      {
        label: "DAYS",
        value: "2",
      },
      {
        label: "DELEGATES",
        value: "180",
      },
      {
        label: "DELIVERABLES",
        value: "400+ IMAGES",
      },
    ],
    gallery: [
      {
        caption: "Plenary — wide coverage",
        spec: "DAY 1",
      },
      {
        caption: "Breakout sessions — candid coverage",
        spec: "DAY 2",
      },
    ],
    featured: false,
  },
  {
    id: "proj-005",
    slug: "sokoni-cooperative-campaign",
    projectNumber: "ATT / 038",
    client: "Sokoni Cooperative",
    year: 2026,
    category: "Campaign",
    title: "Harvest Season Campaign Kit",
    brief:
      "Build a campaign kit spanning print, social content and event signage.",
    approach:
      "One core visual system adapted across posters, banners and social formats, produced and distributed across twelve markets in one push.",
    production: ["Campaign design", "Print production", "Social content"],
    specifications: [
      {
        label: "REACH",
        value: "12 MARKETS",
      },
      {
        label: "COMPONENTS",
        value: "POSTERS / BANNERS / SOCIAL",
      },
    ],
    gallery: [
      {
        caption: "Poster — market edition",
        spec: "A2 / MATTE",
      },
      {
        caption: "Pull-up banner — market entrance",
        spec: "850 X 2000MM",
      },
    ],
    featured: true,
  },
  {
    id: "proj-006",
    slug: "twiga-institute-documentary",
    projectNumber: "ATT / 041",
    client: "Twiga Institute",
    year: 2026,
    category: "Film",
    title: "Research Programme Documentary",
    brief:
      "Produce a short documentary profiling a five-year research programme.",
    approach:
      "Four days on location with researchers and participants, cut into a single short film plus a set of interview excerpts for later use.",
    production: ["Documentary film", "Interviews", "Colour + sound"],
    specifications: [
      {
        label: "RUNTIME",
        value: "9 MIN",
      },
      {
        label: "SHOOT DAYS",
        value: "4",
      },
    ],
    gallery: [
      {
        caption: "Lab interview — lead researcher",
        spec: "INTERVIEW",
      },
      {
        caption: "Field footage — programme site",
        spec: "B-ROLL",
      },
    ],
    featured: false,
  },
];
