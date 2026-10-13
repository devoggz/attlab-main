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
) => {
  const id = `KLP-${String(n).padStart(3, "0")}`;
  return {
    id,
    title: theme,
    location: "To be confirmed",
    description: "Placeholder entry — photograph, location and description to be added.",
    // Placeholder file: /public/images/shop/kenya-landscape-prints/photographs/ (1800 × 1200)
    image: {
      src: `/images/shop/kenya-landscape-prints/photographs/${id}.jpg`,
      alt: `${theme} — placeholder`,
    },
    tone,
    formats: ["To be confirmed"],
    licensing: "To be confirmed",
    placeholder: true,
  };
};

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
