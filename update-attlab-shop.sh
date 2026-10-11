#!/usr/bin/env bash
#
# update-attlab-shop.sh
#
# Upgrades the ATTLAB Shop product pages (/shop/[slug]) to an editorial
# layout with a per-product configurator and an enquiry hand-off to the
# existing /request-a-quote flow.
#
# Run from the project root (the folder containing package.json):
#
#   bash update-attlab-shop.sh             # apply
#   bash update-attlab-shop.sh --dry-run   # show what would change, write nothing
#   bash update-attlab-shop.sh --force     # also overwrite files edited since a previous run
#
# Safety:
#   * Every check runs BEFORE any file is written. If the project does not
#     look like the one this script was written for, it stops untouched.
#   * Existing files are copied to .attlab-backup/shop-<timestamp>/ first,
#     keeping their relative paths.
#   * Re-running is safe: identical files are skipped, and files you have
#     edited since the last run are left alone unless you pass --force.
#   * Nothing is installed, built, committed or deployed.
#
set -euo pipefail

DRY_RUN=0
FORCE=0
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    --force)   FORCE=1 ;;
    -h|--help) sed -n '2,24p' "$0"; exit 0 ;;
    *) echo "Unknown option: $arg" >&2; exit 2 ;;
  esac
done

ROOT="$(pwd)"
STAMP="$(date +%Y%m%d-%H%M%S)"
BACKUP_DIR="$ROOT/.attlab-backup/shop-$STAMP"
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

say()  { printf '%s\n' "$*"; }
fail() { printf '\nERROR: %s\nNo files were changed.\n' "$*" >&2; exit 1; }

# stage <relative-path>  — reads the new file content from stdin into a temp dir.
stage() {
  mkdir -p "$STAGE/$(dirname "$1")"
  cat > "$STAGE/$1"
}

# ---------------------------------------------------------------------------
# New and updated file contents (staged in a temp dir; nothing written yet)
# ---------------------------------------------------------------------------

stage 'types/shop.ts' <<'__ATTLAB_EOF__'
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
  /** Editorial content + configurator. Absent on legacy products. */
  detail?: ShopProductDetail;
};

/** A product that has the editorial page + configurator. */
export type ConfigurableShopProduct = ShopProduct & {
  detail: ShopProductDetail;
};
__ATTLAB_EOF__

stage 'lib/content/shop-products.ts' <<'__ATTLAB_EOF__'
/**
 * Shop catalogue — the single source of truth for /shop and /shop/[slug].
 * Edit copy, features and images here; no page component needs to change.
 *
 * Products with a `detail` get the editorial page and configurator. Their
 * content and configurator schema live in ./shop-product-details.ts and are
 * merged in below, keyed by slug. Products without one (custom-apparel and
 * event-conference-kits) keep the original simple product page.
 *
 * Not related to the staff pricing `Product` in types/admin.ts / seed.ts —
 * that one holds internal unit costs; this one is the public catalogue.
 *
 * Images (temporary placeholders): each product points at
 * /public/images/shop/<slug>/cover.jpg, currently a flat illustration.
 * To use real photography, overwrite that file (keep the name, 4:3 landscape,
 * about 1600 × 1200) and update the alt text below. No code changes needed.
 * Products without an `image` show a flat tone until one is added.
 *
 * Prices: none are confirmed, so every product is enquiry-based.
 */
import type { ShopProduct, ShopProductImage } from "@/types/shop";
import { shopProductDetails } from "@/lib/content/shop-product-details";

const REQUEST_A_QUOTE = "Request a quote";

const shopImage = (slug: string, alt: string): ShopProductImage => ({
  src: `/images/shop/${slug}/cover.jpg`,
  alt,
});

const baseProducts: ShopProduct[] = [
  {
    id: "shop-001",
    slug: "corporate-gift-sets",
    name: "Corporate Gift Sets",
    shortDescription:
      "Considered gifting for clients and leadership, boxed in packaging made for your brand.",
    description:
      "Curated gift sets designed for client appreciation, executive gifting, employee recognition and meaningful corporate occasions. Each set brings together considered products, cohesive branding and presentation worthy of the occasion.",
    category: "Gifting",
    features: [
      "Premium notebook",
      "Metal pen",
      "Drinkware",
      "Desk accessories",
      "Personalised packaging",
    ],
    priceLabel: REQUEST_A_QUOTE,
    image: shopImage(
      "corporate-gift-sets",
      "Gift box holding a black notebook, mug, pen and card",
    ),
    tone: "black",
  },
  {
    id: "shop-002",
    slug: "custom-apparel",
    name: "Studio Apparel",
    shortDescription:
      "Heavyweight tees, embroidered polos and hoodies, finished with your mark.",
    description:
      "Branded apparel made to be worn long after the event. Heavyweight cotton T-shirts, embroidered polos and hoodies, with team pieces customised to your identity.",
    category: "Apparel",
    features: [
      "Heavyweight cotton T-shirts",
      "Embroidered polos",
      "Hoodies",
      "Customised team pieces",
    ],
    priceLabel: REQUEST_A_QUOTE,
    image: shopImage(
      "custom-apparel",
      "A white and a black branded T-shirt",
    ),
    tone: "orange",
  },
  {
    id: "shop-003",
    slug: "corporate-stationery",
    name: "Corporate Stationery",
    shortDescription:
      "Business cards, letterheads, envelopes and folders, produced as one coordinated set.",
    description:
      "A coordinated collection of printed business materials that brings consistency to everyday communication, client presentations and professional correspondence.",
    category: "Stationery",
    features: [
      "Premium business cards",
      "Letterheads",
      "Envelopes",
      "Presentation folders",
      "Branded notepads",
    ],
    priceLabel: REQUEST_A_QUOTE,
    image: shopImage(
      "corporate-stationery",
      "Letterhead, envelope and stack of business cards",
    ),
    tone: "ink",
  },
  {
    id: "shop-004",
    slug: "employee-welcome-kits",
    name: "Employee Welcome Kits",
    shortDescription:
      "A welcome that sets the tone — branded essentials, boxed for a new colleague.",
    description:
      "Thoughtfully assembled welcome kits that introduce employees to an organisation through useful branded products and considered presentation.",
    category: "Onboarding",
    features: [
      "Notebook",
      "Pen",
      "Apparel",
      "Drinkware",
      "Welcome card",
      "Custom packaging",
    ],
    priceLabel: REQUEST_A_QUOTE,
    image: shopImage(
      "employee-welcome-kits",
      "Welcome kit with notebook, folded T-shirt, mug, pen and card",
    ),
    tone: "teal",
  },
  {
    id: "shop-005",
    slug: "hospitality-print-collection",
    name: "Hospitality Kit",
    shortDescription:
      "Menus, welcome cards and room directories for hotels, restaurants, cafés and lodges.",
    description:
      "Coordinated print materials for hotels, lodges, restaurants and cafés, designed to bring consistency to guest communication and the hospitality experience.",
    category: "Hospitality",
    features: [
      "Menus",
      "Guest welcome cards",
      "Room directories",
      "Table cards",
      "Branded packaging",
    ],
    priceLabel: REQUEST_A_QUOTE,
    image: shopImage(
      "hospitality-print-collection",
      "Menu, table card and guest welcome cards",
    ),
    tone: "green",
  },
  {
    id: "shop-006",
    slug: "event-conference-kits",
    name: "The Delegate Kit",
    shortDescription:
      "Tote, programme, badge and lanyard — everything delegates carry, designed as one set.",
    description:
      "Everything delegates carry, designed as one set. Tote bags, programmes, name badges, lanyards, notebooks, pens and certificates, coordinated for conferences and events.",
    category: "Events",
    features: [
      "Tote bags",
      "Programmes",
      "Name badges",
      "Lanyards",
      "Notebooks and pens",
      "Certificates",
    ],
    priceLabel: REQUEST_A_QUOTE,
    image: shopImage(
      "event-conference-kits",
      "Tote bag, programme, certificate and name badge on a lanyard",
    ),
    tone: "blue",
  },
  {
    id: "shop-007",
    slug: "digital-business-cards",
    name: "Digital Business Cards",
    shortDescription:
      "NFC and QR digital cards that make introductions easier to share, for individuals and teams.",
    description:
      "Digital business cards that make professional introductions easier to share, maintain and scale. Combine a supported NFC-enabled physical product with a digital profile, QR code or shareable link where available.",
    category: "Digital",
    features: [
      "NFC-enabled card or accessory",
      "QR-based digital profile",
      "Team rollout",
    ],
    priceLabel: REQUEST_A_QUOTE,
    tone: "blue",
  },
  {
    id: "shop-008",
    slug: "kenya-landscape-prints",
    name: "Kenya Landscape Prints",
    shortDescription:
      "Curated Kenyan landscape photography, presented as premium panoramic prints.",
    description:
      "A curated collection of landscape photography from across Kenya, presented as premium panoramic prints for homes, offices, hospitality spaces and thoughtful gifts.",
    category: "Prints",
    features: [
      "Panoramic prints",
      "Framed or unframed",
      "Collection of Kenyan landscapes",
    ],
    priceLabel: REQUEST_A_QUOTE,
    tone: "green",
  },
];

export const shopProducts: ShopProduct[] = baseProducts.map((product) => {
  const detail = shopProductDetails[product.slug];
  return detail ? { ...product, detail } : product;
});

export function getShopProductBySlug(slug: string): ShopProduct | undefined {
  return shopProducts.find((p) => p.slug === slug);
}
__ATTLAB_EOF__

stage 'lib/content/shop-product-details.ts' <<'__ATTLAB_EOF__'
/**
 * Editorial content and configurator schema for each Shop product, keyed by
 * slug. lib/content/shop-products.ts merges these into the catalogue, so this
 * file holds content only — no layout, no prices.
 *
 * PROVISIONAL OPTIONS: sizes, finishes, branding methods, frame finishes and
 * similar choices below are working placeholders written from the brief. The
 * project holds no supplier or production data to verify them against, so
 * confirm or edit each list before relying on it. The product page tells
 * customers that options are confirmed in the quotation.
 *
 * Rules kept here: no prices, discounts, stock levels, lead times or delivery
 * guarantees, and no personal data is collected by the configurator.
 */
import type {
  ShopCollection,
  ShopConfiguratorField,
  ShopOption,
  ShopProductDetail,
} from "@/types/shop";

const opt = (id: string, label: string, note?: string): ShopOption => ({
  id,
  label,
  ...(note ? { note } : {}),
});

const DELIVERY: ShopConfiguratorField = {
  id: "delivery",
  type: "text",
  label: "Delivery requirements",
  helper:
    "Destination(s), preferred date and any access notes. Delivery terms are confirmed in your quotation.",
  multiline: true,
  maxLength: 400,
};

const NOTES: ShopConfiguratorField = {
  id: "notes",
  type: "text",
  label: "Additional instructions",
  multiline: true,
  maxLength: 600,
};

/* ---------------------------- 1 · Corporate Gift Sets ---------------------------- */

