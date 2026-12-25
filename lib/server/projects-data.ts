/**
 * Public portfolio content (the "Work" archive). Kept in its own module so
 * server-rendered pages and the browser-facing code path can import it
 * without pulling in the private seed data (staff accounts, clients, etc.).
 */
import type { Project, ProjectImage, ProjectPanel } from "@/types/project";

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

/**
 * GRUTH pictures that are still placeholders, so they are left off the page.
 * When the real image is saved over a file, delete its line here.
 */
const GRUTH_HIDDEN = new Set(
  [
    "challenge/01-the-gap.jpg",
    "challenge/02-on-the-ground.jpg",
    "brand/concept/01-datum-concept.jpg",
    "brand/primary-mark/02-observation.jpg",
    "brand/primary-mark/03-location.jpg",
    "brand/primary-mark/04-evidence.jpg",
    "brand/logo/05-monochrome.png",
    "brand/logo/06-clear-space.png",
    "brand/graphic-language/01-toolkit.jpg",
    "brand/photography/01-art-direction.jpg",
    "brand/iconography/01-icons.jpg",
    "brand/applications/09-field-kit.jpg",
    "brand/motion/01-storyboard.jpg",
    "brand/applications/10-system-grid.jpg",
    "system/differentiation/01-before-after.jpg",
    "system/future/01-future-state.jpg",
    "promise/01-closing.jpg",
  ].map((file) => gruth(file, "").src),
);

const isHidden = (value: unknown) =>
  typeof value === "object" &&
  value !== null &&
  "src" in value &&
  GRUTH_HIDDEN.has((value as ProjectImage).src);

/** A copy of `value` without the hidden pictures, at any depth. */
function withoutHidden<T>(value: T): T {
  if (Array.isArray(value)) {
    const kept = value.filter((item) => !isHidden(item)).map(withoutHidden);
    // A half-width picture that has lost its partner takes the whole row.
    if (kept.length === 1 && kept.length < value.length && kept[0]?.span === "half")
      return [{ ...kept[0], span: "full" }] as T;
    return kept as T;
  }
  if (typeof value !== "object" || value === null) return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([, item]) => !isHidden(item))
      .map(([key, item]) => [key, withoutHidden(item)]),
  ) as T;
}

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
    "The Flipflopi Project Foundation, with ALN Academy and the ICCF Group, brought East African legislators to Nairobi for two days of debate on single-use plastics. We gave those days a lasting form. A 26-page report sets the impact data large and maps legislation country by country. Photography stays close to the speakers and the recycling sites. Film carries the conversation past the page. Explore the report, the frames and the film.",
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
            // caption: "Cover",
          },
        ),
        flipflopi(
          "report/02-contents.jpg",
          "Executive summary and introduction spread",
          {
            span: "half",
            // caption: "Executive summary & introduction",
          },
        ),
        flipflopi(
          "report/03-impact-data.jpg",
          "The wide reaching impact of plastic pollution: health, economic and climate",
          {
            span: "half",
            // caption: "Impact of plastic pollution",
          },
        ),
        // flipflopi(
        //   "report/04-story-spread.jpg",
        //   "Workshop outcomes spread: the Flipflopi story",
        //   {
        //     span: "wide",
        //     caption: "Workshop outcomes",
        //   },
        // ),
        // flipflopi("report/05-single-page.jpg", "Speaker pull-quote page", {
        //   span: "narrow",
        //   // caption: "Speaker pull-quote",
        // }),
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
  { label: "STATUS", value: "LIVE" },
  { label: "SURFACES", value: "CLIENT / INSPECTOR / ADMIN" },
];

