"use client";

import Image from "next/image";
import { AttArtwork } from "@/components/visuals/AttArtwork";
import { useShopConfigurator } from "@/components/shop/AttConfiguratorProvider";
import { asText } from "@/lib/shop/configurator";
import { cn } from "@/lib/utils/cn";
import type { ShopCollection } from "@/types/shop";

/**
 * Collection section for photograph-led products. Choosing a photograph here
 * selects it in the configurator — it is the same field, not a second one.
 */
export function AttPhotographGrid({
  collection,
}: {
  collection: ShopCollection;
}) {
  const { values, setValue } = useShopConfigurator();
  const selected = asText(values[collection.fieldId]);

  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        Collection
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        Choose a photograph to configure.
      </p>

      <ul className="mt-[var(--att-sp-md)] flex flex-wrap gap-2">
        {collection.themes.map((theme) => (
          <li
            key={theme}
            className="att-mono rounded-full border border-[var(--att-line)] px-3 py-1.5 text-[0.7rem] uppercase tracking-wide"
          >
            {theme}
          </li>
        ))}
      </ul>

      <ul className="mt-[var(--att-sp-lg)] grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {collection.photographs.map((p) => {
          const on = selected === p.id;
          return (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setValue(collection.fieldId, p.id)}
                className={cn(
                  "block w-full text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--att-signal)]",
                )}
              >
                <span
                  className={cn(
                    "relative block aspect-[3/2] w-full overflow-hidden rounded-sm bg-[var(--att-ink)] outline-offset-0",
                    on && "outline-2 outline-[var(--att-signal)]",
                  )}
                >
                  {p.image ? (
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      fill
                      sizes="(min-width:1024px) 40vw, 100vw"
                      className="object-cover"
                      style={
                        p.image.position
                          ? { objectPosition: p.image.position }
                          : undefined
                      }
                    />
                  ) : (
                    <AttArtwork tone={p.tone} />
                  )}
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="att-heading text-[0.95rem]! font-bold! normal-case!">
                    {p.title}
                  </span>
                  <span className="att-index shrink-0">{p.id}</span>
                </span>
                <span className="att-label mt-1 block">
                  {p.location}
                  {p.placeholder ? " · Placeholder" : ""}
                </span>
                <span className="att-body mt-2 block text-[0.9rem]! text-[var(--att-black)]/70!">
                  {p.description}
                </span>
                {/* Formats and licensing appear once they are confirmed. */}
                {!p.placeholder && (
                  <>
                    <span className="att-label mt-2 block">
                      Formats: {p.formats.join(", ")}
                    </span>
                    <span className="att-label mt-1 block">
                      Licensing: {p.licensing}
                    </span>
                  </>
                )}
                <span className="att-label mt-3 block text-[var(--att-black)]!">
                  {on ? "Selected" : "Select this photograph"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