const giftSets: ShopProductDetail = {
  headline:
    "Gifts that represent your brand long after the moment has passed.",
  cta: "Configure your gift set",
  pricingMode: "enquiry",
  enquiryMaking: "Print",
  seo: {
    description:
      "Curated corporate gift sets for client appreciation, executive gifting and employee recognition — configured to your brief and quoted by ATTLAB.",
  },
  breakdown: [
    {
      id: "components",
      kind: "included",
      label: "Standard components",
      intro: "The items a gift set is built from. You choose which to include.",
      items: [
        { label: "Premium notebook" },
        { label: "Metal pen" },
        { label: "Insulated tumbler or bottle" },
        { label: "Personalised message card" },
        { label: "Gift box and branded sleeve" },
      ],
    },
    {
      id: "extras",
      kind: "extra",
      label: "Optional extras",
      intro: "Not part of a set unless you add them.",
      items: [
        { label: "Tote bag" },
        { label: "Desk accessory" },
        { label: "Additional drinkware" },
        { label: "Recipient-specific personalisation" },
      ],
    },
    {
      id: "customisation",
      kind: "customisation",
      label: "Customisation choices",
      items: [
        { label: "Essential, Executive or Signature package" },
        {
          label: "Branding method",
          note: "Not every method suits every material.",
        },
        { label: "Personal message or recipient personalisation" },
        { label: "Packaging" },
      ],
    },
    {
      id: "quote",
      kind: "quote",
      label: "By separate quotation",
      items: [
        { label: "Bespoke components or packaging not listed here" },
        { label: "Delivery to multiple recipients or destinations" },
      ],
    },
  ],
  fields: [
    {
      id: "package",
      type: "single",
      label: "Package",
      helper: "What each package contains is confirmed in your quotation.",
      required: true,
      options: [
        opt("essential", "Essential"),
        opt("executive", "Executive"),
        opt("signature", "Signature"),
      ],
    },
    {
      id: "components",
      type: "multi",
      label: "Components",
      required: true,
      options: [
        opt("notebook", "Premium notebook"),
        opt("pen", "Metal pen"),
        opt("tumbler", "Insulated tumbler or bottle"),
        opt("message-card", "Personalised message card"),
      ],
    },
    {
      id: "extras",
      type: "multi",
      label: "Optional extras",
      helper: "Extras are not included unless you select them.",
      options: [
        opt("tote", "Tote bag"),
        opt("desk", "Desk accessory"),
        opt("drinkware", "Additional drinkware"),
        opt("recipient", "Recipient-specific personalisation"),
      ],
    },
    {
      id: "quantity",
      type: "quantity",
      label: "Quantity",
      required: true,
      min: 1,
      max: 100000,
      unit: "sets",
    },
    {
      id: "branding",
      type: "multi",
      label: "Branding method",
      helper:
        "Not every method suits every material. We confirm what is possible for each item in your quotation.",
      required: true,
      options: [
        opt("print", "Printed"),
        opt("emboss", "Embossed or debossed"),
        opt("engrave", "Laser engraved"),
        opt("advise", "Advise me on suitable methods"),
      ],
    },
    {
      id: "packaging",
      type: "single",
      label: "Packaging",
      required: true,
      options: [
        opt("gift-box", "Gift box and branded sleeve", "Standard presentation"),
        opt("other", "Something different", "Describe it in the instructions"),
      ],
    },
    {
      id: "message",
      type: "text",
      label: "Message or recipient personalisation",
      helper: "Wording for the message card, or how recipients should be addressed.",
      multiline: true,
      maxLength: 500,
    },
    DELIVERY,
    NOTES,
  ],
};

/* ---------------------------- 2 · Corporate Stationery --------------------------- */

const stationery: ShopProductDetail = {
  headline:
    "Every touchpoint is an opportunity to make your brand unmistakable.",
  cta: "Build your stationery suite",
  pricingMode: "enquiry",
  enquiryMaking: "Print",
  seo: {
    description:
      "Coordinated business cards, letterheads, envelopes, folders and notepads — configured per item and quoted by ATTLAB.",
  },
  breakdown: [
    {
      id: "products",
      kind: "included",
      label: "Products",
      intro: "Choose individual products or the complete suite.",
      items: [
        { label: "Business cards" },
        { label: "Letterheads" },
        { label: "Branded envelopes" },
        { label: "Presentation folders" },
        { label: "Notepads or notebooks" },
      ],
    },
    {
      id: "extras",
      kind: "extra",
      label: "Optional extras",
      items: [{ label: "Compliment slips" }],
    },
    {
      id: "customisation",
      kind: "customisation",
      label: "Customisation choices",
      items: [
        { label: "Sizes and finishes" },
        { label: "Quantity per item" },
        { label: "Print-ready artwork, or design support" },
      ],
    },
    {
      id: "quote",
      kind: "quote",
      label: "By separate quotation",
      items: [{ label: "Design support, if you need it" }],
    },
  ],
  fields: [
    {
      id: "selection",
      type: "single",
      label: "What do you need?",
      required: true,
      options: [
        opt("suite", "Complete stationery suite"),
        opt("individual", "Individual products"),
      ],
    },
    {
      id: "items",
      type: "counts",
      label: "Quantity per item",
      helper: "Leave an item at zero to leave it out. Compliment slips are optional.",
      required: true,
      options: [
        opt("business-cards", "Business cards"),
        opt("letterheads", "Letterheads"),
        opt("envelopes", "Branded envelopes"),
        opt("folders", "Presentation folders"),
        opt("notepads", "Notepads or notebooks"),
        opt("compliment-slips", "Compliment slips", "Optional"),
      ],
    },
    {
      id: "size",
      type: "single",
      label: "Size",
      required: true,
      options: [
        opt("standard", "Standard sizes"),
        opt("custom", "Custom sizes", "Describe them in the instructions"),
      ],
    },
    {
      id: "finish",
      type: "single",
      label: "Finish",
      helper: "Availability depends on the product and is confirmed in your quotation.",
      required: true,
      options: [
        opt("uncoated", "Uncoated"),
        opt("matt", "Matt"),
        opt("gloss", "Gloss"),
        opt("advise", "Advise me"),
      ],
    },
    {
      id: "artwork",
      type: "single",
      label: "Artwork",
      required: true,
      options: [
        opt("print-ready", "I have print-ready artwork"),
        opt("design-support", "I need design support"),
      ],
    },
    {
      id: "artwork-link",
      type: "text",
      label: "Link to artwork or brand guidelines",
      helper: "A shared link is fine. Files can also be attached on the quote request.",
      maxLength: 300,
      placeholder: "https://",
    },
    DELIVERY,
    NOTES,
  ],
};

/* --------------------------- 3 · Employee Welcome Kits --------------------------- */

const welcomeKits: ShopProductDetail = {
  headline: "A better first day starts before the first meeting.",
  cta: "Build your welcome kit",
  pricingMode: "enquiry",
  enquiryMaking: "Print",
  seo: {
    description:
      "Branded employee welcome kits — configured to your team size and quoted by ATTLAB.",
  },
  breakdown: [
    {
      id: "kit",
      kind: "included",
      label: "Standard kit items",
      intro: "The base kit. For a custom kit, choose from these items.",
      items: [
        { label: "Welcome card" },
        { label: "Branded notebook and pen" },
        { label: "T-shirt or polo" },
        { label: "Reusable bottle or tumbler" },
        { label: "Custom welcome packaging" },
      ],
    },
    {
      id: "extras",
      kind: "extra",
      label: "Optional extras",
      items: [{ label: "Tote bag" }, { label: "Laptop sleeve" }],
    },
    {
      id: "customisation",
      kind: "customisation",
      label: "Customisation choices",
      items: [
        { label: "Base kit or custom kit" },
        { label: "Apparel sizes and colour preference" },
        { label: "Individual names, where available" },
        { label: "Personalisation instructions" },
      ],
    },
    {
      id: "quote",
      kind: "quote",
      label: "By separate quotation",
      items: [{ label: "Items or packaging not listed here" }],
    },
  ],
  fields: [
    {
      id: "kit",
      type: "single",
      label: "Kit",
      required: true,
      options: [
        opt(
          "base",
          "Base kit",
          "Welcome card, notebook and pen, T-shirt or polo, bottle or tumbler, welcome packaging",
        ),
        opt("custom", "Custom kit", "Choose the items yourself"),
      ],
    },
    {
      id: "recipients",
      type: "quantity",
      label: "Number of recipients",
      helper: "Names are not collected here — see the personalisation question below.",
      required: true,
      min: 1,
      max: 100000,
      unit: "recipients",
    },
    {
      id: "items",
      type: "multi",
      label: "Kit items",
      required: true,
      showWhen: [{ fieldId: "kit", oneOf: ["custom"] }],
      options: [
        opt("card", "Welcome card"),
        opt("notebook-pen", "Branded notebook and pen"),
        opt("apparel", "T-shirt or polo"),
        opt("bottle", "Reusable bottle or tumbler"),
        opt("packaging", "Custom welcome packaging"),
      ],
    },
    {
      id: "extras",
      type: "multi",
      label: "Optional extras",
      helper: "Extras are not included unless you select them.",
      options: [opt("tote", "Tote bag"), opt("laptop-sleeve", "Laptop sleeve")],
    },
    {
      id: "garment",
      type: "single",
      label: "Garment",
      required: true,
      showWhen: [
        { fieldId: "kit", oneOf: ["base"] },
        { fieldId: "items", oneOf: ["apparel"] },
      ],
      options: [opt("tshirt", "T-shirt"), opt("polo", "Polo")],
    },
    {
      id: "sizes",
      type: "counts",
      label: "Apparel sizes",
      helper: "How many recipients need each size.",
      required: true,
      totalMustEqual: "recipients",
      showWhen: [
        { fieldId: "kit", oneOf: ["base"] },
        { fieldId: "items", oneOf: ["apparel"] },
      ],
      options: [
        opt("xs", "XS"),
        opt("s", "S"),
        opt("m", "M"),
        opt("l", "L"),
        opt("xl", "XL"),
        opt("xxl", "XXL"),
      ],
    },
    {
      id: "colour",
      type: "text",
      label: "Colour preference",
      maxLength: 120,
      showWhen: [
        { fieldId: "kit", oneOf: ["base"] },
        { fieldId: "items", oneOf: ["apparel"] },
      ],
    },
    {
      id: "names",
      type: "single",
      label: "Individual names",
      helper:
        "If names are needed, send the recipient list after your quotation rather than through this page.",
      required: true,
      options: [
        opt("none", "No individual names"),
        opt("names", "Individual names where available"),
      ],
    },
    {
      id: "personalisation",
      type: "text",
      label: "Personalisation instructions",
      multiline: true,
      maxLength: 400,
    },
    DELIVERY,
  ],
};

/* ------------------------------ 4 · Hospitality Kit ------------------------------ */

const hospitality: ShopProductDetail = {
  headline: "Thoughtful details, from the first welcome to the final farewell.",
  cta: "Configure your hospitality kit",
  pricingMode: "enquiry",
  enquiryMaking: "Print",
  seo: {
    description:
      "Coordinated print for hotels, lodges, restaurants and cafés — menus, welcome cards, directories and more, quoted by ATTLAB.",
  },
  breakdown: [
    {
      id: "products",
      kind: "included",
      label: "Products",
      intro: "Choose individual products or a bundle.",
      items: [
        { label: "Restaurant menus and drinks lists" },
        { label: "Guest welcome cards" },
        { label: "Room directories" },
        { label: "Table cards and reserved signs" },
        { label: "Key-card sleeves" },
      ],
    },
    {
      id: "extras",
      kind: "extra",
      label: "Optional extras",
      items: [
        { label: "Takeaway packaging" },
        { label: "Loyalty cards" },
      ],
    },
    {
      id: "customisation",
      kind: "customisation",
      label: "Customisation choices",
      items: [
        { label: "Quantity per product or outlet" },
        { label: "Dimensions and finishes" },
        { label: "Artwork or content instructions" },
      ],
    },
    {
      id: "quote",
      kind: "quote",
      label: "By separate quotation",
      items: [{ label: "Coordinated design services across outlets" }],
    },
  ],
  fields: [
    {
      id: "selection",
      type: "single",
      label: "What do you need?",
      required: true,
      options: [
        opt("bundle", "Complete hospitality bundle"),
        opt("individual", "Individual products"),
      ],
    },
    {
      id: "venue",
      type: "single",
      label: "Venue type",
      required: true,
      options: [
        opt("hotel", "Hotel"),
        opt("lodge", "Lodge"),
        opt("restaurant", "Restaurant"),
        opt("cafe", "Café"),
        opt("other", "Other"),
      ],
    },
    {
      id: "items",
      type: "counts",
      label: "Quantity per product",
      helper: "Leave a product at zero to leave it out. Takeaway packaging and loyalty cards are optional.",
      required: true,
      options: [
        opt("menus", "Restaurant menus and drinks lists"),
        opt("welcome-cards", "Guest welcome cards"),
        opt("directories", "Room directories"),
        opt("table-cards", "Table cards and reserved signs"),
        opt("keycard-sleeves", "Key-card sleeves"),
        opt("takeaway", "Takeaway packaging", "Optional"),
        opt("loyalty", "Loyalty cards", "Optional"),
      ],
    },
    {
      id: "outlets",
      type: "quantity",
      label: "Number of outlets or properties",
      helper: "If quantities differ by outlet, explain in the instructions.",
      min: 1,
      max: 1000,
    },
    {
      id: "dimensions",
      type: "single",
      label: "Dimensions",
      required: true,
      options: [
        opt("standard", "Standard dimensions"),
        opt("custom", "Custom dimensions"),
      ],
    },
    {
      id: "dimensions-detail",
      type: "text",
      label: "Custom dimensions",
      required: true,
      maxLength: 200,
      showWhen: [{ fieldId: "dimensions", oneOf: ["custom"] }],
    },
    {
      id: "finish",
      type: "single",
      label: "Finish",
      helper: "Availability depends on the product and is confirmed in your quotation.",
      required: true,
      options: [
        opt("uncoated", "Uncoated"),
        opt("matt", "Matt"),
        opt("gloss", "Gloss"),
        opt("advise", "Advise me"),
      ],
    },
    {
      id: "content",
      type: "single",
      label: "Artwork and content",
      required: true,
      options: [
        opt("ready", "Artwork and content are ready"),
        opt("design", "Content is ready, design needed"),
        opt("full", "Design and content support needed"),
      ],
    },
    {
      id: "content-notes",
      type: "text",
      label: "Content or artwork instructions",
      multiline: true,
      maxLength: 500,
    },
    DELIVERY,
  ],
};