/* GRUTH:BEGIN
   GRUTH case study. The chapters follow the brand presentation:
     The Story        Overview · Challenge · Discovery · Strategy · Character
     The Identity     Identity
     The Applications Product Design · Applications
     The System       System
     The Promise      Promise

   IMAGES: every picture is a gruth("path", "alt", { … }) call. The placeholder
   script reads them from this block, so keep that shape:
     pnpm gruth:placeholders           draw any missing placeholder
     pnpm gruth:placeholders --list    print the shot list only
   To go live, save the real image at the same path and filename. */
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
  brief: "Independent verification for decisions made at a distance.",
  about:
    "GRUTH puts independent eyes on the ground for people who can't be there. Clients abroad receive verified evidence instead of updates. We built the whole experience around that promise: a brand identity anchored by the Datum mark, product strategy and wireframes, UX/UI for dashboards and reports, and a live website. Follow the journey from request to report.",
  approach: "One promise, every touchpoint.",
  problem: "Updates are not evidence.",
  solution: "One brand and product that make the truth easier to establish.",
  production: [
    "Brand strategy",
    "Brand identity",
    "Product strategy and wireframes",
    "UX/UI design",
    "Web development",
  ],
  specifications: gruthSpecs,
  gallery: [],
  featured: true,
  cover: gruth("cover.jpg", "GRUTH client dashboard on desktop and mobile"),

  chapters: [
    /* ── 01 Overview · slide 01 ───────────────────────────────────── */
    {
      id: "overview",
      label: "Overview",
      heading: "Know what's true. Before you commit.",
      body: ["Independent verification across Kenya."],
      images: [
        gruth("overview/01-overview.png", "GRUTH platform overview", {
          span: "full",
        }),
      ],
    },

    /* ── 02 Challenge · slides 02–03 ──────────────────────────────── */
    {
      id: "challenge",
      label: "Challenge",
      heading: "You're expected to trust what you cannot see.",
      body: [
        "Money travels easily. Certainty does not. Updates come from the people delivering the work, so they show selected moments, not the full picture.",
      ],
      points: [
        "Incomplete evidence. Photos and phone calls show selected moments.",
        "Limited accountability. No independent view of what was delivered.",
        "Expensive uncertainty. Late discoveries mean wasted money and delay.",
      ],
      images: [
        gruth("challenge/01-the-gap.jpg", "A client abroad, a site in Kenya, and the gap between them", { span: "full", ratio: "21/9" }),
        gruth("challenge/02-on-the-ground.jpg", "Construction materials on a site in Kenya", { span: "half" }),
        gruth("challenge/03-the-evidence.jpg", "A client reviewing project documents", { span: "half" }),
      ],
    },

    /* ── 03 Discovery ────────────────────────────────────────────── */
    {
      id: "discovery",
      label: "Discovery",
      heading: "What we learned.",
      body: ["Real needs. Clear patterns. A bigger picture."],
      discovery: {
        intro:
          "We spoke with diaspora clients, local inspectors, contractors and community members across Kenya to understand what really matters. The research revealed consistent concerns, practical needs and opportunities to do more than just “report” — to build trust through verified, independent evidence.",
        hero: {
          image: gruth(
            "discovery/01-research.jpg",
            "Two men reviewing a plan together on a site in Kenya",
            { position: "50% 40%" },
          ),
          overlay: ["Real people.", "Real places.", "Real evidence."],
        },
        stats: [
          {
            value: 12,
            label: "Research sessions",
            note: "interviews + workshops",
          },
          {
            value: 7,
            label: "Locations",
            note: "across Kenya",
            detail:
              "Nairobi, Kiambu, Mombasa, Nakuru, Kisumu, Machakos, Eldoret",
          },
          {
            value: 48,
            label: "Participants",
            note: "diaspora clients, local teams, contractors, beneficiaries",
          },
        ],
        bigPicture: {
          kicker: "The big picture",
          lead: "People don’t just want updates.",
          emphasis: "They want evidence.",
          note: "The need isn’t for more information. It’s for independent, time-stamped, verifiable proof that builds confidence and reduces risk.",
        },
        insights: [
          {
            title: "Trust is fragile",
            icon: "eye",
            text: "Diaspora clients rely on updates from people with a vested interest. Without independent verification, there’s always doubt.",
            quote:
              "“Photos can be old. Updates can be staged. You never really know.”",
            source: "— Diaspora client, UK",
          },
          {
            title: "Location and context matter",
            icon: "pin",
            text: "Time, GPS location and real context turn photos into credible evidence. It’s not just what you see — it’s where and when it happened.",
            quote:
              "“I need to see the location, the date and the actual progress, not just a photo.”",
            source: "— Diaspora client, US",
          },
          {
            title: "A wider range of needs",
            icon: "shield",
            text: "Verification isn’t just for construction. People also need it for property, investments, family events, business and market pricing.",
            quote:
              "“It’s not only about buildings. I also need to verify land, events and even market prices.”",
            source: "— Diaspora client, Australia",
          },
          {
            title: "Speed builds confidence",
            icon: "users",
            text: "Timely reports create momentum and reduce anxiety. The ideal turnaround is 48 hours.",
            quote:
              "“The sooner I get the report, the easier it is to make decisions.”",
            source: "— Diaspora client, UK",
            figure: { value: 48, unit: "hrs", label: "Ideal turnaround" },
          },
        ],
        concerns: [
          { label: "Delays / Fraud", value: 68 },
          { label: "Poor quality / Wrong materials", value: 52 },
          { label: "Lack of transparency", value: 43 },
          { label: "Inaccurate updates", value: 31 },
          { label: "Overcharging", value: 18 },
        ],
        locations: [
          "Eldoret",
          "Nakuru",
          "Kisumu",
          "Kiambu",
          "Nairobi",
          "Machakos",
          "Mombasa",
        ],
        sources: [
          { label: "Client interviews", icon: "handshake", note: "Diaspora" },
          { label: "Site visits", icon: "hardhat", note: "Local inspectors" },
          { label: "Community feedback", icon: "users", note: "Beneficiaries" },
          {
            label: "Market research",
            icon: "store",
            note: "Contractors & suppliers",
          },
        ],
        categories: {
          heading: "More than construction.",
          body: "Our research showed that trust is needed across many areas of life and investment. We designed GRUTH to cover the key categories that matter most.",
          items: [
            {
              title: "Construction Verification",
              // icon: "building",
              image: gruth(
                "discovery/categories/01-construction.jpg",
                "A building under construction, checked stage by stage",
              ),
              tags: [
                "Stage visits",
                "Materials",
                "Quantities",
                "Grades",
                "Plan check",
                "GPS reports",
                "Timestamped photos + video",
              ],
            },
            {
              title: "Land & Property",
              // icon: "land",
              image: gruth(
                "discovery/categories/02-land.jpg",
                "Land and property being verified",
              ),
              text: "Land status, ownership, boundary checks, property condition.",
            },

            {
              title: "Business Investment",
              // icon: "trend",
              image: gruth(
                "discovery/categories/04-business.jpg",
                "Business due diligence and site assessment",
              ),
              text: "Due diligence, site visits and market assessment.",
            },
            {
              title: "Material Pricing Audit",
              // icon: "coins",
              image: gruth(
                "discovery/categories/05-materials.jpg",
                "Building materials, priced and checked",
              ),
              text: "Market price checks and overcharge flags.",
            },
            // {
            //   title: "IP Camera",
            //   icon: "camera",
            //   image: gruth(
            //     "discovery/categories/06-camera.jpg",
            //     "An IP camera for live site monitoring",
            //   ),
            //   text: "Live or scheduled monitoring for added security.",
            //   optional: true,
            // },
            {
              title: "Family & Events",
              // icon: "calendar",
              image: gruth(
                "discovery/categories/07-events.jpg",
                "A wedding or ceremony set for celebration",
              ),
              text: "Weddings, graduations, ceremonies and special events.",
            },
          ],
        },
        closing: {
          title: "GRUTH",
          line: "Independent verification for decisions made at a distance.",
        },
      },
    },
    /* ── 04 Strategy · slides 04–10 ───────────────────────────────── */
    /* Drawn as live boards (AttStrategyBoard) — no exported images.   */
    {
      id: "strategy",
      label: "Strategy",
      heading: "From assumption to evidence.",
      body: [
        "Brand, service and platform share one aim: to make the truth easier to establish.",
        "The same idea runs from the first promise to the final report.",
      ],
      quote: "Trust is stronger when it rests on evidence.",
      strategy: {
        kind: "shift",
        from: "Assumption",
        to: "Evidence",
        pairs: [
          {
            from: "Updates from those delivering",
            to: "An independent account",
          },
          {
            from: "Selected photos and calls",
            to: "Geotagged, timestamped evidence",
          },
          { from: "Assurance", to: "Observation" },
          { from: "Uncertainty left unsaid", to: "Uncertainty stated" },
          { from: "Trusting the update", to: "Examining the evidence" },
        ],
      },
      groups: [
        {
          id: "opportunity",
          label: "Opportunity",
          heading: "What if trust came with evidence?",
          body: [
            "An independent layer between the person funding a project and the people delivering it.",
            "Not another update, but an independent account of what is actually there.",
          ],
          strategy: {
            kind: "layers",
            flow: "Evidence",
            layers: [
              {
                label: "The person funding",
                note: "Decides from a distance",
              },
              {
                label: "GRUTH",
                note: "An independent layer",
                accent: true,
                chips: [
                  { label: "Location", icon: "pin" },
                  { label: "Timestamp", icon: "calendar" },
                  { label: "Observation", icon: "eye" },
                ],
              },
              {
                label: "The people delivering",
                note: "Builds and reports on the work",
              },
            ],
            reveal: {
              title: "GRUTH",
              line: "Independent verification for decisions made at a distance.",
            },
          },
        },
        {
          id: "purpose",
          label: "Purpose",
          heading: "Make the truth on the ground accessible from anywhere.",
          body: [
            "Independent evidence, gathered locally and available wherever the client lives.",
            "Our vision: a future in which no decision has to be made blind.",
          ],
          strategy: {
            kind: "purpose",
            statement: {
              lead: "Distance is no longer",
              emphasis: "a blind spot.",
              coordinates: "Nairobi · 1.2921° S, 36.8219° E",
            },
            map: {
              label: "Observation points",
              places: [
                "Eldoret",
                "Nakuru",
                "Kisumu",
                "Kiambu",
                "Nairobi",
                "Machakos",
                "Mombasa",
              ],
              report: "One report, from every point.",
              meta: "Geotagged · Timestamped",
            },
          },
        },
        {
          id: "mission",
          label: "Mission",
          heading: "We turn observations into evidence.",
          strategy: {
            kind: "steps",
            steps: [
              {
                title: "Understand",
                text: "Establish what needs to be verified.",
                icon: "pin",
              },
              {
                title: "Assign",
                text: "Match a vetted local inspector to the site.",
                icon: "handshake",
              },
              {
                title: "Observe",
                text: "Record conditions on site, with place and time.",
                icon: "eye",
              },
              {
                title: "Report",
                text: "Present findings the client can act on.",
                icon: "shield",
              },
            ],
          },
        },
        {
          id: "positioning",
          label: "Positioning",
          heading: "Independent Diaspora Trust Infrastructure.",
          body: [
            "GRUTH sits between remote decision-making and on-the-ground reality.",
          ],
          quote:
            "We do not ask people to trust the update. We help them examine the evidence.",
          strategy: {
            kind: "bridge",
            from: { label: "Diaspora client", note: "Remote decision-making" },
            layer: {
              label: "GRUTH verification layer",
              items: ["Field observation", "Evidence capture", "Reporting"],
            },
            to: { label: "On-the-ground reality", note: "Sites, land and events" },
          },
        },
        {
          id: "audience",
          label: "Audience",
          heading: "People who care about what happens back home.",
          strategy: {
            kind: "personas",
            items: [
              {
                title: "The diaspora homeowner",
                text: "Building a family home from abroad.",
                icon: "building",
                image: gruth("strategy/audience/01-homeowner.jpg", "A family home under construction"),
              },
              {
                title: "The property buyer",
                text: "Needs on-the-ground checks before paying for land or property.",
                icon: "land",
                image: gruth("strategy/audience/02-buyer.jpg", "Residential plots of land seen from above"),
              },
              {
                title: "The remote investor",
                text: "Needs to know the reality matches the proposal.",
                icon: "trend",
                image: gruth("strategy/audience/03-investor.jpg", "A business owner reviewing investment documents"),
              },
              {
                title: "The family abroad",
                text: "Wants trusted documentation of what they cannot attend.",
                icon: "calendar",
                image: gruth("strategy/audience/04-family.jpg", "A family on a video call"),
              },
            ],
          },
        },
      ],
    },

    /* ── 05 Character · slides 11–14 ──────────────────────────────── */
    /* Drawn as live boards (AttCharacterBoard) — no exported images.  */
    {
      id: "character",
      label: "Character",
      heading: "Professional enough to trust. Human enough to care.",
      body: ["Direct, measured and evidence-led."],
      groups: [
        {
          id: "promise",
          label: "Promise",
          heading: "When you can't be there, we are.",
          body: [
            "An independent view of the ground, documented clearly enough to act on.",
            "We do not promise that every project goes to plan. We promise a clear view of what we are asked to verify.",
          ],
          character: {
            kind: "promise",
            line: "When you can’t be there,",
            emphasis: "we are.",
            footer: {
              title: "GRUTH",
              line: "Independent verification for decisions made at a distance.",
            },
          },
        },
        {
          id: "values",
          label: "Values",
          heading: "Four principles. One standard of truth.",
          character: {
            kind: "principles",
            items: [
              {
                lead: "Evidence",
                join: "over",
                tail: "assumption",
                strike: true,
                text: "Findings rest on observation, not assurance.",
                icon: "eye",
              },
              {
                lead: "Independence",
                join: "over",
                tail: "influence",
                strike: true,
                text: "Verification serves the client, not the party verified.",
                icon: "shield",
              },
              {
                lead: "Local presence",
                join: "+",
                tail: "global access",
                text: "Ground-level knowledge, available anywhere.",
                icon: "pin",
              },
              {
                lead: "Accountability",
                join: "in",
                tail: "every detail",
                text: "Findings recorded, traceable, uncertainty stated.",
                icon: "handshake",
              },
            ],
          },
        },
        {
          id: "personality",
          label: "Personality",
          heading: "Grounded. Precise. Dependable. Human. Uncompromising.",
          body: [
            "Competence without coldness. Reassurance without sentiment. It does not need to look intimidating to look credible.",
          ],
          character: {
            kind: "spectrum",
            label: "Where the brand sits",
            // ✎ value = how far toward the trait (0–100); the "not" word is the other end.
            traits: [
              { trait: "Grounded", not: "generic", value: 88 },
              { trait: "Precise", not: "complicated", value: 90 },
              { trait: "Dependable", not: "sentimental", value: 84 },
              { trait: "Human", not: "cold", value: 72 },
              { trait: "Uncompromising", not: "intimidating", value: 80 },
            ],
          },
        },
        {
          id: "voice",
          label: "Voice",
          heading: "Say what we know. Show how we know it.",
          body: [
            "No exaggerated promises. No fear-based marketing.",
          ],
          character: {
            kind: "voice",
            pairs: [
              {
                not: "Everything is under control.",
                say: "Here is what we verified.",
              },
              {
                not: "Your project is progressing well.",
                say: "Here is the work observed during the site visit.",
              },
              {
                not: "We guarantee your investment is safe.",
                say: "We independently document the conditions within the agreed scope.",
              },
              {
                not: "Trust us with your money.",
                say: "Review the evidence before making your next decision.",
              },
              {
                not: "Don’t let people scam you.",
                say: "Make informed decisions with independent verification.",
              },
            ],
            campaign: "Stop sending money on faith alone.",
            applications: {
              website: "Review the evidence before making your next decision.",
              social: "Make informed decisions with independent verification.",
              report: "Here is what we verified.",
            },
          },
        },
      ],
    },

    /* ── 06 Identity · slides 15–22 ───────────────────────────────── */
    {
      id: "brand",
      label: "Identity",
      heading: "A point of reference for what is real.",
      body: [
        "A datum anchors position and measures relationships. For GRUTH, it is the moment an uncertain situation becomes anchored to something observable.",
      ],
      groups: [
        {
          id: "concept",
          label: "Concept",
          heading: "The Datum.",
          body: [
            "One reference point. Fine lines connect it to what is observed.",
          ],
          images: [
            gruth("brand/concept/01-datum-concept.jpg", "A single reference point on a coordinate grid, connected to three points", { span: "full" }),
          ],
        },
        {
          id: "primary-mark",
          label: "Primary mark",
          heading: "The Datum mark",
          body: [
            "Eye for observation. Coordinate for location. Converging dots for evidence.",
          ],
          images: [
            gruth("brand/primary-mark/01-primary-mark.jpg", "GRUTH primary mark", { span: "full", ratio: "16/9", fit: "cover" }),
            gruth("brand/primary-mark/02-observation.jpg", "The observing eye", { span: "narrow", ratio: "1/1", caption: "Observation" }),
            gruth("brand/primary-mark/03-location.jpg", "The coordinate reference", { span: "narrow", ratio: "1/1", caption: "Location" }),
            gruth("brand/primary-mark/04-evidence.jpg", "Three converging dots", { span: "narrow", ratio: "1/1", caption: "Converging evidence" }),
          ],
        },
        {
          id: "logo",
          label: "Logo",
          heading: "Recognised wherever verification happens.",
          body: ["One flexible identity across screens, documents and print."],
          images: [
            gruth("brand/logo/01-horizontal.png", "GRUTH horizontal logo", { span: "half", fit: "contain" }),
            gruth("brand/logo/02-stacked.png", "GRUTH stacked logo", { span: "half", fit: "contain" }),
            gruth("brand/logo/03-icon.png", "GRUTH icon and favicon", { span: "half", fit: "contain" }),
            gruth("brand/logo/04-reversed.png", "GRUTH logo reversed on dark", { span: "half", fit: "cover" }),
            gruth("brand/logo/05-monochrome.png", "GRUTH single-colour logo", { span: "half", fit: "contain" }),
            gruth("brand/logo/06-clear-space.png", "GRUTH clear space and minimum size", { span: "half", fit: "contain" }),
          ],
        },
        {
          id: "colour",
          label: "Colour",
          heading: "A palette drawn from the ground.",
          body: [
            "Deep green and warm neutral lead. Gold and brighter greens support.",
          ],
          // ✎ Hex values come from the brand presentation (slide 18). Overwrite
          //   a value and the page updates. Names must match the usage and
          //   pairing lists below.
          swatches: [
            {
              name: "Ground Green",
              hex: "#202D12",
              role: "Primary · core brand",
              usage: "Stability and authority. Logo and dark fields.",
            },
            {
              name: "Graphite",
              hex: "#333333",
              role: "Text · technical",
              usage: "Typography and technical detail.",
            },
            {
              name: "Earth Neutral",
              hex: "#DED6C4",
              role: "Foundation",
              usage: "Backgrounds, editorial layouts and reports.",
            },
            {
              name: "Muted Gold",
              hex: "#B89848",
              role: "Accent · reference",
              usage: "Emphasis and key reference details.",
            },
            {
              name: "Field Green",
              hex: "#7A9A50",
              role: "Support",
              usage: "Secondary graphics and highlights.",
            },
            {
              name: "Signal Yellow",
              hex: "#BFB304",
              role: "Signal",
              usage: "Selective emphasis. Sparingly.",
            },
          ],
          colourUsage: [
            { swatch: "Ground Green", share: 38 },
            { swatch: "Earth Neutral", share: 28 },
            { swatch: "Graphite", share: 14 },
            { swatch: "Field Green", share: 8 },
            { swatch: "Muted Gold", share: 8 },
            { swatch: "Signal Yellow", share: 4 },
          ],
          colourPairings: [
            {
              foreground: "Earth Neutral",
              background: "Ground Green",
              note: "Text on the brand ground.",
            },
            {
              foreground: "Muted Gold",
              background: "Ground Green",
              note: "Emphasis on green.",
            },
            {
              foreground: "Signal Yellow",
              background: "Ground Green",
              note: "Selective signals.",
            },
            {
              foreground: "Ground Green",
              background: "Earth Neutral",
              note: "Reports and reading.",
            },
            {
              foreground: "Graphite",
              background: "Earth Neutral",
              note: "Technical detail.",
            },
            {
              foreground: "Muted Gold",
              background: "Earth Neutral",
              note: "Too soft for text.",
            },
          ],
        },
        {
          id: "typography",
          label: "Typography",
          heading: "Clear at a glance. Detailed when it matters.",
          body: ["Satoshi throughout. Bold headlines, readable detail."],
          // ✎ Satoshi comes from the brand presentation (slide 19). Everything
          //   here is live: edit a size, weight or sample and the page
          //   follows. For production, self-host the font and drop `stylesheet`.
          typefaces: [
            {
              name: "Satoshi",
              role: "Primary · all communications",
              stack: '"Satoshi", ui-sans-serif, system-ui, sans-serif',
              stylesheet:
                "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap",
              weights: [
                { label: "Regular", value: 400 },
                { label: "Medium", value: 500 },
                { label: "Bold", value: 700 },
              ],
              note: "Confident and accessible.",
            },
          ],
          typeStyles: [
            {
              label: "Headline",
              typeface: "Satoshi",
              size: 56,
              weight: 700,
              lineHeight: 1.05,
              tracking: -0.02,
              sample: "Know what's true.",
              usage: "Hero statements",
            },
            {
              label: "Subheading",
              typeface: "Satoshi",
              size: 24,
              weight: 500,
              lineHeight: 1.25,
              sample: "Independent verification, on the ground.",
              usage: "Structure and lead-ins",
            },
            {
              label: "Body",
              typeface: "Satoshi",
              size: 16,
              weight: 400,
              lineHeight: 1.6,
              sample: "Independent evidence from the ground, in one report.",
              usage: "Reports and interface copy",
            },
            {
              label: "Metadata",
              typeface: "Satoshi",
              size: 12,
              weight: 500,
              lineHeight: 1.2,
              tracking: 0.12,
              uppercase: true,
              sample: "Location · Timestamp · Observation",
              usage: "Coordinates, references, timestamps",
            },
          ],
        },
        {
          id: "graphic-language",
          label: "Graphic language",
          heading: "Every visual element has a purpose.",
          body: [
            "Coordinate lines, converging points, numbered markers, metadata labels and reference frames. They guide the reader. They never perform.",
          ],
          images: [
            gruth("brand/graphic-language/01-toolkit.jpg", "GRUTH graphic toolkit: grids, markers, frames and connectors", { span: "full" }),
          ],
        },
        {
          id: "photography",
          label: "Photography",
          heading: "Show the reality, not the performance.",
          body: [
            "Documentary, not staged. Real sites, real inspectors, real detail. Marketing treatments never misrepresent findings.",
          ],
          images: [
            gruth("brand/photography/01-art-direction.jpg", "GRUTH photography art-direction board", { span: "full" }),
          ],
        },
        {
          id: "iconography",
          label: "Iconography",
          heading: "Functional, consistent, easy to understand.",
          body: [
            "Six line icons: construction, land, pricing, investment, family events, reports.",
          ],
          images: [
            gruth("brand/iconography/01-icons.jpg", "GRUTH icon family and service cards", { span: "full" }),
          ],
        },
      ],
    },

    /* ── 07 Product Design · slides 23–27 ─────────────────────────── */
    {
      id: "product-design",
      label: "Product Design",
      heading: "One system. Connected experiences.",
      body: ["Client, inspector and admin on one service journey."],
      groups: [
        {
          id: "marketing-page",
          label: "Website",
          heading: "The brand becomes a working experience.",
          body: [
            "Explains the service. Guides visitors to request verification.",
          ],
          images: [
            gruth("platform/marketing-page/01-landing.png", "GRUTH landing page design", { span: "full", caption: "Landing page" }),
            gruth("platform/marketing-page/02-sections.png", "Marketing page sections", { span: "half", caption: "Page sections" }),
            gruth("platform/marketing-page/03-mobile.png", "Marketing page on mobile", { span: "half", ratio: "4/3", caption: "Mobile experience" }),
          ],
        },
        {
          id: "request-flows",
          label: "Client journey",
          heading: "Request to evidence.",
          body: ["Four stages, from request to report."],
          points: [
            "Request: client selects a service and submits.",
            "Coordination: request is reviewed and assigned.",
            "Field verification: inspector records evidence.",
            "Reporting: client reviews the report.",
          ],
          // The flow is drawn in code (AttRequestFlow), not an image.
          flow: "request",
        },
        {
          id: "report",
          label: "Report",
          heading: "Evidence should be easy to examine.",
          body: [
            "Scope, evidence, findings and limits in one report. Direct observation is kept apart from interpretation.",
            "It reaches the client dashboard the moment the inspector submits it.",
          ],
          // Drawn in code (AttReportBoard), not an image. Illustrative data.
          report: {
            tag: "Sample report",
            reference: "GR-0482",
            meta: [
              { label: "Service", value: "Construction verification" },
              { label: "County", value: "Nairobi" },
              { label: "Turnaround", value: "48 hours" },
              { label: "Inspector", value: "Vetted, local" },
            ],
            summary:
              "Ground-floor slab inspected against the approved plan. The work matches the stage billed. Two items need the contractor’s attention before the next payment.",
            scope: ["Stage visit", "Materials", "Quantities", "Grades", "Plan check"],
            evidence: [
              {
                image: gruth(
                  "platform/report/evidence/01-reinforcement.jpg",
                  "Steel reinforcement laid for a concrete slab",
                  { ratio: "4/3" },
                ),
                caption: "Slab reinforcement",
                gps: "1.2921° S, 36.8219° E",
                time: "14:32 EAT",
              },
              {
                image: gruth(
                  "platform/report/evidence/02-materials.jpg",
                  "Cement bags stored on a construction site",
                  { ratio: "4/3" },
                ),
                caption: "Cement storage",
                gps: "1.2922° S, 36.8221° E",
                time: "14:41 EAT",
              },
              {
                image: gruth(
                  "platform/report/evidence/03-structure.jpg",
                  "A building frame rising on site",
                  { ratio: "4/3" },
                ),
                caption: "Column starters",
                gps: "1.2920° S, 36.8218° E",
                time: "14:55 EAT",
              },
            ],
            evidenceNote: "12 photos · 2 videos in the dashboard",
            findings: [
              {
                kind: "observed",
                text: "Reinforcement is laid at the specified spacing across the slab.",
              },
              {
                kind: "observed",
                text: "Cement is stored off the ground and under cover.",
              },
              {
                kind: "observed",
                text: "Two column starters sit out of line with the plan.",
              },
              {
                kind: "interpreted",
                text: "The visible work is consistent with the stage billed.",
              },
            ],
            ratings: [
              { label: "Work quality", value: 4.5 },
              { label: "Safety compliance", value: 4 },
            ],
            recommendations: [
              "Have the contractor correct the two column starters before the next pour.",
              "Ask for delivery notes showing the steel grades used.",
              "Book the next stage visit before the roof slab.",
            ],
            limits:
              "Verified within the agreed scope only. Structural design and load calculations were not assessed.",
            notes: [
              {
                section: "scope",
                title: "Scope",
                text: "What was asked, and what was not. Agreed before the visit.",
              },
              {
                section: "evidence",
                title: "Evidence",
                text: "Every photo carries the place and the time it was taken.",
              },
              {
                section: "findings",
                title: "Findings",
                text: "What the inspector saw is labelled apart from what it suggests.",
              },
              {
                section: "ratings",
                title: "Ratings",
                text: "Quality and safety on the same scale, with clear next steps.",
              },
              {
                section: "limits",
                title: "Limits",
                text: "What the report cannot tell you is stated, not left unsaid.",
              },
            ],
            journey: ["Request", "Coordination", "Field verification", "Reporting"],
            arrival: [
              {
                title: "In your dashboard",
                text: "Each report is kept with its photos, video and ratings, by project.",
                icon: "file",
              },
              {
                title: "Alerted at once",
                text: "A push notification and an email, the moment it is submitted.",
                icon: "bell",
              },
              {
                title: "Then, ongoing",
                text: "A budget tracker, county material prices and a message line for the same project.",
                icon: "message",
              },
            ],
          },
        },
        {
          id: "dashboards",
          label: "Dashboards",
          body: [
            "Three role-specific interfaces.",
            "Client: follow requests, access reports.",
            "Inspector: manage work, record evidence.",
            "Admin: oversee requests and the service.",
          ],
          images: [
            gruth("platform/dashboards/01-client.png", "Client dashboard design", { span: "full", caption: "Client dashboard" }),
            gruth("platform/dashboards/02-inspector.png", "Inspector portal design", { span: "half", caption: "Inspector portal" }),
            gruth("platform/dashboards/03-admin.png", "Admin console design", { span: "half", caption: "Admin console" }),
          ],
        },
        {
          id: "wireframes",
          label: "Wireframes",
          body: ["Structure and task flows before visual design."],
          images: [
            gruth("platform/wireframes/01-client.png", "Wireframe overview", { span: "full", caption: "Overview" }),
            gruth("platform/wireframes/03-admin.png", "Client wireframes", { span: "half", caption: "Client" }),
            gruth("platform/wireframes/02-inspector.png", "Inspector wireframes", { span: "half", caption: "Inspector" }),
          ],
        },
      ],
    },

    /* ── 08 Applications · slides 28–32 ───────────────────────────── */
    {
      id: "applications",
      label: "Applications",
      heading: "Consistent wherever verification happens.",
      body: ["One identity across field, stationery, communications and motion."],
      groups: [
        {
          id: "field",
          label: "Field",
          heading: "The same identity, wherever the work happens.",
          body: [
            "Uniforms, inspector ID, notebooks and evidence capture. Legible, durable, clearly identified.",
          ],
          images: [
            gruth("brand/applications/07-notebooks.jpg", "GRUTH inspector identity", { span: "half" }),
            gruth("brand/applications/09-field-kit.jpg", "GRUTH field vest, ID card, folder and evidence-capture screen", { span: "half" }),
          ],
        },
        {
          id: "stationery",
          label: "Stationery",
          heading: "Trust in the details.",
          body: [
            "Proposals, briefs, invoices and cards share the standards of the reports.",
          ],
          images: [
            gruth("brand/applications/01-stationery.jpg", "GRUTH stationery", { span: "full" }),
          ],
        },
        {
          id: "communications",
          label: "Communications",
          heading: "Make verification visible.",
          points: [
            "Know Before You Commit. The questions to ask before funding.",
            "Evidence, Not Updates. What meaningful verification looks like.",
            "When You Can't Be There. Human stories of visibility and accountability.",
          ],
          images: [
            gruth("brand/applications/02-social.jpg", "GRUTH social media posts", { span: "full" }),
          ],
        },
        {
          id: "motion",
          label: "Motion",
          heading: "From a point of uncertainty to a clearer picture.",
          body: [
            "A point appears. Coordinates set a reference. Observations converge. The wordmark resolves.",
          ],
          images: [
            gruth("brand/motion/01-storyboard.jpg", "Four-frame GRUTH motion storyboard", { span: "full", ratio: "21/9" }),
          ],
        },
        {
          id: "in-use",
          label: "In use",
          heading: "Different formats. The same logic.",
          body: ["Stationery, field, digital product and campaigns on one set of rules."],
          images: [
            gruth("brand/applications/10-system-grid.jpg", "GRUTH applications across stationery, field, product and social", { span: "full" }),
            gruth("brand/applications/04-merchandise.jpg", "GRUTH merchandise", { span: "wide" }),
            gruth("brand/applications/05-digital.jpg", "GRUTH digital applications", { span: "narrow" }),
          ],
        },
      ],
    },

    /* ── 09 System · slides 33–34 ─────────────────────────────────── */
    {
      id: "system",
      label: "System",
      heading: "A discipline, not a favour.",
      body: [
        "The identity makes the quality of the work easier to recognise. It does not substitute for it.",
      ],
      groups: [
        {
          id: "differentiation",
          label: "Differentiation",
          heading: "Verification should feel like a discipline.",
          points: [
            "Informal updates become structured findings.",
            "Unclear scope becomes a defined verification brief.",
            "Unorganised photographs become contextualised evidence.",
            "Reassurance becomes observations supported by records.",
            "A one-off transaction becomes a consistent experience.",
          ],
          images: [
            gruth("system/differentiation/01-before-after.jpg", "Scattered messages beside a structured GRUTH report", { span: "full" }),
          ],
        },
        {
          id: "future",
          label: "Future",
          heading: "A better way to see what is happening on the ground.",
          points: [
            "Recurring project monitoring. Scheduled verification and documented milestones.",
            "Structured market intelligence. Local pricing and material comparisons.",
            "Evidence histories. Organised records of past observations and changes.",
            "Expanded verification services. More trusted local capabilities.",
          ],
          images: [
            gruth("system/future/01-future-state.jpg", "Concept: projects, evidence timeline and market prices in one interface", { span: "full", caption: "Future concept · not yet live" }),
          ],
        },
      ],
    },

    /* ── 10 Promise · slide 35 ────────────────────────────────────── */
    {
      id: "promise",
      label: "Promise",
      heading: "Know what's true. Before you commit.",
      body: ["When you can't be there, we are."],
      images: [
        gruth("promise/01-closing.jpg", "GRUTH wordmark and Datum symbol on deep green with a coordinate grid", { span: "full" }),
      ],
      groups: [
        {
          id: "live-preview",
          label: "Live build",
          heading: "Designed, built, live.",
          body: ["The identity and product, working as one service."],
          link: {
            label: "Visit live site",
            href: "https://www.gruth.co.ke",
            tone: "gruth",
          },
        },
      ],
    },
  ],

  links: [
    // { label: "Visit GRUTH", href: "https://your-gruth-url" },
  ],
};
/* GRUTH:END */

