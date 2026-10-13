"use client";

import { Check, CircleAlert, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import {
  asCounts,
  asList,
  asText,
  parseWholeNumber,
} from "@/lib/shop/configurator";
import { useShopConfigurator } from "@/components/shop/AttConfiguratorProvider";
import type {
  ShopConfiguratorField,
  ShopCountsField,
  ShopMultiField,
  ShopOption,
  ShopQuantityField,
  ShopSingleField,
  ShopTextField,
} from "@/types/shop";

/* Contrast tokens match the quote form: border ≥ 3:1, helper text ≥ 4.5:1. */
const borderIdle =
  "border-[color-mix(in_srgb,var(--att-black)_45%,transparent)] hover:border-[var(--att-black)]";
const borderInvalid =
  "border-[color-mix(in_srgb,var(--att-signal)_65%,var(--att-black))]";
const focusRing =
  "focus-within:border-[var(--att-black)] focus-within:ring-4 focus-within:ring-[var(--att-signal)]/30";
const errorColor =
  "text-[color-mix(in_srgb,var(--att-signal)_65%,var(--att-black))]";
const muted = "text-[var(--att-black)]/70";

const inputBase =
  "block w-full border bg-[var(--att-paper)] px-3 py-2 text-[0.9rem] text-[var(--att-black)] " +
  "placeholder:text-[var(--att-black)]/55 outline-none transition-[border-color,box-shadow] " +
  "focus:border-[var(--att-black)] focus:ring-4 focus:ring-[var(--att-signal)]/30";

/**
 * One row of the configurator: the label on the left, the control on the
 * right (stacked on small screens). Rows are hairline-separated and kept
 * tight, so a whole product fits in about one screen.
 */
function Row({
  field,
  error,
  group,
  stacked,
  bare,
  children,
}: {
  field: ShopConfiguratorField;
  error?: string;
  /** Radio / checkbox / counts get a labelled group; inputs get a label. */
  group?: boolean;
  /** Label above the control instead of beside it. */
  stacked?: boolean;
  /** No top rule — used inside a run of text fields. */
  bare?: boolean;
  children: React.ReactNode;
}) {
  const describedBy =
    [field.helper ? `help-${field.id}` : "", error ? `error-${field.id}` : ""]
      .filter(Boolean)
      .join(" ") || undefined;

  const title = (
    <>
      <span
        id={`label-${field.id}`}
        className="text-[0.9rem] font-semibold leading-snug text-[var(--att-black)]"
      >
        {field.label}
      </span>
      {!field.required && (
        <span className={cn("block text-[0.7rem]", muted)}>Optional</span>
      )}
    </>
  );

  return (
    <div
      id={`field-${field.id}`}
      className={cn(
        "scroll-mt-28 py-3.5",
        !bare && "border-t border-[var(--att-line)]",
        !stacked &&
          "sm:grid sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-start sm:gap-x-6",
      )}
    >
      <div className={cn(!stacked && "sm:pt-1.5")}>
        {group ? (
          title
        ) : (
          <label htmlFor={`input-${field.id}`} className="block">
            {title}
          </label>
        )}
      </div>

      <div
        role={group ? "group" : undefined}
        aria-labelledby={group ? `label-${field.id}` : undefined}
        aria-describedby={group ? describedBy : undefined}
        className="mt-2 min-w-0 sm:mt-0"
      >
        {children}
        {field.helper && (
          <p
            id={`help-${field.id}`}
            className={cn("mt-2 max-w-xl text-[0.78rem] leading-snug", muted)}
          >
            {field.helper}
          </p>
        )}
        {error && (
          <p
            id={`error-${field.id}`}
            role="alert"
            className={cn(
              "mt-2 flex items-start gap-1.5 text-[0.82rem]",
              errorColor,
            )}
          >
            <CircleAlert
              size={14}
              className="mt-0.5 flex-none"
              aria-hidden="true"
            />
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

/** A pill the customer taps — radio for one choice, checkbox for several. */
function Chip({
  type,
  name,
  option,
  checked,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: string;
  option: ShopOption;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="relative block cursor-pointer">
      <input
        type={type}
        name={name}
        value={option.id}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        title={option.note}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[0.82rem] font-medium leading-none transition-colors duration-300",
          "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--att-signal)]",
          checked
            ? "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)]"
            : cn("bg-transparent text-[var(--att-black)]", borderIdle),
        )}
      >
        {type === "checkbox" && checked && (
          <Check
            size={12}
            strokeWidth={3.5}
            className="-ml-0.5 text-[var(--att-signal)]"
            aria-hidden="true"
          />
        )}
        {option.label}
      </span>
    </label>
  );
}

function SingleField({ field, error }: { field: ShopSingleField; error?: string }) {
  const { values, setValue } = useShopConfigurator();
  const current = asText(values[field.id]);
  const note = field.options.find((o) => o.id === current)?.note;
  return (
    <Row field={field} error={error} group>
      <div className="flex flex-wrap gap-2">
        {field.options.map((o) => (
          <Chip
            key={o.id}
            type="radio"
            name={`cfg-${field.id}`}
            option={o}
            checked={current === o.id}
            onChange={() => setValue(field.id, o.id)}
          />
        ))}
      </div>
      {note && (
        <p className={cn("mt-2 max-w-xl text-[0.78rem] leading-snug", muted)}>
          {note}
        </p>
      )}
    </Row>
  );
}

function MultiField({ field, error }: { field: ShopMultiField; error?: string }) {
  const { values, setValue } = useShopConfigurator();
  const current = asList(values[field.id]);
  const toggle = (id: string) =>
    setValue(
      field.id,
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );
  return (
    <Row field={field} error={error} group>
      <div className="flex flex-wrap gap-2">
        {field.options.map((o) => (
          <Chip
            key={o.id}
            type="checkbox"
            name={`cfg-${field.id}`}
            option={o}
            checked={current.includes(o.id)}
            onChange={() => toggle(o.id)}
          />
        ))}
      </div>
    </Row>
  );
}

function QuantityField({ field, error }: { field: ShopQuantityField; error?: string }) {
  const { values, setValue } = useShopConfigurator();
  const raw = asText(values[field.id]);
  const n = parseWholeNumber(raw);
  const ceiling = field.max ?? 999_999_999;

  const step = (delta: number) => {
    const next = n === null ? field.min : Math.min(ceiling, Math.max(field.min, n + delta));
    setValue(field.id, String(next));
  };

  const stepper =
    "grid size-9 flex-none place-items-center rounded-full text-[var(--att-black)] transition-colors hover:text-[var(--att-signal)] disabled:opacity-30 disabled:hover:text-[var(--att-black)]";

  return (
    <Row field={field} error={error}>
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "inline-flex items-center rounded-full border bg-[var(--att-paper)] p-0.5 transition-[border-color,box-shadow]",
            error ? borderInvalid : borderIdle,
            focusRing,
          )}
        >
          <button
            type="button"
            aria-label={`Decrease ${field.label}`}
            onClick={() => step(-1)}
            disabled={n !== null && n <= field.min}
            className={stepper}
          >
            <Minus size={14} aria-hidden="true" />
          </button>
          <input
            id={`input-${field.id}`}
            inputMode="numeric"
            autoComplete="off"
            placeholder="0"
            value={raw}
            onChange={(e) =>
              setValue(field.id, e.target.value.replace(/\D/g, "").slice(0, 9))
            }
            aria-invalid={error ? true : undefined}
            aria-describedby={
              [field.helper ? `help-${field.id}` : "", error ? `error-${field.id}` : ""]
                .filter(Boolean)
                .join(" ") || undefined
            }
            className="w-16 bg-transparent text-center text-[0.95rem] font-semibold text-[var(--att-black)] outline-none placeholder:font-normal placeholder:text-[var(--att-black)]/45"
          />
          <button
            type="button"
            aria-label={`Increase ${field.label}`}
            onClick={() => step(1)}
            disabled={n !== null && n >= ceiling}
            className={stepper}
          >
            <Plus size={14} aria-hidden="true" />
          </button>
        </div>
        {field.unit && <span className={cn("text-[0.82rem]", muted)}>{field.unit}</span>}
      </div>
    </Row>
  );
}

function CountsField({ field, error }: { field: ShopCountsField; error?: string }) {
  const { values, setValue } = useShopConfigurator();
  const counts = asCounts(values[field.id]);
  // Short labels (sizes: XS, S, M…) sit in a tight row; long ones in two columns.
  const short = field.options.every((o) => o.label.length <= 4 && !o.note);

  return (
    <Row field={field} error={error} group>
      <ul
        className={cn(
          "grid gap-2",
          short ? "grid-cols-3 sm:grid-cols-6" : "grid-cols-1 sm:grid-cols-2",
        )}
      >
        {field.options.map((o) => {
          const n = counts[o.id] ?? 0;
          const id = `input-${field.id}-${o.id}`;
          return (
            <li key={o.id}>
              <label
                htmlFor={id}
                className={cn(
                  "flex border bg-[var(--att-paper)] px-3 py-1.5 text-[0.82rem] transition-[border-color,box-shadow]",
                  focusRing,
                  n > 0
                    ? "border-[var(--att-black)]"
                    : borderIdle,
                  short
                    ? "flex-col items-center gap-0.5"
                    : "items-center justify-between gap-3",
                )}
              >
                <span className="min-w-0 font-medium leading-tight text-[var(--att-black)]">
                  {o.label}
                  {o.note && (
                    <span className={cn("block text-[0.7rem] font-normal", muted)}>
                      {o.note}
                    </span>
                  )}
                </span>
                <input
                  id={id}
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="0"
                  value={n > 0 ? String(n) : ""}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, "").slice(0, 9);
                    setValue(field.id, {
                      ...counts,
                      [o.id]: digits ? Number(digits) : 0,
                    });
                  }}
                  className={cn(
                    "flex-none bg-transparent text-[0.95rem] font-semibold text-[var(--att-black)] outline-none placeholder:font-normal placeholder:text-[var(--att-black)]/40",
                    short ? "w-full text-center" : "w-16 text-right",
                  )}
                />
              </label>
            </li>
          );
        })}
      </ul>
    </Row>
  );
}