/* --------------------------- 5 · Digital Business Cards --------------------------- */

const digitalCards: ShopProductDetail = {
  headline: "One tap can start a better conversation.",
  cta: "Set up your digital card",
  pricingMode: "enquiry",
  enquiryMaking: "Not sure",
  // Replace once the reseller / supplier arrangement is confirmed in writing.
  supplierNotice:
    "Digital business cards are sourced through a third-party supplier. Hardware, features and plans depend on supplier availability and the plan selected, and are confirmed in your quotation. The underlying platform and its technology belong to the supplier.",
  seo: {
    description:
      "NFC and QR digital business cards for individuals and teams — hardware, profile setup and software subscriptions, quoted by ATTLAB.",
  },
  breakdown: [
    {
      id: "hardware",
      kind: "quote",
      label: "Physical hardware",
      intro: "Subject to supplier availability.",
      items: [{ label: "NFC-enabled physical card or accessory" }],
    },
    {
      id: "setup",
      kind: "quote",
      label: "Profile setup",
      items: [
        { label: "QR-based digital profile" },
        { label: "Individual digital business card setup" },
        { label: "Team or organisation rollout" },
      ],
    },
    {
      id: "software",
      kind: "quote",
      label: "Software subscriptions",
      intro: "Features depend on the plan. Nothing here is included by default.",
      items: [
        { label: "Eligible lead capture and analytics features" },
        { label: "Eligible software subscriptions" },
      ],
    },
    {
      id: "customisation",
      kind: "customisation",
      label: "Customisation choices",
      items: [
        { label: "Individual or team quantity" },
        { label: "Physical card branding requirements" },
      ],
    },
  ],
  fields: [
    {
      id: "hardware",
      type: "single",
      label: "Physical hardware",
      helper: "Subject to supplier availability.",
      required: true,
      options: [
        opt("nfc", "NFC-enabled physical card or accessory"),
        opt("none", "No hardware — digital profile only"),
      ],
    },
    {
      id: "setup",
      type: "single",
      label: "Profile setup",
      required: true,
      options: [
        opt("individual", "Individual profile setup"),
        opt("team", "Team or organisation rollout"),
      ],
    },
    {
      id: "quantity",
      type: "quantity",
      label: "Number of profiles or cards",
      helper:
        "Names, job titles and contact details are collected after your quotation, not through this page.",
      required: true,
      min: 1,
      max: 100000,
      unit: "profiles",
    },
    {
      id: "subscription",
      type: "single",
      label: "Software subscription",
      helper: "Plans and features are confirmed in your quotation.",
      required: true,
      options: [
        opt("none", "No subscription"),
        opt("quote", "Quote an eligible subscription"),
        opt("advise", "Not sure — advise me"),
      ],
    },
    {
      id: "features",
      type: "multi",
      label: "Features of interest",
      helper: "Availability depends on the plan.",
      showWhen: [{ fieldId: "subscription", oneOf: ["quote", "advise"] }],
      options: [
        opt("templates", "Branded team templates"),
        opt("leads", "Lead capture"),
        opt("analytics", "Analytics"),
        opt("crm", "CRM integrations"),
      ],
    },
    {
      id: "company",
      type: "text",
      label: "Company name",
      maxLength: 120,
    },
    {
      id: "links",
      type: "text",
      label: "Website and social links",
      multiline: true,
      maxLength: 400,
      placeholder: "https://",
    },
    {
      id: "card-branding",
      type: "text",
      label: "Physical card branding requirements",
      multiline: true,
      maxLength: 400,
      showWhen: [{ fieldId: "hardware", oneOf: ["nfc"] }],
    },
    {
      ...DELIVERY,
      showWhen: [{ fieldId: "hardware", oneOf: ["nfc"] }],
    },
    NOTES,
  ],
};

/* --------------------------- 6 · Kenya Landscape Prints --------------------------- */

// PLACEHOLDERS: swap in real photographs, titles, locations, formats and
// licensing. Nothing here names a photographer, a place or a licence — each
// entry stays flagged `placeholder` until it is filled in. To add a photo:
// drop the file in /public/images/shop/kenya-landscape-prints/ and set `image`.
const placeholderPhoto = (
  n: number,
  theme: string,
  tone: "orange" | "green" | "teal" | "blue" | "purple",
) => ({
  id: `KLP-${String(n).padStart(3, "0")}`,
  title: theme,
  location: "To be confirmed",
  description: "Placeholder entry — photograph, location and description to be added.",
  tone,
  formats: ["To be confirmed"],
  licensing: "To be confirmed",
  placeholder: true,
});

const landscapeCollection: ShopCollection = {
  fieldId: "photograph",
  themes: [
    "The Great Rift Valley",
    "Savannahs and wildlife landscapes",
    "Mountain horizons",
    "Lakes and coastlines",
    "Rural life and changing landscapes",
  ],
  photographs: [
    placeholderPhoto(1, "The Great Rift Valley", "orange"),
    placeholderPhoto(2, "Savannahs and wildlife landscapes", "green"),
    placeholderPhoto(3, "Mountain horizons", "purple"),
    placeholderPhoto(4, "Lakes and coastlines", "blue"),
    placeholderPhoto(5, "Rural life and changing landscapes", "teal"),
  ],
};

const landscapePrints: ShopProductDetail = {
  headline: "Kenya, beyond the postcard. Landscapes worth living with.",
  cta: "Choose your landscape",
  pricingMode: "enquiry",
  enquiryMaking: "Print",
  collection: landscapeCollection,
  seo: {
    description:
      "A curated collection of Kenyan landscape photography, presented as premium panoramic prints — framed or unframed, quoted by ATTLAB.",
  },
  breakdown: [
    {
      id: "print",
      kind: "included",
      label: "Each print",
      items: [
        {
          label: "One landscape photograph",
          note: "Identified by its catalogue number.",
        },
      ],
    },
    {
      id: "customisation",
      kind: "customisation",
      label: "Customisation choices",
      items: [
        { label: "Print size" },
        { label: "Crop and landscape orientation" },
        { label: "Framed or unframed" },
        { label: "Frame finish, where available" },
        { label: "Mounting, where supported" },
      ],
    },
    {
      id: "quote",
      kind: "quote",
      label: "By separate quotation",
      items: [
        { label: "Licensing beyond a single print" },
        { label: "Orders for offices, hospitality spaces or multiple locations" },
      ],
    },
  ],
  fields: [
    {
      id: "photograph",
      type: "single",
      label: "Photograph",
      required: true,
      options: landscapeCollection.photographs.map((p) =>
        opt(p.id, `${p.id} — ${p.title}`, p.placeholder ? "Placeholder" : p.location),
      ),
    },
    {
      id: "size",
      type: "single",
      label: "Size",
      helper: "Dimensions are confirmed in your quotation.",
      required: true,
      options: [
        opt("small", "Small"),
        opt("medium", "Medium"),
        opt("large", "Large"),
        opt("custom", "Custom size", "Describe it in the instructions"),
      ],
    },
    {
      id: "crop",
      type: "single",
      label: "Crop and orientation",
      required: true,
      options: [
        opt("panoramic", "Panoramic"),
        opt("standard", "Standard landscape"),
        opt("advise", "Advise me"),
      ],
    },
    {
      id: "framing",
      type: "single",
      label: "Framing",
      required: true,
      options: [opt("unframed", "Unframed"), opt("framed", "Framed")],
    },
    {
      id: "frame-finish",
      type: "single",
      label: "Frame finish",
      helper: "Available finishes are confirmed in your quotation.",
      required: true,
      showWhen: [{ fieldId: "framing", oneOf: ["framed"] }],
      options: [
        opt("black", "Black"),
        opt("natural", "Natural wood"),
        opt("white", "White"),
      ],
    },
    {
      id: "mounting",
      type: "single",
      label: "Mounting",
      helper: "Where supported.",
      showWhen: [{ fieldId: "framing", oneOf: ["framed"] }],
      options: [opt("none", "No mount"), opt("mounted", "Mounted")],
    },
    {
      id: "quantity",
      type: "quantity",
      label: "Quantity",
      required: true,
      min: 1,
      max: 1000,
      unit: "prints",
    },
    {
      id: "destination",
      type: "text",
      label: "Delivery destination",
      helper: "City and country is enough for now.",
      required: true,
      maxLength: 200,
    },
    NOTES,
  ],
};

export const shopProductDetails: Record<string, ShopProductDetail> = {
  "corporate-gift-sets": giftSets,
  "corporate-stationery": stationery,
  "employee-welcome-kits": welcomeKits,
  "hospitality-print-collection": hospitality,
  "digital-business-cards": digitalCards,
  "kenya-landscape-prints": landscapePrints,
};
__ATTLAB_EOF__

stage 'lib/shop/configurator.ts' <<'__ATTLAB_EOF__'
/**
 * Pure logic behind the Shop product configurator — visibility, validation,
 * the order summary and the hand-off to /request-a-quote. No React, no
 * pricing: every product is enquiry-based until verified prices exist.
 */
import { ROUTES } from "@/lib/constants/routes";
import type {
  ConfigurableShopProduct,
  ShopCondition,
  ShopConfiguratorField,
  ShopOption,
  ShopProduct,
} from "@/types/shop";

export type FieldValue = string | string[] | Record<string, number>;
export type ConfigValues = Record<string, FieldValue>;
export type ConfigErrors = Record<string, string>;
export type SummaryRow = { id: string; label: string; value: string };

/** Longest configuration summary carried to the quote form in the URL. */
export const MAX_CONFIG_CHARS = 3500;
const MAX_DIGITS = 9;

export function isConfigurable(
  product: ShopProduct,
): product is ConfigurableShopProduct {
  return product.detail !== undefined;
}

/* ------------------------------ value access ------------------------------ */

export const asText = (v: FieldValue | undefined): string =>
  typeof v === "string" ? v : "";

export const asList = (v: FieldValue | undefined): string[] =>
  Array.isArray(v) ? v : [];

export const asCounts = (v: FieldValue | undefined): Record<string, number> =>
  v && typeof v === "object" && !Array.isArray(v) ? v : {};

export function parseWholeNumber(raw: string): number | null {
  const t = raw.trim();
  if (!new RegExp(`^\\d{1,${MAX_DIGITS}}$`).test(t)) return null;
  return Number(t);
}

