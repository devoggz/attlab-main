/**
 * Shop catalogue — the single source of truth for /shop and /shop/[slug].
 * Edit copy, features and images here; no page component needs to change.
 *
 * Not related to the staff pricing `Product` in types/admin.ts / seed.ts —
 * that one holds internal unit costs; this one is the public catalogue.
 *
 * Images (temporary placeholders): each product points at
 * /public/images/shop/<slug>/cover.jpg, currently a flat illustration.
 * To use real photography, overwrite that file (keep the name, 4:3 landscape,
 * about 1600 × 1200) and update the alt text below. No code changes needed.
 *
 * Prices: none are confirmed, so every product is enquiry-based.
 */
import type { ShopProduct, ShopProductImage } from "@/types/shop";

const REQUEST_A_QUOTE = "Request a quote";

const shopImage = (slug: string, alt: string): ShopProductImage => ({
  src: `/images/shop/${slug}/cover.jpg`,
  alt,
});

export const shopProducts: ShopProduct[] = [
  {
    id: "shop-001",
    slug: "corporate-gift-sets",
    name: "Signature Gift Box",
    shortDescription:
      "Considered gifting for clients and leadership, boxed in packaging made for your brand.",
    description:
      "A considered gift for the people who matter most to your business. A premium notebook, a metal pen, drinkware and desk pieces, arranged and presented in packaging made for your brand — for clients, executives and your own team.",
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
    name: "Identity Stationery Suite",
    shortDescription:
      "Business cards, letterheads, envelopes and folders, produced as one coordinated set.",
    description:
      "Every first impression, produced as one coordinated set. Premium business cards, letterheads, envelopes, presentation folders and branded notepads that carry your identity consistently across every desk and every meeting.",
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
    name: "The First Day Kit",
    shortDescription:
      "A welcome that sets the tone — branded essentials, boxed for a new colleague.",
    description:
      "The first day sets the tone. A branded onboarding kit with a notebook, pen, apparel and drinkware, introduced by a welcome card and presented in custom packaging.",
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
    name: "Guest Print Collection",
    shortDescription:
      "Menus, welcome cards and room directories for hotels, restaurants, cafés and lodges.",
    description:
      "Print that shapes the guest experience, from the first welcome to the last course. Menus, guest welcome cards, room directories, table cards and branded packaging for hotels, restaurants, cafés and lodges.",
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
];

export function getShopProductBySlug(slug: string): ShopProduct | undefined {
  return shopProducts.find((p) => p.slug === slug);
}
