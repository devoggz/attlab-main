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
  production: string[];
  specifications: Spec[];
  /** Legacy text plates. Use `galleries` for real imagery. */
  gallery: Plate[];
  featured: boolean;
  /** Hero image on the project page and tile image on the home / work grids. */
  cover?: ProjectImage;
  galleries?: ProjectGalleries;
  links?: ProjectLink[];
};
