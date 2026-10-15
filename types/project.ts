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

export type ProjectLink = { label: string; href: string };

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
