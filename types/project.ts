export type Spec = { label: string; value: string };

/** Legacy text-only "plate" — still rendered for projects without real images. */
export type Plate = { caption: string; spec: string };

export type ProjectCategory =
  | "Branding"
  | "Digital"
  | "Print"
  | "Photography"
  | "Film"
  | "Impact"
  | "Campaign";

/** Image shapes available to a gallery tile. */
export type PlateRatio =
  | "21/9"
  | "16/9"
  | "3/2"
  | "4/3"
  | "1/1"
  | "4/5"
  | "3/4"
  | "9/16";

/** How wide a tile is on desktop (12-column grid): 12 · 8 · 6 · 4 columns. */
export type PlateSpan = "full" | "wide" | "half" | "narrow";

export type ProjectImage = {
  /** Public path, e.g. "/images/work/gruth-verification-platform/brand/01-logo.jpg" */
  src: string;
  alt: string;
  caption?: string;
  /** Desktop width. Leave out to let the gallery lay itself out. */
  span?: PlateSpan;
  /** Frame shape. Leave out to use the default for the span. */
  ratio?: PlateRatio;
  /** "cover" fills the frame (default). "contain" never crops — use for logos. */
  fit?: "cover" | "contain";
  /** CSS object-position, e.g. "50% 30%" — which part survives the crop. */
  position?: string;
};

/** One brand colour. Rendered as a tile in the colour bento grid. */
export type ColourSwatch = {
  /** e.g. "Deep Teal" */
  name: string;
  /** e.g. "#084F57" — the single source of truth for the tile. */
  hex: string;
  /** Short role label, e.g. "Primary · brand ground". */
  role?: string;
  /** One line on what this colour does. Shown on its tile. */
  usage?: string;
};

/** How much of the brand a colour carries. Refers to a swatch by name. */
export type ColourUsage = {
  /** Swatch name, e.g. "Forest". */
  swatch: string;
  /** Relative weight; the bar normalises, so it need not add up to 100. */
  share: number;
};

/** A foreground / background pairing. Ratio and grade are computed. */
export type ColourPairing = {
  foreground: string;
  background: string;
  note?: string;
};

/** One typeface in the type system. Drawn as a live specimen card. */
export type Typeface = {
  /** e.g. "Satoshi" */
  name: string;
  /** e.g. "Primary · all communications" */
  role: string;
  /** CSS font-family stack, with fallbacks. */
  stack: string;
  /** Optional stylesheet URL that loads the font (Google Fonts, Fontshare). */
  stylesheet?: string;
  /** Weights offered by the specimen's switcher. */
  weights: { label: string; value: number }[];
  note?: string;
};

/** One step of the type scale. Rendered live, in the real font. */
export type TypeStyle = {
  /** e.g. "Display" */
  label: string;
  /** Name of one of the block's typefaces. */
  typeface: string;
  /** px at desktop; large sizes scale down on small screens. */
  size: number;
  weight: number;
  /** Unitless, e.g. 1.1 */
  lineHeight: number;
  /** em, e.g. -0.02 */
  tracking?: number;
  uppercase?: boolean;
  sample?: string;
  usage?: string;
};

export type ProjectVideo = {
  title: string;
  /** Poster frame, e.g. "/images/work/<slug>/film/01-poster.jpg" */
  poster: string;
  /** Self-hosted file, e.g. "/videos/work/<slug>/01-film.mp4" */
  src?: string;
  /** Or a Vimeo / YouTube embed URL (player.vimeo.com/video/ID, youtube-nocookie.com/embed/ID) */
  embedUrl?: string;
  /**
   * Any YouTube link — youtu.be/…, youtube.com/watch?v=…, /shorts/…. It is
   * embedded and plays on the page (the poster is not used when this is set).
   */
  youtubeUrl?: string;
  /** Shown on the poster, e.g. "02:14" */
  duration?: string;
  caption?: string;
  span?: PlateSpan;
  ratio?: PlateRatio;
  position?: string;
};

/** One gallery per discipline. Only galleries with entries are shown. */
export type ProjectGalleries = {
  brand?: ProjectImage[];
  report?: ProjectImage[]; // ← new
  wireframes?: ProjectImage[];
  ui?: ProjectImage[];
  web?: ProjectImage[];
  photography?: ProjectImage[];
  film?: ProjectVideo[];
};

export type GalleryId = keyof ProjectGalleries;

export type ProjectLink = {
  label: string;
  href: string;
  /** "gruth" draws the link as GRUTH's branded live-site button. */
  tone?: "gruth";
};

/* ── Immersive exhibition blocks (Africa Re-examined) ─────────────────── */