// const kova = workImages("kova-logistics");
const siat = workImages("siat-2019");

/* KOVA Logistics — chapter-based case study, same shape as GRUTH.
   Sidebar: Overview · The Challenge · Discovery · Strategy · Brand Identity ·
   Platform Design. Chapters with `groups` expand into sub-items.

   IMAGES: every path below already has a placeholder in
   /public/images/work/kova-logistics/<same path>. To go live, overwrite each
   file with the real image (same name and folder). Keep the file name, or edit
   the path here. Frame shape per image: `span` (full / wide / half / narrow)
   and optional `ratio`. */
// export const kovaLogisticsProject: Project = {
//   id: "proj-009",
//   slug: "kova-logistics",
//   projectNumber: "ATT / 044",
//   client: "KOVA Logistics",
//   year: 2026,
//   category: "Branding",
//   title: "KOVA Logistics",
//   brief:
//     "Visual identity for a logistics brand moving freight by air, sea and road.",
//   about:
//     "KOVA is a logistics brand concept we built for East Africa, moving freight by air, sea and road. Trust is the product, so the identity has to hold on every surface. We led it from brand strategy to art direction: a geometric K mark, a teal and orange palette and one visual system that carries from stationery to trucks to containers. See how one brand keeps its shape across every mode.",
//   approach:
//     "Movement, direction and connection, carried across every application.",
//   problem:
//     "Logistics competes on trust. The brand had to stay recognisable in every mode.",
//   solution:
//     "A geometric K mark, a teal and orange palette, one system across modes.",
//   production: [
//     "Brand strategy",
//     "Logo design",
//     "Visual identity",
//     "Brand applications",
//     "Art direction",
//   ],
//   specifications: [
//     { label: "INDUSTRY", value: "LOGISTICS & SUPPLY CHAIN" },
//     { label: "SERVICES", value: "AIR / SEA / ROAD FREIGHT" },
//     { label: "DELIVERABLES", value: "IDENTITY / STATIONERY / APPLICATIONS" },
//     { label: "YEAR", value: "2026" },
//   ],
//   gallery: [],
//   featured: true,
//   cover: kova(
//     "cover.jpg",
//     "KOVA Logistics brand identity across stationery, vehicles and containers",
//   ),

//   chapters: [
//     /* ── 01 Overview ─────────────────────────────────────────────── */
//     {
//       id: "overview",
//       label: "Overview",
//       heading: "Moving Africa forward.",
//       body: ["One identity across air, sea and road freight."],
//       metrics: [
//         { label: "Transport modes", value: "Air / Sea / Road" },
//         { label: "Brand colours", value: "5" },
//         { label: "Core applications", value: "6" },
//       ],
//       facts: [
//         { label: "INDUSTRY", value: "Logistics & supply chain" },
//         { label: "REGION", value: "East Africa" },
//         { label: "YEAR", value: "2026" },
//       ],
//       images: [
//         kova("overview/01-overview.jpg", "KOVA identity overview", {
//           span: "full",
//           caption: "The identity at a glance",
//         }),
//         kova("overview/02-modes.jpg", "KOVA across air, sea and road", {
//           span: "half",
//           caption: "Air, sea and road",
//         }),
//         kova("overview/03-devices.jpg", "KOVA across print and digital", {
//           span: "half",
//           caption: "Print and digital",
//         }),
//       ],
//     },

//     /* ── 02 The Challenge ────────────────────────────────────────── */
//     {
//       id: "challenge",
//       label: "The Challenge",
//       heading: "One brand. Every mode.",
//       body: [
//         "A logistics brand is judged on trust, and that trust has to survive every mode of movement. KOVA moves freight by air, sea and road, so its identity lands on documents, screens, trucks and containers, each with its own scale, surface and constraints. The challenge was to build one recognisable brand that holds together across all of them, so a customer sees the same company on an invoice, a dashboard and the side of a container.",
//       ],
//     },