export function emptyValues(fields: ShopConfiguratorField[]): ConfigValues {
  const values: ConfigValues = {};
  for (const f of fields) {
    if (f.type === "multi") values[f.id] = [];
    else if (f.type === "counts") values[f.id] = {};
    else values[f.id] = "";
  }
  return values;
}

/* ------------------------------- visibility ------------------------------- */

function conditionMet(c: ShopCondition, values: ConfigValues): boolean {
  const v = values[c.fieldId];
  if (typeof v === "string") return c.oneOf.includes(v);
  if (Array.isArray(v)) return v.some((x) => c.oneOf.includes(x));
  return false;
}

/**
 * Fields currently on screen. A conditional field can only depend on a field
 * listed before it, and only while that field is itself visible.
 */
export function visibleFields(
  fields: ShopConfiguratorField[],
  values: ConfigValues,
): ShopConfiguratorField[] {
  const shown = new Set<string>();
  const out: ShopConfiguratorField[] = [];
  for (const f of fields) {
    if (f.showWhen) {
      const ok = f.showWhen.some(
        (c) => shown.has(c.fieldId) && conditionMet(c, values),
      );
      if (!ok) continue;
    }
    shown.add(f.id);
    out.push(f);
  }
  return out;
}

/* -------------------------------- validation ------------------------------- */

export function validateConfig(
  fields: ShopConfiguratorField[],
  values: ConfigValues,
): ConfigErrors {
  const errors: ConfigErrors = {};

  for (const f of visibleFields(fields, values)) {
    const v = values[f.id];

    switch (f.type) {
      case "single":
        if (f.required && !asText(v)) errors[f.id] = "Choose one option.";
        break;

      case "multi": {
        const min = f.required ? (f.minSelected ?? 1) : 0;
        if (asList(v).length < min) {
          errors[f.id] =
            min === 1
              ? "Select at least one option."
              : `Select at least ${min} options.`;
        }
        break;
      }

      case "quantity": {
        const raw = asText(v).trim();
        if (!raw) {
          if (f.required) errors[f.id] = "Enter a quantity.";
          break;
        }
        const n = parseWholeNumber(raw);
        if (n === null) errors[f.id] = "Enter a whole number.";
        else if (n < f.min) errors[f.id] = `The minimum is ${f.min}.`;
        else if (f.max !== undefined && n > f.max) {
          errors[f.id] = `Enter ${f.max.toLocaleString("en-GB")} or fewer.`;
        }
        break;
      }

      case "counts": {
        const total = Object.values(asCounts(v)).reduce((a, b) => a + b, 0);
        if (f.required && total <= 0) {
          errors[f.id] = "Enter a quantity for at least one item.";
          break;
        }
        if (f.totalMustEqual && total > 0) {
          const target = parseWholeNumber(asText(values[f.totalMustEqual]));
          if (target !== null && total !== target) {
            errors[f.id] =
              `These add up to ${total}, but the quantity above is ${target}.`;
          }
        }
        break;
      }

      case "text": {
        const t = asText(v).trim();
        if (f.required && !t) errors[f.id] = "This field is required.";
        else if (t.length > f.maxLength) {
          errors[f.id] = `Keep this under ${f.maxLength} characters.`;
        }
        break;
      }
    }
  }

  return errors;
}

/* ---------------------------------- summary --------------------------------- */

const optionLabel = (options: ShopOption[], id: string) =>
  options.find((o) => o.id === id)?.label ?? id;

/** One row per visible field that has an answer, in schema order. */
export function summaryRows(
  fields: ShopConfiguratorField[],
  values: ConfigValues,
): SummaryRow[] {
  const rows: SummaryRow[] = [];

  for (const f of visibleFields(fields, values)) {
    const v = values[f.id];
    let value = "";

    switch (f.type) {
      case "single":
        value = asText(v) ? optionLabel(f.options, asText(v)) : "";
        break;
      case "multi": {
        const chosen = asList(v);
        value = f.options
          .filter((o) => chosen.includes(o.id))
          .map((o) => o.label)
          .join("; ");
        break;
      }
      case "quantity": {
        const raw = asText(v).trim();
        const n = parseWholeNumber(raw);
        value = n === null ? raw : `${n}${f.unit ? ` ${f.unit}` : ""}`;
        break;
      }
      case "counts": {
        const counts = asCounts(v);
        value = f.options
          .filter((o) => (counts[o.id] ?? 0) > 0)
          .map((o) => `${o.label} × ${counts[o.id]}`)
          .join("; ");
        break;
      }
      case "text":
        value = asText(v).trim();
        break;
    }

    if (value) rows.push({ id: f.id, label: f.label, value });
  }

  return rows;
}

/** Plain-text summary that becomes the quote request's description. */
export function summariseConfig(
  product: ConfigurableShopProduct,
  values: ConfigValues,
): string {
  const lines = [
    `Shop enquiry: ${product.name}`,
    "Pricing: to be quoted — no price has been shown or agreed",
    "",
  ];
  for (const row of summaryRows(product.detail.fields, values)) {
    lines.push(`${row.label}: ${row.value}`);
  }
  return clampConfig(lines.join("\n"));
}

export function clampConfig(text: string): string {
  const t = text.trim();
  return t.length > MAX_CONFIG_CHARS ? `${t.slice(0, MAX_CONFIG_CHARS - 1)}…` : t;
}

/* ---------------------------- hand-off to the quote form -------------------- */

function primaryQuantity(
  product: ConfigurableShopProduct,
  values: ConfigValues,
): number | null {
  const field = visibleFields(product.detail.fields, values).find(
    (f) => f.type === "quantity",
  );
  return field ? parseWholeNumber(asText(values[field.id])) : null;
}

/**
 * /request-a-quote?product=<slug>&qty=<n>&config=<summary>
 * `product` is the existing convention; `qty` and `config` are additive.
 * Personal details are never collected by the configurator, so none are
 * placed in the URL.
 */
export function buildEnquiryHref(
  product: ConfigurableShopProduct,
  values: ConfigValues,
): string {
  const params = new URLSearchParams({ product: product.slug });
  const qty = primaryQuantity(product, values);
  if (qty !== null) params.set("qty", String(qty));
  params.set("config", summariseConfig(product, values));
  return `${ROUTES.requestQuote}?${params.toString()}`;
}

/** What /request-a-quote pre-fills for a given product + URL parameters. */
export function enquiryPrefill(
  product: ShopProduct,
  params: { qty?: string; config?: string },
): {
  values: { projectName: string; description?: string; quantity?: string };
  making?: string;
} {
  const values: {
    projectName: string;
    description?: string;
    quantity?: string;
  } = { projectName: product.name };

  if (!isConfigurable(product)) return { values };

  const config = params.config ? clampConfig(params.config) : "";
  if (config) values.description = config;

  const qty = params.qty ? parseWholeNumber(params.qty) : null;
  if (qty !== null) values.quantity = String(qty);

  return { values, making: product.detail.enquiryMaking };
}
__ATTLAB_EOF__

stage 'components/shop/AttConfiguratorProvider.tsx' <<'__ATTLAB_EOF__'
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  buildEnquiryHref,
  emptyValues,
  summaryRows,
  validateConfig,
  visibleFields,
  type ConfigErrors,
  type ConfigValues,
  type FieldValue,
  type SummaryRow,
} from "@/lib/shop/configurator";
import type {
  ConfigurableShopProduct,
  ShopConfiguratorField,
} from "@/types/shop";

type ConfiguratorContext = {
  product: ConfigurableShopProduct;
  values: ConfigValues;
  /** Fields currently on screen (conditional fields resolved). */
  fields: ShopConfiguratorField[];
  /** Validation errors, for every visible field. */
  errors: ConfigErrors;
  /** True once the customer has tried to send the enquiry. */
  showErrors: boolean;
  rows: SummaryRow[];
  setValue: (fieldId: string, value: FieldValue) => void;
  /** Validates, then carries the configuration to the quote request. */
  submit: () => void;
};

const Ctx = createContext<ConfiguratorContext | null>(null);

export function useShopConfigurator(): ConfiguratorContext {
  const ctx = useContext(Ctx);
  if (!ctx) {
    throw new Error("useShopConfigurator must be used inside its provider");
  }
  return ctx;
}

/**
 * Holds the configurator's selections in React state so the configurator,
 * order summary and enquiry panel — separate sections of the page — stay in
 * sync. No storage, no network: the only exit is the link to /request-a-quote.
 */