function TextField({
  field,
  error,
  inRun,
}: {
  field: ShopTextField;
  error?: string;
  /** Part of a run of text fields laid out two to a row. */
  inRun?: boolean;
}) {
  const { values, setValue } = useShopConfigurator();
  const value = asText(values[field.id]);
  const props = {
    id: `input-${field.id}`,
    value,
    placeholder: field.placeholder,
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => setValue(field.id, e.target.value),
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby":
      [field.helper ? `help-${field.id}` : "", error ? `error-${field.id}` : ""]
        .filter(Boolean)
        .join(" ") || undefined,
    className: cn(inputBase, error ? borderInvalid : borderIdle),
  };
  const nearLimit = value.length >= field.maxLength * 0.8;
  return (
    <Row field={field} error={error} stacked={inRun} bare={inRun}>
      {field.multiline ? (
        <textarea
          {...props}
          rows={2}
          className={cn(props.className, "resize-y")}
        />
      ) : (
        <input {...props} />
      )}
      {field.multiline && nearLimit && (
        <p className={cn("mt-1 text-right text-[0.7rem]", muted)} aria-hidden="true">
          {value.length}/{field.maxLength}
        </p>
      )}
    </Row>
  );
}

type Block =
  | { kind: "field"; field: ShopConfiguratorField }
  | { kind: "texts"; fields: ShopTextField[] };