//     /* ── 03 Discovery ────────────────────────────────────────────── */
//     {
//       id: "discovery",
//       label: "Discovery",
//       heading: "Built around movement.",
//       body: [
//         "Direction, connection, and routes that meet. Credible and clear at a glance.",
//       ],
//       images: [
//         kova(
//           "discovery/01-discovery.jpg",
//           "Discovery: movement, direction and connection",
//           {
//             span: "full",
//             caption: "Movement, direction, connection",
//           },
//         ),
//         kova("discovery/02-references.jpg", "Visual references and mood", {
//           span: "half",
//           caption: "References and mood",
//         }),
//         kova(
//           "discovery/03-sketches.jpg",
//           "Early sketches of the K-inspired mark",
//           {
//             span: "half",
//             caption: "Early mark sketches",
//           },
//         ),
//       ],
//     },

//     /* ── 04 Strategy ─────────────────────────────────────────────── */
//     {
//       id: "strategy",
//       label: "Strategy",
//       heading: "A visual language that moves.",
//       body: ["Geometry, colour, type and applications in one system."],
//       groups: [
//         {
//           id: "approach",
//           label: "Approach",
//           body: ["One system, from letterhead to container."],
//           quote: "One mark. One palette. One voice.",
//           images: [
//             kova(
//               "strategy/approach/01-approach.jpg",
//               "Strategy: a visual language designed to move",
//               {
//                 span: "full",
//                 caption: "Designed to move",
//               },
//             ),
//           ],
//         },
//         {
//           id: "design-principles",
//           label: "Design principles",
//           points: [
//             "Direction. Angular geometry points everything forward.",
//             "Connection. Shapes that link and meet.",
//             "Discipline. Teal base, orange used sparingly.",
//             "Consistency. One system, adapted for every mode.",
//           ],
//           images: [
//             kova(
//               "strategy/design-principles/01-principles.jpg",
//               "KOVA design principles",
//               {
//                 span: "full",
//                 caption: "Design principles",
//               },
//             ),
//           ],
//         },
//       ],
//     },

//     /* ── 05 Brand Identity ───────────────────────────────────────── */
//     {
//       id: "brand",
//       label: "Brand Identity",
//       heading: "A mark that moves.",
//       body: ["A geometric K with a directional arrow."],
//       groups: [
//         {
//           id: "primary-mark",
//           label: "Primary mark",
//           body: ["Angular forms, with an arrow that pushes forward."],
//           images: [
//             kova(
//               "brand/primary-mark/01-primary-mark.jpg",
//               "KOVA primary mark",
//               {
//                 span: "full",
//                 ratio: "16/9",
//                 fit: "contain",
//                 caption: "Primary mark",
//               },
//             ),
//           ],
//         },
//         {
//           id: "logo",
//           label: "Logo variations",
//           images: [
//             kova("brand/logo/01-horizontal.jpg", "KOVA horizontal logo", {
//               span: "half",
//               fit: "contain",
//               caption: "Horizontal",
//             }),
//             kova("brand/logo/02-stacked.jpg", "KOVA stacked logo", {
//               span: "half",
//               fit: "contain",
//               caption: "Stacked",
//             }),
//             kova("brand/logo/03-icon.jpg", "KOVA icon", {
//               span: "half",
//               fit: "contain",
//               caption: "Icon",
//             }),
//             kova("brand/logo/04-reversed.jpg", "KOVA logo reversed on dark", {
//               span: "half",
//               fit: "cover",
//               caption: "Reversed",
//             }),
//           ],
//         },
//         {
//           id: "colour",
//           label: "Colour",
//           swatches: [
//             {
//               name: "Deep Teal",
//               hex: "#084F57",
//               role: "Primary",
//               usage: "Logo, headers, livery.",
//             },
//             {
//               name: "Signal Orange",
//               hex: "#FF5C05",
//               role: "Accent",
//               usage: "Direction and action.",
//             },
//             {
//               name: "Logistics Slate",
//               hex: "#243038",
//               role: "Text · structure",
//               usage: "Text and dark fields.",
//             },
//             {
//               name: "Mist",
//               hex: "#D4DEDE",
//               role: "Surfaces",
//               usage: "Panels and dividers.",
//             },
//             {
//               name: "Warm Ivory",
//               hex: "#F5F2E8",
//               role: "Backgrounds",
//               usage: "Main background.",
//             },
//           ],
//           // ✎ Each swatch's `usage` is the line shown on its tile. The bar
//           //   below is sized by `share` (names must match the swatches).
//           colourUsage: [
//             { swatch: "Deep Teal", share: 34 },
//             { swatch: "Warm Ivory", share: 28 },
//             { swatch: "Mist", share: 16 },
//             { swatch: "Logistics Slate", share: 14 },
//             { swatch: "Signal Orange", share: 8 },
//           ],
//           colourPairings: [
//             {
//               foreground: "Warm Ivory",
//               background: "Deep Teal",
//               note: "Headlines on teal.",
//             },
//             {
//               foreground: "Deep Teal",
//               background: "Mist",
//               note: "Panels and tables.",
//             },
//             {
//               foreground: "Warm Ivory",
//               background: "Logistics Slate",
//               note: "Dark fields.",
//             },
//             {
//               foreground: "Logistics Slate",
//               background: "Mist",
//               note: "Text on panels.",
//             },
//             {
//               foreground: "Signal Orange",
//               background: "Logistics Slate",
//               note: "Large type and icons only.",
//             },
//             {
//               foreground: "Warm Ivory",
//               background: "Signal Orange",
//               note: "Shapes only.",
//             },
//           ],
//         },
//         {
//           id: "typography",
//           label: "Typography",
//           body: ["Satoshi. Clear, confident, contemporary."],
//           // ✎ Satoshi is confirmed by the copy above. Sizes, weights and
//           //   samples are proposals: edit freely and the page follows.
//           typefaces: [
//             {
//               name: "Satoshi",
//               role: "Primary · all communications",
//               stack: '"Satoshi", ui-sans-serif, system-ui, sans-serif',
//               stylesheet:
//                 "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap",
//               weights: [
//                 { label: "Regular", value: 400 },
//                 { label: "Medium", value: 500 },
//                 { label: "Bold", value: 700 },
//               ],
//               note: "Clear and confident.",
//             },
//           ],
//           typeStyles: [
//             {
//               label: "Display",
//               typeface: "Satoshi",
//               size: 64,
//               weight: 700,
//               lineHeight: 1,
//               tracking: -0.02,
//               sample: "Moving freight forward.",
//               usage: "Campaign and hero statements",
//             },
//             {
//               label: "Heading",
//               typeface: "Satoshi",
//               size: 40,
//               weight: 700,
//               lineHeight: 1.1,
//               tracking: -0.015,
//               sample: "One network. Air, sea and road.",
//               usage: "Section headlines",
//             },
//             {
//               label: "Subheading",
//               typeface: "Satoshi",
//               size: 24,
//               weight: 500,
//               lineHeight: 1.25,
//               sample: "Tracked from dock to door.",
//               usage: "Lead-ins and card titles",
//             },
//             {
//               label: "Body",
//               typeface: "Satoshi",
//               size: 16,
//               weight: 400,
//               lineHeight: 1.6,
//               sample: "One disciplined system of movement and connection.",
//               usage: "Documents and interface copy",
//             },
//             {
//               label: "Figures",
//               typeface: "Satoshi",
//               size: 32,
//               weight: 700,
//               lineHeight: 1.1,
//               tracking: -0.01,
//               sample: "4,820 kg · 12 pallets",
//               usage: "Shipment data and dashboards",
//             },
//             {
//               label: "Label",
//               typeface: "Satoshi",
//               size: 12,
//               weight: 500,
//               lineHeight: 1.2,
//               tracking: 0.1,
//               uppercase: true,
//               sample: "Air freight · Sea freight · Road",
//               usage: "Metadata and tags",
//             },
//           ],
//         },
//         {
//           id: "applications",
//           label: "Applications",
//           body: ["Stationery, icons, vehicles and containers."],
//           images: [
//             kova("brand/applications/01-stationery.jpg", "KOVA stationery", {
//               span: "full",
//               caption: "Stationery",
//             }),
//             kova(
//               "brand/applications/02-business-cards.jpg",
//               "KOVA business cards",
//               {
//                 span: "half",
//                 caption: "Business cards",
//               },
//             ),
//             kova(
//               "brand/applications/03-digital-icons.jpg",
//               "KOVA digital iconography",
//               {
//                 span: "half",
//                 caption: "Digital iconography",
//               },
//             ),
//             kova(
//               "brand/applications/04-freight-vehicles.jpg",
//               "KOVA freight vehicles",
//               {
//                 span: "wide",
//                 caption: "Freight vehicles",
//               },
//             ),
//             kova(
//               "brand/applications/05-shipping-containers.jpg",
//               "KOVA shipping containers",
//               {
//                 span: "narrow",
//                 caption: "Shipping containers",
//               },
//             ),
//           ],
//         },
//       ],
//     },

//     /* ── 06 Platform Design ──────────────────────────────────────── */
//     {
//       id: "platform",
//       label: "Platform Design",
//       heading: "One platform. Every mode.",
//       body: ["The identity, carried into the product."],
//       groups: [
//         {
//           id: "wireframes",
//           label: "Wireframes",
//           images: [
//             kova("platform/wireframes/01-overview.jpg", "Wireframe overview", {
//               span: "full",
//               caption: "Wireframe overview",
//             }),
//             kova("platform/wireframes/02-customer.jpg", "Customer wireframes", {
//               span: "half",
//               caption: "Customer",
//             }),
//             kova(
//               "platform/wireframes/03-operations.jpg",
//               "Operations wireframes",
//               {
//                 span: "half",
//                 caption: "Operations",
//               },
//             ),
//           ],
//         },
//         {
//           id: "shipment-flow",
//           label: "Shipment flow",
//           body: ["Four stages, from booking to delivery."],
//           points: [
//             "Booking: mode, route and cargo submitted.",
//             "Quote: route confirmed, price issued.",
//             "Transit: live status on the dashboard.",
//             "Delivery: proof of delivery available.",
//           ],
//           images: [
//             kova(
//               "platform/shipment-flow/01-shipment-flow.jpg",
//               "Shipment flow",
//               {
//                 span: "full",
//                 caption: "Booking to delivery",
//               },
//             ),
//           ],
//         },
//         {
//           id: "dashboards",
//           label: "Dashboard designs",
//           images: [
//             kova(
//               "platform/dashboards/01-customer.jpg",
//               "Customer dashboard design",
//               {
//                 span: "full",
//                 caption: "Customer dashboard",
//               },
//             ),
//             kova(
//               "platform/dashboards/02-operations.jpg",
//               "Operations console design",
//               {
//                 span: "half",
//                 caption: "Operations console",
//               },
//             ),
//             kova("platform/dashboards/03-fleet.jpg", "Fleet tracking design", {
//               span: "half",
//               caption: "Fleet tracking",
//             }),
//           ],
//         },
//         {
//           id: "marketing-page",
//           label: "Marketing page",
//           images: [
//             kova(
//               "platform/marketing-page/01-landing.jpg",
//               "KOVA landing page design",
//               {
//                 span: "full",
//                 caption: "Landing page",
//               },
//             ),
//             kova(
//               "platform/marketing-page/02-sections.jpg",
//               "Marketing page sections",
//               {
//                 span: "half",
//                 caption: "Page sections",
//               },
//             ),
//             kova(
//               "platform/marketing-page/03-mobile.jpg",
//               "Marketing page on mobile",
//               {
//                 span: "half",
//                 ratio: "4/3",
//                 caption: "Mobile",
//               },
//             ),
//           ],
//         },
//       ],
//     },
//   ],

//   links: [],
// };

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
  about:
    "SIAT 2019 happened once, so we made it last. Photography catches the people, the setting and the moments in between. Film moves through the same days as a single piece to watch. Browse the gallery, then press play.",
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

/* ALN:BEGIN — Africa Re-examined: Through the Lens and Pen ───────────────
 *
 * Content comes from the exhibition booklet (ALN_EXHIBITION_2023.pdf).
 * Every picture below is a slot: drop your file at the path shown and it
 * replaces the placeholder — nothing else to change. If you change a
 * `ratio` / `span`, run `pnpm aln:placeholders -- --force` to redraw any
 * placeholder that has not been replaced yet.
 *
 *   panels/NN-name-a.jpg   main picture of a panel (type is set over it)
 *   panels/NN-name-b.jpg   second picture (overlaps the main one)
 *   panels/NN-name-c.jpg   third, fourth, fifth… (-c -d -e): the "wall" of
 *                          extra pictures under the first two, set by each
 *                          image's `span` / `ratio` in `extraImages`
 *   portraits/*.jpg        bio portraits
 *   photography/*.jpg      the gallery grid (existing)
 * ------------------------------------------------------------------------ */

/* ── The panels, in reading order ──────────────────────────────────────── */

const panelParliamentaryPuppetry: ProjectPanel = {
  number: "01",
  kicker: "Leadership",
  title: "Parliamentary Puppetry",
  subtitle: "The Big Man Behind the Scenes",
  // pull: "Longest-serving. Iron-fisted.",
  body: [
    "Daniel arap Moi, the formidable figure at the helm of Kenya’s leadership, was widely seen as the quintessential “Big Man”: authority exercised with an iron fist and little regard for the deliberations of parliament.",
    "Kenya’s longest-serving president to date, Moi carved his name into the nation’s history and left an indelible mark on its political landscape.",
  ],
  image: africaRe(
    "panels/01-parliamentary-puppetry-a.jpg",
    "Parliamentary Puppetry — main picture",
    { ratio: "4/5" },
  ),
  pairedImage: africaRe(
    "panels/01-parliamentary-puppetry-b.jpg",
    "Parliamentary Puppetry — second picture",
    { ratio: "3/2" },
  ),
};

