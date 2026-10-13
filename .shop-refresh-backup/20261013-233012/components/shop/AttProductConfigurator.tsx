"use client";

import { Check, CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import {
  asCounts,
  asList,
  asText,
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
const inputBase =
  "block w-full border bg-[var(--att-paper)] px-3.5 py-3 text-base text-[var(--att-black)] " +
  "placeholder:text-[var(--att-black)]/60 outline-none transition-[border-color,box-shadow] " +
  "focus:border-[var(--att-black)] focus:ring-4 focus:ring-[var(--att-signal)]/30";
const inputIdle =
  "border-[color-mix(in_srgb,var(--att-black)_45%,transparent)] hover:border-[var(--att-black)]";
const inputInvalid =
  "border-[color-mix(in_srgb,var(--att-signal)_65%,var(--att-black))]";
const errorColor =
  "text-[color-mix(in_srgb,var(--att-signal)_65%,var(--att-black))]";
const muted = "text-[var(--att-black)]/70";

function Shell({
  field,
  error,
  group,
  children,
}: {
  field: ShopConfiguratorField;
  error?: string;
  /** Radio / checkbox / counts groups get a fieldset; inputs get a label. */
  group?: boolean;
  children: React.ReactNode;
}) {
  const describedBy =
    [field.helper ? `help-${field.id}` : "", error ? `error-${field.id}` : ""]
      .filter(Boolean)
      .join(" ") || undefined;

  const heading = (
    <>
      <span className="text-base font-semibold text-[var(--att-black)]">
        {field.label}
      </span>
      {!field.required && (
        <span className={cn("ml-2 text-xs font-normal", muted)}>Optional</span>
      )}
    </>
  );

  const helper = field.helper ? (
    <p id={`help-${field.id}`} className={cn("mt-1 max-w-xl text-sm", muted)}>
      {field.helper}
    </p>
  ) : null;

  return (
    <div
      id={`field-${field.id}`}
      className="scroll-mt-28 border-t border-[var(--att-line)] pt-[var(--att-sp-md)]"
    >
      {group ? (
        <fieldset aria-describedby={describedBy}>
          <legend className="p-0">{heading}</legend>
          {helper}
          <div className="mt-4">{children}</div>
        </fieldset>
      ) : (
        <div>
          <label htmlFor={`input-${field.id}`} className="block">
            {heading}
          </label>
          {helper}
          <div className="mt-3">{children}</div>
        </div>
      )}
      {error && (
        <p
          id={`error-${field.id}`}
          role="alert"
          className={cn("mt-3 flex items-start gap-1.5 text-sm", errorColor)}
        >
          <CircleAlert size={16} className="mt-0.5 flex-none" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

function OptionTile({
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
        className={cn(
          "flex h-full items-start justify-between gap-3 border p-4 transition-colors duration-300",
          "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--att-signal)]",
          checked
            ? "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)]"
            : "border-[color-mix(in_srgb,var(--att-black)_45%,transparent)] bg-[var(--att-paper)] text-[var(--att-black)] hover:border-[var(--att-black)]",
        )}
      >
        <span>
          <span className="block text-base font-semibold">{option.label}</span>
          {option.note && (
            <span
              className={cn(
                "mt-1 block text-sm",
                checked ? "text-[var(--att-paper)]/75" : muted,
              )}
            >
              {option.note}
            </span>
          )}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "mt-0.5 grid size-5 flex-none place-items-center border",
            checked
              ? "border-[var(--att-signal)] bg-[var(--att-signal)] text-[#0a0a0a]"
              : "border-[var(--att-black)]/45",
          )}
        >
          {checked && <Check size={12} strokeWidth={3.5} />}
        </span>
      </span>
    </label>
  );
}

function SingleField({ field, error }: { field: ShopSingleField; error?: string }) {
  const { values, setValue } = useShopConfigurator();
  const current = asText(values[field.id]);
  return (
    <Shell field={field} error={error} group>
      <div className="grid gap-3 sm:grid-cols-2">
        {field.options.map((o) => (
          <OptionTile
            key={o.id}
            type="radio"
            name={`cfg-${field.id}`}
            option={o}
            checked={current === o.id}
            onChange={() => setValue(field.id, o.id)}
          />
        ))}
      </div>
    </Shell>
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
    <Shell field={field} error={error} group>
      <div className="grid gap-3 sm:grid-cols-2">
        {field.options.map((o) => (
          <OptionTile
            key={o.id}
            type="checkbox"
            name={`cfg-${field.id}`}
            option={o}
            checked={current.includes(o.id)}
            onChange={() => toggle(o.id)}
          />
        ))}
      </div>
    </Shell>
  );
}

function QuantityField({ field, error }: { field: ShopQuantityField; error?: string }) {
  const { values, setValue } = useShopConfigurator();
  return (
    <Shell field={field} error={error}>
      <div className="flex items-center gap-3">
        <input
          id={`input-${field.id}`}
          inputMode="numeric"
          autoComplete="off"
          value={asText(values[field.id])}
          onChange={(e) =>
            setValue(field.id, e.target.value.replace(/\D/g, "").slice(0, 9))
          }
          aria-invalid={error ? true : undefined}
          aria-describedby={
            [field.helper ? `help-${field.id}` : "", error ? `error-${field.id}` : ""]
              .filter(Boolean)
              .join(" ") || undefined
          }
          className={cn(inputBase, error ? inputInvalid : inputIdle, "max-w-[10rem]")}
        />
        {field.unit && <span className={cn("text-sm", muted)}>{field.unit}</span>}
      </div>
    </Shell>
  );
}

function CountsField({ field, error }: { field: ShopCountsField; error?: string }) {
  const { values, setValue } = useShopConfigurator();
  const counts = asCounts(values[field.id]);
  return (
    <Shell field={field} error={error} group>
      <ul className="divide-y divide-[var(--att-line)] border-y border-[var(--att-line)]">
        {field.options.map((o) => {
          const n = counts[o.id] ?? 0;
          const id = `input-${field.id}-${o.id}`;
          return (
            <li key={o.id} className="flex items-center justify-between gap-4 py-3">
              <label htmlFor={id} className="min-w-0">
                <span className="block text-base font-medium text-[var(--att-black)]">
                  {o.label}
                </span>
                {o.note && (
                  <span className={cn("block text-sm", muted)}>{o.note}</span>
                )}
              </label>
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
                className={cn(inputBase, inputIdle, "w-28 flex-none text-right")}
              />
            </li>
          );
        })}
      </ul>
    </Shell>
  );
}

function TextField({ field, error }: { field: ShopTextField; error?: string }) {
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
    className: cn(inputBase, error ? inputInvalid : inputIdle),
  };
  return (
    <Shell field={field} error={error}>
      {field.multiline ? (
        <textarea {...props} rows={3} className={cn(props.className, "resize-y")} />
      ) : (
        <input {...props} />
      )}
      {field.multiline && (
        <p className={cn("mt-1 text-right text-xs", muted)} aria-hidden="true">
          {value.length}/{field.maxLength}
        </p>
      )}
    </Shell>
  );
}

/** Section C — renders whichever controls the product's schema asks for. */
export function AttProductConfigurator() {
  const { fields, errors, showErrors } = useShopConfigurator();

  return (
    <div>
      <h2 data-fx="text" className="att-eyebrow mb-[var(--att-sp-md)]">
        Configure
      </h2>
      <p
        data-fx="text"
        className="att-body max-w-[38rem] text-[clamp(1.2rem,2.2vw,1.7rem)]! leading-snug! text-[var(--att-black)]/85!"
      >
        Choose your options. The summary updates as you go.
      </p>
      <p className={cn("att-body mt-[var(--att-sp-sm)] max-w-[38rem] text-[0.95rem]!", muted)}>
        Nothing is sent from this page and no price is calculated. Your
        selections carry over to a quote request.
      </p>

      <div className="mt-[var(--att-sp-lg)] flex flex-col gap-[var(--att-sp-md)]">
        {fields.map((field) => {
          const error = showErrors ? errors[field.id] : undefined;
          switch (field.type) {
            case "single":
              return <SingleField key={field.id} field={field} error={error} />;
            case "multi":
              return <MultiField key={field.id} field={field} error={error} />;
            case "quantity":
              return <QuantityField key={field.id} field={field} error={error} />;
            case "counts":
              return <CountsField key={field.id} field={field} error={error} />;
            case "text":
              return <TextField key={field.id} field={field} error={error} />;
          }
        })}
      </div>
    </div>
  );
}