export function AttConfiguratorProvider({
  product,
  children,
}: {
  product: ConfigurableShopProduct;
  children: ReactNode;
}) {
  const router = useRouter();
  const [values, setValues] = useState<ConfigValues>(() =>
    emptyValues(product.detail.fields),
  );
  const [showErrors, setShowErrors] = useState(false);

  const fields = useMemo(
    () => visibleFields(product.detail.fields, values),
    [product, values],
  );
  const errors = useMemo(
    () => validateConfig(product.detail.fields, values),
    [product, values],
  );
  const rows = useMemo(
    () => summaryRows(product.detail.fields, values),
    [product, values],
  );

  const setValue = useCallback((fieldId: string, value: FieldValue) => {
    setValues((prev) => ({ ...prev, [fieldId]: value }));
  }, []);

  const submit = useCallback(() => {
    const firstInvalid = fields.find((f) => errors[f.id]);
    if (firstInvalid) {
      setShowErrors(true);
      const el = document.getElementById(`field-${firstInvalid.id}`);
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      el?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "center",
      });
      el?.querySelector<HTMLElement>("input, textarea")?.focus({
        preventScroll: true,
      });
      return;
    }
    router.push(buildEnquiryHref(product, values));
  }, [fields, errors, product, values, router]);

  const value = useMemo(
    () => ({ product, values, fields, errors, showErrors, rows, setValue, submit }),
    [product, values, fields, errors, showErrors, rows, setValue, submit],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
__ATTLAB_EOF__

stage 'components/shop/AttProductConfigurator.tsx' <<'__ATTLAB_EOF__'
"use client";

import { Check, CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import {
  asCounts,
  asList,
  asText,
} from "@/lib/shop/configurator";
import { useShopConfigurator } from "@/components/shop/AttConfiguratorProvider";
import type {
  ShopConfiguratorField,
  ShopCountsField,
  ShopMultiField,
  ShopOption,
  ShopQuantityField,
  ShopSingleField,
  ShopTextField,
} from "@/types/shop";

/* Contrast tokens match the quote form: border ≥ 3:1, helper text ≥ 4.5:1. */
const inputBase =
  "block w-full border bg-[var(--att-paper)] px-3.5 py-3 text-base text-[var(--att-black)] " +
  "placeholder:text-[var(--att-black)]/60 outline-none transition-[border-color,box-shadow] " +
  "focus:border-[var(--att-black)] focus:ring-4 focus:ring-[var(--att-signal)]/30";
const inputIdle =
  "border-[color-mix(in_srgb,var(--att-black)_45%,transparent)] hover:border-[var(--att-black)]";
const inputInvalid =
  "border-[color-mix(in_srgb,var(--att-signal)_65%,var(--att-black))]";
const errorColor =
  "text-[color-mix(in_srgb,var(--att-signal)_65%,var(--att-black))]";
const muted = "text-[var(--att-black)]/70";

function Shell({
  field,
  error,
  group,
  children,
}: {
  field: ShopConfiguratorField;
  error?: string;
  /** Radio / checkbox / counts groups get a fieldset; inputs get a label. */
  group?: boolean;
  children: React.ReactNode;
}) {
  const describedBy =
    [field.helper ? `help-${field.id}` : "", error ? `error-${field.id}` : ""]
      .filter(Boolean)
      .join(" ") || undefined;

  const heading = (
    <>
      <span className="text-base font-semibold text-[var(--att-black)]">
        {field.label}
      </span>
      {!field.required && (
        <span className={cn("ml-2 text-xs font-normal", muted)}>Optional</span>
      )}
    </>
  );

  const helper = field.helper ? (
    <p id={`help-${field.id}`} className={cn("mt-1 max-w-xl text-sm", muted)}>
      {field.helper}
    </p>
  ) : null;

  return (
    <div
      id={`field-${field.id}`}
      className="scroll-mt-28 border-t border-[var(--att-line)] pt-[var(--att-sp-md)]"
    >
      {group ? (
        <fieldset aria-describedby={describedBy}>
          <legend className="p-0">{heading}</legend>
          {helper}
          <div className="mt-4">{children}</div>
        </fieldset>
      ) : (
        <div>
          <label htmlFor={`input-${field.id}`} className="block">
            {heading}
          </label>
          {helper}
          <div className="mt-3">{children}</div>
        </div>
      )}
      {error && (
        <p
          id={`error-${field.id}`}
          role="alert"
          className={cn("mt-3 flex items-start gap-1.5 text-sm", errorColor)}
        >
          <CircleAlert size={16} className="mt-0.5 flex-none" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

function OptionTile({
  type,
  name,
  option,
  checked,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: string;
  option: ShopOption;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="relative block cursor-pointer">
      <input
        type={type}
        name={name}
        value={option.id}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        className={cn(
          "flex h-full items-start justify-between gap-3 border p-4 transition-colors duration-300",
          "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--att-signal)]",
          checked
            ? "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)]"
            : "border-[color-mix(in_srgb,var(--att-black)_45%,transparent)] bg-[var(--att-paper)] text-[var(--att-black)] hover:border-[var(--att-black)]",
        )}
      >
        <span>
          <span className="block text-base font-semibold">{option.label}</span>
          {option.note && (
            <span
              className={cn(
                "mt-1 block text-sm",
                checked ? "text-[var(--att-paper)]/75" : muted,
              )}
            >
              {option.note}
            </span>
          )}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "mt-0.5 grid size-5 flex-none place-items-center border",
            checked
              ? "border-[var(--att-signal)] bg-[var(--att-signal)] text-[#0a0a0a]"
              : "border-[var(--att-black)]/45",
          )}
        >
          {checked && <Check size={12} strokeWidth={3.5} />}
        </span>
      </span>
    </label>
  );
}

function SingleField({ field, error }: { field: ShopSingleField; error?: string }) {
  const { values, setValue } = useShopConfigurator();
  const current = asText(values[field.id]);
  return (
    <Shell field={field} error={error} group>
      <div className="grid gap-3 sm:grid-cols-2">
        {field.options.map((o) => (
          <OptionTile
            key={o.id}
            type="radio"
            name={`cfg-${field.id}`}
            option={o}
            checked={current === o.id}
            onChange={() => setValue(field.id, o.id)}
          />
        ))}
      </div>
    </Shell>
  );
}

function MultiField({ field, error }: { field: ShopMultiField; error?: string }) {
  const { values, setValue } = useShopConfigurator();
  const current = asList(values[field.id]);
  const toggle = (id: string) =>
    setValue(
      field.id,
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );
  return (
    <Shell field={field} error={error} group>
      <div className="grid gap-3 sm:grid-cols-2">
        {field.options.map((o) => (
          <OptionTile
            key={o.id}
            type="checkbox"
            name={`cfg-${field.id}`}
            option={o}
            checked={current.includes(o.id)}
            onChange={() => toggle(o.id)}
          />
        ))}
      </div>
    </Shell>
  );
}

function QuantityField({ field, error }: { field: ShopQuantityField; error?: string }) {
  const { values, setValue } = useShopConfigurator();
  return (
    <Shell field={field} error={error}>
      <div className="flex items-center gap-3">
        <input
          id={`input-${field.id}`}
          inputMode="numeric"
          autoComplete="off"
          value={asText(values[field.id])}
          onChange={(e) =>
            setValue(field.id, e.target.value.replace(/\D/g, "").slice(0, 9))
          }
          aria-invalid={error ? true : undefined}
          aria-describedby={
            [field.helper ? `help-${field.id}` : "", error ? `error-${field.id}` : ""]
              .filter(Boolean)
              .join(" ") || undefined
          }
          className={cn(inputBase, error ? inputInvalid : inputIdle, "max-w-[10rem]")}
        />
        {field.unit && <span className={cn("text-sm", muted)}>{field.unit}</span>}
      </div>
    </Shell>
  );
}

function CountsField({ field, error }: { field: ShopCountsField; error?: string }) {
  const { values, setValue } = useShopConfigurator();
  const counts = asCounts(values[field.id]);
  return (
    <Shell field={field} error={error} group>
      <ul className="divide-y divide-[var(--att-line)] border-y border-[var(--att-line)]">
        {field.options.map((o) => {
          const n = counts[o.id] ?? 0;
          const id = `input-${field.id}-${o.id}`;
          return (
            <li key={o.id} className="flex items-center justify-between gap-4 py-3">
              <label htmlFor={id} className="min-w-0">
                <span className="block text-base font-medium text-[var(--att-black)]">
                  {o.label}
                </span>
                {o.note && (
                  <span className={cn("block text-sm", muted)}>{o.note}</span>
                )}
              </label>
              <input
                id={id}
                inputMode="numeric"
                autoComplete="off"
                placeholder="0"
                value={n > 0 ? String(n) : ""}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "").slice(0, 9);
                  setValue(field.id, {
                    ...counts,
                    [o.id]: digits ? Number(digits) : 0,
                  });
                }}
                className={cn(inputBase, inputIdle, "w-28 flex-none text-right")}
              />
            </li>
          );
        })}
      </ul>
    </Shell>
  );
}

function TextField({ field, error }: { field: ShopTextField; error?: string }) {
  const { values, setValue } = useShopConfigurator();
  const value = asText(values[field.id]);
  const props = {
    id: `input-${field.id}`,
    value,
    placeholder: field.placeholder,
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => setValue(field.id, e.target.value),
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby":
      [field.helper ? `help-${field.id}` : "", error ? `error-${field.id}` : ""]
        .filter(Boolean)
        .join(" ") || undefined,
    className: cn(inputBase, error ? inputInvalid : inputIdle),
  };
  return (
    <Shell field={field} error={error}>
      {field.multiline ? (
        <textarea {...props} rows={3} className={cn(props.className, "resize-y")} />
      ) : (
        <input {...props} />
      )}
      {field.multiline && (
        <p className={cn("mt-1 text-right text-xs", muted)} aria-hidden="true">
          {value.length}/{field.maxLength}
        </p>
      )}
    </Shell>
  );
}

/** Section C — renders whichever controls the product's schema asks for. */
export function AttProductConfigurator() {
  const { fields, errors, showErrors } = useShopConfigurator();

  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        Configure
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        Choose your options. The summary updates as you go.
      </p>
      <p className={cn("att-body mt-[var(--att-sp-sm)] max-w-[38rem] text-[0.95rem]!", muted)}>
        Nothing is sent from this page and no price is calculated. Your
        selections carry over to a quote request.
      </p>

      <div className="mt-[var(--att-sp-lg)] flex flex-col gap-[var(--att-sp-md)]">
        {fields.map((field) => {
          const error = showErrors ? errors[field.id] : undefined;
          switch (field.type) {
            case "single":
              return <SingleField key={field.id} field={field} error={error} />;
            case "multi":
              return <MultiField key={field.id} field={field} error={error} />;
            case "quantity":
              return <QuantityField key={field.id} field={field} error={error} />;
            case "counts":
              return <CountsField key={field.id} field={field} error={error} />;
            case "text":
              return <TextField key={field.id} field={field} error={error} />;
          }
        })}
      </div>
    </div>
  );
}
__ATTLAB_EOF__

stage 'components/shop/AttOrderSummary.tsx' <<'__ATTLAB_EOF__'
"use client";

import { useShopConfigurator } from "@/components/shop/AttConfiguratorProvider";