/** A dated beat in a bio. Drawn as a typographic timeline. */
export type ProjectMilestone = { year: string; text: string };

/**
 * The maker behind the work — a photographer, a cartoonist, a director.
 * Drawn as a spread: giant name, sticky portrait with a line set over it,
 * a large lead, the story, then a timeline.
 */
export type ProjectBio = {
  /** Anchor-safe id, unique within the project. */
  id: string;
  /** Small tag above the name, e.g. "The Lens". */
  tag: string;
  /** e.g. "Photojournalist". */
  role: string;
  /** Full name, shown small under the giant word. */
  name: string;
  /** The giant word, e.g. "Mo Amin". */
  display: string;
  portrait?: ProjectImage;
  /** A short line set over the bottom of the portrait. */
  pull?: string;
  /** The opening sentence(s), set large. */
  lead: string;
  body?: string[];
  milestones?: ProjectMilestone[];
};

/**
 * One exhibition panel: a two-tone headline, a short story, and its pictures —
 * a main one with a line of type over it, a second pinned beside it, and any
 * number of extras set as a wall underneath.
 */
export type ProjectPanel = {
  /** Display number, e.g. "03". */
  number: string;
  /** One word, e.g. "Leadership". */
  kicker?: string;
  /** First line of the headline (black). */
  title: string;
  /** Second line of the headline (accent, italic). */
  subtitle?: string;
  /** A line set over the main picture. */
  pull?: string;
  /** First paragraph is the lead (drop cap); the rest follow. */
  body: string[];
  image?: ProjectImage;
  /** A smaller second picture that overlaps the main one. */
  pairedImage?: ProjectImage;
  /**
   * Further pictures from the same wall — the third, fourth, fifth… Set as a
   * "wall" under the first two, in this order. Use each image's `span` to
   * place it on the 12-column row: "full" (12) · "wide" (8) · "half" (6) ·
   * "narrow" (4). Two "half" or a "wide" + "narrow" share a row.
   */
  extraImages?: ProjectImage[];
  /** Which side the pictures sit on. Defaults to alternating. */
  align?: "left" | "right";
};

/** A chapter's opening: one giant word, then a statement. */
export type ProjectOpener = {
  /** The giant word, e.g. "Power". */
  display: string;
  /** Small label above it. */
  kicker?: string;
  heading?: string;
  body?: string[];
};

/* ── Discovery board (research, insights, categories) ─────────────────── */

/** Line icons available to the Discovery board (drawn with lucide-react). */
export type DiscoveryIcon =
  | "eye"
  | "pin"
  | "shield"
  | "users"
  | "handshake"
  | "hardhat"
  | "store"
  | "building"
  | "land"
  | "trend"
  | "coins"
  | "camera"
  | "calendar"
  | "bell"
  | "file"
  | "message";

/** A headline number that counts up, e.g. 12 · Research sessions. */
export type DiscoveryStat = {
  value: number;
  label: string;
  /** Small line beside the number, e.g. "interviews + workshops". */
  note?: string;
  /** Finer print under it, e.g. the place names. */
  detail?: string;
};

/** One research insight: a title, the finding, and the voice behind it. */
export type DiscoveryInsight = {
  title: string;
  text: string;
  icon?: DiscoveryIcon;
  /** A line from an interview, set with its source. */
  quote?: string;
  /** e.g. "— Diaspora client, UK". */
  source?: string;
  /** A number that counts up on the card, e.g. 48 · hrs · Ideal turnaround. */
  figure?: { value: number; unit?: string; label: string };
};

/** One client concern. `value` is a percentage (0–100). */
export type DiscoveryConcern = { label: string; value: number };

/** One research method. `note` is the small line under it. */
export type DiscoverySource = {
  label: string;
  note?: string;
  icon?: DiscoveryIcon;
};

/**
 * One verification category. Use `tags` instead of `text` for a long list.
 * If the photograph is missing, the card falls back to a brand-green tile.
 */
export type DiscoveryCategory = {
  title: string;
  text?: string;
  tags?: string[];
  optional?: boolean;
  icon?: DiscoveryIcon;
  image?: ProjectImage;
};

/**
 * The Discovery chapter, drawn from data: the research in numbers, the big
 * picture, insights, concerns (ring + bars), a map of where we listened and
 * the verification categories. Every part is optional.
 */
