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
