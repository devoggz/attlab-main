import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl, pageMetadata, SITE_URL } from "@/lib/site";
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
import { isConfigurable } from "@/lib/shop/configurator";
import {
  getShopProductBySlug,
  shopProducts,
} from "@/lib/content/shop-products";
import type {
  ConfigurableShopProduct,
  ShopProduct,
  ShopProductImage,
} from "@/types/shop";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return shopProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getShopProductBySlug(slug);
  if (!product) return { title: "Product not found", robots: { index: false } };

  const title = product.detail?.seo?.title ?? product.name;
  const description =
    product.detail?.seo?.description ?? product.shortDescription;

  return pageMetadata({
    title,
    description,
    path: `/shop/${slug}`,
    images: product.image
      ? [{ url: product.image.src, alt: product.image.alt }]
      : undefined,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getShopProductBySlug(slug);

  if (!product) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            {
              "@type": "ListItem",
              position: 2,
              name: "Shop",
              item: absoluteUrl("/shop"),
            },
            {
              "@type": "ListItem",
              position: 3,
              name: product.name,
              item: absoluteUrl(`/shop/${slug}`),
            },
          ],
        }}
      />
      {isConfigurable(product) ? (
        <ConfigurableProductView product={product} />
      ) : (
        <SimpleProductView product={product} />
      )}
    </>
  );
}

/* ------------------------------------------------------------------ *
 * Shared pieces — both views use the same hero, the same kit chapter and
 * the same closing call to action, so every product page reads alike.
 * ------------------------------------------------------------------ */

/** Back link, centred title, one lead line, one paragraph, one action. */
function ProductHero({
  product,
  headline,
  cta,
  ctaHref,
  gallery,
}: {
  product: ShopProduct;
  headline: string;
  cta: string;
  ctaHref: string;
  gallery?: ShopProductImage[];
}) {
  return (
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

        <div className="mx-auto flex max-w-[56rem] flex-col items-center text-center">
          <h1 data-fx="title" className="att-mega text-balance">
            {product.name}
          </h1>
          <p
            data-fx="text"
            className="att-body mt-[var(--att-sp-md)] max-w-[40rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-balance text-[var(--att-black)]/85!"
          >
            {headline}
          </p>
          <p
            data-fx="text"
            className="att-body mt-[var(--att-sp-sm)] max-w-[34rem] text-[0.95rem]! text-balance text-[var(--att-black)]/65!"
          >
            {product.description}
          </p>
          <div
            data-fx="text"
            className="mt-[var(--att-sp-md)] flex flex-wrap items-center justify-center gap-x-5 gap-y-3"
          >
            <AttButton href={ctaHref} arrow>
              {cta}
            </AttButton>
            <p className="att-label">{product.priceLabel}</p>
          </div>
        </div>

        {/* COVER */}
        <div
          data-fx="text"
          className="relative mt-[var(--att-sp-lg)] aspect-[4/3] w-full overflow-hidden rounded-sm bg-[var(--att-ink)] sm:aspect-[16/9] lg:mt-[var(--att-sp-xl)] lg:aspect-[2/1]"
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

        {gallery && gallery.length > 0 && (
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((img) => (
              <li
                key={img.src}
                className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[var(--att-ink)]"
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
  );
}

function ClosingCta() {
  return (
    <AttSection className="att-on-dark">
      <AttContainer>
        <div className="att-split">
          <h2 data-fx="title" className="att-mega">
            Need something that isn&apos;t listed
            <span className="att-dot" aria-hidden="true" />
          </h2>
          <div data-fx="text" className="max-w-[26.18rem] lg:justify-self-end">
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
  );
}

/* ------------------------------------------------------------------ *
 * Editorial page + configurator. Same anatomy as /work/[slug]: centred
 * title, cover, then a sticky-sidebar body of two chapters —
 *   01 The kit      every piece, with its own mockup
 *   02 Configure    compact options, then the summary and enquiry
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
      label: product.kit ? "The kit" : "Details",
      summary: "What you receive, and what is quoted separately.",
      content: (
        <AttProductBreakdown
          kit={product.kit}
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
      summary: "Choose options, then send them as a quote request.",
      children: [{ id: "summary", label: "Summary" }],
      content: (
        <>
          <AttProductConfigurator />
          <AttOrderSummary />
        </>
      ),
    },
  ];

  return (
    <>
      <AttScrollFx />

      <ProductHero
        product={product}
        headline={detail.headline}
        cta={detail.cta}
        ctaHref="#configure"
        gallery={detail.gallery}
      />

      <div className="h-px bg-[var(--att-line)]" />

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

      <ClosingCta />
    </>
  );
}

/* ------------------------------------------------------------------ *
 * Products without a configurator: the same hero and kit chapter, with
 * the quote request as the single action.
 * ------------------------------------------------------------------ */

function SimpleProductView({ product }: { product: ShopProduct }) {
  const quoteHref = `/request-a-quote?product=${product.slug}`;

  return (
    <>
      <AttScrollFx />

      <ProductHero
        product={product}
        headline={product.shortDescription}
        cta="Request a quote"
        ctaHref={quoteHref}
      />

      <div className="h-px bg-[var(--att-line)]" />

      <AttSection>
        <AttContainer>
          {product.kit ? (
            <AttProductBreakdown kit={product.kit} groups={[]} />
          ) : (
            <div>
              <p className="att-eyebrow mb-[var(--att-sp-sm)]">Includes</p>
              <ul className="flex flex-wrap gap-2">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="att-mono rounded-full border border-[var(--att-line)] px-3 py-1.5 text-[0.7rem] uppercase tracking-wide"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-[var(--att-sp-lg)] flex flex-wrap items-center gap-3 border-t border-[var(--att-line)] pt-[var(--att-sp-md)]">
            <AttButton href={quoteHref} arrow>
              Request a quote
            </AttButton>
            <AttButton href="/shop" variant="secondary">
              Back to shop
            </AttButton>
          </div>
        </AttContainer>
      </AttSection>

      <ClosingCta />
    </>
  );
}