export type ProjectDiscovery = {
  /** Opening paragraph. The first sentence is full strength. */
  intro?: string;
  /** The field photograph, with lines set over it. */
  hero?: { image: ProjectImage; overlay?: string[] };
  /** Headline numbers beside the photograph. */
  stats?: DiscoveryStat[];
  bigPicture?: {
    kicker?: string;
    /** First line. */
    lead: string;
    /** Second line, in the accent colour. */
    emphasis: string;
    note?: string;
  };
  insights?: DiscoveryInsight[];
  concerns?: DiscoveryConcern[];
  /** Place names. Known places are pinned on the map of Kenya. */
  locations?: string[];
  sources?: DiscoverySource[];
  categories?: { heading?: string; body?: string; items: DiscoveryCategory[] };
  closing?: { title: string; line: string };
};

/* ── Strategy & Character boards (GRUTH) ──────────────────────────────────
   The Strategy and Character chapters, drawn as live UI instead of exported
   images. Each board is one `kind`; a chapter or group sets `strategy` or
   `character` and the matching component draws it.                       */

export type StrategyBoard =
  /** Old way of knowing struck through, new one arriving beside it. */
  | {
      kind: "shift";
      /** Column headings, e.g. "Assumption" → "Evidence". */
      from: string;
      to: string;
      pairs: { from: string; to: string }[];
    }
  /** Stacked layers with evidence travelling up; optional brand reveal tile. */
  | {
      kind: "layers";
      /** Top to bottom. Mark the middle one `accent`. */
      layers: {
        label: string;
        note: string;
        accent?: boolean;
        chips?: { label: string; icon?: DiscoveryIcon }[];
      }[];
      /** Label on the connectors, e.g. "Evidence". */
      flow?: string;
      reveal?: { title: string; line?: string };
    }
  /** A typographic statement, then Kenya with its observation points. */
  | {
      kind: "purpose";
      statement: { lead: string; emphasis: string; coordinates?: string };
      map: {
        label: string;
        /** Place names known to the Discovery map. */
        places: string[];
        report: string;
        meta?: string;
      };
    }
  /** Numbered steps joined by a line. */
  | {
      kind: "steps";
      steps: { title: string; text: string; icon?: DiscoveryIcon }[];
    }
  /** Client · GRUTH layer · reality, with evidence running back. */
  | {
      kind: "bridge";
      from: { label: string; note?: string };
      layer: { label: string; note?: string; items: string[] };
      to: { label: string; note?: string };
    }
  /** Cards for the people GRUTH serves. */
  | {
      kind: "personas";
      items: {
        title: string;
        text: string;
        icon?: DiscoveryIcon;
        /** Photograph across the top of the card. Falls back to a brand tile. */
        image?: ProjectImage;
      }[];
    };

export type CharacterBoard =
  /** The promise, set large over rings spreading from the Datum. */
  | {
      kind: "promise";
      line: string;
      /** Last words, in the accent colour. */
      emphasis: string;
      footer?: { title: string; line: string };
    }
  /** Four principles with big numbers. `strike` shows what is set aside. */
  | {
      kind: "principles";
      items: {
        lead: string;
        /** Small word between, e.g. "over", "+", "in". */
        join?: string;
        tail?: string;
        strike?: boolean;
        text: string;
        icon?: DiscoveryIcon;
      }[];
    }
  /** Each trait on a line between what it is not and what it is. */
  | {
      kind: "spectrum";
      label?: string;
      /** `value` 0–100: how far toward the trait the point sits. */
      traits: { trait: string; not: string; value: number }[];
    }
  /** Not / Say pairs, the campaign line and three applications. */
  | {
      kind: "voice";
      pairs: { not: string; say: string }[];
      campaign?: string;
      applications?: { website: string; social: string; report: string };
    };

/* ── Report board (GRUTH) ─────────────────────────────────────────────────
   One verification report, drawn as the page the client actually receives,
   with a rail that explains how to read it, then what happens after it
   arrives. Illustrative data; every part is editable here.               */

export type ReportSectionId =
  | "scope"
  | "evidence"
  | "findings"
  | "ratings"
  | "limits";

export type ReportBoard = {
  /** Small tag above the report, e.g. "Sample report". */
  tag?: string;
  /** e.g. "GR-0482". */
  reference: string;
  /** Four label / value pairs under the masthead. */
  meta: { label: string; value: string }[];
  /** The formal summary. */
  summary: string;
  /** What was checked: short chips. */
  scope: string[];
  /** Three photographs, each with the location and time it was taken. */
  evidence: {
    image: ProjectImage;
    caption: string;
    gps: string;
    time: string;
  }[];
  /** Under the photographs, e.g. "12 photos · 2 videos in the dashboard". */
  evidenceNote?: string;
  /** Direct observation is kept apart from interpretation. */
  findings: { kind: "observed" | "interpreted"; text: string }[];
  /** `value` 0–5. */
  ratings: { label: string; value: number }[];
  recommendations: string[];
  limits: string;
  /** The rail beside the report: one note per section, in this order. */
  notes: { section: ReportSectionId; title: string; text: string }[];
  /** The four journey stages shown above the report; the last is "here". */
  journey: string[];
  /** What happens once the report is delivered. */
  arrival: { title: string; text: string; icon?: DiscoveryIcon }[];
};

