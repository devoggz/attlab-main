import type {
  ShopKitItem,
  ShopKitItemStatus,
  ShopProduct,
  ShopProductImage,
} from "@/types/shop";
import { shopProductDetails } from "@/lib/content/shop-product-details";

const REQUEST_A_QUOTE = "Request a quote";

/**
 * IMAGES — every path below has a placeholder in /public/images/shop/ (see
 * IMAGES.md there for the size of each). To go live, overwrite the file with
 * the real mockup: same name, same folder, same proportions.
 *
 *   cover      /images/shop/<slug>/cover.jpg          2400 × 1200
 *   kit item   /images/shop/<slug>/kit/NN-<id>.jpg    1200 × 900
 */
const shopImage = (slug: string, alt: string): ShopProductImage => ({
  src: `/images/shop/${slug}/cover.jpg`,
  alt,
});

/** One piece of a kit. `n` is its position, and so its file-name prefix. */
const piece = (
  slug: string,
  n: number,
  id: string,
  name: string,
  description: string,
  status: ShopKitItemStatus = "included",
): ShopKitItem => ({
  id,
  name,
  description,
  status,
  image: {
    src: `/images/shop/${slug}/kit/${String(n).padStart(2, "0")}-${id}.jpg`,
    alt: `${name} — mockup`,
  },
});

const baseProducts: ShopProduct[] = [
  // Removed from the Shop for now — delete `hidden` to bring it back.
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
    hidden: true,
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
    image: shopImage("custom-apparel", "A white and a black branded T-shirt"),
    tone: "orange",
    kit: [
      piece(
        "custom-apparel",
        1,
        "tshirt",
        "Heavyweight T-shirt",
        "A heavyweight cotton tee cut for everyday wear, with your mark printed or embroidered.",
      ),
      piece(
        "custom-apparel",
        2,
        "polo",
        "Embroidered polo",
        "A smart-casual polo with your mark stitched at the chest, for teams who meet clients.",
      ),
      piece(
        "custom-apparel",
        3,
        "hoodie",
        "Hoodie",
        "An easy layer for cooler mornings and longer events, branded to match the rest of the range.",
      ),
      piece(
        "custom-apparel",
        4,
        "team-pieces",
        "Customised team pieces",
        "Names, roles or numbers added to individual garments, so a team reads as one.",
      ),
    ],
  },
  // Removed from the Shop for now — delete `hidden` to bring it back.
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
    hidden: true,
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
    kit: [
      piece(
        "employee-welcome-kits",
        1,
        "welcome-card",
        "Welcome card",
        "A short, personal note from the team, printed in your brand voice and ready to sign.",
      ),
      piece(
        "employee-welcome-kits",
        2,
        "notebook-pen",
        "Notebook and pen",
        "A branded pair for the first week of notes, and every week after.",
      ),
      piece(
        "employee-welcome-kits",
        3,
        "tshirt-polo",
        "T-shirt or polo",
        "A branded garment, so a new colleague can wear the team from day one.",
      ),
      piece(
        "employee-welcome-kits",
        4,
        "bottle",
        "Bottle or tumbler",
        "A reusable bottle carrying your mark, the piece most likely to live on a desk.",
      ),
      piece(
        "employee-welcome-kits",
        5,
        "packaging",
        "Welcome packaging",
        "Packaging made for the set, designed to be opened as a first impression.",
      ),
      piece(
        "employee-welcome-kits",
        6,
        "tote-bag",
        "Tote bag",
        "A carry-all that takes the kit home, and the laptop to work.",
        "optional",
      ),
      piece(
        "employee-welcome-kits",
        7,
        "laptop-sleeve",
        "Laptop sleeve",
        "A padded sleeve in your colours, for the device that comes with the job.",
        "optional",
      ),
    ],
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
    kit: [
      piece(
        "hospitality-print-collection",
        1,
        "menus",
        "Menus and drinks lists",
        "The printed face of the kitchen and the bar, set to your typography and house style.",
      ),
      piece(
        "hospitality-print-collection",
        2,
        "welcome-cards",
        "Guest welcome cards",
        "A first greeting for the room, on the pillow or at the desk.",
      ),
      piece(
        "hospitality-print-collection",
        3,
        "room-directories",
        "Room directories",
        "Services, contacts and house notes, in one clear guide for every room.",
      ),
      piece(
        "hospitality-print-collection",
        4,
        "table-cards",
        "Table cards and reserved signs",
        "Small details on the table that carry the brand through the meal.",
      ),
      piece(
        "hospitality-print-collection",
        5,
        "keycard-sleeves",
        "Key-card sleeves",
        "A branded sleeve for the first thing a guest is handed on arrival.",
      ),
      piece(
        "hospitality-print-collection",
        6,
        "takeaway-packaging",
        "Takeaway packaging",
        "Branded packaging that carries the experience out of the door.",
        "optional",
      ),
      piece(
        "hospitality-print-collection",
        7,
        "loyalty-cards",
        "Loyalty cards",
        "A small card that gives guests a reason to return.",
        "optional",
      ),
    ],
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
    kit: [
      piece(
        "event-conference-kits",
        1,
        "tote-bag",
        "Tote bag",
        "The carry-all that holds the rest, with your event identity printed large.",
      ),
      piece(
        "event-conference-kits",
        2,
        "programme",
        "Programme",
        "A printed running order and speaker guide, designed as part of the same system.",
      ),
      piece(
        "event-conference-kits",
        3,
        "name-badge",
        "Name badge",
        "Name and role, set clearly in your event typography.",
      ),
      piece(
        "event-conference-kits",
        4,
        "lanyard",
        "Lanyard",
        "A branded lanyard that carries the badge and the event colour.",
      ),
      piece(
        "event-conference-kits",
        5,
        "notebook-pen",
        "Notebook and pen",
        "A notebook and pen for the sessions, marked with the event identity.",
      ),
      piece(
        "event-conference-kits",
        6,
        "certificate",
        "Certificate",
        "Attendance certificates, printed and ready to present.",
      ),
    ],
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
    image: shopImage(
      "digital-business-cards",
      "NFC business card beside a phone showing a digital profile",
    ),
    tone: "blue",
    kit: [
      piece(
        "digital-business-cards",
        1,
        "nfc-card",
        "NFC card or accessory",
        "A physical card or accessory that opens your profile with a single tap.",
        "quoted",
      ),
      piece(
        "digital-business-cards",
        2,
        "digital-profile",
        "Digital profile and QR code",
        "A shareable profile with a QR code, always up to date.",
        "quoted",
      ),
      piece(
        "digital-business-cards",
        3,
        "team-rollout",
        "Team rollout",
        "Matching profiles and cards for a whole team, set up consistently.",
        "quoted",
      ),
      piece(
        "digital-business-cards",
        4,
        "software-plan",
        "Software plan",
        "Optional plans that add features such as lead capture and analytics.",
        "quoted",
      ),
    ],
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
    image: shopImage(
      "kenya-landscape-prints",
      "Panoramic print of a Kenyan landscape, framed on a wall",
    ),
    tone: "green",
  },
];

/** Every product, including those switched off with `hidden`. */
export const allShopProducts: ShopProduct[] = baseProducts.map((product) => {
  const detail = shopProductDetails[product.slug];
  return detail ? { ...product, detail } : product;
});

/** What the Shop shows: every product that is not `hidden`. */
export const shopProducts: ShopProduct[] = allShopProducts.filter(
  (product) => !product.hidden,
);

export function getShopProductBySlug(slug: string): ShopProduct | undefined {
  return shopProducts.find((p) => p.slug === slug);
}
