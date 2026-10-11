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

/* GRUTH — chapter-based case study.
   Sidebar: Overview · The Challenge · Discovery · Strategy · Brand Identity ·
   Platform Design. Chapters with `groups` expand into sub-items.

   IMAGES: every path below already has a placeholder in
   /public/images/work/gruth-verification-platform/<same path>. To go live,
   overwrite each file with the real image (same name and folder). Keep the
   file name, or edit the path here. Frame shape per image: `span` (full /
   wide / half / narrow) and optional `ratio`. */
const gruthSpecs = [
  { label: "PLATFORM", value: "WEB APP" },
  { label: "STACK", value: "TYPESCRIPT + GO" },
  { label: "COVERAGE", value: "47 COUNTIES" },
  { label: "SURFACES", value: "CLIENT / INSPECTOR / ADMIN" },
];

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
  specifications: gruthSpecs,
  gallery: [],
  featured: true,
  cover: gruth("cover.jpg", "GRUTH client dashboard on desktop and mobile"),

  chapters: [
    /* ── 01 Overview ─────────────────────────────────────────────── */
    {
      id: "overview",
      label: "Overview",
      heading:
        "Real evidence, from real people, at the real location — built for the diaspora.",
      body: [
        "Kenyans abroad send billions home every year for construction, land, and family investments. Most of it moves on trust — WhatsApp voice notes and photos from people with a stake in the outcome.",
        "GRUTH replaces that with a structured, inspector-led verification platform delivering timestamped evidence to a secure client dashboard, across all 47 Kenyan counties.",
      ],
      metrics: [
        { label: "Kenyan counties covered", value: "47 / 47" },
        { label: "Verification service categories", value: "7" },
        { label: "Primary diaspora markets", value: "UK, US, AU, CA" },
      ],
      facts: [
        { label: "INDUSTRY", value: "PropTech / Diaspora verification" },
        { label: "REGION", value: "Kenya · UK, US, Australia, Canada" },
        {
          label: "SERVICES",
          value: "Brand identity / Product design / Full-stack engineering",
        },
        { label: "YEAR", value: "2026" },
      ],
      images: [
        gruth("overview/01-overview.jpg", "GRUTH platform overview", {
          span: "full",
          caption: "The platform at a glance",
        }),
        gruth("overview/02-journey.jpg", "From request to report", {
          span: "half",
          caption: "From request to report",
        }),
        gruth("overview/03-devices.jpg", "GRUTH across desktop and mobile", {
          span: "half",
          caption: "Desktop and mobile",
        }),
      ],
    },

    /* ── 02 The Challenge ────────────────────────────────────────── */
    {
      id: "challenge",
      label: "The Challenge",
      heading: "No independent eyes on the ground",
      body: [
        "Diaspora investors often fund projects from thousands of miles away, relying on updates they cannot independently verify. Without reliable evidence from the ground, every payment carries uncertainty.",
      ],
      images: [
        gruth("challenge/01-the-gap.jpg", "The distance between investor and site", {
          span: "half",
          caption: "Funding from a distance",
        }),
        gruth("challenge/02-on-the-ground.jpg", "A site that cannot be seen from abroad", {
          span: "half",
          caption: "No independent view of the site",
        }),
      ],
    },

    /* ── 03 Discovery ────────────────────────────────────────────── */
    {
      id: "discovery",
      label: "Discovery",
      heading: "Real evidence, verified on the ground",
      body: [
        "We positioned GRUTH around one clear promise: real evidence, verified on the ground. A cohesive brand identity and intuitive digital experience bring that promise to life, connecting clients, field inspectors and administrators through a single platform for verification requests, field reports, payments and live market prices.",
      ],
      insights: [
        "The highest-anxiety moment in the entire client journey was not the payment — it was the silence after it. Clients wired money and then waited with no confirmation that anything had moved.",
        "Existing 'verification' left no documentation trail. A voice note or a forwarded photo is not evidence — it has no timestamp, no GPS, no independent author.",
        "Clients check project status at odd hours due to the timezone gap between the UK or US and Kenya. Communication timing matters as much as the content of the communication.",
        "Seven distinct verification categories emerged from real demand: construction, land and property, weddings, funerals, business and investment, material price intelligence, and custom engagements.",
      ],
      images: [
        gruth("discovery/01-research.jpg", "Research and discovery workshop", {
          span: "full",
          caption: "Discovery",
        }),
        gruth("discovery/02-insights.jpg", "Key insights", {
          span: "half",
          caption: "Key insights",
        }),
        gruth("discovery/03-categories.jpg", "Seven verification categories", {
          span: "half",
          caption: "Seven verification categories",
        }),
      ],
    },

    /* ── 04 Strategy ─────────────────────────────────────────────── */
    {
      id: "strategy",
      label: "Strategy",
      heading: "From obligation to evidence",
      body: [
        "The platform needed to feel credible to a 58-year-old professional in Manchester and be operationally straightforward for an inspector on the ground in Kisumu.",
      ],
      groups: [
        {
          id: "approach",
          label: "Approach",
          body: [
            "A brand built on one promise — real evidence, from real people, at the real location — carried from identity through wireframes and interface design into a production platform: client dashboard, inspector portal and admin console, with payments, reports and live market prices behind it.",
          ],
          quote:
            "From: trust mediated by obligation — family, contractors, group chats. To: trust mediated by evidence — vetted inspectors, structured field reports, timestamped photos and video, delivered to a secure dashboard before any funds change hands.",
          images: [
            gruth("strategy/approach/01-approach.jpg", "Strategy: from obligation to evidence", {
              span: "full",
              caption: "From obligation to evidence",
            }),
          ],
        },
        {
          id: "tech-and-tools",
          label: "Tech & tools",
          heading: "The stack behind the verification pipeline",
          body: [
            "A dual-payment-rail, county-aware backend built for real-time field reporting.",
          ],
          facts: gruthSpecs,
          tools: [
            {
              label: "Frontend",
              items: ["Next.js 15", "TypeScript", "Vercel"],
            },
            { label: "Backend", items: ["Go API", "JWT (HS256)"] },
            { label: "Data", items: ["PostgreSQL on Neon", "Prisma v5"] },
            { label: "Payments", items: ["Paystack", "Card + M-Pesa"] },
            {
              label: "Platform services",
              items: [
                "Upstash Redis",
                "UploadThing v7",
                "Cloudinary",
                "Web Push (VAPID)",
                "Resend",
              ],
            },
          ],
          images: [
            gruth("strategy/tech-and-tools/01-architecture.jpg", "System architecture", {
              span: "full",
              caption: "System architecture",
            }),
          ],
        },
      ],
    },

    /* ── 05 Brand Identity ───────────────────────────────────────── */
    {
      id: "brand",
      label: "Brand Identity",
      heading: "Holding two audiences at once",
      body: [
        "The brand had to hold two audiences simultaneously: a diaspora client who is financially capable and time-pressured, and a Kenyan-based professional ecosystem of lawyers, financial advisors, and inspectors.",
      ],
      groups: [
        {
          id: "primary-mark",
          label: "Primary mark",
          body: [
            "The mark — an eye gazing downward from elevation, anchored by a location pin — encodes the exact function of the platform: an observer at a verifiable coordinate. Ground truth.",
          ],
          images: [
            gruth("brand/primary-mark/01-primary-mark.jpg", "GRUTH primary mark", {
              span: "full",
              ratio: "16/9",
              fit: "contain",
              caption: "Primary mark",
            }),
          ],
        },
        {
          id: "logo",
          label: "Logo",
          images: [
            gruth("brand/logo/01-horizontal.jpg", "GRUTH horizontal logo", {
              span: "half",
              fit: "contain",
              caption: "Horizontal",
            }),
            gruth("brand/logo/02-stacked.jpg", "GRUTH stacked logo", {
              span: "half",
              fit: "contain",
              caption: "Stacked",
            }),
            gruth("brand/logo/03-icon.jpg", "GRUTH icon and favicon", {
              span: "half",
              fit: "contain",
              caption: "Icon",
            }),
            gruth("brand/logo/04-reversed.jpg", "GRUTH logo reversed on dark", {
              span: "half",
              fit: "contain",
              caption: "Reversed",
            }),
          ],
        },
        {
          id: "colour",
          label: "Colour",
          images: [
            gruth("brand/colour/01-palette.jpg", "GRUTH colour palette", {
              span: "full",
              ratio: "21/9",
              caption: "Palette",
            }),
            gruth("brand/colour/02-usage.jpg", "Colour usage", {
              span: "half",
              caption: "Usage",
            }),
            gruth("brand/colour/03-contrast.jpg", "Colour contrast pairings", {
              span: "half",
              caption: "Contrast pairings",
            }),
          ],
        },
        {
          id: "typography",
          label: "Typography",
          images: [
            gruth("brand/typography/01-typeface.jpg", "GRUTH typeface", {
              span: "full",
              ratio: "21/9",
              caption: "Typeface",
            }),
            gruth("brand/typography/02-hierarchy.jpg", "Type hierarchy", {
              span: "half",
              caption: "Hierarchy",
            }),
            gruth("brand/typography/03-specimen.jpg", "Type specimen", {
              span: "half",
              caption: "Specimen",
            }),
          ],
        },
        {
          id: "applications",
          label: "Applications",
          images: [
            gruth("brand/applications/01-stationery.jpg", "GRUTH stationery", {
              span: "full",
              caption: "Stationery",
            }),
            gruth("brand/applications/02-social.jpg", "GRUTH social media", {
              span: "half",
              caption: "Social",
            }),
            gruth("brand/applications/03-signage.jpg", "GRUTH inspector identity", {
              span: "half",
              caption: "Inspector identity",
            }),
            gruth("brand/applications/04-merchandise.jpg", "GRUTH merchandise", {
              span: "wide",
              caption: "Merchandise",
            }),
            gruth("brand/applications/05-digital.jpg", "GRUTH digital applications", {
              span: "narrow",
              caption: "Digital",
            }),
          ],
        },
      ],
    },

    /* ── 06 Platform Design ──────────────────────────────────────── */
    {
      id: "platform",
      label: "Platform Design",
      heading: "One platform for clients, inspectors and administrators",
      body: [
        "Wireframes, flows, dashboards and the marketing site — and the live build.",
      ],
      groups: [
        {
          id: "wireframes",
          label: "Wireframes",
          images: [
            gruth("platform/wireframes/01-overview.jpg", "Wireframe overview", {
              span: "full",
              caption: "Wireframe overview",
            }),
            gruth("platform/wireframes/02-client.jpg", "Client wireframes", {
              span: "half",
              caption: "Client",
            }),
            gruth("platform/wireframes/03-inspector.jpg", "Inspector wireframes", {
              span: "half",
              caption: "Inspector",
            }),
          ],
        },
        {
          id: "request-flows",
          label: "Request flows",
          body: [
            "Four automated stages carry a request from submission to a client's dashboard.",
          ],
          points: [
            "Verification request submitted with service type, county, and urgency → price calculated server-side with county remoteness surcharge applied (KES 2,500 for Nairobi; up to KES 10,000 for Turkana, Wajir, Mandera) → Paystack payment page issued",
            "Payment confirmed via signed Paystack webhook → inspector assigned by county and availability → client notified via web push and in-dashboard alert",
            "Inspector completes field visit → structured report submitted through the inspector portal with timestamped photos, video, quality ratings, and safety compliance notes → report delivered to client dashboard; push notification sent at a timezone-appropriate hour",
            "Every Monday, the market intelligence pipeline scrapes verified Kenyan supplier sources for construction material prices across all 47 counties — cement, steel bars, sand, timber, plywood, tiles, paint, hardware — anomalies flagged, admin-verified prices published to client dashboards for contractor quote reference",
          ],
          images: [
            gruth("platform/request-flows/01-request-flow.jpg", "Verification request flow", {
              span: "full",
              caption: "Request flow — from brief to published report",
            }),
          ],
        },
        {
          id: "dashboards",
          label: "Dashboard designs",
          images: [
            gruth("platform/dashboards/01-client.jpg", "Client dashboard design", {
              span: "full",
              caption: "Client dashboard",
            }),
            gruth("platform/dashboards/02-inspector.jpg", "Inspector portal design", {
              span: "half",
              caption: "Inspector portal",
            }),
            gruth("platform/dashboards/03-admin.jpg", "Admin console design", {
              span: "half",
              caption: "Admin console",
            }),
          ],
        },
        {
          id: "marketing-page",
          label: "Marketing page",
          images: [
            gruth("platform/marketing-page/01-landing.jpg", "GRUTH landing page design", {
              span: "full",
              caption: "Landing page",
            }),
            gruth("platform/marketing-page/02-sections.jpg", "Marketing page sections", {
              span: "half",
              caption: "Page sections",
            }),
            gruth("platform/marketing-page/03-mobile.jpg", "Marketing page on mobile", {
              span: "half",
              ratio: "4/3",
              caption: "Mobile",
            }),
          ],
        },
        {
          id: "tech-decisions",
          label: "Tech decisions",
          points: [
            "All pricing is calculated server-side, with a county remoteness surcharge applied.",
            "Dual payment rails: Paystack (card + M-Pesa) for Kenya, confirmed by a signed webhook before an inspector is assigned.",
            "Auth uses JWT (HS256), shared across the Next.js and Go services.",
            "Rate limiting via Upstash Redis on all sensitive endpoints.",
            "Web Push (VAPID) delivers real-time dashboard alerts, timed for the client's timezone.",
            "PostgreSQL on Neon via Prisma v5, with 16 core models.",
            "File storage via UploadThing v7 and Cloudinary; transactional email via Resend.",
          ],
        },
        {
          id: "live-preview",
          label: "Live preview",
          heading: "The platform, live",
          body: ["Explore the developed platform."],
          images: [
            gruth("platform/live-preview/01-live-site.jpg", "GRUTH live website", {
              span: "full",
              caption: "The live platform",
            }),
          ],
          // ✎ Add the live site URL to show the "Visit live site" button.
          link: { label: "Visit live site", href: "" },
        },
      ],
    },
  ],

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