/**
 * A project's story, written as chapters. Each chapter becomes an entry in
 * the case-study sidebar; chapters with `groups` expand to show those groups
 * as sub-items, so people can jump straight to e.g. "Typography".
 *
 * Every field is optional — a block renders only what it is given, in this
 * order: heading · body · quote · metrics · facts · insights · points · tools ·
 * images / videos · link.
 */
export type ProjectBlock = {
  /**
   * "split" sets the heading + body on the left and `facts` stacked on the
   * right (two columns from tablet up, one column on phones).
   */
  layout?: "split";
  heading?: string;
  /** One string per paragraph. */
  body?: string[];
  /** A single pull quote. */
  quote?: string;
  /** Brand colours — drawn as a bento grid of live swatches (3–8 work best). */
  swatches?: ColourSwatch[];
  /** Proportion bar under the palette (needs `swatches`). */
  colourUsage?: ColourUsage[];
  /** Contrast pairing tiles under the palette (needs `swatches`). */
  colourPairings?: ColourPairing[];
  /** Typefaces, drawn as live specimen cards. */
  typefaces?: Typeface[];
  /** The type scale (needs `typefaces`). */
  typeStyles?: TypeStyle[];
  /** Large numbers with a label, e.g. 47 / 47 · Kenyan counties. */
  metrics?: Spec[];
  /** Small label / value rows. */
  facts?: Spec[];
  /** Numbered insight cards. */
  insights?: string[];
  /** Numbered list — steps in a flow, or decisions. */
  points?: string[];
  /** Tools grouped by what they do. */
  tools?: { label: string; items: string[] }[];
  images?: ProjectImage[];
  videos?: ProjectVideo[];
  /** Chapter opener — a giant word that inks in on scroll, then a statement. */
  opener?: ProjectOpener;
  /** Lay `facts` out as one horizontal row between two rules (scrolls if long). */
  factsRow?: boolean;
  /** Bio spreads (photographer, cartoonist, …). */
  bios?: ProjectBio[];
  /** Exhibition panels — headline, story and pictures with type over them. */
  panels?: ProjectPanel[];
  /** A slow scrolling band of large words. */
  marquee?: string[];
  /** Discovery board — insights, concerns, research footprint and categories. */
  discovery?: ProjectDiscovery;
  /** Strategy diagrams, drawn as live UI instead of images. */
  strategy?: StrategyBoard;
  /** Character boards (promise, values, personality, voice), drawn as live UI. */
  character?: CharacterBoard;
  /** GRUTH request flow, drawn as live product UI instead of an image. */
  flow?: "request";
  /** GRUTH verification report, drawn as the real page plus a reading rail. */
  report?: ReportBoard;
  /** A call-to-action link, e.g. the live site. Hidden until it has an href. */
  link?: ProjectLink;
};

/** A sub-section of a chapter — shown as a sidebar sub-item. */
export type ProjectGroup = ProjectBlock & {
  /** Anchor, unique within its chapter, e.g. "primary-mark". */
  id: string;
  /** Sidebar sub-item and block title, e.g. "Primary mark". */
  label: string;
};

export type ProjectChapter = ProjectBlock & {
  /** Anchor, unique within the project, e.g. "brand". */
  id: string;
  /** Sidebar title, e.g. "Brand Identity". */
  label: string;
  groups?: ProjectGroup[];
};

export type Project = {
  id: string;
  slug: string;
  projectNumber: string;
  client: string;
  year: number;
  category: ProjectCategory;
  title: string;
  brief: string;
  /** About the company / client. Falls back to `brief` until filled in. */
  about?: string;
  approach: string;
  /** The design challenge. Section is hidden until this is set. */
  problem?: string;
  /** The solution presented. Falls back to `approach` until filled in. */
  solution?: string;
  /** Line under the title, e.g. ["Identity", "Product Design", "2026"]. Falls back to client · category · year. */
  meta?: string[];
  production: string[];
  specifications: Spec[];
  /** Legacy text plates. Use `galleries` for real imagery. */
  gallery: Plate[];
  featured: boolean;
  /** Hero image on the project page and tile image on the home / work grids. */
  cover?: ProjectImage;
  galleries?: ProjectGalleries;
  /** Chapter-based case study with a sidebar. Takes over from problem / solution / galleries when set. */
  chapters?: ProjectChapter[];
  links?: ProjectLink[];
};
