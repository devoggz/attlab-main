import type { ArtTone } from "@/components/visuals/AttArtwork";

export type ShopProductImage = {
  /** Public path, e.g. "/images/shop/custom-apparel/cover.jpg" */
  src: string;
  alt: string;
  /** CSS object-position, e.g. "50% 30%" — which part survives the crop. */
  position?: string;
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
};
