import type { ArtTone } from "@/components/visuals/AttArtwork";
import type { WHAT_ARE_WE_MAKING_OPTIONS } from "@/types/quote-request";

export type ShopProductImage = {
  /** Public path, e.g. "/images/shop/custom-apparel/cover.jpg" */
  src: string;
  alt: string;
  /** CSS object-position, e.g. "50% 30%" — which part survives the crop. */
  position?: string;
};

/* ------------------------------------------------------------------ *
 * Product detail model (optional — products without `detail` keep the
 * original simple product page).
 * ------------------------------------------------------------------ */

/** How an item is offered to the customer. */
export type ShopItemKind = "included" | "extra" | "customisation" | "quote";

export type ShopBreakdownItem = { label: string; note?: string };

/** One block of the "what you receive" breakdown. */
export type ShopBreakdownGroup = {
  id: string;
  kind: ShopItemKind;
  label: string;
  intro?: string;
  items: ShopBreakdownItem[];
};

export type ShopOption = { id: string; label: string; note?: string };

/** Show a field only when another (earlier) field holds one of these values. */
export type ShopCondition = { fieldId: string; oneOf: string[] };

type ShopFieldBase = {
  /** Unique within the product. */
  id: string;
  label: string;
  helper?: string;
  required?: boolean;
  /** Visible when ANY condition is met. Omit to always show. */
  showWhen?: ShopCondition[];
};

export type ShopSingleField = ShopFieldBase & {
  type: "single";
  options: ShopOption[];
};

export type ShopMultiField = ShopFieldBase & {
  type: "multi";
  options: ShopOption[];
  /** Used when `required` — defaults to 1. */
  minSelected?: number;
};

export type ShopQuantityField = ShopFieldBase & {
  type: "quantity";
  min: number;
  max?: number;
  unit?: string;
};

/** A quantity per option (e.g. 500 business cards, 250 letterheads). */
export type ShopCountsField = ShopFieldBase & {
  type: "counts";
  options: ShopOption[];
  /** Id of a quantity field whose value the counts must add up to. */
  totalMustEqual?: string;
};

export type ShopTextField = ShopFieldBase & {
  type: "text";
  multiline?: boolean;
  maxLength: number;
  placeholder?: string;
};

export type ShopConfiguratorField =
  | ShopSingleField
  | ShopMultiField
  | ShopQuantityField
  | ShopCountsField
  | ShopTextField;

/** One photograph in a collection (Kenya Landscape Prints). */
export type ShopPhotograph = {
  /** Unique catalogue identifier. */
  id: string;
  title: string;
  location: string;
  description: string;
  image?: ShopProductImage;
  /** Surface colour used while `image` is missing. */
  tone: ArtTone;
  /** Formats the photograph is available in. */
  formats: string[];
  licensing: string;
  /** True while the entry is a stand-in awaiting real content. */
  placeholder?: boolean;
};

export type ShopCollection = {
  /** The configurator field that selects a photograph. */
  fieldId: string;
  themes: string[];
  photographs: ShopPhotograph[];
};

export type ShopProductDetail = {
  /** Hero positioning statement. */
  headline: string;
  /** Primary CTA label in the hero. */
  cta: string;
  /** Pricing is enquiry-based until verified prices exist. */
  pricingMode: "enquiry";
  breakdown: ShopBreakdownGroup[];
  fields: ShopConfiguratorField[];
  /** Preselected "What are we making?" option on the quote request. */
  enquiryMaking: (typeof WHAT_ARE_WE_MAKING_OPTIONS)[number];
  /** Shown beside the breakdown and the enquiry — for third-party supply. */
  supplierNotice?: string;
  collection?: ShopCollection;
  /** Supporting images shown under the hero cover. */
  gallery?: ShopProductImage[];
  seo?: { title?: string; description?: string };
};

/** How a kit item is offered: in the standard kit, as an add-on, or by quote. */
export type ShopKitItemStatus = "included" | "optional" | "quoted";

/**
 * One piece of a kit, shown on the product page with its own mockup.
 * Mockups live in /public/images/shop/<slug>/kit/NN-<id>.jpg (1200 × 900).
 */
export type ShopKitItem = {
  /** Unique within the product — also the file name stem. */
  id: string;
  name: string;
  /** One or two sentences: what the piece is and why it is in the set. */
  description: string;
  status: ShopKitItemStatus;
  image: ShopProductImage;
};

export type ShopProduct = {
  /** Stable identifier — never reused, even if the slug changes. */
  id: string;
  /** URL segment for /shop/[slug]. Unique across all products. */
  slug: string;
  name: string;
  /** One line for the Shop grid and page metadata. */
  shortDescription: string;
  /** Full description for the product page. */
  description: string;
  /** Short label shown on the card and product page. */
  category: string;
  /** What the collection can include. */
  features: string[];
  /** Pricing is enquiry-based until real prices are confirmed. */
  priceLabel: string;
  /**
   * Product photography. Leave out until real images are added — the card
   * then shows a flat tone (same placeholder the work grid uses).
   */
  image?: ShopProductImage;
  /** Placeholder surface colour used while `image` is missing. */
  tone: ArtTone;
  /** The pieces that make up the kit, each with its own mockup. */
  kit?: ShopKitItem[];
  /**
   * Removed from the Shop for now. The content stays in the catalogue so it
   * can be switched back on by deleting this flag.
   */
  hidden?: boolean;
  /** Editorial content + configurator. Absent on legacy products. */
  detail?: ShopProductDetail;
};

/** A product that has the editorial page + configurator. */
export type ConfigurableShopProduct = ShopProduct & {
  detail: ShopProductDetail;
};