/** Section D — the live summary of what the customer has selected. */
export function AttOrderSummary() {
  const { product, rows, fields, errors, showErrors } = useShopConfigurator();

  const outstanding = fields.filter((f) => errors[f.id]);

  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        Order summary
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        {product.name}
      </p>

      <div aria-live="polite" className="mt-[var(--att-sp-md)] max-w-[40rem]">
        {rows.length > 0 ? (
          <dl className="divide-y divide-[var(--att-line)] border-y border-[var(--att-line)]">
            {rows.map((row) => (
              <div
                key={row.id}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <dt className="att-label shrink-0">{row.label}</dt>
                <dd className="att-body whitespace-pre-line break-words text-[0.95rem]! text-[var(--att-black)]! sm:text-right">
                  {row.value}
                </dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-8 py-3">
              <dt className="att-label">Price</dt>
              <dd className="att-mono text-right text-xs uppercase tracking-wide">
                {product.priceLabel}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="att-body text-[var(--att-black)]/70!">
            Nothing selected yet. Choose your options above.
          </p>
        )}

        <p className="att-body mt-[var(--att-sp-sm)] text-[0.9rem]! text-[var(--att-black)]/70!">
          ATTLAB confirms pricing, availability and timings in your quotation.
        </p>

        {outstanding.length > 0 && (
          <p className="att-body mt-[var(--att-sp-sm)] text-[0.9rem]! text-[var(--att-black)]/85!">
            {showErrors
              ? `Still needed: ${outstanding.map((f) => f.label).join(", ")}.`
              : `${outstanding.length} ${
                  outstanding.length === 1 ? "choice" : "choices"
                } still needed before you can enquire.`}
          </p>
        )}
      </div>
    </div>
  );
}
__ATTLAB_EOF__

stage 'components/shop/AttEnquiryPanel.tsx' <<'__ATTLAB_EOF__'
"use client";

import { AttButton } from "@/components/buttons/AttButton";
import { useShopConfigurator } from "@/components/shop/AttConfiguratorProvider";

/** Section E — hands the configuration to the existing quote request. */
export function AttEnquiryPanel() {
  const { product, submit } = useShopConfigurator();

  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        Enquiry
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        Send your configuration as a quote request.
      </p>
      <p className="att-body mt-[var(--att-sp-sm)] max-w-[38rem] text-[0.95rem]! text-[var(--att-black)]/70!">
        Your selections are carried over, so you won&apos;t need to enter them
        again. On the next step you add your contact details and a deadline.
        Nothing is submitted until you send the request there.
      </p>

      {product.detail.supplierNotice && (
        <p className="att-body mt-[var(--att-sp-sm)] max-w-[38rem] border-l-2 border-[var(--att-signal)] pl-4 text-[0.95rem]! text-[var(--att-black)]/80!">
          {product.detail.supplierNotice}
        </p>
      )}

      <div className="mt-[var(--att-sp-md)] flex flex-wrap gap-3">
        <AttButton onClick={submit} arrow>
          Continue to quote request
        </AttButton>
        <AttButton href="/shop" variant="secondary">
          Back to shop
        </AttButton>
      </div>
    </div>
  );
}
__ATTLAB_EOF__

stage 'components/shop/AttProductBreakdown.tsx' <<'__ATTLAB_EOF__'
import { cn } from "@/lib/utils/cn";
import type { ShopBreakdownGroup, ShopItemKind } from "@/types/shop";

const KIND_TAG: Record<ShopItemKind, string> = {
  included: "Included",
  extra: "Optional",
  customisation: "Your choice",
  quote: "Quoted separately",
};

/**
 * Section B — what the customer receives. Included items sit in solid
 * frames; everything else uses a dashed frame and a tag, so an optional
 * extra can never be mistaken for something included.
 */
export function AttProductBreakdown({
  groups,
  supplierNotice,
}: {
  groups: ShopBreakdownGroup[];
  supplierNotice?: string;
}) {
  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        Breakdown
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        What you receive, what is optional and what is quoted separately.
      </p>

      <div className="mt-[var(--att-sp-lg)] flex flex-col gap-[var(--att-sp-lg)]">
        {groups.map((group) => (
          <div key={group.id} data-fx="text">
            <div className="mb-[var(--att-sp-sm)] flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="att-heading text-[1.15rem]!">{group.label}</h3>
              <span className="att-label">{KIND_TAG[group.kind]}</span>
            </div>
            {group.intro && (
              <p className="att-body mb-[var(--att-sp-sm)] max-w-[38rem] text-[0.95rem]! text-[var(--att-black)]/70!">
                {group.intro}
              </p>
            )}
            <ul className="grid gap-3 sm:grid-cols-2">
              {group.items.map((item, i) => (
                <li
                  key={item.label}
                  className={cn(
                    "border p-5",
                    group.kind === "included"
                      ? "border-[var(--att-line)]"
                      : "border-dashed border-[var(--att-black)]/30",
                  )}
                >
                  <span className="att-index block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="att-body mt-3 text-[0.95rem]! font-medium leading-snug! text-[var(--att-black)]!">
                    {item.label}
                  </p>
                  {item.note && (
                    <p className="att-body mt-1 text-[0.85rem]! text-[var(--att-black)]/65!">
                      {item.note}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {supplierNotice && (
        <p className="att-body mt-[var(--att-sp-lg)] max-w-[38rem] border-l-2 border-[var(--att-signal)] pl-4 text-[0.95rem]! text-[var(--att-black)]/80!">
          {supplierNotice}
        </p>
      )}
      <p className="att-body mt-[var(--att-sp-md)] max-w-[38rem] text-[0.85rem]! text-[var(--att-black)]/60!">
        Options are subject to availability and confirmed in your quotation.
        This page shows no prices, stock levels or lead times.
      </p>
    </div>
  );
}
__ATTLAB_EOF__

stage 'components/shop/AttPhotographGrid.tsx' <<'__ATTLAB_EOF__'
"use client";

import Image from "next/image";
import { AttArtwork } from "@/components/visuals/AttArtwork";
import { useShopConfigurator } from "@/components/shop/AttConfiguratorProvider";
import { asText } from "@/lib/shop/configurator";
import { cn } from "@/lib/utils/cn";
import type { ShopCollection } from "@/types/shop";

/**
 * Collection section for photograph-led products. Choosing a photograph here
 * selects it in the configurator — it is the same field, not a second one.
 */
export function AttPhotographGrid({ collection }: { collection: ShopCollection }) {
  const { values, setValue } = useShopConfigurator();
  const selected = asText(values[collection.fieldId]);

  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        Collection
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        Choose a photograph to configure.
      </p>

      <ul className="mt-[var(--att-sp-md)] flex flex-wrap gap-2">
        {collection.themes.map((theme) => (
          <li
            key={theme}
            className="att-mono border border-[var(--att-line)] px-3 py-1.5 text-xs uppercase tracking-wide"
          >
            {theme}
          </li>
        ))}
      </ul>

      <ul className="mt-[var(--att-sp-lg)] grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {collection.photographs.map((p) => {
          const on = selected === p.id;
          return (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setValue(collection.fieldId, p.id)}
                className={cn(
                  "block w-full text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--att-signal)]",
                )}
              >
                <span
                  className={cn(
                    "relative block aspect-[3/2] w-full overflow-hidden bg-[var(--att-ink)] outline-offset-0",
                    on && "outline-2 outline-[var(--att-signal)]",
                  )}
                >
                  {p.image ? (
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      fill
                      sizes="(min-width:1024px) 40vw, 100vw"
                      className="object-cover"
                      style={
                        p.image.position
                          ? { objectPosition: p.image.position }
                          : undefined
                      }
                    />
                  ) : (
                    <AttArtwork tone={p.tone} />
                  )}
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="att-heading text-[0.95rem]! font-bold! normal-case!">
                    {p.title}
                  </span>
                  <span className="att-index shrink-0">{p.id}</span>
                </span>
                <span className="att-label mt-1 block">
                  {p.location}
                  {p.placeholder ? " · Placeholder" : ""}
                </span>
                <span className="att-body mt-2 block text-[0.9rem]! text-[var(--att-black)]/70!">
                  {p.description}
                </span>
                <span className="att-label mt-2 block">
                  Formats: {p.formats.join(", ")}
                </span>
                <span className="att-label mt-1 block">
                  Licensing: {p.licensing}
                </span>
                <span className="att-label mt-3 block text-[var(--att-black)]!">
                  {on ? "Selected" : "Select this photograph"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
__ATTLAB_EOF__

stage 'app/(site)/shop/[slug]/page.tsx' <<'__ATTLAB_EOF__'
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttButton } from "@/components/buttons/AttButton";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { AttArtwork } from "@/components/visuals/AttArtwork";
import {
  AttProjectLayout,
  type AttProjectSection,
} from "@/components/projects/AttProjectLayout";
import { AttConfiguratorProvider } from "@/components/shop/AttConfiguratorProvider";
import { AttProductBreakdown } from "@/components/shop/AttProductBreakdown";
import { AttPhotographGrid } from "@/components/shop/AttPhotographGrid";
import { AttProductConfigurator } from "@/components/shop/AttProductConfigurator";
import { AttOrderSummary } from "@/components/shop/AttOrderSummary";
import { AttEnquiryPanel } from "@/components/shop/AttEnquiryPanel";
import { isConfigurable } from "@/lib/shop/configurator";
import {
  getShopProductBySlug,
  shopProducts,
} from "@/lib/content/shop-products";
import type { ConfigurableShopProduct, ShopProduct } from "@/types/shop";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return shopProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getShopProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  const title = product.detail?.seo?.title ?? product.name;
  const description =
    product.detail?.seo?.description ?? product.shortDescription;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: product.image
        ? [{ url: product.image.src, alt: product.image.alt }]
        : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getShopProductBySlug(slug);

  if (!product) notFound();

  return isConfigurable(product) ? (
    <ConfigurableProductView product={product} />
  ) : (
    <SimpleProductView product={product} />
  );
}

/* ------------------------------------------------------------------ *
 * Editorial page + configurator. Same anatomy as /work/[slug]: centred
 * title, About block, cover, then a sticky-sidebar body.
 * ------------------------------------------------------------------ */

function ConfigurableProductView({
  product,
}: {
  product: ConfigurableShopProduct;
}) {
  const { detail } = product;

  const sections: AttProjectSection[] = [
    {
      id: "breakdown",
      label: "Breakdown",
      summary: "What you receive, what is optional and what is quoted.",
      content: (
        <AttProductBreakdown
          groups={detail.breakdown}
          supplierNotice={detail.supplierNotice}
        />
      ),
    },
    ...(detail.collection
      ? [
          {
            id: "collection",
            label: "Collection",
            summary: "The photographs available as prints.",
            content: <AttPhotographGrid collection={detail.collection} />,
          },
        ]
      : []),
    {
      id: "configure",
      label: "Configure",
      summary: "Choose options for this product.",
      content: <AttProductConfigurator />,
    },
    {
      id: "summary",
      label: "Summary",
      summary: "Your selections, as you make them.",
      content: <AttOrderSummary />,
    },
    {
      id: "enquiry",
      label: "Enquiry",
      summary: "Send it as a quote request.",
      content: <AttEnquiryPanel />,
    },
  ];

  return (
    <>
      <AttScrollFx />

      {/* HERO */}
      <AttSection>
        <AttContainer>
          <div
            data-fx="text"
            className="mb-[var(--att-sp-lg)] flex items-center justify-between gap-4"
          >
            <Link
              href="/shop"
              className="att-label group inline-flex items-center gap-2 transition-colors hover:text-[var(--att-signal)]!"
            >
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              >
                ←
              </span>
              All products
            </Link>
            <p className="att-index">{product.category}</p>
          </div>

          <div className="mx-auto flex max-w-[64rem] flex-col items-center text-center">
            <h1 data-fx="title" className="att-mega text-balance">
              {product.name}
            </h1>
            <p
              data-fx="text"
              className="att-body mt-[var(--att-sp-md)] max-w-[44rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-balance text-[var(--att-black)]/85!"
            >
              {detail.headline}
            </p>
          </div>

          <div className="mx-auto mt-[var(--att-sp-lg)] flex max-w-xl flex-col gap-[var(--att-sp-md)] text-left">
            <div data-fx="text">
              <p className="att-eyebrow mb-[var(--att-sp-sm)]">About</p>
              <p className="att-body text-[var(--att-black)]/70!">
                {product.description}
              </p>
            </div>

            <div data-fx="text" className="flex flex-wrap items-center gap-3">
              <AttButton href="#configure" arrow>
                {detail.cta}
              </AttButton>
              <AttButton href="/shop" variant="secondary">
                View all products
              </AttButton>
              <p className="att-label w-full sm:w-auto">{product.priceLabel}</p>
            </div>
          </div>

          {/* COVER */}
          <div
            data-fx="text"
            className="relative mt-[var(--att-sp-lg)] aspect-[4/3] w-full overflow-hidden bg-[var(--att-ink)] sm:aspect-[16/9] lg:mt-[var(--att-sp-xl)] lg:aspect-[2/1]"
          >
            {product.image ? (
              <Image
                src={product.image.src}
                alt={product.image.alt}
                fill
                priority
                quality={85}
                sizes="(min-width:1618px) 1500px, 92vw"
                className="object-cover"
                style={
                  product.image.position
                    ? { objectPosition: product.image.position }
                    : undefined
                }
              />
            ) : (
              <AttArtwork tone={product.tone} />
            )}
          </div>

          {detail.gallery && detail.gallery.length > 0 && (
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {detail.gallery.map((img) => (
                <li
                  key={img.src}
                  className="relative aspect-[4/3] overflow-hidden bg-[var(--att-ink)]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw"
                    className="object-cover"
                    style={
                      img.position ? { objectPosition: img.position } : undefined
                    }
                  />
                </li>
              ))}
            </ul>
          )}
        </AttContainer>
      </AttSection>

      <div className="h-px bg-[var(--att-line)]" />

      {/* BODY — breakdown → configure → summary → enquiry */}
      <AttConfiguratorProvider product={product}>
        <AttProjectLayout
          sections={sections}
          sidebarFooter={
            <div>
              <p className="att-eyebrow mb-3">Pricing</p>
              <p className="att-mono border border-[var(--att-line)] px-2 py-1 text-[0.65rem] uppercase tracking-wide">
                {product.priceLabel}
              </p>
            </div>
          }
        />
      </AttConfiguratorProvider>

      {/* CTA */}
      <AttSection className="att-on-dark">
        <AttContainer>
          <div className="att-split">
            <h2 data-fx="title" className="att-mega">
              Need something that isn&apos;t listed
              <span className="att-dot" aria-hidden="true" />
            </h2>
            <div
              data-fx="text"
              className="max-w-[26.18rem] lg:justify-self-end"
            >
              <p className="att-body text-[var(--att-fs-1)]! text-[var(--att-paper)]/70!">
                Send us the brief. We&apos;ll figure out the production.
              </p>
              <div className="mt-[var(--att-sp-md)]">
                <AttButton href="/request-a-quote" arrow>
                  Start a project
                </AttButton>
              </div>
            </div>
          </div>
        </AttContainer>
      </AttSection>
    </>
  );
}

/* ------------------------------------------------------------------ *
 * Original product page — unchanged, for products without `detail`.
 * ------------------------------------------------------------------ */

function SimpleProductView({ product }: { product: ShopProduct }) {
  return (
    <AttSection>
      <AttContainer>
        <Link
          href="/shop"
          className="att-label group mb-[var(--att-sp-lg)] inline-flex items-center gap-2 transition-colors hover:text-[var(--att-signal)]!"
        >
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-x-1"
          >
            ←
          </span>
          All products
        </Link>

        <div className="att-split lg:items-start!">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--att-ink)]">
            {product.image ? (
              <Image
                src={product.image.src}
                alt={product.image.alt}
                fill
                priority
                sizes="(min-width:1024px) 60vw, 100vw"
                className="object-cover"
                style={
                  product.image.position
                    ? { objectPosition: product.image.position }
                    : undefined
                }
              />
            ) : (
              <AttArtwork tone={product.tone} />
            )}
          </div>

          <div className="max-w-[26.18rem] lg:justify-self-end">
            <p className="att-eyebrow mb-[var(--att-sp-md)]">
              {product.category}
            </p>
            <h1 className="att-mega">{product.name}</h1>
            <p className="att-body mt-[var(--att-sp-md)] text-[var(--att-black)]/70!">
              {product.description}
            </p>

            <p className="att-eyebrow mb-[var(--att-sp-sm)] mt-[var(--att-sp-lg)]">
              Includes
            </p>
            <ul className="flex flex-wrap gap-2">
              {product.features.map((feature) => (
                <li
                  key={feature}
                  className="att-mono border border-[var(--att-line)] px-3 py-1.5 text-xs uppercase tracking-wide"
                >
                  {feature}
                </li>
              ))}
            </ul>

            <p className="att-label mt-[var(--att-sp-lg)]">
              {product.priceLabel}
            </p>
            <div className="mt-[var(--att-sp-sm)] flex flex-wrap gap-3">
              <AttButton
                href={`/request-a-quote?product=${product.slug}`}
                arrow
              >
                Request a quote
              </AttButton>
              <AttButton href="/shop" variant="secondary">
                Back to shop
              </AttButton>
            </div>
          </div>
        </div>
      </AttContainer>
    </AttSection>
  );
}
__ATTLAB_EOF__

stage 'app/(site)/request-a-quote/page.tsx' <<'__ATTLAB_EOF__'
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttQuoteRequestForm } from "@/components/quotes/AttQuoteRequestForm";
import { getShopProductBySlug } from "@/lib/content/shop-products";
import { enquiryPrefill } from "@/lib/shop/configurator";

// Metadata must live in a server component; the form itself is client-side.
export const metadata = {
  title: "Request a Quote",
  description: "Start a project with ATTLAB — tell us what you're making.",
};

type Param = string | string[] | undefined;
const first = (v: Param) => (typeof v === "string" ? v : undefined);

export default async function RequestAQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ product?: Param; qty?: Param; config?: Param }>;
}) {
  // /shop/[slug] links here with ?product=<slug> — prefill the project name.
  // Configurable products also pass ?qty= and ?config= (their summary).
  const { product, qty, config } = await searchParams;
  const slug = first(product);
  const selected = slug ? getShopProductBySlug(slug) : undefined;
  const prefill = selected
    ? enquiryPrefill(selected, { qty: first(qty), config: first(config) })
    : undefined;

  return (
    <>
      <AttPageHeader
        eyebrow="START A PROJECT"
        title="Have a brief?"
        description="Send it over. We'll figure out the production."
      />
      <AttSection>
        {/* Full-width container so the form's left edge lines up with the
            page header; the form lays out its own sidebar + panel. */}
        <AttContainer>
          <AttQuoteRequestForm
            initialValues={prefill?.values}
            initialWhatAreWeMaking={prefill?.making}
          />
        </AttContainer>
      </AttSection>
    </>
  );
}
__ATTLAB_EOF__

stage 'tests/shop/configurator.test.ts' <<'__ATTLAB_EOF__'
import { describe, it, expect } from "vitest";
import { getShopProductBySlug } from "@/lib/content/shop-products";
import {
  buildEnquiryHref,
  emptyValues,
  enquiryPrefill,
  isConfigurable,
  summaryRows,
  validateConfig,
  visibleFields,
  MAX_CONFIG_CHARS,
  type ConfigValues,
} from "@/lib/shop/configurator";

function product(slug: string) {
  const p = getShopProductBySlug(slug);
  if (!p || !isConfigurable(p)) throw new Error(`${slug} is not configurable`);
  return p;
}

describe("gift sets configurator", () => {
  const p = product("corporate-gift-sets");
  const f = p.detail.fields;

  it("requires package, components, quantity, branding and packaging", () => {
    const errors = validateConfig(f, emptyValues(f));
    expect(Object.keys(errors).sort()).toEqual(
      ["branding", "components", "package", "packaging", "quantity"].sort(),
    );
  });

  it("validates quantity bounds and whole numbers", () => {
    const base: ConfigValues = { ...emptyValues(f), quantity: "0" };
    expect(validateConfig(f, base).quantity).toMatch(/minimum/i);
    expect(validateConfig(f, { ...base, quantity: "12.5" }).quantity).toMatch(
      /whole number/i,
    );
    expect(validateConfig(f, { ...base, quantity: "999999" }).quantity).toMatch(
      /or fewer/i,
    );
    expect(validateConfig(f, { ...base, quantity: "25" }).quantity).toBeUndefined();
  });

  it("keeps optional extras out of the summary unless selected", () => {
    const values: ConfigValues = {
      ...emptyValues(f),
      package: "executive",
      components: ["notebook", "pen"],
      quantity: "40",
    };
    const labels = summaryRows(f, values).map((r) => r.label);
    expect(labels).not.toContain("Optional extras");

    const withExtra = summaryRows(f, { ...values, extras: ["tote"] });
    expect(withExtra.find((r) => r.label === "Optional extras")?.value).toBe(
      "Tote bag",
    );
  });
});

describe("welcome kits conditional fields", () => {
  const p = product("employee-welcome-kits");
  const f = p.detail.fields;
  const ids = (v: ConfigValues) => visibleFields(f, v).map((x) => x.id);

  it("shows kit items only for a custom kit", () => {
    const v = emptyValues(f);
    expect(ids(v)).not.toContain("items");
    expect(ids({ ...v, kit: "custom" })).toContain("items");
    expect(ids({ ...v, kit: "base" })).not.toContain("items");
  });

  it("shows apparel fields for the base kit, or a custom kit with apparel", () => {
    const v = emptyValues(f);
    expect(ids({ ...v, kit: "base" })).toContain("sizes");
    expect(ids({ ...v, kit: "custom", items: ["card"] })).not.toContain("sizes");
    expect(ids({ ...v, kit: "custom", items: ["apparel"] })).toContain("sizes");
  });

  it("requires sizes to add up to the number of recipients", () => {
    const v: ConfigValues = {
      ...emptyValues(f),
      kit: "base",
      recipients: "10",
      garment: "polo",
      names: "none",
      sizes: { m: 4, l: 4 },
    };
    expect(validateConfig(f, v).sizes).toMatch(/add up to 8/);
    expect(
      validateConfig(f, { ...v, sizes: { m: 6, l: 4 } }).sizes,
    ).toBeUndefined();
  });

  it("does not validate hidden fields", () => {
    const v: ConfigValues = {
      ...emptyValues(f),
      kit: "custom",
      items: ["card"],
      recipients: "5",
      names: "none",
    };
    const errors = validateConfig(f, v);
    expect(errors.sizes).toBeUndefined();
    expect(errors.garment).toBeUndefined();
  });
});

describe("landscape prints", () => {
  const p = product("kenya-landscape-prints");
  const f = p.detail.fields;

  it("shows frame options only when framed", () => {
    const v = emptyValues(f);
    const shown = (x: ConfigValues) => visibleFields(f, x).map((i) => i.id);
    expect(shown({ ...v, framing: "unframed" })).not.toContain("frame-finish");
    expect(shown({ ...v, framing: "framed" })).toContain("frame-finish");
    expect(shown({ ...v, framing: "framed" })).toContain("mounting");
  });
});

describe("stationery", () => {
  const p = product("corporate-stationery");
  const f = p.detail.fields;

  it("needs at least one item quantity", () => {
    const v = emptyValues(f);
    expect(validateConfig(f, v).items).toMatch(/at least one/i);
    expect(
      validateConfig(f, { ...v, items: { letterheads: 100 } }).items,
    ).toBeUndefined();
  });

  it("summarises per-item quantities and skips zeros", () => {
    const rows = summaryRows(f, {
      ...emptyValues(f),
      items: { "business-cards": 500, letterheads: 0, envelopes: 250 },
    });
    expect(rows.find((r) => r.id === "items")?.value).toBe(
      "Business cards × 500; Branded envelopes × 250",
    );
  });
});

describe("enquiry hand-off", () => {
  const p = product("corporate-gift-sets");
  const f = p.detail.fields;
  const values: ConfigValues = {
    ...emptyValues(f),
    package: "signature",
    components: ["notebook"],
    quantity: "60",
    branding: ["advise"],
    packaging: "gift-box",
    message: "Thank you & congratulations",
  };

  it("carries product, quantity and configuration through the URL", () => {
    const href = buildEnquiryHref(p, values);
    const url = new URL(href, "https://example.test");
    expect(url.pathname).toBe("/request-a-quote");
    expect(url.searchParams.get("product")).toBe("corporate-gift-sets");
    expect(url.searchParams.get("qty")).toBe("60");
    const config = url.searchParams.get("config") ?? "";
    expect(config).toContain("Package: Signature");
    expect(config).toContain("Thank you & congratulations");
    expect(config).toContain("no price has been shown");
  });

  it("prefills the quote form from those parameters", () => {
    const config = new URL(buildEnquiryHref(p, values), "https://x.test")
      .searchParams.get("config")!;
    const prefill = enquiryPrefill(p, { qty: "60", config });
    expect(prefill.values.projectName).toBe("Corporate Gift Sets");
    expect(prefill.values.quantity).toBe("60");
    expect(prefill.values.description).toBe(config);
    expect(prefill.making).toBe("Print");
  });

  it("ignores bad quantities and caps oversized config", () => {
    const prefill = enquiryPrefill(p, {
      qty: "abc",
      config: "x".repeat(MAX_CONFIG_CHARS * 2),
    });
    expect(prefill.values.quantity).toBeUndefined();
    expect(prefill.values.description!.length).toBeLessThanOrEqual(
      MAX_CONFIG_CHARS,
    );
  });

  it("only prefills the project name for legacy products", () => {
    const legacy = getShopProductBySlug("custom-apparel")!;
    expect(enquiryPrefill(legacy, { qty: "5", config: "anything" })).toEqual({
      values: { projectName: "Studio Apparel" },
    });
  });
});
__ATTLAB_EOF__

stage 'tests/shop/shop-products.test.ts' <<'__ATTLAB_EOF__'
import { describe, it, expect } from "vitest";
import {
  getShopProductBySlug,
  shopProducts,
} from "@/lib/content/shop-products";
import { MAX_CONFIG_CHARS } from "@/lib/shop/configurator";
import { WHAT_ARE_WE_MAKING_OPTIONS } from "@/types/quote-request";

const REQUIRED_SLUGS = [
  "corporate-gift-sets",
  "corporate-stationery",
  "employee-welcome-kits",
  "hospitality-print-collection",
  "digital-business-cards",
  "kenya-landscape-prints",
];

describe("shop catalogue", () => {
  it("resolves every required product by slug", () => {
    for (const slug of REQUIRED_SLUGS) {
      expect(getShopProductBySlug(slug)?.detail).toBeDefined();
    }
  });

  it("keeps the legacy products and returns undefined for unknown slugs", () => {
    expect(getShopProductBySlug("custom-apparel")).toBeDefined();
    expect(getShopProductBySlug("event-conference-kits")).toBeDefined();
    expect(getShopProductBySlug("nope")).toBeUndefined();
  });

  it("has unique ids and slugs", () => {
    expect(new Set(shopProducts.map((p) => p.id)).size).toBe(shopProducts.length);
    expect(new Set(shopProducts.map((p) => p.slug)).size).toBe(shopProducts.length);
  });
});

describe("product detail schemas", () => {
  const configurable = shopProducts.filter((p) => p.detail);

  it.each(configurable.map((p) => [p.slug, p] as const))(
    "%s has a consistent configurator schema",
    (_slug, product) => {
      const { detail } = product;
      if (!detail) throw new Error("expected detail");

      expect(detail.pricingMode).toBe("enquiry");
      expect(WHAT_ARE_WE_MAKING_OPTIONS).toContain(detail.enquiryMaking);

      const ids = detail.fields.map((f) => f.id);
      expect(new Set(ids).size).toBe(ids.length);

      const seen = new Set<string>();
      for (const f of detail.fields) {
        // A conditional field may only depend on an earlier field.
        for (const c of f.showWhen ?? []) expect(seen.has(c.fieldId)).toBe(true);
        seen.add(f.id);

        if (f.type === "single" || f.type === "multi" || f.type === "counts") {
          const optionIds = f.options.map((o) => o.id);
          expect(new Set(optionIds).size).toBe(optionIds.length);
          expect(optionIds.length).toBeGreaterThan(0);
          if (f.type === "single" && f.showWhen) {
            for (const c of f.showWhen) {
              const dep = detail.fields.find((x) => x.id === c.fieldId);
              if (dep && "options" in dep) {
                for (const v of c.oneOf) {
                  expect(dep.options.map((o) => o.id)).toContain(v);
                }
              }
            }
          }
        }
        if (f.type === "quantity") expect(f.min).toBeGreaterThanOrEqual(1);
        if (f.type === "counts" && f.totalMustEqual) {
          expect(detail.fields.find((x) => x.id === f.totalMustEqual)?.type).toBe(
            "quantity",
          );
        }
      }

      // The configuration summary must always fit in the URL budget.
      const textBudget = detail.fields.reduce(
        (n, f) => n + (f.type === "text" ? f.maxLength : 0),
        0,
      );
      expect(textBudget).toBeLessThan(MAX_CONFIG_CHARS - 1000);
    },
  );

  it("never shows a price, currency or lead-time claim", () => {
    const text = JSON.stringify(configurable.map((p) => p.detail));
    expect(text).not.toMatch(/[$€£]|\b(KES|KSh|USD)\b|\bdiscount\b|\bin stock\b/i);
    expect(text).not.toMatch(/\b\d+\s*(working\s*)?(days?|weeks?)\b/i);
  });

  it("points the landscape photograph field at its collection", () => {
    const detail = getShopProductBySlug("kenya-landscape-prints")?.detail;
    const collection = detail?.collection;
    expect(collection).toBeDefined();
    const field = detail?.fields.find((f) => f.id === collection?.fieldId);
    expect(field?.type).toBe("single");
    if (field?.type === "single" && collection) {
      expect(field.options.map((o) => o.id)).toEqual(
        collection.photographs.map((p) => p.id),
      );
    }
    expect(
      new Set(collection?.photographs.map((p) => p.id)).size,
    ).toBe(collection?.photographs.length);
  });
});
__ATTLAB_EOF__

# ---------------------------------------------------------------------------
# Plan
# ---------------------------------------------------------------------------
# Files this script creates (skipped if already present and different).
NEW_FILES=(
  "lib/content/shop-product-details.ts"
  "lib/shop/configurator.ts"
  "components/shop/AttConfiguratorProvider.tsx"
  "components/shop/AttProductConfigurator.tsx"
  "components/shop/AttOrderSummary.tsx"
  "components/shop/AttEnquiryPanel.tsx"
  "components/shop/AttProductBreakdown.tsx"
  "components/shop/AttPhotographGrid.tsx"
  "tests/shop/configurator.test.ts"
  "tests/shop/shop-products.test.ts"
)

# Existing files this script replaces in full (backed up first).
REPLACE_FILES=(
  "types/shop.ts"
  "lib/content/shop-products.ts"
  "app/(site)/shop/[slug]/page.tsx"
  "app/(site)/request-a-quote/page.tsx"
)

# Existing file patched in place (one exact-match edit, backed up first).
FORM="components/quotes/AttQuoteRequestForm.tsx"

# Files that must already exist for the new code to work.
REQUIRED_EXISTING=(
  "package.json"
  "types/shop.ts"
  "types/quote-request.ts"
  "lib/content/shop-products.ts"
  "lib/constants/routes.ts"
  "lib/utils/cn.ts"
  "app/(site)/shop/page.tsx"
  "app/(site)/shop/[slug]/page.tsx"
  "app/(site)/request-a-quote/page.tsx"
  "app/(site)/work/[slug]/page.tsx"
  "components/quotes/AttQuoteRequestForm.tsx"
  "components/projects/AttProjectLayout.tsx"
  "components/buttons/AttButton.tsx"
  "components/layout/AttContainer.tsx"
  "components/layout/AttSection.tsx"
  "components/motion/AttScrollFx.tsx"
  "components/visuals/AttArtwork.tsx"
)

# ---------------------------------------------------------------------------
# Pre-flight checks (read-only)
# ---------------------------------------------------------------------------
say "Checking project..."

[[ -f package.json ]] || fail "package.json not found. Run this from the project root."
grep -q '"name": *"attlab"' package.json || fail "package.json is not the 'attlab' project."
grep -q '"next"' package.json            || fail "'next' is not a dependency — expected a Next.js project."
grep -q '"lucide-react"' package.json    || fail "'lucide-react' is not a dependency (the configurator uses it)."
command -v node >/dev/null 2>&1          || fail "node is required (it is already required by the project)."

for f in "${REQUIRED_EXISTING[@]}"; do
  [[ -f "$f" ]] || fail "Expected file is missing: $f"
done

# classify <path> -> original | updated | unknown
# 'original' = the file as it was before this script; 'updated' = as written by it.
classify() {
  local f="$1"
  case "$f" in
    "types/shop.ts")
      if grep -q 'ShopProductDetail' "$f"; then echo updated
      elif grep -q 'export type ShopProduct = {' "$f"; then echo original
      else echo unknown; fi ;;
    "lib/content/shop-products.ts")
      if grep -q 'shopProductDetails' "$f"; then echo updated
      elif grep -q 'export const shopProducts: ShopProduct\[\] = \[' "$f" \
        && grep -q 'export function getShopProductBySlug' "$f"; then echo original
      else echo unknown; fi ;;
    "app/(site)/shop/[slug]/page.tsx")
      if grep -q 'ConfigurableProductView' "$f"; then echo updated
      elif grep -q 'getShopProductBySlug(slug)' "$f" && grep -q 'product.features.map' "$f"; then echo original
      else echo unknown; fi ;;
    "app/(site)/request-a-quote/page.tsx")
      if grep -q 'enquiryPrefill' "$f"; then echo updated
      elif grep -q 'getShopProductBySlug(product)' "$f" && grep -q 'AttQuoteRequestForm' "$f"; then echo original
      else echo unknown; fi ;;
    *) echo unknown ;;
  esac
}

