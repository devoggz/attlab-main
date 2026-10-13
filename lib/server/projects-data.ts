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
        gruth(
          "challenge/01-the-gap.jpg",
          "The distance between investor and site",
          {
            span: "half",
            caption: "Funding from a distance",
          },
        ),
        gruth(
          "challenge/02-on-the-ground.jpg",
          "A site that cannot be seen from abroad",
          {
            span: "half",
            caption: "No independent view of the site",
          },
        ),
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
            gruth(
              "strategy/approach/01-approach.jpg",
              "Strategy: from obligation to evidence",
              {
                span: "full",
                caption: "From obligation to evidence",
              },
            ),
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
            gruth(
              "strategy/tech-and-tools/01-architecture.jpg",
              "System architecture",
              {
                span: "full",
                caption: "System architecture",
              },
            ),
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
            gruth(
              "brand/primary-mark/01-primary-mark.png",
              "GRUTH primary mark",
              {
                span: "full",
                ratio: "16/9",
                fit: "contain",
                caption: "Primary mark",
              },
            ),
          ],
        },
        {
          id: "logo",
          label: "Logo",
          images: [
            gruth("brand/logo/01-horizontal.png", "GRUTH horizontal logo", {
              span: "half",
              fit: "contain",
              caption: "Horizontal",
            }),
            gruth("brand/logo/02-stacked.png", "GRUTH stacked logo", {
              span: "half",
              fit: "contain",
              caption: "Stacked",
            }),
            gruth("brand/logo/03-icon.png", "GRUTH icon and favicon", {
              span: "half",
              fit: "contain",
              caption: "Icon",
            }),
            gruth("brand/logo/04-reversed.png", "GRUTH logo reversed on dark", {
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
            gruth("brand/applications/06-cards.jpg", "GRUTH social media", {
              span: "half",
              caption: "Social",
            }),
            gruth(
              "brand/applications/07-notebooks.jpg",
              "GRUTH inspector identity",
              {
                span: "half",
                caption: "Inspector identity",
              },
            ),
            gruth(
              "brand/applications/04-merchandise.jpg",
              "GRUTH merchandise",
              {
                span: "wide",
                caption: "Merchandise",
              },
            ),
            gruth(
              "brand/applications/05-digital.jpg",
              "GRUTH digital applications",
              {
                span: "narrow",
                caption: "Digital",
              },
            ),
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
            gruth(
              "platform/wireframes/03-inspector.jpg",
              "Inspector wireframes",
              {
                span: "half",
                caption: "Inspector",
              },
            ),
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
            gruth(
              "platform/request-flows/01-request-flow.jpg",
              "Verification request flow",
              {
                span: "full",
                caption: "Request flow — from brief to published report",
              },
            ),
          ],
        },
        {
          id: "dashboards",
          label: "Dashboard designs",
          images: [
            gruth(
              "platform/dashboards/01-client.jpg",
              "Client dashboard design",
              {
                span: "full",
                caption: "Client dashboard",
              },
            ),
            gruth(
              "platform/dashboards/02-inspector.jpg",
              "Inspector portal design",
              {
                span: "half",
                caption: "Inspector portal",
              },
            ),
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
            gruth(
              "platform/marketing-page/01-landing.jpg",
              "GRUTH landing page design",
              {
                span: "full",
                caption: "Landing page",
              },
            ),
            gruth(
              "platform/marketing-page/02-sections.jpg",
              "Marketing page sections",
              {
                span: "half",
                caption: "Page sections",
              },
            ),
            gruth(
              "platform/marketing-page/03-mobile.jpg",
              "Marketing page on mobile",
              {
                span: "half",
                ratio: "4/3",
                caption: "Mobile",
              },
            ),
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
            gruth(
              "platform/live-preview/01-live-site.jpg",
              "GRUTH live website",
              {
                span: "full",
                caption: "The live platform",
              },
            ),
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

const kova = workImages("kova-logistics");
const siat = workImages("siat-2019");

/* KOVA Logistics — chapter-based case study, same shape as GRUTH.
   Sidebar: Overview · The Challenge · Discovery · Strategy · Brand Identity ·
   Platform Design. Chapters with `groups` expand into sub-items.

   IMAGES: every path below already has a placeholder in
   /public/images/work/kova-logistics/<same path>. To go live, overwrite each
   file with the real image (same name and folder). Keep the file name, or edit
   the path here. Frame shape per image: `span` (full / wide / half / narrow)
   and optional `ratio`. */
export const kovaLogisticsProject: Project = {
  id: "proj-009",
  slug: "kova-logistics",
  projectNumber: "ATT / 044",
  client: "KOVA Logistics",
  year: 2026,
  category: "Branding",
  title: "KOVA Logistics",
  brief:
    "Develop a distinctive visual identity for a logistics company operating across air, sea and road freight, creating a cohesive brand system that communicates movement, connection, reliability and regional reach.",
  about:
    "KOVA Logistics is a fictional East African logistics brand concept developed to demonstrate Attlab's approach to corporate identity design for the freight and supply chain sector.",
  approach:
    "A cohesive identity system built around movement, direction and connection. A geometric K-inspired mark, confident typography and a disciplined colour palette carry the brand consistently across stationery, digital applications, freight vehicles and shipping containers.",
  problem:
    "Logistics brands operate in a highly competitive environment where trust, operational reliability and regional connectivity are essential. The identity needed to communicate these qualities while remaining distinctive and recognisable across different transport modes and physical applications.",
  solution:
    "We developed a unified visual language centred on a geometric K-inspired mark that conveys forward movement and connection. A deep teal and signal orange palette, clear typography and adaptable logo variations create a consistent identity across corporate communications and logistics environments.",
  production: [
    "Brand strategy",
    "Logo design",
    "Visual identity",
    "Brand applications",
    "Art direction",
  ],
  specifications: [
    { label: "INDUSTRY", value: "LOGISTICS & SUPPLY CHAIN" },
    { label: "SERVICES", value: "AIR / SEA / ROAD FREIGHT" },
    { label: "DELIVERABLES", value: "IDENTITY / STATIONERY / APPLICATIONS" },
    { label: "YEAR", value: "2026" },
  ],
  gallery: [],
  featured: true,
  cover: kova(
    "cover.jpg",
    "KOVA Logistics brand identity across stationery, vehicles and containers",
  ),

  chapters: [
    /* ── 01 Overview ─────────────────────────────────────────────── */
    {
      id: "overview",
      label: "Overview",
      heading: "Moving Africa forward, one connection at a time.",
      body: [
        "KOVA is a logistics identity concept built around movement, connectivity and reliability across air, sea and road freight.",
        "The identity gives a regional freight brand one recognisable voice — from the corporate letterhead to the side of a shipping container.",
      ],
      metrics: [
        { label: "Transport modes", value: "Air / Sea / Road" },
        { label: "Brand colours", value: "5" },
        { label: "Core applications", value: "6" },
      ],
      facts: [
        { label: "INDUSTRY", value: "Logistics & supply chain" },
        { label: "REGION", value: "East Africa" },
        {
          label: "SERVICES",
          value: "Brand strategy / Logo design / Visual identity",
        },
        { label: "YEAR", value: "2026" },
      ],
      images: [
        kova("overview/01-overview.jpg", "KOVA identity overview", {
          span: "full",
          caption: "The identity at a glance",
        }),
        kova("overview/02-modes.jpg", "KOVA across air, sea and road", {
          span: "half",
          caption: "Air, sea and road",
        }),
        kova("overview/03-devices.jpg", "KOVA across print and digital", {
          span: "half",
          caption: "Print and digital",
        }),
      ],
    },

    /* ── 02 The Challenge ────────────────────────────────────────── */
    {
      id: "challenge",
      label: "The Challenge",
      heading: "One identity across multiple modes of movement",
      body: [
        "A freight business moves through many touchpoints — documents, screens, trucks, containers. The brand needed to be recognisable and adaptable across air, sea and road, and hold together wherever it appeared.",
      ],
      images: [
        kova(
          "challenge/01-the-challenge.jpg",
          "One identity across several transport modes",
          {
            span: "half",
            caption: "Many modes, one brand",
          },
        ),
        kova(
          "challenge/02-touchpoints.jpg",
          "Brand touchpoints from paperwork to vehicles",
          {
            span: "half",
            caption: "From paperwork to vehicles",
          },
        ),
      ],
    },

    /* ── 03 Discovery ────────────────────────────────────────────── */
    {
      id: "discovery",
      label: "Discovery",
      heading: "Built around movement and connection",
      body: [
        "Regional connectivity is the heart of the business, so the design direction began with direction itself: forward motion, links between places, and routes that meet.",
        "The identity also had to feel credible and contemporary — confident enough for corporate clients, clear enough to read at a glance on a vehicle or container.",
      ],
      images: [
        kova(
          "discovery/01-discovery.jpg",
          "Discovery: movement, direction and connection",
          {
            span: "full",
            caption: "Movement, direction, connection",
          },
        ),
        kova("discovery/02-references.jpg", "Visual references and mood", {
          span: "half",
          caption: "References and mood",
        }),
        kova(
          "discovery/03-sketches.jpg",
          "Early sketches of the K-inspired mark",
          {
            span: "half",
            caption: "Early mark sketches",
          },
        ),
      ],
    },

    /* ── 04 Strategy ─────────────────────────────────────────────── */
    {
      id: "strategy",
      label: "Strategy",
      heading: "A visual language designed to move",
      body: [
        "The identity combines directional geometry, colour, typography and consistent brand applications into one system.",
      ],
      groups: [
        {
          id: "approach",
          label: "Approach",
          body: [
            "A cohesive identity system built around movement, direction and connection — carried from the mark through stationery and digital applications to freight vehicles and shipping containers.",
          ],
          quote:
            "From: a logistics brand that looks like every other. To: one geometric mark, one disciplined palette, one voice — recognisable on a letterhead, a screen and a container.",
          images: [
            kova(
              "strategy/approach/01-approach.jpg",
              "Strategy: a visual language designed to move",
              {
                span: "full",
                caption: "A visual language designed to move",
              },
            ),
          ],
        },
        {
          id: "design-principles",
          label: "Design principles",
          points: [
            "Direction — angular geometry and an arrow-like element point every application forward.",
            "Connection — shapes that link and meet, echoing routes between regions.",
            "Discipline — a deep teal base with signal orange used sparingly, for emphasis and wayfinding.",
            "Consistency — one system, adapted rather than reinvented for each transport mode.",
          ],
          images: [
            kova(
              "strategy/design-principles/01-principles.jpg",
              "KOVA design principles",
              {
                span: "full",
                caption: "Design principles",
              },
            ),
          ],
        },
      ],
    },

    /* ── 05 Brand Identity ───────────────────────────────────────── */
    {
      id: "brand",
      label: "Brand Identity",
      heading: "A mark built around movement",
      body: [
        "A geometric K-inspired symbol with angular forms and an arrow-like directional element — movement, direction and connection in a single mark.",
      ],
      groups: [
        {
          id: "primary-mark",
          label: "Primary mark",
          body: [
            "The K is built from angular forms, with a directional arrow element that pushes the mark forward.",
          ],
          images: [
            kova(
              "brand/primary-mark/01-primary-mark.jpg",
              "KOVA primary mark",
              {
                span: "full",
                ratio: "16/9",
                fit: "contain",
                caption: "Primary mark",
              },
            ),
          ],
        },
        {
          id: "logo",
          label: "Logo variations",
          images: [
            kova("brand/logo/01-horizontal.jpg", "KOVA horizontal logo", {
              span: "half",
              fit: "contain",
              caption: "Horizontal",
            }),
            kova("brand/logo/02-stacked.jpg", "KOVA stacked logo", {
              span: "half",
              fit: "contain",
              caption: "Stacked",
            }),
            kova("brand/logo/03-icon.jpg", "KOVA icon", {
              span: "half",
              fit: "contain",
              caption: "Icon",
            }),
            kova("brand/logo/04-reversed.jpg", "KOVA logo reversed on dark", {
              span: "half",
              fit: "contain",
              caption: "Reversed",
            }),
          ],
        },
        {
          id: "colour",
          label: "Colour",
          facts: [
            { label: "DEEP TEAL", value: "#084F57" },
            { label: "SIGNAL ORANGE", value: "#FF5C05" },
            { label: "LOGISTICS SLATE", value: "#243038" },
            { label: "MIST", value: "#D4DEDE" },
            { label: "WARM IVORY", value: "#F5F2E8" },
          ],
          images: [
            kova("brand/colour/01-palette.jpg", "KOVA colour palette", {
              span: "full",
              ratio: "21/9",
              caption: "Palette",
            }),
            kova("brand/colour/02-usage.jpg", "Colour usage", {
              span: "half",
              caption: "Usage",
            }),
            kova("brand/colour/03-contrast.jpg", "Colour contrast pairings", {
              span: "half",
              caption: "Contrast pairings",
            }),
          ],
        },
        {
          id: "typography",
          label: "Typography",
          body: ["Set in Satoshi — clear, confident and contemporary."],
          images: [
            kova("brand/typography/01-typeface.jpg", "KOVA typeface: Satoshi", {
              span: "full",
              ratio: "21/9",
              caption: "Typeface",
            }),
            kova("brand/typography/02-hierarchy.jpg", "Type hierarchy", {
              span: "half",
              caption: "Hierarchy",
            }),
            kova("brand/typography/03-specimen.jpg", "Type specimen", {
              span: "half",
              caption: "Specimen",
            }),
          ],
        },
        {
          id: "applications",
          label: "Applications",
          body: [
            "Business cards, stationery, digital iconography, freight vehicles and shipping containers.",
          ],
          images: [
            kova("brand/applications/01-stationery.jpg", "KOVA stationery", {
              span: "full",
              caption: "Stationery",
            }),
            kova(
              "brand/applications/02-business-cards.jpg",
              "KOVA business cards",
              {
                span: "half",
                caption: "Business cards",
              },
            ),
            kova(
              "brand/applications/03-digital-icons.jpg",
              "KOVA digital iconography",
              {
                span: "half",
                caption: "Digital iconography",
              },
            ),
            kova(
              "brand/applications/04-freight-vehicles.jpg",
              "KOVA freight vehicles",
              {
                span: "wide",
                caption: "Freight vehicles",
              },
            ),
            kova(
              "brand/applications/05-shipping-containers.jpg",
              "KOVA shipping containers",
              {
                span: "narrow",
                caption: "Shipping containers",
              },
            ),
          ],
        },
      ],
    },

    /* ── 06 Platform Design ──────────────────────────────────────── */
    {
      id: "platform",
      label: "Platform Design",
      heading: "One platform across air, sea and road",
      body: [
        "Wireframes, flows, dashboards and the marketing site — the identity carried into the product.",
      ],
      groups: [
        {
          id: "wireframes",
          label: "Wireframes",
          images: [
            kova("platform/wireframes/01-overview.jpg", "Wireframe overview", {
              span: "full",
              caption: "Wireframe overview",
            }),
            kova("platform/wireframes/02-customer.jpg", "Customer wireframes", {
              span: "half",
              caption: "Customer",
            }),
            kova(
              "platform/wireframes/03-operations.jpg",
              "Operations wireframes",
              {
                span: "half",
                caption: "Operations",
              },
            ),
          ],
        },
        {
          id: "shipment-flow",
          label: "Shipment flow",
          body: [
            "Four stages carry a shipment from booking to delivery, whichever mode it travels by.",
          ],
          points: [
            "Booking request submitted with mode (air, sea or road), origin, destination and cargo details",
            "Route and mode confirmed, with a quote issued to the customer",
            "Shipment in transit — status updates and tracking shown on the customer dashboard",
            "Delivery confirmed — documents and proof of delivery available to download",
          ],
          images: [
            kova(
              "platform/shipment-flow/01-shipment-flow.jpg",
              "Shipment flow",
              {
                span: "full",
                caption: "Shipment flow — from booking to delivery",
              },
            ),
          ],
        },
        {
          id: "dashboards",
          label: "Dashboard designs",
          images: [
            kova(
              "platform/dashboards/01-customer.jpg",
              "Customer dashboard design",
              {
                span: "full",
                caption: "Customer dashboard",
              },
            ),
            kova(
              "platform/dashboards/02-operations.jpg",
              "Operations console design",
              {
                span: "half",
                caption: "Operations console",
              },
            ),
            kova("platform/dashboards/03-fleet.jpg", "Fleet tracking design", {
              span: "half",
              caption: "Fleet tracking",
            }),
          ],
        },
        {
          id: "marketing-page",
          label: "Marketing page",
          images: [
            kova(
              "platform/marketing-page/01-landing.jpg",
              "KOVA landing page design",
              {
                span: "full",
                caption: "Landing page",
              },
            ),
            kova(
              "platform/marketing-page/02-sections.jpg",
              "Marketing page sections",
              {
                span: "half",
                caption: "Page sections",
              },
            ),
            kova(
              "platform/marketing-page/03-mobile.jpg",
              "Marketing page on mobile",
              {
                span: "half",
                ratio: "4/3",
                caption: "Mobile",
              },
            ),
          ],
        },
      ],
    },
  ],

  links: [],
};

/* SIAT 2019 — photography and film only. Three chapters: Overview ·
   Photography · Film. The photo grid has no captions; landscape frames use
   `half` / `wide` / `full` (3:2), portrait frames use `narrow` (4:5), and every
   row adds up to a full line.

   IMAGES: every path below already has a placeholder in
   /public/images/work/siat-2019/<same path>. Overwrite each file with the real
   photograph (same name), or add/remove entries to change the count.
   FILM: add an `embedUrl` (Vimeo / YouTube) or a self-hosted `src` to make
   the film playable. */
export const siatProject: Project = {
  id: "proj-010",
  slug: "siat-2019",
  projectNumber: "ATT / 045", // ✎ your numbering
  client: "SIAT",
  year: 2019, // ✎ confirm
  category: "Photography",
  title: "SIAT 2019",
  // ✎ Replace with your own brief / about text.
  brief: "Photography and film coverage of SIAT 2019.",
  about: "Photography and film coverage of SIAT 2019.",
  approach:
    "A photographic record and a film of the event, presented as a clean gallery and a single piece to watch.",
  production: ["Photography", "Videography"],
  specifications: [
    { label: "DELIVERABLES", value: "PHOTO / FILM" },
    { label: "YEAR", value: "2019" },
  ],
  gallery: [],
  featured: true,
  cover: siat("cover.jpg", "SIAT 2019"),

  chapters: [
    /* ── 01 Overview ─────────────────────────────────────────────── */
    {
      id: "overview",
      label: "Overview",
      heading: "SIAT 2019, in photographs and film.",
      // ✎ Replace with your own overview text.
      body: [
        "A photographic and film record of SIAT 2019 — the people, the setting and the moments in between.",
      ],
      facts: [
        { label: "EVENT", value: "SIAT 2019" },
        { label: "SERVICES", value: "Photography / Videography" },
        { label: "YEAR", value: "2019" },
      ],
      images: [
        siat("overview/01-overview.jpg", "SIAT 2019 overview", {
          span: "full",
        }),
      ],
    },

    /* ── 02 Photography ──────────────────────────────────────────── */
    {
      id: "photography",
      label: "Photography",
      // No captions — a clean grid. 12 tiles → rows: 2 · 3 · 2 · 2 · 2 · 1
      images: [
        siat("photography/01-landscape.jpg", "SIAT 2019 photograph 01", {
          span: "half",
          ratio: "3/2",
        }),
        siat("photography/02-landscape.jpg", "SIAT 2019 photograph 02", {
          span: "half",
          ratio: "3/2",
        }),
        siat("photography/03-portrait.jpg", "SIAT 2019 photograph 03", {
          span: "narrow",
          ratio: "4/5",
        }),
        siat("photography/04-portrait.jpg", "SIAT 2019 photograph 04", {
          span: "narrow",
          ratio: "4/5",
        }),
        siat("photography/05-portrait.jpg", "SIAT 2019 photograph 05", {
          span: "narrow",
          ratio: "4/5",
        }),
        siat("photography/06-landscape.jpg", "SIAT 2019 photograph 06", {
          span: "wide",
          ratio: "3/2",
        }),
        siat("photography/07-portrait.jpg", "SIAT 2019 photograph 07", {
          span: "narrow",
          ratio: "4/5",
        }),
        siat("photography/08-portrait.jpg", "SIAT 2019 photograph 08", {
          span: "narrow",
          ratio: "4/5",
        }),
        siat("photography/09-landscape.jpg", "SIAT 2019 photograph 09", {
          span: "wide",
          ratio: "3/2",
        }),
        siat("photography/10-landscape.jpg", "SIAT 2019 photograph 10", {
          span: "half",
          ratio: "3/2",
        }),
        siat("photography/11-landscape.jpg", "SIAT 2019 photograph 11", {
          span: "half",
          ratio: "3/2",
        }),
        siat("photography/12-landscape.jpg", "SIAT 2019 photograph 12", {
          span: "full",
          ratio: "16/9",
        }),
      ],
    },

    /* ── 03 Film ─────────────────────────────────────────────────── */
    {
      id: "film",
      label: "Film",
      videos: [
        {
          title: "SIAT 2019", // ✎
          poster: "/images/work/siat-2019/film/01-film.jpg",
          // embedUrl: "https://player.vimeo.com/video/000000000",
          // src: "/videos/work/siat-2019/01-film.mp4",
          // duration: "00:00",
          span: "full",
        },
      ],
    },
  ],

  links: [],
};

const africaRe = workImages("africa-re-examined-through-lens-and-pen");
const earsc = workImages("earsc-10th-edition");

/* Africa Re Examined Through Lens and Pen — photography and film.
   Three chapters: Overview · Photography · Film. The photo grid has no
   captions; landscape frames use `half` / `wide` / `full`, portrait frames use
   `narrow`, and every row adds up to a full line.

   IMAGES: every path below already has a placeholder in
   /public/images/work/africa-re-examined-through-lens-and-pen/<same path>.
   Overwrite each file with the real photograph (same name), or add / remove
   entries to change the count.
   FILM: add an `embedUrl` (Vimeo / YouTube) or a self-hosted `src` to make the
   film playable. */
export const africaReProject: Project = {
  id: "proj-011",
  slug: "africa-re-examined-through-lens-and-pen",
  projectNumber: "ATT / 046", // ✎ your numbering
  client: "Africa Re Examined Through Lens and Pen", // ✎ client name
  year: 2026, // ✎ confirm
  category: "Photography",
  title: "Africa Re Examined Through Lens and Pen",
  // ✎ Replace with your own brief / about text.
  brief: "Photography and film for Africa Re Examined Through Lens and Pen.",
  about: "Photography and film for Africa Re Examined Through Lens and Pen.",
  approach:
    "A photographic record and a film, presented as a clean gallery and a single piece to watch.",
  production: ["Photography", "Videography"],
  specifications: [
    { label: "DELIVERABLES", value: "PHOTO / FILM" },
    { label: "YEAR", value: "2026" }, // ✎
  ],
  gallery: [],
  featured: true,
  cover: africaRe("cover.jpg", "Africa Re Examined Through Lens and Pen"),

  chapters: [
    /* ── 01 Overview ─────────────────────────────────────────────── */
    {
      id: "overview",
      label: "Overview",
      heading: "Africa, re-examined through lens and pen.",
      // ✎ Replace with your own overview text.
      body: [
        "A photographic and film record of Africa Re Examined Through Lens and Pen — the people, the setting and the moments in between.",
      ],
      facts: [
        { label: "PROJECT", value: "Africa Re Examined Through Lens and Pen" },
        { label: "SERVICES", value: "Photography / Videography" },
      ],
      images: [
        africaRe(
          "overview/01-overview.jpg",
          "Africa Re Examined Through Lens and Pen overview",
          {
            span: "full",
          },
        ),
      ],
    },

    /* ── 02 Photography ──────────────────────────────────────────── */
    {
      id: "photography",
      label: "Photography",
      // No captions — a clean grid. 12 tiles → rows: 2 · 3 · 2 · 2 · 2 · 1
      images: [
        africaRe(
          "photography/01-landscape.jpg",
          "Africa Re Examined photograph 01",
          { span: "half", ratio: "3/2" },
        ),
        africaRe(
          "photography/02-landscape.jpg",
          "Africa Re Examined photograph 02",
          { span: "half", ratio: "3/2" },
        ),
        africaRe(
          "photography/03-portrait.jpg",
          "Africa Re Examined photograph 03",
          { span: "narrow", ratio: "4/5" },
        ),
        africaRe(
          "photography/04-portrait.jpg",
          "Africa Re Examined photograph 04",
          { span: "narrow", ratio: "4/5" },
        ),
        africaRe(
          "photography/05-portrait.jpg",
          "Africa Re Examined photograph 05",
          { span: "narrow", ratio: "4/5" },
        ),
        africaRe(
          "photography/06-landscape.jpg",
          "Africa Re Examined photograph 06",
          { span: "wide", ratio: "3/2" },
        ),
        africaRe(
          "photography/07-portrait.jpg",
          "Africa Re Examined photograph 07",
          { span: "narrow", ratio: "4/5" },
        ),
        africaRe(
          "photography/08-portrait.jpg",
          "Africa Re Examined photograph 08",
          { span: "narrow", ratio: "4/5" },
        ),
        africaRe(
          "photography/09-landscape.jpg",
          "Africa Re Examined photograph 09",
          { span: "wide", ratio: "3/2" },
        ),
        africaRe(
          "photography/10-landscape.jpg",
          "Africa Re Examined photograph 10",
          { span: "half", ratio: "3/2" },
        ),
        africaRe(
          "photography/11-landscape.jpg",
          "Africa Re Examined photograph 11",
          { span: "half", ratio: "3/2" },
        ),
        africaRe(
          "photography/12-landscape.jpg",
          "Africa Re Examined photograph 12",
          { span: "full", ratio: "16/9" },
        ),
      ],
    },

    /* ── 03 Film ─────────────────────────────────────────────────── */
    {
      id: "film",
      label: "Film",
      videos: [
        {
          title: "Africa Re Examined Through Lens and Pen", // ✎
          poster:
            "/images/work/africa-re-examined-through-lens-and-pen/film/01-film.jpg",
          // embedUrl: "https://player.vimeo.com/video/000000000",
          // src: "/videos/work/africa-re-examined-through-lens-and-pen/01-film.mp4",
          // duration: "00:00",
          span: "full",
        },
      ],
    },
  ],

  links: [],
};

/* EARSC 10th Edition — photography only. Two chapters: Overview · Photography.
   Same caption-free grid as above.

   IMAGES: every path below already has a placeholder in
   /public/images/work/earsc-10th-edition/<same path>. Overwrite each file with
   the real photograph (same name), or add / remove entries to change the count. */
// export const earscProject: Project = {
//   id: "proj-012",
//   slug: "earsc-10th-edition",
//   projectNumber: "ATT / 047", // ✎ your numbering
//   client: "EARSC", // ✎ client name
//   year: 2026, // ✎ confirm
//   category: "Photography",
//   title: "EARSC 10th Edition",
//   // ✎ Replace with your own brief / about text.
//   brief: "Photography coverage of the EARSC 10th Edition.",
//   about: "Photography coverage of the EARSC 10th Edition.",
//   approach:
//     "A photographic record of the event, presented as a clean gallery.",
//   production: ["Photography"],
//   specifications: [
//     { label: "DELIVERABLES", value: "PHOTO GALLERY" },
//     { label: "YEAR", value: "2026" }, // ✎
//   ],
//   gallery: [],
//   featured: true,
//   cover: earsc("cover.jpg", "EARSC 10th Edition"),

//   chapters: [
//     /* ── 01 Overview ─────────────────────────────────────────────── */
//     {
//       id: "overview",
//       label: "Overview",
//       heading: "EARSC 10th Edition, in photographs.",
//       // ✎ Replace with your own overview text.
//       body: [
//         "A photographic record of the EARSC 10th Edition — the people, the setting and the moments in between.",
//       ],
//       facts: [
//         { label: "EVENT", value: "EARSC 10th Edition" },
//         { label: "SERVICES", value: "Photography" },
//       ],
//       images: [
//         earsc("overview/01-overview.jpg", "EARSC 10th Edition overview", {
//           span: "full",
//         }),
//       ],
//     },

//     /* ── 02 Photography ──────────────────────────────────────────── */
//     {
//       id: "photography",
//       label: "Photography",
//       // No captions — a clean grid. 12 tiles → rows: 1 · 2 · 3 · 2 · 2 · 2
//       images: [
//         earsc("photography/01-landscape.jpg", "EARSC 10th Edition photograph 01", { span: "full", ratio: "16/9" }),
//         earsc("photography/02-landscape.jpg", "EARSC 10th Edition photograph 02", { span: "half", ratio: "3/2" }),
//         earsc("photography/03-landscape.jpg", "EARSC 10th Edition photograph 03", { span: "half", ratio: "3/2" }),
//         earsc("photography/04-portrait.jpg", "EARSC 10th Edition photograph 04", { span: "narrow", ratio: "4/5" }),
//         earsc("photography/05-portrait.jpg", "EARSC 10th Edition photograph 05", { span: "narrow", ratio: "4/5" }),
//         earsc("photography/06-portrait.jpg", "EARSC 10th Edition photograph 06", { span: "narrow", ratio: "4/5" }),
//         earsc("photography/07-landscape.jpg", "EARSC 10th Edition photograph 07", { span: "wide", ratio: "3/2" }),
//         earsc("photography/08-portrait.jpg", "EARSC 10th Edition photograph 08", { span: "narrow", ratio: "4/5" }),
//         earsc("photography/09-portrait.jpg", "EARSC 10th Edition photograph 09", { span: "narrow", ratio: "4/5" }),
//         earsc("photography/10-landscape.jpg", "EARSC 10th Edition photograph 10", { span: "wide", ratio: "3/2" }),
//         earsc("photography/11-landscape.jpg", "EARSC 10th Edition photograph 11", { span: "half", ratio: "3/2" }),
//         earsc("photography/12-landscape.jpg", "EARSC 10th Edition photograph 12", { span: "half", ratio: "3/2" }),
//       ],
//     },
//   ],

//   links: [],
// };

export const projects: Project[] = [
  flipflopiProject,
  gruthProject,
  kovaLogisticsProject,
  siatProject,
  africaReProject,
  // earscProject,
];
