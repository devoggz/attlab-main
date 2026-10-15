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

/** Stand-in film for any project whose own YouTube link isn't in yet. */
const PLACEHOLDER_FILM_URL = "https://youtu.be/uZ0NfZug9ns"; // ✎

const flipflopi = workImages("the-flipflopi-project");
const gruth = workImages("gruth-verification-platform");

/* East Africa Regional Workshop on Single Use Plastics (SUPs) — 2023 Report.
   Chapter-based, same shape as africaRe: the sidebar is built from `chapters`.
   Sidebar: Overview · Report Design · Photography · Film.

   The slug stays "the-flipflopi-project" so the image folder
   /public/images/work/the-flipflopi-project/ and existing URLs keep working.
   ✎ = confirm against the final images (captions describe the report's
   subjects; rename or swap files to match). */
export const flipflopiProject: Project = {
  id: "proj-007",
  slug: "the-flipflopi-project",
  projectNumber: "ATT / 042", // ✎ your numbering
  client: "The Flipflopi Project",
  year: 2023,
  category: "Impact",
  title: "East Africa Regional Workshop on Single Use Plastics (SUPs)",
  meta: ["Report design", "Photography", "Film", "2023"],
  brief:
    "Design the 2023 report of a regional workshop that gave East African legislators the evidence, case studies and draft law to act on single-use plastics — and capture the people and places behind it in photography and film.",
  about:
    "Capacity building for environmental authorities and legislators in East Africa on the issue of plastics: two days of presentations, boardroom debate and recycler site visits in Nairobi, organised by ALN Academy, the ICCF Group and the Flipflopi Project Foundation.",
  approach:
    "One workshop told three ways: a 26-page report that gives the findings a clear, editorial voice — impact data, country-by-country legislation and the case for harmonised regional law — photography that stays close to the legislators, speakers and recycling sites, and film that carries the conversation beyond the page.",
  production: ["Report design", "Photography", "Videography"],
  specifications: [
    { label: "LOCATION", value: "NAIROBI, KENYA" },
    { label: "SECTOR", value: "ENVIRONMENT & POLICY" },
    { label: "EVENT", value: "11–12 APRIL 2023" },
    { label: "DELIVERABLES", value: "REPORT / PHOTO / FILM" },
  ],
  gallery: [],
  featured: true,
  cover: flipflopi(
    "cover.jpg",
    "East Africa Regional Workshop on Single Use Plastics (SUPs) — 2023 Report cover",
  ),

  chapters: [
    /* ── 01 Overview ─────────────────────────────────────────────── */
    {
      id: "overview",
      label: "Overview",
      layout: "split",
      heading: "One workshop, told three ways.",
      body: [
        "Legislators, regulators and civil society from across East Africa met in Nairobi to deliberate on single-use plastics and the case for harmonised regional law.",
        "The report, the photography and the film turn those two days into a record that can be read, seen and shared.",
      ],
      facts: [
        { label: "LOCATION", value: "Nairobi, Kenya" },
        { label: "EVENT", value: "11–12 April 2023" },
        {
          label: "ORGANISERS",
          value: "ALN Academy / ICCF Group / Flipflopi Project Foundation",
        },
        {
          label: "SERVICES",
          value: "Report design / Photography / Videography",
        },
      ],
    },

    /* ── 02 Report Design ────────────────────────────────────────── */
    {
      id: "report",
      label: "Report Design",
      heading: "A report built to be read.",
      body: [
        "An editorial report for busy legislators: a clear executive summary, impact data set large, a country-by-country legislation table and the case for one regional law.",
      ],
      // 5 tiles → rows: full · half+half · wide+narrow (no gaps)
      images: [
        flipflopi(
          "report/01-cover.jpg",
          "Report cover: linked hands wearing beaded national flags",
          {
            span: "full",
            caption: "Cover",
          },
        ),
        flipflopi(
          "report/02-contents.jpg",
          "Executive summary and introduction spread",
          {
            span: "half",
            caption: "Executive summary & introduction",
          },
        ),
        flipflopi(
          "report/03-impact-data.jpg",
          "The wide reaching impact of plastic pollution: health, economic and climate",
          {
            span: "half",
            caption: "Impact of plastic pollution",
          },
        ),
        flipflopi(
          "report/04-story-spread.jpg",
          "Workshop outcomes spread: the Flipflopi story",
          {
            span: "wide",
            caption: "Workshop outcomes",
          },
        ),
        flipflopi("report/05-single-page.jpg", "Speaker pull-quote page", {
          span: "narrow",
          caption: "Speaker pull-quote",
        }),
      ],
    },

    /* ── 03 Photography ──────────────────────────────────────────── */
    {
      id: "photography",
      label: "Photography",
      heading: "In the room and on site.",
      body: [
        "Photography that stays close to the legislators, the speakers and the recycling sites visited.",
      ],
      // 8 tiles → the automatic rhythm fills every row exactly
      images: [
        flipflopi(
          "photography/01-legislators.jpg",
          "Legislators and facilitators at ALN House",
          // {
          //   caption: "Legislators and facilitators, ALN House", // ✎
          // },
        ),
        flipflopi(
          "photography/02-boardroom.jpg",
          "Boardroom session in Nairobi",
          // {
          //   caption: "Boardroom session", // ✎
          // },
        ),
        flipflopi(
          "photography/03-opening.jpg",
          "Opening remarks at the workshop",
          // {
          //   caption: "Opening remarks", // ✎
          // },
        ),
        flipflopi(
          "photography/04-recycling.jpg",
          "Site visit to Mr Green Africa",
          // {
          //   caption: "Site visit: Mr Green Africa", // ✎
          // },
        ),
        flipflopi("photography/05-crew.jpg", "Site visit to Gjenge Makers", {
          // caption: "Site visit: Gjenge Makers", // ✎
        }),
        flipflopi(
          "photography/06-community.jpg",
          "Speaker presenting to legislators",
          {
            // caption: "Speaker presentation", // ✎
          },
        ),
        flipflopi("photography/07-detail.jpg", "Legislators in discussion", {
          // caption: "Legislators in discussion", // ✎
        }),
        flipflopi(
          "photography/08-cleanup.jpg",
          "The Flipflopi dhow on Lake Victoria",
          {
            // caption: "The Flipflopi dhow", // ✎
          },
        ),
      ],
    },

    /* ── 04 Film ─────────────────────────────────────────────────── */
    // Posters only until you add an embedUrl (Vimeo/YouTube) or src (mp4).
    {
      id: "film",
      label: "Film",
      heading: "The conversation, in motion.",
      // body: ["Film that carries the workshop beyond the page."],
      videos: [
        {
          title: "Towards a single-use plastic-free East Africa",
          poster: "/images/work/the-flipflopi-project/film/01-main-film.jpg",
          youtubeUrl: "https://youtu.be/_LN38Pg-MDs?si=CJjPpqm2pJ4oTfK-", // ✎ replace with this film's YouTube link
          // embedUrl: "https://player.vimeo.com/video/000000000",
          // src: "/videos/work/the-flipflopi-project/01-main-film.mp4",
          duration: "02:30", // ✎
          span: "full",
        },
      ],
    },
  ],

  links: [
    // {
    //   label: "View on Behance",
    //   href: "https://www.behance.net/gallery/170781403/The-Flipflopi-Project",
    // },
  ],
};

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
  // Shown under the title on the project page.
  meta: ["Identity", "Product Design", "Engineering", "2026"],
  brief:
    "Identity and product for independent, on-the-ground verification of diaspora-funded projects in Kenya.",
  about:
    "Vetted inspectors. Timestamped evidence. One secure dashboard, built for the Kenyan diaspora.",
  approach:
    "One promise — real evidence, from real people, at the real location — carried from identity to a live product.",
  problem:
    "Diaspora investors fund from afar on updates they can't verify. Every payment carries doubt.",
  solution:
    "A sharp identity and a clear product that connect clients, inspectors and admins around one thing: verified evidence.",
  production: [
    "Brand identity",
    "Wireframes",
    "UX / UI design",
    "Web development",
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
      heading: "Real evidence. Real people. Real location.",
      body: [
        "Kenyans abroad send billions home each year for construction, land and family projects, mostly on trust, voice notes and forwarded photos.",
        "GRUTH swaps that for inspector-led verification: timestamped evidence, delivered to a secure dashboard, across all 47 counties.",
      ],
      images: [
        gruth("overview/01-overview.jpg", "GRUTH platform overview", {
          span: "full",
          caption: "The platform at a glance",
        }),
        gruth("overview/02-journey.jpg", "From request to report", {
          span: "half",
          caption: "Request to report",
        }),
        gruth("overview/03-devices.jpg", "GRUTH across desktop and mobile", {
          span: "half",
          caption: "Desktop and mobile",
        }),
      ],
    },

    /* ── 02 Challenge ────────────────────────────────────────────── */
    {
      id: "challenge",
      label: "Challenge",
      heading: "No eyes on the ground.",
      body: [
        "Funding from abroad means trusting updates nobody can verify. Without proof from site, every payment carries doubt.",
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
            caption: "No independent view",
          },
        ),
      ],
    },

    /* ── 03 Discovery ────────────────────────────────────────────── */
    {
      id: "discovery",
      label: "Discovery",
      heading: "Evidence, verified.",
      body: [
        "One clear promise across identity and product, connecting clients, inspectors and admins.",
      ],
      insights: [
        "The anxiety wasn't the payment. It was the silence after.",
        "Voice notes and forwarded photos carry no timestamp, no GPS, no independent author.",
        "Clients check in across UK, US and Kenya time zones. Timing matters as much as content.",
        "Demand shaped seven service categories: construction, land, weddings, funerals, business, material prices, custom.",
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
          caption: "Seven categories",
        }),
      ],
    },

    /* ── 04 Strategy ─────────────────────────────────────────────── */
    {
      id: "strategy",
      label: "Strategy",
      heading: "From obligation to evidence.",
      body: [
        "Credible to a 58-year-old professional in Manchester. Simple for an inspector in Kisumu.",
      ],
      groups: [
        {
          id: "approach",
          label: "Approach",
          body: [
            "One promise, carried from identity to wireframes, UI and a live product: client dashboard, inspector portal, admin console.",
          ],
          quote:
            "From trust built on obligation (family, contractors, group chats) to trust built on evidence.",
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
      ],
    },

    /* ── 05 Identity ─────────────────────────────────────────────── */
    {
      id: "brand",
      label: "Identity",
      heading: "Two audiences, one mark.",
      body: [
        "A time-pressured diaspora client and a Kenyan network of lawyers, advisors and inspectors. One brand that holds both.",
      ],
      groups: [
        {
          id: "primary-mark",
          label: "Primary mark",
          body: [
            "An eye above, anchored by a location pin: an observer at a verifiable coordinate. Ground truth.",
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
              caption: "Contrast",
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
            gruth(
              "brand/applications/03-signage.jpg",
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

    /* ── 06 Product Design ───────────────────────────────────────── */
    {
      id: "product-design",
      label: "Product Design",
      heading: "One product, three surfaces.",
      body: ["Wireframes, flows, dashboards, website and the live build."],
      groups: [
        {
          id: "wireframes",
          label: "Wireframes",
          images: [
            gruth("platform/wireframes/01-overview.jpg", "Wireframe overview", {
              span: "full",
              caption: "Overview",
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
          label: "User flows",
          body: ["Four automated stages, request to report."],
          points: [
            "Request: service, county and urgency in, price calculated server-side, then checkout.",
            "Payment confirmed by signed webhook, inspector assigned by county and availability, client alerted.",
            "Site visit: structured report with timestamped media, quality ratings and safety notes, delivered to the dashboard.",
            "Weekly: supplier prices tracked across 47 counties, anomalies flagged, verified prices published.",
          ],
          images: [
            gruth(
              "platform/request-flows/01-request-flow.jpg",
              "Verification request flow",
              {
                span: "full",
                caption: "Request to report",
              },
            ),
          ],
        },
        {
          id: "dashboards",
          label: "Dashboards",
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
          label: "Website",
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
                caption: "Sections",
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
          id: "live-preview",
          label: "Live build",
          heading: "The product, live.",
          images: [
            gruth(
              "platform/live-preview/01-live-site.jpg",
              "GRUTH live website",
              {
                span: "full",
                caption: "The live product",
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
    // {
    //   id: "film",
    //   label: "Film",
    //   videos: [
    //     {
    //       title: "SIAT 2019", // ✎
    //       poster: "/images/work/siat-2019/film/01-film.jpg",
    //       youtubeUrl: "", // ✎ replace with this film's YouTube link
    //       // embedUrl: "https://player.vimeo.com/video/000000000",
    //       // src: "/videos/work/siat-2019/01-film.mp4",
    //       // duration: "00:00",
    //       span: "full",
    //     },
    //   ],
    // },
  ],

  links: [],
};

const africaRe = workImages("africa-re-examined-through-lens-and-pen");
const earsc = workImages("earsc-10th-edition");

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
      layout: "split",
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
          youtubeUrl: "https://youtu.be/uZ0NfZug9ns",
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