const panelStatesmen: ProjectPanel = {
  number: "02",
  kicker: "Independence",
  title: "Statesmen of Kenya",
  subtitle: "A Tale of Continuity and Change",
  // pull: "Independence, 1963 — and the leaders who followed.",
  body: [
    "Look back over the leaders Kenya has had since independence in 1963 and a handful of figures emerge.",
    "Mzee Jomo Kenyatta (1894–1978), the revered first president, left an indelible mark on the nation’s history. Daniel Toroitich arap Moi (1924–2020) served as his Vice-President, then as the second president from 1978 to 2002. Mwai Kibaki (1931–2022) held several crucial roles — Vice-President to Moi, Minister for Finance — before becoming the third president.",
    "And Governor-General Malcolm MacDonald, who left State House as Kenya became a republic, only to return in a remarkable turn as Britain’s High Commissioner to Kenya.",
  ],
  image: africaRe(
    "panels/02-statesmen-of-kenya-a.jpg",
    "Statesmen of Kenya — main picture",
    { ratio: "3/2" },
  ),
  pairedImage: africaRe(
    "panels/02-statesmen-of-kenya-b.jpg",
    "Statesmen of Kenya — second picture",
    { ratio: "4/5" },
  ),
  extraImages: [
    africaRe(
      "panels/02-statesmen-of-kenya-c.jpg",
      "Statesmen of Kenya — Daniel arap Moi",
      {
        span: "wide",
        ratio: "3/2",
        caption:
          "Daniel Toroitich arap Moi (1924–2020) served as Kenyatta’s Vice-President, then as Kenya’s second president from 1978 to 2002.",
      },
    ),
    africaRe(
      "panels/02-statesmen-of-kenya-d.jpg",
      "Statesmen of Kenya — Mwai Kibaki",
      {
        span: "narrow",
        ratio: "4/5",
        caption:
          "Mwai Kibaki (1931–2022): Vice-President to Moi, Minister for Finance, and Kenya’s third president.",
      },
    ),
    africaRe(
      "panels/02-statesmen-of-kenya-e.jpg",
      "Statesmen of Kenya — Jomo Kenyatta and Malcolm MacDonald",
      {
        span: "full",
        ratio: "21/9",
        caption:
          "Governor-General Malcolm MacDonald left State House as Kenya became a republic, then returned as Britain’s High Commissioner.",
      },
    ),
  ],
};

const panelDoubleO: ProjectPanel = {
  number: "03",
  kicker: "Opposition",
  title: "The Opposition",
  subtitle: "in the Shadow of ‘Double O’",
  // pull: "The nation bid farewell to its indomitable opposition leader.",
  body: [
    "On 20 January 1994, Kenya mourned a great son, a stalwart nationalist and a visionary leader: Jaramogi Oginga Odinga, known in African political circles as ‘Double O’.",
    "He had served as Kenya’s first Vice-President under Jomo Kenyatta, and went on to lead the opposition. His legacy still shapes the political landscape. He is the father of Raila Odinga, who in turn became one of Kenya’s defining opposition figures.",
  ],
  image: africaRe(
    "panels/03-the-opposition-a.jpg",
    "The Opposition in the Shadow of ‘Double O’ — main picture",
    { ratio: "4/5" },
  ),
  pairedImage: africaRe(
    "panels/03-the-opposition-b.jpg",
    "The Opposition in the Shadow of ‘Double O’ — second picture",
    { ratio: "3/2" },
  ),
};

const panelMboya: ProjectPanel = {
  number: "04",
  kicker: "Pan-Africanism",
  title: "The Tragic Assassination",
  subtitle: "of a Character",
  // pull: "Mo Amin was there in his last moments.",
  body: [
    "Tom Mboya, born in 1930, played a crucial role in Kenya’s fight for independence. A self-made man with Pan-Africanist ideals, he was devoted to the emancipation of Africans, both on the continent and in the diaspora.",
    "Among his best-known initiatives was Airlift Africa, which in the run-up to independence sent some of Kenya’s most promising young people to universities across the United States.",
    "Mboya’s life was cut short on 5 July 1969, when he fell to an assassin’s bullet. Mo Amin was with him in his last moments, capturing not only his passing but — as he had before — documenting his life.",
  ],
  image: africaRe(
    "panels/04-the-tragic-assassination-a.jpg",
    "The Tragic Assassination of a Character — main picture",
    { ratio: "3/2" },
  ),
  pairedImage: africaRe(
    "panels/04-the-tragic-assassination-b.jpg",
    "The Tragic Assassination of a Character — second picture",
    { ratio: "4/5" },
  ),
  extraImages: [
    africaRe(
      "panels/04-the-tragic-assassination-c.jpg",
      "The Tragic Assassination of a Character — third picture",
      { span: "full", ratio: "3/2" },
    ),
  ],
};

const panelDiplomacy: ProjectPanel = {
  number: "05",
  kicker: "Diplomacy",
  title: "Leading by Example,",
  subtitle: "To Be on the Same Page",
  // pull: "Diplomacy, one handshake at a time.",
  body: [
    "At the All Africa Trade Fair in Kenya in 1972, leaders gathered in an atmosphere of diplomatic engagement: President Jomo Kenyatta, Emperor Haile Selassie I of Ethiopia, Uganda’s Idi Amin Dada and Mauritania’s Moktar Ould Daddah.",
    "In 1977, Zaire’s President Mobutu Sese Seko warmly welcomed Idi Amin, who had offered his troops to help in the conflict in Zaire’s Shaba Province.",
    "And in 1965, Kenyatta and Tanzania’s President Julius Nyerere met in a moment that symbolised regional cooperation and partnership.",
  ],
  image: africaRe(
    "panels/05-leading-by-example-a.jpg",
    "Leading by Example — main picture",
    { ratio: "3/2" },
  ),
  pairedImage: africaRe(
    "panels/05-leading-by-example-b.jpg",
    "Leading by Example — second picture",
    { ratio: "4/5" },
  ),
  extraImages: [
    africaRe(
      "panels/05-leading-by-example-c.jpg",
      "Leading by Example — third picture",
      { span: "half", ratio: "4/3" },
    ),
    africaRe(
      "panels/05-leading-by-example-d.jpg",
      "Leading by Example — fourth picture",
      {
        span: "half",
        ratio: "4/3",
        caption: "1977 — Mobutu Sese Seko welcomes Idi Amin to Zaire.",
      },
    ),
  ],
};

const panelMandela: ProjectPanel = {
  number: "06",
  kicker: "Freedom",
  title: "A Diehard Dreamer",
  subtitle: "Championing Freedom and Democracy",
  // pull: "Prepared to sacrifice his life for a free society.",
  body: [
    "Nelson Mandela, revered in South Africa, is widely regarded as one of the greatest leaders in history. His place among the great statesmen rests on an unwavering dedication to equality.",
    "He gave himself tirelessly to the pursuit of equality for all in his country, and declared his commitment to a “democratic and free society” — an ideal for which he said he was prepared to sacrifice his life.",
  ],
  image: africaRe(
    "panels/06-a-diehard-dreamer-a.jpg",
    "A Diehard Dreamer — main picture",
    { ratio: "3/2" },
  ),
  pairedImage: africaRe(
    "panels/06-a-diehard-dreamer-b.jpg",
    "A Diehard Dreamer — second picture",
    { ratio: "4/5" },
  ),
};

const panelGaddafi: ProjectPanel = {
  number: "07",
  kicker: "Unity",
  title: "Best Laid Plans",
  subtitle: "From Unity to Disarray",
  // pull: "A dream of one Africa. A nation left fractured.",
  body: [
    "Colonel Muammar Gaddafi, Libya’s formidable head of state, harboured an ambitious vision of uniting the African continent, and invested generously in projects across it.",
    "Then came his overthrow and death. Libya was plunged into chaos and civil strife, and the country is still grappling with the consequences of a fractured state.",
  ],
  image: africaRe(
    "panels/07-best-laid-plans-a.jpg",
    "Best Laid Plans — main picture",
    { ratio: "4/5" },
  ),
  pairedImage: africaRe(
    "panels/07-best-laid-plans-b.jpg",
    "Best Laid Plans — second picture",
    { ratio: "3/2" },
  ),
  extraImages: [
    africaRe(
      "panels/07-best-laid-plans-c.jpg",
      "Best Laid Plans — third picture",
      { span: "half", ratio: "4/3" },
    ),
    africaRe(
      "panels/07-best-laid-plans-d.jpg",
      "Best Laid Plans — fourth picture",
      { span: "half", ratio: "4/3" },
    ),
  ],
};

const panelImmigration: ProjectPanel = {
  number: "08",
  kicker: "Migration",
  title: "The Inconvenient Immigration",
  subtitle: "Exported Prosperity and Imported Controversy",
  // pull: "Their toil built prosperity. Their presence stirred controversy.",
  body: [
    "The forced expulsion of Asian communities from East Africa in the politically charged 1970s, and the movement of Africans within the continent and beyond — as desperate refugees and as hopeful migrants — have sparked enduring debate.",
    "Despite the undeniable socio-economic benefits of their toil and resilience, migration remains a source of controversy that continues to shape the intricate tapestry of Africa’s modern history.",
  ],
  image: africaRe(
    "panels/08-the-inconvenient-immigration-a.jpg",
    "The Inconvenient Immigration — main picture",
    { ratio: "3/2" },
  ),
  pairedImage: africaRe(
    "panels/08-the-inconvenient-immigration-b.jpg",
    "The Inconvenient Immigration — second picture",
    { ratio: "4/5" },
  ),
};

const panelFamine: ProjectPanel = {
  number: "09",
  kicker: "Famine & aid",
  title: "Do They Know It’s Christmas?",
  subtitle: "Surviving in Silence",
  // pull: "The images that became Live Aid.",
  body: [
    "Bob Geldof, lead singer of the Boomtown Rats, was so moved by the images Mohamed Amin captured of the Ethiopian famine in 1984 that he resolved to act.",
    "He rallied fellow musicians to record “Do They Know It’s Christmas?” and organised Live Aid, the largest concert in history, raising substantial funds for famine relief. Geldof also faced criticism in some quarters for focusing solely on poverty in Africa.",
    "At the famine’s height, hundreds died every day. This poignant image captures a young boy, abandoned and left to perish alone beneath a meagre blanket in Korem, 1984.",
  ],
  image: africaRe(
    "panels/09-do-they-know-its-christmas-a.jpg",
    "Do They Know It’s Christmas? — main picture",
    { ratio: "4/5" },
  ),
  pairedImage: africaRe(
    "panels/09-do-they-know-its-christmas-b.jpg",
    "Surviving in Silence — second picture",
    { ratio: "3/2" },
  ),
  extraImages: [
    africaRe(
      "panels/09-do-they-know-its-christmas-c.jpg",
      "Do They Know It’s Christmas? — third picture",
      { span: "full", ratio: "3/2" },
    ),
    africaRe(
      "panels/09-do-they-know-its-christmas-d.jpg",
      "Surviving in Silence — fourth picture",
      { span: "half", ratio: "4/3" },
    ),
    africaRe(
      "panels/09-do-they-know-its-christmas-e.jpg",
      "Surviving in Silence — fifth picture",
      { span: "half", ratio: "4/3" },
    ),
  ],
};

const panelCrocodile: ProjectPanel = {
  number: "10",
  kicker: "Resources",
  title: "From Delectable Crocodile Treats…",
  subtitle: "…to the Curse of Black Gold for a Tribe",
  // pull: "A rare breakfast. A fading tribe.",
  body: [
    "The discovery of “black gold” has been a curse to African countries, bringing widespread corruption and the misallocation of resources.",
    "Crocodile breakfasts are a rare delicacy, and a young El Molo boy trots home triumphantly with his surprise treat for the family. Sadly, the El Molo have all but disappeared from the shores of Lake Turkana, leaving behind a fading legacy.",
  ],
  image: africaRe(
    "panels/10-crocodile-treats-a.jpg",
    "From Delectable Crocodile Treats — main picture",
    { ratio: "4/5" },
  ),
  pairedImage: africaRe(
    "panels/10-crocodile-treats-b.jpg",
    "…to the Curse of Black Gold for a Tribe — second picture",
    { ratio: "3/2" },
  ),
  extraImages: [
    africaRe(
      "panels/10-crocodile-treats-c.jpg",
      "…to the Curse of Black Gold for a Tribe — third picture",
      { span: "half", ratio: "3/2" },
    ),
    africaRe(
      "panels/10-crocodile-treats-d.jpg",
      "…to the Curse of Black Gold for a Tribe — fourth picture",
      { span: "half", ratio: "3/2" },
    ),
  ],
};

const panelNoahsArk: ProjectPanel = {
  number: "11",
  kicker: "Climate",
  title: "Noah’s Ark in Nairobi…",
  subtitle: "…and the Struggle of Drought for a National Park",
  // pull: "Drought, a few metres from the city’s edge.",
  body: [
    "The relentless, recurring cycle of drought has become an alarming problem, and climate change is taking a devastating toll.",
    "Its reach extends even to the world-famous Nairobi National Park, which sits just a few metres from the edge of the bustling city.",
  ],
  image: africaRe(
    "panels/11-noahs-ark-in-nairobi-a.jpg",
    "Noah’s Ark in Nairobi — main picture",
    { ratio: "3/2" },
  ),
  pairedImage: africaRe(
    "panels/11-noahs-ark-in-nairobi-b.jpg",
    "…and the Struggle of Drought for a National Park — second picture",
    { ratio: "4/5" },
  ),
  extraImages: [
    africaRe(
      "panels/11-noahs-ark-in-nairobi-c.jpg",
      "Noah’s Ark in Nairobi — third picture",
      { span: "half", ratio: "4/3" },
    ),
    africaRe(
      "panels/11-noahs-ark-in-nairobi-d.jpg",
      "…and the Struggle of Drought for a National Park — fourth picture",
      { span: "half", ratio: "4/3" },
    ),
  ],
};