for f in "${REPLACE_FILES[@]}"; do
  [[ "$(classify "$f")" != "unknown" ]] || fail "$f does not look like the version this script was written for. Review it manually (or send it over) before applying."
done

# The quote form patch: state check via node (exact-match on one block).
form_patch() { # form_patch check|apply
  node - "$FORM" "$1" <<'NODE'
const fs = require("fs");
const [file, mode] = process.argv.slice(2);
const src = fs.readFileSync(file, "utf8");
const before = `export function AttQuoteRequestForm({
  initialValues,
}: {
  /** Optional prefill, e.g. the product a visitor enquired about from /shop. */
  initialValues?: Partial<QuoteRequestDetails>;
} = {}) {
  const [step, setStep] = useState(1);
  const [whatAreWeMaking, setWhatAreWeMaking] = useState<string>("");`;
const after = `export function AttQuoteRequestForm({
  initialValues,
  initialWhatAreWeMaking,
}: {
  /** Optional prefill, e.g. the product a visitor enquired about from /shop. */
  initialValues?: Partial<QuoteRequestDetails>;
  /** Optional preselected "What are we making?" option, e.g. from a Shop enquiry. */
  initialWhatAreWeMaking?: string;
} = {}) {
  const [step, setStep] = useState(1);
  const [whatAreWeMaking, setWhatAreWeMaking] = useState<string>(
    initialWhatAreWeMaking ?? "",
  );`;
if (src.includes("initialWhatAreWeMaking")) { console.log("patched"); process.exit(0); }
if (src.split(before).length !== 2) { console.log("mismatch"); process.exit(3); }
if (mode === "check") { console.log("original"); process.exit(0); }
fs.writeFileSync(file, src.replace(before, after));
console.log("applied");
NODE
}

