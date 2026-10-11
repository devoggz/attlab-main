import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttButton } from "@/components/buttons/AttButton";
import { AttArtwork } from "@/components/visuals/AttArtwork";
import {
  getShopProductBySlug,
  shopProducts,
} from "@/lib/content/shop-products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return shopProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getShopProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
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