const panelPoaching: ProjectPanel = {
  number: "12",
  kicker: "Wildlife",
  title: "The Poaching Menace",
  // pull: "Soaring prices. A remorseless massacre.",
  body: [
    "Poaching has taken a catastrophic toll on the magnificent wildlife of the African continent: countless millions of animals lost.",
    "The decline began in the late 18th and 19th centuries, when big-game hunting took hold. It worsened with the soaring demand and exorbitant prices for elephant ivory and rhino horn, culminating in a remorseless massacre of these majestic creatures.",
  ],
  image: africaRe(
    "panels/12-the-poaching-menace-a.jpg",
    "The Poaching Menace — main picture",
    { ratio: "4/5" },
  ),
  pairedImage: africaRe(
    "panels/12-the-poaching-menace-b.jpg",
    "The Poaching Menace — second picture",
    { ratio: "3/2" },
  ),
  extraImages: [
    africaRe(
      "panels/12-the-poaching-menace-c.jpg",
      "The Poaching Menace — third picture",
      { span: "half", ratio: "3/2" },
    ),
    africaRe(
      "panels/12-the-poaching-menace-d.jpg",
      "The Poaching Menace — fourth picture",
      { span: "half", ratio: "3/2" },
    ),
  ],
};

const panelCutAbove: ProjectPanel = {
  number: "13",
  kicker: "Tradition",
  title: "A Cut Above the Rest",
  subtitle: "The Pristine Path to Matrimony",
  // pull: "A grave issue the continent is striving to combat.",
  body: [
    "Female genital mutilation (FGM) is a grave issue that the continent is actively striving to combat.",
    "Here, a recently married Samburu girl, in exquisite attire, is attended by family as she prepares to leave for her husband’s home. Tradition favours the full moon and certain auspicious days for marriage, when the bride undergoes the painful procedure of clitoridectomy. As she sets out, elders spit on her and sprinkle her with milk, a gesture believed to bring blessings.",
  ],
  image: africaRe(
    "panels/13-a-cut-above-the-rest-a.jpg",
    "A Cut Above the Rest — main picture",
    { ratio: "3/2" },
  ),
  pairedImage: africaRe(
    "panels/13-a-cut-above-the-rest-b.jpg",
    "A Cut Above the Rest — second picture",
    { ratio: "4/5" },
  ),
};

const panelMarathon: ProjectPanel = {
  number: "14",
  kicker: "Sport",
  title: "Marathon Marvels",
  subtitle: "Put their Best Foot Forward",
  // pull: "Three Kenyan legends. The greatest marathoner of all time.",
  body: [
    "Kenya has won worldwide recognition for its exceptional long-distance runners. Here, three athletes from its rich history face off against the greatest marathon runner of all time.",
    "In 1970, Charles Asati won the 400 m final at the Commonwealth Games in Edinburgh. Three years later, Sabina Chebichi captivated the crowds running barefoot in her iconic green petticoat. And Kipchoge Keino, cheered on by devoted supporters, won the 1,500 m final at the same 1970 Games, also in Scotland.",
  ],
  image: africaRe(
    "panels/14-marathon-marvels-a.jpg",
    "Marathon Marvels — main picture",
    { ratio: "4/5" },
  ),
  pairedImage: africaRe(
    "panels/14-marathon-marvels-b.jpg",
    "Marathon Marvels — second picture",
    { ratio: "3/2" },
  ),
  extraImages: [
    africaRe(
      "panels/14-marathon-marvels-c.jpg",
      "Marathon Marvels — third picture",
      { span: "half", ratio: "4/5" },
    ),
    africaRe(
      "panels/14-marathon-marvels-d.jpg",
      "Marathon Marvels — fourth picture",
      { span: "half", ratio: "4/5" },
    ),
  ],
};

/* ── The project ───────────────────────────────────────────────────────── */