FORM_STATE="$(form_patch check || true)"
[[ "$FORM_STATE" == "original" || "$FORM_STATE" == "patched" ]] \
  || fail "$FORM no longer matches the expected block, so it cannot be patched safely."

say "  Project looks right."
[[ $DRY_RUN -eq 1 ]] && say "  (dry run — nothing will be written)"

# ---------------------------------------------------------------------------
# Apply
# ---------------------------------------------------------------------------
CREATED=(); UPDATED=(); UNCHANGED=(); SKIPPED=(); BACKED_UP=()

backup() { # backup <relative-path>
  local rel="$1"
  [[ -f "$rel" ]] || return 0
  [[ $DRY_RUN -eq 1 ]] && return 0
  mkdir -p "$BACKUP_DIR/$(dirname "$rel")"
  cp -p "$rel" "$BACKUP_DIR/$rel"
  BACKED_UP+=("$rel")
}

put() { # put <relative-path>
  [[ $DRY_RUN -eq 1 ]] && return 0
  mkdir -p "$(dirname "$1")"
  cp "$STAGE/$1" "$1"
}

for rel in "${NEW_FILES[@]}"; do
  if [[ ! -e "$rel" ]]; then
    put "$rel"; CREATED+=("$rel")
  elif cmp -s "$STAGE/$rel" "$rel"; then
    UNCHANGED+=("$rel")
  elif [[ $FORCE -eq 1 ]]; then
    backup "$rel"; put "$rel"; UPDATED+=("$rel")
  else
    SKIPPED+=("$rel (exists and differs — edited since last run; use --force to overwrite)")
  fi
done

for rel in "${REPLACE_FILES[@]}"; do
  if cmp -s "$STAGE/$rel" "$rel"; then
    UNCHANGED+=("$rel")
  elif [[ "$(classify "$rel")" == "original" || $FORCE -eq 1 ]]; then
    backup "$rel"; put "$rel"; UPDATED+=("$rel")
  else
    SKIPPED+=("$rel (edited since last run; use --force to overwrite)")
  fi
done

if [[ "$FORM_STATE" == "patched" ]]; then
  UNCHANGED+=("$FORM")
else
  backup "$FORM"
  [[ $DRY_RUN -eq 1 ]] || form_patch apply >/dev/null
  UPDATED+=("$FORM")
fi

# ---------------------------------------------------------------------------
# Summary
# ---------------------------------------------------------------------------
print_list() { # print_list <title> <items...>
  local title="$1"; shift
  [[ $# -gt 0 ]] || return 0
  say ""; say "$title"
  for item in "$@"; do say "  $item"; done
}

say ""
MODE_LABEL=""; [[ $DRY_RUN -eq 1 ]] && MODE_LABEL=" (dry run)"
say "================ ATTLAB Shop update${MODE_LABEL} ================"
print_list "Created:"   ${CREATED[@]+"${CREATED[@]}"}
print_list "Updated:"   ${UPDATED[@]+"${UPDATED[@]}"}
print_list "Unchanged:" ${UNCHANGED[@]+"${UNCHANGED[@]}"}
print_list "Skipped:"   ${SKIPPED[@]+"${SKIPPED[@]}"}

if [[ $DRY_RUN -eq 0 && ${#BACKED_UP[@]} -gt 0 ]]; then
  say ""
  say "Backups of replaced files: ${BACKUP_DIR#$ROOT/}/"
  say "To undo, copy them back over the project, e.g.:"
  say "  cp -R \"${BACKUP_DIR#$ROOT/}/.\" ."
  say "(and delete the files listed under 'Created')"
fi

say ""
say "Nothing was installed, built or deployed. Next, run:"
say "  pnpm exec tsc --noEmit"
say "  pnpm lint"
say "  pnpm test"
say "  pnpm build"
say "  pnpm dev     # then open /shop/corporate-gift-sets and the other five slugs"
