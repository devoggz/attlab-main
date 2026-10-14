import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttQuoteRequestForm } from "@/components/quotes/AttQuoteRequestForm";
import { AttScrollFx } from "@/components/motion/AttScrollFx";
import { getShopProductBySlug } from "@/lib/content/shop-products";
import { enquiryPrefill } from "@/lib/shop/configurator";

// Metadata must live in a server component; the form itself is client-side.
export const metadata: Metadata = pageMetadata({
  title: "Request a Quote",
  description:
    "Start a project with Attlab. Tell us what you're making and when you need it.",
  path: "/request-a-quote",
});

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
      <AttScrollFx />

      {/* INTRO */}
      <AttSection>
        <AttContainer>
          <p data-fx="text" className="att-eyebrow mb-(--att-sp-md)">
            Start a project
          </p>
          <h1 data-fx="title" className="att-mega">
            Have a
            <br />
            <span className="att-mega-accent">brief</span>
            <span className="att-dot" aria-hidden="true" />
            <span className="sr-only">?</span>
          </h1>

          <div className="mt-(--att-sp-lg) grid gap-(--att-sp-md) md:grid-cols-4 lg:mt-(--att-sp-xl)">
            <div
              data-fx="text"
              className="flex flex-col gap-(--att-sp-md) md:col-span-2 md:col-start-3 md:pl-2"
            >
              <p className="att-body text-[1.15rem]! leading-snug! md:text-[1.3rem]!">
                Tell us what you&apos;re making and when you need it.
              </p>
              <p className="att-body text-(--att-black)/70">
                We&apos;ll come back with questions, a first view on direction
                and a clear scope for the production.
              </p>
            </div>
          </div>
        </AttContainer>
      </AttSection>

      {/* FORM */}
      <AttSection className="border-t border-(--att-line)">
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