export const africaReProject: Project = {
  id: "proj-011",
  slug: "africa-re-examined-through-lens-and-pen",
  projectNumber: "ATT / 046", // ✎ your numbering
  client: "ALN", // ✎ confirm client name
  year: 2023, // ✎ confirm — the exhibition booklet is dated 2023
  category: "Photography",
  title: "Africa Re-examined: Through the Lens and Pen",
  brief:
    "Photography and film documenting Africa Re-examined: Through the Lens and Pen — a 2023 Nairobi exhibition pairing Mo Amin’s photojournalism with Gado’s political cartoons.",
  about:
    "Africa Re-examined asks visitors to look twice: once through Mo Amin’s lens, once through Gado’s pen. Our photography holds the walls, the pairings and the pauses in front of each panel, and film carries the dialogue beyond the gallery. Step inside, then press play.",
  approach:
    "A photographic record and a film of the exhibition, presented panel by panel — the way a visitor walks it.",
  production: ["Photography", "Videography"],
  specifications: [
    { label: "DELIVERABLES", value: "PHOTO / FILM" },
    { label: "YEAR", value: "2023" }, // ✎
  ],
  gallery: [],
  featured: true,
  cover: africaRe("cover.jpg", "Africa Re-examined: Through the Lens and Pen"),

  chapters: [
    /* ── 01 Overview ─────────────────────────────────────────────── */
    {
      id: "overview",
      label: "Overview",
      layout: "split",
      factsRow: true,
      heading: "Africa, re-examined through lens and pen.",
      body: [
        "Africa Re-examined: Through the Lens and Pen is a celebration of Africa’s rich and intricate history and culture, told as a dialogue between two art forms.",
        "On one side, the photographs of Mohamed “Mo” Amin, Africa’s most iconic photojournalist, whose lens spent four decades on terrorism, climate change, disease and politics. On the other, the cartoons of Godfrey Mwampembwa — Gado — whose pen has become synonymous with East and Central Africa.",
        "We photographed and filmed the exhibition so the conversation could carry on past the gallery walls.",
      ],
      facts: [
        {
          label: "EXHIBITION",
          value: "Africa Re-examined: Through the Lens and Pen",
        },
        { label: "WHERE & WHEN", value: "Nairobi · 2023" },
        {
          label: "FEATURING",
          value: "Mohamed “Mo” Amin · Godfrey “Gado” Mwampembwa",
        },
        {
          label: "CURATORS",
          value: "Salim Amin · Carlotta Dal Lago · Trupti Shah",
        },
      ],
      images: [
        africaRe(
          "overview/01-overview.jpg",
          "Africa Re-examined: Through the Lens and Pen overview",
          { span: "full" },
        ),
      ],
    },

    /* ── 02 The Lens — Mo Amin ───────────────────────────────────── */
    {
      id: "lens",
      label: "The Lens",
      bios: [
        {
          id: "mo-amin",
          tag: "The Lens",
          role: "Photojournalist",
          name: "Mohamed “Mo” Amin",
          display: "Mo Amin",
          portrait: africaRe("portraits/01-mo-amin.jpg", "Mohamed “Mo” Amin", {
            ratio: "4/5",
            position: "50% 20%",
          }),
          // pull: "No one has caught Africa’s pain and passion more incisively.",
          lead: "The most famous photojournalist in the world, Mo Amin made the news as often as he covered it.",
          body: [
            "He trained his unwavering lens on every aspect of African life — never shying from the tragedy, never failing to revel in the success. His coverage of the 1984 Ethiopian famine proved so compelling that it stirred a global conscience and sparked the greatest act of giving of the 20th century.",
            "Across more than forty years, Mo was our eyes on the frontline. His honest, unwavering approach to photojournalism earned him the unconditional respect of friends and enemies alike. He covered every major event in Africa and beyond — braving 28 days of torture, surviving bombs and bullets, even losing his left arm in an ammunition dump explosion — to become the most decorated news cameraman of all time.",
            "His life was cut short in November 1996, when hijackers took over an Ethiopian airliner and it crash-landed in the Indian Ocean, killing 123 passengers and crew. Mo died on his feet, trying to negotiate and reason with the hijackers.",
          ],
          milestones: [
            {
              year: "1969",
              text: "At Tom Mboya’s side in his last moments, he documents the assassination — as he had documented Mboya’s life.",
            },
            {
              year: "1984",
              text: "His Ethiopian famine coverage reaches the world. Bob Geldof, moved by the images, goes on to create “Do They Know It’s Christmas?” and Live Aid.",
            },
            {
              year: "1996",
              text: "Hijackers force an Ethiopian airliner down in the Indian Ocean, killing 123 passengers and crew. Mo dies trying to negotiate with them.",
            },
          ],
        },
      ],
    },

    /* ── 03 The Pen — Gado ───────────────────────────────────────── */
    {
      id: "pen",
      label: "The Pen",
      bios: [
        {
          id: "gado",
          tag: "The Pen",
          role: "Political cartoonist",
          name: "Godfrey Mwampembwa",
          display: "Gado",
          portrait: africaRe(
            "portraits/02-gado.jpg",
            "Godfrey Mwampembwa, “Gado”",
            {
              ratio: "4/5",
              position: "50% 20%",
            },
          ),
          // pull: "Illustrations that have become synonymous with East and Central Africa.",
          lead: "Godfrey Mwampembwa — Gado — is the political cartoonist whose work has become synonymous with East and Central Africa.",
          body: [
            "Born in Dar es Salaam, Tanzania, on 6 August 1969, Gado is the editorial cartoonist for The EastAfrican Standard in Nairobi. His work has also appeared in the Daily Nation (Kenya), Le Monde and Courrier International (France), Deutsche Welle (Germany) and The Guardian of London, among others.",
            "He is co-founder and Executive Chairman of Buni Media, an independent multimedia company in Nairobi. A classical animator trained at the Vancouver Film School, he created and produces The XYZ Show, the weekly satirical puppet show that has aired on Kenyan television since 2009.",
            "Gado is a member of the Cartoonists Rights Network, Cartoonists for Peace and the Kenya Union of Journalists.",
          ],
          milestones: [
            {
              year: "1969",
              text: "Born in Dar es Salaam, Tanzania, on 6 August.",
            },
            { year: "2007", text: "Named a Prince Claus Laureate." },
            {
              year: "2009",
              text: "The XYZ Show, his weekly satirical puppet show, begins on Kenyan television.",
            },
            {
              year: "2011",
              text: "One of 12 extraordinary leaders honoured with a Visionaries Award from the Ford Foundation for innovative work on the frontlines of key social issues.",
            },
            {
              year: "2014 & 2016",
              text: "Named one of the 100 most influential people in Africa by New African.",
            },
            {
              year: "2016",
              text: "Wins the Cartoon for Peace International Editorial Cartoon Award.",
            },
            {
              year: "2018",
              text: "Receives the KHRC Lifetime Achievement Award in Journalism.",
            },
            {
              year: "2022",
              text: "Made Chevalier dans l’ordre des Arts et des Lettres by the French government.",
            },
          ],
        },
      ],
    },

    /* ── 04 Power & Politics ─────────────────────────────────────── */
    {
      id: "power",
      label: "Power & Politics",
      opener: {
        display: "Power",
        kicker: "Panels 01 — 05",
        heading: "Who holds power, and who draws it.",
        body: [
          "From independence in 1963 to the corridors of State House, these panels read Kenya’s leaders twice: once through Mo Amin’s lens, once through Gado’s pen.",
        ],
      },
      groups: [
        {
          id: "parliamentary-puppetry",
          label: "Parliamentary Puppetry",
          panels: [panelParliamentaryPuppetry],
        },
        {
          id: "statesmen-of-kenya",
          label: "Statesmen of Kenya",
          panels: [panelStatesmen],
        },
        {
          id: "double-o",
          label: "The Opposition",
          panels: [panelDoubleO],
        },
        {
          id: "tragic-assassination",
          label: "The Tragic Assassination",
          panels: [panelMboya],
        },
        {
          id: "leading-by-example",
          label: "Leading by Example",
          panels: [panelDiplomacy],
        },
      ],
    },

    /* ── 05 Dreams & Reckonings ──────────────────────────────────── */
    {
      id: "dreams",
      label: "Dreams & Reckonings",
      opener: {
        display: "Dreams",
        kicker: "Panels 06 — 09",
        heading: "Big dreams. Hard accounts.",
        body: [
          "Mandela’s free and democratic society. Gaddafi’s united continent. Families on the move, and a famine the world watched on screen. Here the exhibition weighs what Africa hoped for against what followed.",
        ],
      },
      groups: [
        {
          id: "a-diehard-dreamer",
          label: "A Diehard Dreamer",
          panels: [panelMandela],
        },
        {
          id: "best-laid-plans",
          label: "Best Laid Plans",
          panels: [panelGaddafi],
        },
        {
          id: "inconvenient-immigration",
          label: "The Inconvenient Immigration",
          panels: [panelImmigration],
        },
        {
          id: "do-they-know-its-christmas",
          label: "Do They Know It’s Christmas?",
          panels: [panelFamine],
        },
      ],
    },

    /* ── 06 Land & People ────────────────────────────────────────── */
    {
      id: "land",
      label: "Land & People",
      opener: {
        display: "Land",
        kicker: "Panels 10 — 14",
        heading: "The country, close up.",
        body: [
          "Shores a tribe is leaving, a park waiting for rain, animals hunted for their horns, a bride preparing for her husband’s home, a barefoot runner in a green petticoat. Panels on the land, and on the people who live on it.",
        ],
      },
      groups: [
        {
          id: "crocodile-treats",
          label: "Crocodile Treats & Black Gold",
          panels: [panelCrocodile],
        },
        {
          id: "noahs-ark-in-nairobi",
          label: "Noah’s Ark in Nairobi",
          panels: [panelNoahsArk],
        },
        {
          id: "poaching-menace",
          label: "The Poaching Menace",
          panels: [panelPoaching],
        },
        {
          id: "a-cut-above",
          label: "A Cut Above the Rest",
          panels: [panelCutAbove],
        },
        {
          id: "marathon-marvels",
          label: "Marathon Marvels",
          panels: [panelMarathon],
        },
      ],
    },

    /* ── 07 The Gallery ──────────────────────────────────────────── */
    {
      id: "photography",
      label: "The Gallery",
      opener: {
        display: "Inside",
        kicker: "The Gallery",
        heading: "The venue, as visitors found it.",
        body: [
          "Walls, pairings and pauses — the exhibition floor, as our cameras held it.",
        ],
      },
      // No captions — a clean grid. 12 tiles → rows: 2 · 3 · 2 · 2 · 2 · 1
      images: [
        africaRe(
          "photography/01-landscape.jpg",
          "Africa Re-examined photograph 01",
          { span: "half", ratio: "3/2" },
        ),
        africaRe(
          "photography/02-landscape.jpg",
          "Africa Re-examined photograph 02",
          { span: "half", ratio: "3/2" },
        ),
        africaRe(
          "photography/03-portrait.jpg",
          "Africa Re-examined photograph 03",
          { span: "narrow", ratio: "4/5" },
        ),
        africaRe(
          "photography/04-portrait.jpg",
          "Africa Re-examined photograph 04",
          { span: "narrow", ratio: "4/5" },
        ),
        africaRe(
          "photography/05-portrait.jpg",
          "Africa Re-examined photograph 05",
          { span: "narrow", ratio: "4/5" },
        ),
        africaRe(
          "photography/06-landscape.jpg",
          "Africa Re-examined photograph 06",
          { span: "wide", ratio: "3/2" },
        ),
        africaRe(
          "photography/07-portrait.jpg",
          "Africa Re-examined photograph 07",
          { span: "narrow", ratio: "4/5" },
        ),
        africaRe(
          "photography/08-portrait.jpg",
          "Africa Re-examined photograph 08",
          { span: "narrow", ratio: "4/5" },
        ),
        africaRe(
          "photography/09-landscape.jpg",
          "Africa Re-examined photograph 09",
          { span: "wide", ratio: "3/2" },
        ),
        africaRe(
          "photography/10-landscape.jpg",
          "Africa Re-examined photograph 10",
          { span: "half", ratio: "3/2" },
        ),
        africaRe(
          "photography/11-landscape.jpg",
          "Africa Re-examined photograph 11",
          { span: "half", ratio: "3/2" },
        ),
        africaRe(
          "photography/12-landscape.jpg",
          "Africa Re-examined photograph 12",
          { span: "full", ratio: "16/9" },
        ),
      ],
    },

    /* ── 08 Film ─────────────────────────────────────────────────── */
    {
      id: "film",
      label: "Film",
      opener: {
        display: "Play",
        kicker: "The Film",
        heading: "The dialogue, in motion.",
        body: ["One film carries the exhibition beyond the gallery walls."],
      },
      videos: [
        {
          title: "Africa Re-examined: Through the Lens and Pen", // ✎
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
/* ALN:END */

/* ALNBRAND:BEGIN — ALN Brand Identity (brand guidelines, 2021) ────────────
   Chapter-based case study, same shape as GRUTH and KOVA.
   Sidebar: Overview · The Challenge · Discovery · Strategy · Brand Identity ·
   Visual System · Applications · Digital. Chapters with `groups` expand into
   sub-items.

   NOT the same project as "Africa Re-examined" (the ALN exhibition film /
   photography case study above). That one owns the ALN:BEGIN / ALN:END block.

   IMAGES: every path below has a placeholder in
   /public/images/work/aln-brand-identity/<same path>. Each line ends with
   `// PDF p.N`, the page of aln-guidelines.pdf to export for that slot.
   Overwrite the placeholder with the real image (same name and folder).
   Frame shape per image: `span` (full / wide / half / narrow), optional
   `ratio`. PDF pages are 16:9; set `ratio: "16/9"` on a slot to show a whole
   page uncropped.

   ✎ = confirm or edit. Colour hex values, Pantone references, typefaces,
   minimum size and grid figures come straight from the guidelines. Colour
   names for the five extended swatches, the usage shares and the Effra
   stand-in font are proposals. */
const alnBrand = workImages("aln-brand-identity");

export const alnBrandProject: Project = {
  id: "proj-012",
  slug: "aln-brand-identity",
  projectNumber: "ATT / 047", // ✎ your numbering
  client: "ALN",
  year: 2021, // ✎ confirm: the guidelines are "Version 1 – 2021"
  category: "Branding",
  title: "ALN Brand Identity",
  meta: ["Identity", "Guidelines", "2021"],
  brief: "One identity for an alliance of law firms across Africa.",
  about:
    "ALN is an alliance of full-service corporate law firms in 15 African countries, with a regional office in Dubai. This is the brand system that holds them together: a network mark, a super-graphic, a three-level hierarchy, and one set of colour and type. See how one identity flexes from ALN to country to firm.",
  approach: "One network, drawn as one brand.",
  problem: "Fifteen firms, one name. The brand had to connect them.",
  solution:
    "A network mark, a super-graphic system and a three-level hierarchy.",
  production: [
    "Brand guidelines", // ✎ confirm your scope
    "Identity system",
    "Brand applications",
    "Digital identity",
  ],
  specifications: [
    { label: "INDUSTRY", value: "LEGAL SERVICES" },
    { label: "FOOTPRINT", value: "15 AFRICAN COUNTRIES + DUBAI" },
    {
      label: "DELIVERABLES",
      value: "IDENTITY / STATIONERY / PUBLICATIONS / DIGITAL",
    },
    { label: "YEAR", value: "2021" }, // ✎
  ],
  gallery: [],
  featured: true,
  cover: alnBrand(
    "cover.jpg",
    "ALN brand guidelines cover with the network mark",
  ), // PDF p.1

  chapters: [
    /* ── 01 Overview ─────────────────────────────────────────────── */
    {
      id: "overview",
      label: "Overview",
      heading: "One alliance. Fifteen countries.",
      body: ["A single identity for law firms across Africa and Dubai."],
      metrics: [
        { label: "African countries", value: "15" },
        { label: "Brand drivers", value: "6" },
        { label: "Brand colours", value: "13" },
      ],
      facts: [
        { label: "INDUSTRY", value: "Legal services" },
        { label: "REGION", value: "Africa · Dubai" },
        { label: "YEAR", value: "2021" }, // ✎
      ],
      images: [
        alnBrand("overview/01-overview.jpg", "ALN identity overview", {
          span: "full",
          caption: "The identity at a glance",
        }), // PDF p.6
        alnBrand(
          "overview/02-super-graphic.jpg",
          "ALN container super-graphic",
          {
            span: "half",
            caption: "The super-graphic",
          },
        ), // PDF p.41
        alnBrand(
          "overview/03-applications.jpg",
          "ALN department advertising in print",
          {
            span: "half",
            caption: "Across the alliance",
          },
        ), // PDF p.58
      ],
    },

    /* ── 02 The Challenge ────────────────────────────────────────── */
    {
      id: "challenge",
      label: "The Challenge",
      heading: "Fifteen firms. One name.",
      body: [
        "ALN is a network of law firms in 15 African countries, with an office in Dubai. Each firm serves its own market, in its own language. The brand had to join them up and stay recognisable on every surface, from a business card to a billboard, while still giving each country and firm its place.",
      ],
    },

    /* ── 03 Discovery ────────────────────────────────────────────── */
    {
      id: "discovery",
      label: "Discovery",
      heading: "Built on six drivers.",
      body: ["Every touchpoint relates back to one or more."],
      images: [
        alnBrand("discovery/01-drivers.jpg", "ALN six brand drivers", {
          span: "full",
          caption: "Six brand drivers",
        }), // PDF p.4
        alnBrand(
          "discovery/02-visual-direction.jpg",
          "Visual direction: imagery, graphic device and type",
          {
            span: "half",
            caption: "Visual direction",
          },
        ), // PDF p.5
        alnBrand(
          "discovery/03-alliance.jpg",
          "About ALN with brand photography",
          {
            span: "half",
            caption: "The alliance",
          },
        ), // PDF p.3
      ],
      marquee: [
        "Connected",
        "Knowledgeable",
        "African",
        "Professionally proud",
        "People focused",
        "Transparent",
      ],
    },

    /* ── 04 Strategy ─────────────────────────────────────────────── */
    {
      id: "strategy",
      label: "Strategy",
      heading: "A network, made visible.",
      body: ["The icon becomes the brand’s main graphic device."],
      groups: [
        {
          id: "approach",
          label: "Approach",
          body: ["One identity that flexes from ALN to country to firm."],
          quote: "One region. One vision. One ALN.",
          images: [
            alnBrand(
              "strategy/approach/01-approach.jpg",
              "One region, one vision, one ALN campaign poster",
              {
                span: "full",
                caption: "One region. One vision. One ALN.",
              },
            ), // PDF p.56
          ],
        },
        {
          id: "design-principles",
          label: "Design principles",
          points: [
            "Connection. A map drawn as a network of lines and nodes.",
            "Balance. Two core colours, a wide secondary palette.",
            "Hierarchy. ALN first, then country, then firm.",
            "Consistency. One grid, one type system, one super-graphic.",
          ],
          images: [
            alnBrand(
              "strategy/design-principles/01-principles.jpg",
              "The network icon extended into lines and nodes",
              {
                span: "full",
                caption: "Our connection",
              },
            ), // PDF p.40
          ],
        },
      ],
    },

    /* ── 05 Brand Identity ───────────────────────────────────────── */
    {
      id: "brand",
      label: "Brand Identity",
      heading: "A mark that connects.",
      body: ["ALN in grey. The network map in red."],
      groups: [
        {
          id: "primary-mark",
          label: "Primary mark",
          body: ["A wordmark and a map built from lines and nodes."],
          images: [
            alnBrand(
              "brand/primary-mark/01-primary-mark.jpg",
              "ALN primary mark",
              {
                span: "full",
                ratio: "16/9",
                fit: "contain",
                caption: "Primary mark",
              },
            ), // PDF p.68
          ],
        },
        {
          id: "logo",
          label: "Logo",
          body: ["Colour, reversed, protected, legible."],
          images: [
            alnBrand("brand/logo/01-colour.jpg", "ALN logo in colour", {
              span: "half",
              fit: "contain",
              caption: "Colour",
            }), // PDF p.6
            alnBrand(
              "brand/logo/02-reversed.jpg",
              "ALN logo reversed on grey",
              {
                span: "half",
                fit: "cover",
                caption: "Reversed",
              },
            ), // PDF p.7
            alnBrand(
              "brand/logo/03-exclusion-zone.jpg",
              "ALN logo exclusion zone",
              {
                span: "half",
                fit: "contain",
                caption: "Exclusion zone",
              },
            ), // PDF p.8
            alnBrand(
              "brand/logo/04-minimum-size.jpg",
              "ALN logo minimum size, 24 px or 8.5 mm",
              {
                span: "half",
                fit: "contain",
                caption: "Minimum size · 24 px / 8.5 mm",
              },
            ), // PDF p.9
            alnBrand("brand/logo/05-misuse.jpg", "ALN logo misuse examples", {
              span: "full",
              fit: "contain",
              caption: "What not to do",
            }), // PDF p.10
          ],
        },
        {
          id: "hierarchy",
          label: "Hierarchy",
          body: ["Three levels, one identity."],
          points: [
            "Level 1. ALN alone.",
            "Level 2. ALN with the country.",
            "Level 3. ALN, country and firm name.",
          ],
          images: [
            alnBrand(
              "brand/hierarchy/01-levels.jpg",
              "ALN identity hierarchy",
              {
                span: "full",
                fit: "contain",
                caption: "Three levels",
              },
            ), // PDF p.16
            alnBrand(
              "brand/hierarchy/02-level-2.jpg",
              "Level 2: ALN with the country",
              {
                span: "half",
                fit: "contain",
                caption: "Level 2 · Country",
              },
            ), // PDF p.14
            alnBrand(
              "brand/hierarchy/03-level-3.jpg",
              "Level 3: ALN, country and firm name",
              {
                span: "half",
                fit: "contain",
                caption: "Level 3 · Firm",
              },
            ), // PDF p.15
          ],
        },
        {
          id: "colour",
          label: "Colour",
          body: ["Crimson and grey, kept simple."],
          // ✎ Hex and Pantone values are from the guidelines. The bar below
          //   is sized by `share` (names must match the swatches); the shares
          //   are proposals.
          swatches: [
            {
              name: "Crimson",
              hex: "#9D2235",
              role: "Primary · Pantone 201 CP",
              usage: "The map, the lines, the dot.",
            },
            {
              name: "Cool Grey 11",
              hex: "#53565A",
              role: "Primary · Pantone Cool Grey 11 CP",
              usage: "The wordmark and text.",
            },
            {
              name: "Cool Grey 9",
              hex: "#75787B",
              role: "Secondary · Pantone Cool Grey 9",
              usage: "Supporting type and rules.",
            },
            {
              name: "Grey 413",
              hex: "#BABBB1",
              role: "Secondary · Pantone 413",
              usage: "Panels and soft grounds.",
            },
          ],
          colourUsage: [
            { swatch: "Cool Grey 11", share: 38 },
            { swatch: "Crimson", share: 30 },
            { swatch: "Cool Grey 9", share: 20 },
            { swatch: "Grey 413", share: 12 },
          ],
          colourPairings: [
            {
              foreground: "Cool Grey 11",
              background: "Grey 413",
              note: "Text on panels.",
            },
            {
              foreground: "Crimson",
              background: "Grey 413",
              note: "Accents on grey.",
            },
            {
              foreground: "Grey 413",
              background: "Cool Grey 11",
              note: "Reversed text.",
            },
            {
              foreground: "Grey 413",
              background: "Crimson",
              note: "Text on red.",
            },
            {
              foreground: "Crimson",
              background: "Cool Grey 11",
              note: "Avoid for text.",
            },
          ],
        },
        {
          id: "communications-palette",
          label: "Communications palette",
          body: [
            "Confident, not trendy. Each practice area takes its own colour.",
          ],
          // ✎ The nine hex values and Pantone references are from the
          //   guidelines. The guidelines list Teal's RGB as 60 / 115 / 119,
          //   which does not match their own HTML value #007377: check
          //   which one you want. Names for Olive, Forest, Rosewood, Umber
          //   and Sand are proposals.
          swatches: [
            {
              name: "Aubergine",
              hex: "#3C1053",
              role: "Practice area · Pantone 2627 C",
              usage: "Banking, Finance & Insolvency.",
            },
            {
              name: "Teal",
              hex: "#007377",
              role: "Practice area · Pantone 322 C",
              usage: "Commercial.",
            },
            {
              name: "Sage",
              hex: "#5D7975",
              role: "Practice area · Pantone 5487 C",
              usage: "Competition.",
            },
            {
              name: "Olive",
              hex: "#6D712E",
              role: "Communications · Pantone 5757 C",
              usage: "Extended palette.",
            },
            {
              name: "Forest",
              hex: "#3D441E",
              role: "Communications · Pantone 5747 C",
              usage: "Extended palette.",
            },
            {
              name: "Amber",
              hex: "#CD7925",
              role: "Practice area · Pantone 7565 C",
              usage: "Capital Markets.",
            },
            {
              name: "Rosewood",
              hex: "#6B4C4C",
              role: "Communications · Pantone 7616 CP",
              usage: "Extended palette.",
            },
            {
              name: "Umber",
              hex: "#7A6855",
              role: "Communications · Pantone 7531 C",
              usage: "Extended palette.",
            },
            {
              name: "Sand",
              hex: "#C5B9AC",
              role: "Communications · Pantone 7528 C",
              usage: "Extended palette.",
            },
          ],
          images: [
            alnBrand(
              "brand/communications-palette/01-practice-areas.jpg",
              "ALN practice area logos in their own colours",
              {
                span: "full",
                caption: "Practice-area colours",
              },
            ), // PDF p.21
          ],
        },
        {
          id: "typography",
          label: "Typography",
          body: ["Effra for headlines and print. Ebrima for digital."],
          // ✎ Effra and Ebrima are the guideline fonts. Effra is licensed, so
          //   Figtree loads here as a look-alike for the specimen. Self-host
          //   the real Effra files and drop the stylesheet to go live.
          typefaces: [
            {
              name: "Effra",
              role: "Corporate · all collateral",
              stack: '"Effra", "Figtree", ui-sans-serif, system-ui, sans-serif',
              stylesheet:
                "https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;700;800&display=swap",
              weights: [
                { label: "Light", value: 300 },
                { label: "Regular", value: 400 },
                { label: "Bold", value: 700 },
                { label: "Heavy", value: 800 },
              ],
              note: "Bold for headlines. Light or Regular for body.",
            },
            {
              name: "Ebrima",
              role: "Digital · Microsoft applications",
              stack:
                '"Ebrima", "Noto Sans", ui-sans-serif, system-ui, sans-serif',
              stylesheet:
                "https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;700&display=swap",
              weights: [
                { label: "Regular", value: 400 },
                { label: "Bold", value: 700 },
              ],
              note: "Close to Effra. Built into Windows.",
            },
          ],
          typeStyles: [
            {
              label: "Display",
              typeface: "Effra",
              size: 64,
              weight: 700,
              lineHeight: 1,
              tracking: -0.02,
              sample: "One region. One vision.",
              usage: "Campaign statements",
            },
            {
              label: "Heading",
              typeface: "Effra",
              size: 40,
              weight: 700,
              lineHeight: 1.1,
              tracking: -0.015,
              sample: "Advice that crosses borders.",
              usage: "Cover and section titles",
            },
            {
              label: "Subheading",
              typeface: "Effra",
              size: 24,
              weight: 400,
              lineHeight: 1.25,
              sample: "Local knowledge. Regional reach.",
              usage: "Subtitles and lead-ins",
            },
            {
              label: "Pull quote",
              typeface: "Effra",
              size: 28,
              weight: 300,
              lineHeight: 1.25,
              sample: "Deep local knowledge, across borders.",
              usage: "Quotes in reports",
            },
            {
              label: "Body",
              typeface: "Effra",
              size: 16,
              weight: 300,
              lineHeight: 1.6,
              sample:
                "Business-focused legal, advisory and transactional services.",
              usage: "Reports and brochures",
            },
            {
              label: "Digital body",
              typeface: "Ebrima",
              size: 16,
              weight: 400,
              lineHeight: 1.2,
              sample: "Set in Ebrima Regular, with tight leading.",
              usage: "Word, PowerPoint and email",
            },
            {
              label: "Label",
              typeface: "Effra",
              size: 12,
              weight: 700,
              lineHeight: 1.2,
              tracking: 0.1,
              uppercase: true,
              sample: "Kenya · Nigeria · Zambia",
              usage: "Country lines and tags",
            },
          ],
          images: [
            alnBrand(
              "brand/typography/01-effra.jpg",
              "Effra corporate typeface specimen",
              {
                span: "half",
                caption: "Effra",
              },
            ), // PDF p.11
            alnBrand(
              "brand/typography/02-ebrima.jpg",
              "Ebrima digital typeface specimen",
              {
                span: "half",
                caption: "Ebrima",
              },
            ), // PDF p.12
          ],
        },
      ],
    },

    /* ── 06 Visual System ────────────────────────────────────────── */
    {
      id: "system",
      label: "Visual System",
      heading: "One icon. Many graphics.",
      body: ["The map, enlarged into a super-graphic."],
      groups: [
        {
          id: "super-graphic",
          label: "Super-graphic",
          body: ["Two forms: the container and the line."],
          images: [
            alnBrand(
              "system/super-graphic/01-container.jpg",
              "Container super-graphic composition",
              {
                span: "half",
                caption: "Container",
              },
            ), // PDF p.41
            alnBrand(
              "system/super-graphic/02-line.jpg",
              "Line super-graphic composition",
              {
                span: "half",
                caption: "Line",
              },
            ), // PDF p.42
            alnBrand(
              "system/super-graphic/03-at-scale.jpg",
              "The line super-graphic at full scale with the ALN logo",
              {
                span: "full",
                caption: "At scale",
              },
            ), // PDF p.63
          ],
        },
        {
          id: "grid",
          label: "Grid",
          body: [
            "Eleven columns. Text at least five columns wide. Two squares hold the logo.",
          ],
          images: [
            alnBrand("system/grid/01-grid.jpg", "ALN document grid", {
              span: "full",
              caption: "Identity, headline and date on one grid",
            }), // PDF p.43
            alnBrand("system/grid/02-cover.jpg", "ALN cover composition", {
              span: "half",
              caption: "Cover",
            }), // PDF p.44
            alnBrand(
              "system/grid/03-spreads.jpg",
              "ALN brochure grid and spreads",
              {
                span: "half",
                caption: "Brochure spreads",
              },
            ), // PDF p.52
          ],
        },
      ],
    },

    /* ── 07 Applications ─────────────────────────────────────────── */
    {
      id: "applications",
      label: "Applications",
      heading: "One system. Every surface.",
      body: ["From business card to uniform."],
      groups: [
        {
          id: "stationery",
          label: "Stationery",
          body: ["Cards, letterhead, envelopes and notepads."],
          images: [
            alnBrand(
              "applications/stationery/01-business-cards.jpg",
              "ALN business cards",
              {
                span: "full",
                caption: "Business cards",
              },
            ), // PDF p.23
            alnBrand(
              "applications/stationery/02-letterhead.jpg",
              "ALN letterhead and continuation sheet",
              {
                span: "half",
                caption: "Letterhead",
              },
            ), // PDF p.24
            alnBrand(
              "applications/stationery/03-envelopes.jpg",
              "ALN envelopes",
              {
                span: "half",
                caption: "Envelopes",
              },
            ), // PDF p.27
            alnBrand(
              "applications/stationery/04-a4-notepad.jpg",
              "ALN A4 notepad",
              {
                span: "wide",
                caption: "A4 notepad",
              },
            ), // PDF p.28
            alnBrand(
              "applications/stationery/05-a6-notepad.jpg",
              "ALN A6 notepad",
              {
                span: "narrow",
                caption: "A6 notepad",
              },
            ), // PDF p.29
            alnBrand("applications/stationery/06-memo.jpg", "ALN memorandum", {
              span: "half",
              caption: "Memo",
            }), // PDF p.26
            alnBrand(
              "applications/stationery/07-email-signature.jpg",
              "ALN email signature",
              {
                span: "half",
                caption: "Email signature",
              },
            ), // PDF p.30
            alnBrand(
              "applications/stationery/08-powerpoint.jpg",
              "ALN PowerPoint template",
              {
                span: "full",
                caption: "PowerPoint",
              },
            ), // PDF p.25
          ],
        },
        {
          id: "publications",
          label: "Publications",
          body: ["Reports, guides and brochures."],
          images: [
            alnBrand(
              "applications/publications/01-external.jpg",
              "ALN external publications",
              {
                span: "full",
                caption: "External publications",
              },
            ), // PDF p.37
            alnBrand(
              "applications/publications/02-annual-report.jpg",
              "ALN annual report and marketing covers",
              {
                span: "half",
                caption: "Annual report",
              },
            ), // PDF p.46
            alnBrand(
              "applications/publications/03-reports.jpg",
              "ALN report covers",
              {
                span: "half",
                caption: "Reports",
              },
            ), // PDF p.47
            alnBrand(
              "applications/publications/04-practice-areas.jpg",
              "ALN practice area covers in practice colours",
              {
                span: "half",
                caption: "Practice areas",
              },
            ), // PDF p.49
            alnBrand(
              "applications/publications/05-investment-guides.jpg",
              "ALN investment guide covers",
              {
                span: "half",
                caption: "Investment guides",
              },
            ), // PDF p.50
            alnBrand(
              "applications/publications/06-text-styles.jpg",
              "ALN content text styles",
              {
                span: "full",
                caption: "Content text styles",
              },
            ), // PDF p.51
          ],
        },
        {
          id: "environment",
          label: "Environment",
          body: ["Signage, ID cards and uniforms."],
          images: [
            alnBrand("applications/environment/01-signage.jpg", "ALN signage", {
              span: "wide",
              caption: "Signage",
            }), // PDF p.32
            alnBrand(
              "applications/environment/02-id-card.jpg",
              "ALN identity card",
              {
                span: "narrow",
                caption: "ID card",
              },
            ), // PDF p.31
            alnBrand(
              "applications/environment/03-uniforms.jpg",
              "ALN uniforms across roles",
              {
                span: "full",
                caption: "Uniforms",
              },
            ), // PDF p.34
            alnBrand(
              "applications/environment/04-security.jpg",
              "ALN security uniform",
              {
                span: "half",
                caption: "Security",
              },
            ), // PDF p.33
            alnBrand(
              "applications/environment/05-front-of-house.jpg",
              "ALN front-of-house uniform",
              {
                span: "half",
                caption: "Front of house",
              },
            ), // PDF p.35
          ],
        },
        {
          id: "advertising",
          label: "Advertising",
          body: ["Corporate in red and grey. Departments in their own colour."],
          images: [
            alnBrand(
              "applications/advertising/01-corporate.jpg",
              "ALN corporate-level advertising",
              {
                span: "full",
                caption: "Corporate level",
              },
            ), // PDF p.57
            alnBrand(
              "applications/advertising/02-department-print.jpg",
              "ALN department advertising in print",
              {
                span: "half",
                caption: "Department level · print",
              },
            ), // PDF p.55
            alnBrand(
              "applications/advertising/03-department-posters.jpg",
              "ALN department posters in practice colours",
              {
                span: "half",
                caption: "Department level · posters",
              },
            ), // PDF p.58
            alnBrand(
              "applications/advertising/04-options.jpg",
              "Three ways to build a department advert",
              {
                span: "full",
                caption: "Three ways to build an advert",
              },
            ), // PDF p.59
            alnBrand(
              "applications/advertising/05-container.jpg",
              "Department advert with the container super-graphic",
              {
                span: "half",
                caption: "Container",
              },
            ), // PDF p.60
            alnBrand(
              "applications/advertising/06-map.jpg",
              "Department advert with the map super-graphic",
              {
                span: "half",
                caption: "Map",
              },
            ), // PDF p.61
          ],
        },
      ],
    },

    /* ── 08 Digital ──────────────────────────────────────────────── */
    {
      id: "digital",
      label: "Digital",
      heading: "The brand, in motion.",
      body: ["Social headers, emailers and an animated logo."],
      groups: [
        {
          id: "social",
          label: "Social",
          body: ["One header image across every platform."],
          images: [
            alnBrand(
              "digital/social/01-cover-images.jpg",
              "ALN social media cover images",
              {
                span: "full",
                caption: "Social cover images",
              },
            ), // PDF p.64
          ],
        },
        {
          id: "emailer",
          label: "Emailer",
          body: ["Each department newsletter takes its own colour."],
          images: [
            alnBrand("digital/emailer/01-emailer.jpg", "ALN digital emailer", {
              span: "full",
              caption: "Digital emailer",
            }), // PDF p.65
          ],
        },
        {
          id: "animated-logo",
          label: "Animated logo",
          body: ["Built to loop on social and in presentations."],
          points: [
            "Dot. A simple dot with a ripple.",
            "Map. The dot shrinks and the map grows along its lines.",
            "Name. The map resolves and ALN swipes in.",
          ],
          images: [
            alnBrand(
              "digital/animated-logo/01-storyboard.jpg",
              "ALN animated logo storyboard in ten frames",
              {
                span: "full",
                caption: "Ten frames",
              },
            ), // PDF p.66
          ],
        },
        {
          id: "transitions",
          label: "Transitions",
          body: ["Blended shapes, using the same logic as print."],
          images: [
            alnBrand(
              "digital/transitions/01-transitions.jpg",
              "ALN digital transitions using the super-graphic",
              {
                span: "full",
                caption: "Super-graphic transitions",
              },
            ), // PDF p.67
          ],
        },
      ],
    },
  ],

  links: [],
};
/* ALNBRAND:END */

export const projects: Project[] = [
  flipflopiProject,
  withoutHidden(gruthProject),
  // kovaLogisticsProject,
  siatProject,
  africaReProject,
  alnBrandProject,
  // earscProject,
];
