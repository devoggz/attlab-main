import Image from "next/image";
import Link from "next/link";
import { AttArtwork } from "@/components/visuals/AttArtwork";
import type { ShopProduct } from "@/types/shop";

/**
 * Shop grid tile — same anatomy and motion classes as the home work tile
 * (.att-work-card / .att-work-media / .att-work-caption), so the zoom and
 * the desktop-only focus effect in globals.css apply here unchanged.
 */
export function AttProductCard({ product }: { product: ShopProduct }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="att-work-card group block outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--att-signal)]"
    >
      <div className="att-work-media relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[var(--att-ink)]">
        <div className="absolute inset-0">
          {product.image ? (
            <Image
              src={product.image.src}
              alt={product.image.alt}
              fill
              sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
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
      </div>

      <div className="att-work-caption mt-3">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="att-heading text-[0.9rem]! font-bold! normal-case! leading-snug! tracking-normal! text-(--att-black)!">
              {product.name}
            </h2>
            <p className="att-label mt-1 text-[0.65rem]! opacity-60">
              {product.category}
            </p>
          </div>
          <p className="att-label shrink-0 text-[0.65rem]! opacity-60">
            {product.priceLabel}
          </p>
        </div>
        <p className="att-body mt-3 max-w-md text-[0.9rem] text-[var(--att-black)]/70!">
          {product.shortDescription}
        </p>
        <p className="att-label mt-3 inline-flex items-center gap-2 text-[var(--att-black)]!">
          View product
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </p>
      </div>
    </Link>
  );
}