/** Consecutive text fields become one block, laid out two to a row. */
function toBlocks(fields: ShopConfiguratorField[]): Block[] {
  const blocks: Block[] = [];
  for (const field of fields) {
    const last = blocks[blocks.length - 1];
    if (field.type === "text") {
      if (last?.kind === "texts") last.fields.push(field);
      else blocks.push({ kind: "texts", fields: [field] });
    } else {
      blocks.push({ kind: "field", field });
    }
  }
  return blocks;
}

/** Chapter 02 — renders whichever controls the product's schema asks for. */
export function AttProductConfigurator() {
  const { fields, errors, showErrors } = useShopConfigurator();
  const blocks = toBlocks(fields);
  const err = (id: string) => (showErrors ? errors[id] : undefined);

  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        Configure
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        Choose your options.
      </p>
      <p className={cn("att-body mt-[var(--att-sp-xs)] max-w-[38rem] text-[0.9rem]!", muted)}>
        Your selection builds below and carries over to a quote request.
      </p>

      <div className="mt-[var(--att-sp-md)] border-b border-[var(--att-line)]">
        {blocks.map((block) => {
          if (block.kind === "texts") {
            const key = block.fields.map((f) => f.id).join("+");
            return (
              <div
                key={key}
                className="grid gap-x-6 border-t border-[var(--att-line)] sm:grid-cols-2"
              >
                {block.fields.map((f) => (
                  <TextField key={f.id} field={f} error={err(f.id)} inRun />
                ))}
              </div>
            );
          }
          const { field } = block;
          switch (field.type) {
            case "single":
              return <SingleField key={field.id} field={field} error={err(field.id)} />;
            case "multi":
              return <MultiField key={field.id} field={field} error={err(field.id)} />;
            case "quantity":
              return <QuantityField key={field.id} field={field} error={err(field.id)} />;
            case "counts":
              return <CountsField key={field.id} field={field} error={err(field.id)} />;
            case "text":
              return null;
          }
        })}
      </div>
    </div>
  );
}
