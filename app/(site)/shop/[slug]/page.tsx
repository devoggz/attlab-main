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
