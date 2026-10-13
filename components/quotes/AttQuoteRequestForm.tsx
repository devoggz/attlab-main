"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ChevronDown,
  CircleAlert,
  CircleCheck,
  Plus,
} from "lucide-react";
import { AttButton } from "@/components/buttons/AttButton";
import { AttFileUpload } from "@/components/forms/AttFileUpload";
import {
  quoteRequestDetailsSchema,
  type QuoteRequestDetails,
} from "@/lib/validation/quote-request";
import {
  submitQuoteRequest,
  QuoteRequestValidationError,
} from "@/lib/api/quote-requests";
import { ApiError } from "@/lib/api/client";
import { cn } from "@/lib/utils/cn";
import { WHAT_ARE_WE_MAKING_OPTIONS } from "@/types/quote-request";
import type { QuoteRequest } from "@/types/quote-request";

/* ------------------------------------------------------------------ *
 * Fields sit straight on the page: no fill, just a hairline underline
 * that darkens on hover and turns solid on focus. Every colour is a
 * theme variable, so light and dark both work.
 *   underline = foreground @ 40%  → ≥ 3:1 against the page (WCAG 1.4.11)
 *   helper    = foreground @ 70%  → ≥ 4.5:1
 * ------------------------------------------------------------------ */

const inputBase =
  "block w-full rounded-none border-0 border-b bg-transparent px-0 py-2.5 text-base text-(--att-black) " +
  "placeholder:text-(--att-black)/40 outline-none transition-[border-color,box-shadow] duration-300 " +
  "focus:border-(--att-black) focus:shadow-[0_1px_0_0_var(--att-black)] " +
  // keep browser autofill from painting a background behind the text
  "[&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_var(--att-paper)] " +
  "[&:-webkit-autofill]:[-webkit-text-fill-color:var(--att-black)]";
const inputIdle =
  "border-[color-mix(in_srgb,var(--att-black)_40%,transparent)] hover:border-(--att-black)";
const inputInvalid =
  "border-[color-mix(in_srgb,var(--att-signal)_65%,var(--att-black))]";
const errorColor =
  "text-[color-mix(in_srgb,var(--att-signal)_65%,var(--att-black))]";
const muted = "text-(--att-black)/70";

const SERVICE_HINTS: Record<string, string> = {
  Print: "Stationery, reports, posters and large format",
  Photography: "Events, portraits and brand imagery",
  Video: "Films, documentaries and social content",
  "Event production": "Launches, activations and live experiences",
  Campaign: "Multi-channel, from concept to rollout",
  Multiple: "A mix of the above",
  "Not sure": "We'll help you scope it",
};

type FieldName = keyof QuoteRequestDetails;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className={cn("mt-2 flex items-start gap-1.5 text-sm", errorColor)}
    >
      <CircleAlert size={16} className="mt-0.5 flex-none" aria-hidden="true" />
      {message}
    </p>
  );
}

function Field({
  name,
  label,
  optional,
  error,
  className,
  children,
}: {
  name: FieldName;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="att-label block">
        {label}
        {optional && (
          <span className="ml-2 font-normal normal-case tracking-normal opacity-70">
            Optional
          </span>
        )}
      </label>
      {children}
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

/** Small numbered heading that opens each block of the form. */
function BlockTitle({ index, title }: { index: string; title: string }) {
  return (
    <p className="att-eyebrow mb-(--att-sp-md)">
      <span className="att-index">{index}</span>
      {title}
    </p>
  );
}

/* ------------------------- service dropdown ------------------------- */

function ServiceSelect({
  value,
  onChange,
  error,
  buttonRef,
}: {
  value: string;
  onChange: (next: string) => void;
  error?: string;
  buttonRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const options = WHAT_ARE_WE_MAKING_OPTIONS as readonly string[];
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Keep the highlighted option visible when using the keyboard.
  useEffect(() => {
    if (!open || active < 0) return;
    document
      .getElementById(`service-opt-${active}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function openList() {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  }

  function choose(i: number) {
    onChange(options[i]);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(i + 1, options.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (active >= 0) choose(active);
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <span id="service-label" className="att-label block">
        What are we making?
      </span>
      <button
        ref={buttonRef}
        type="button"
        role="combobox"
        aria-labelledby="service-label service-value"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="service-list"
        aria-activedescendant={
          open && active >= 0 ? `service-opt-${active}` : undefined
        }
        aria-invalid={error ? true : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={cn(
          inputBase,
          error ? inputInvalid : inputIdle,
          "flex cursor-pointer items-center justify-between gap-3 text-left",
        )}
      >
        <span
          id="service-value"
          className={cn(!value && "text-(--att-black)/40")}
        >
          {value || "Choose a service"}
        </span>
        <ChevronDown
          size={18}
          aria-hidden="true"
          className={cn(
            "flex-none transition-transform duration-300",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <ul
          id="service-list"
          role="listbox"
          aria-labelledby="service-label"
          className="absolute inset-x-0 top-full z-30 mt-2 max-h-80 overflow-auto border border-(--att-line) bg-(--att-paper) py-1 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.35)]"
        >
          {options.map((option, i) => {
            const selected = option === value;
            return (
              <li
                key={option}
                id={`service-opt-${i}`}
                role="option"
                aria-selected={selected}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(i)}
                className={cn(
                  "flex cursor-pointer items-baseline justify-between gap-4 px-4 py-2.5 transition-colors",
                  active === i && "bg-(--att-black)/6",
                )}
              >
                <span>
                  <span className="block text-[0.95rem] font-medium text-(--att-black)">
                    {option}
                  </span>
                  <span className="block text-sm text-(--att-black)/60">
                    {SERVICE_HINTS[option]}
                  </span>
                </span>
                {selected && (
                  <span
                    aria-hidden="true"
                    className="size-2 flex-none bg-(--att-signal)"
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
      <FieldError id="service-error" message={error} />
    </div>
  );
}

/* ----------------------------- the form ----------------------------- */

export function AttQuoteRequestForm({
  initialValues,
  initialWhatAreWeMaking,
}: {
  /** Optional prefill, e.g. the product a visitor enquired about from /shop. */
  initialValues?: Partial<QuoteRequestDetails>;
  /** Optional preselected service, e.g. from a Shop enquiry. */
  initialWhatAreWeMaking?: string;
} = {}) {
  const [whatAreWeMaking, setWhatAreWeMaking] = useState<string>(
    initialWhatAreWeMaking ?? "",
  );
  const [whatError, setWhatError] = useState<string | undefined>();
  const [files, setFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | undefined>();
  const [result, setResult] = useState<QuoteRequest | null>(null);
  const [more, setMore] = useState(
    Boolean(
      initialValues?.quantity ||
        initialValues?.dimensions ||
        initialValues?.location ||
        initialValues?.requirements,
    ),
  );
  const serviceRef = useRef<HTMLButtonElement>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<QuoteRequestDetails>({
    resolver: zodResolver(quoteRequestDetailsSchema),
    mode: "onBlur",
    defaultValues: initialValues,
  });

  const values = watch();

  async function onValid(data: QuoteRequestDetails) {
    if (!whatAreWeMaking) {
      setWhatError("Choose a service to continue.");
      serviceRef.current?.focus();
      return;
    }
    setSubmitting(true);
    setSubmitError(undefined);
    try {
      const created = await submitQuoteRequest({
        whatAreWeMaking,
        ...data,
        documents: files,
      });
      setResult(created);
    } catch (err) {
      if (err instanceof QuoteRequestValidationError) {
        setSubmitError(
          err.fields.map((f) => f.message).join(" ") ||
            "Please check the form and try again.",
        );
      } else if (err instanceof ApiError) {
        setSubmitError(err.message);
      } else {
        setSubmitError("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return <AttQuoteConfirmation request={result} />;
  }

  /** Props shared by every text input: styling, a11y wiring, RHF binding. */
  const field = (name: FieldName) => ({
    id: name,
    className: cn(inputBase, errors[name] ? inputInvalid : inputIdle),
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  return (
    <form
      noValidate
      onSubmit={(e) => {
        if (!whatAreWeMaking) setWhatError("Choose a service to continue.");
        void handleSubmit(onValid)(e);
      }}
      className="grid gap-(--att-sp-xl) lg:grid-cols-[1.35fr_1fr] lg:gap-(--att-sp-2xl)"
    >
      {/* ───────────── Left: service, project, you ───────────── */}
      <div className="min-w-0">
        <BlockTitle index="01" title="Project" />

        <div className="grid gap-x-(--att-sp-md) gap-y-(--att-sp-md) sm:grid-cols-2">
          <div className="sm:col-span-2">
            <ServiceSelect
              value={whatAreWeMaking}
              buttonRef={serviceRef}
              error={whatError}
              onChange={(next) => {
                setWhatAreWeMaking(next);
                setWhatError(undefined);
              }}
            />
          </div>

          <Field
            name="projectName"
            label="Project name"
            error={errors.projectName?.message}
            className="sm:col-span-2"
          >
            <input {...field("projectName")} />
          </Field>

          <Field
            name="description"
            label="The brief"
            error={errors.description?.message}
            className="sm:col-span-2"
          >
            <textarea
              {...field("description")}
              rows={3}
              className={cn(field("description").className, "resize-y")}
              placeholder="What is it, who is it for, and what should it achieve?"
            />
          </Field>

          <Field
            name="deadline"
            label="Deadline"
            error={errors.deadline?.message}
          >
            <input {...field("deadline")} type="date" />
          </Field>

          <div className="flex items-end">
            <button
              type="button"
              onClick={() => setMore((m) => !m)}
              aria-expanded={more}
              aria-controls="more-detail"
              className="att-label group inline-flex items-center gap-2 py-2.5 transition-colors hover:text-(--att-black)!"
            >
              <Plus
                size={14}
                aria-hidden="true"
                className={cn(
                  "transition-transform duration-300",
                  more && "rotate-45",
                )}
              />
              {more ? "Less detail" : "Add more detail"}
            </button>
          </div>

          {/* Optional detail stays mounted so its values are never lost. */}
          <div
            id="more-detail"
            hidden={!more}
            className="grid gap-x-(--att-sp-md) gap-y-(--att-sp-md) sm:col-span-2 sm:grid-cols-2"
          >
            <Field name="quantity" label="Quantity" optional>
              <input {...field("quantity")} inputMode="numeric" />
            </Field>
            <Field name="dimensions" label="Dimensions" optional>
              <input
                {...field("dimensions")}
                placeholder="e.g. A2, 850 × 2000 mm"
              />
            </Field>
            <Field
              name="location"
              label="Location"
              optional
              className="sm:col-span-2"
            >
              <input
                {...field("location")}
                placeholder="Delivery or shoot location"
              />
            </Field>
            <Field
              name="requirements"
              label="Requirements"
              optional
              className="sm:col-span-2"
            >
              <textarea
                {...field("requirements")}
                rows={2}
                className={cn(field("requirements").className, "resize-y")}
                placeholder="Finishes, stock, brand guidelines, anything else we should know"
              />
            </Field>
          </div>
        </div>

        <div className="mt-(--att-sp-lg) border-t border-(--att-line) pt-(--att-sp-lg)">
          <BlockTitle index="02" title="About you" />
          <div className="grid gap-x-(--att-sp-md) gap-y-(--att-sp-md) sm:grid-cols-2">
            <Field
              name="organization"
              label="Organisation"
              error={errors.organization?.message}
            >
              <input {...field("organization")} autoComplete="organization" />
            </Field>
            <Field
              name="contactPerson"
              label="Your name"
              error={errors.contactPerson?.message}
            >
              <input {...field("contactPerson")} autoComplete="name" />
            </Field>
            <Field name="email" label="Email" error={errors.email?.message}>
              <input
                {...field("email")}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="name@company.com"
              />
            </Field>
            <Field name="phone" label="Phone" optional>
              <input
                {...field("phone")}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+254 …"
              />
            </Field>
          </div>
        </div>
      </div>

      {/* ───────────── Right: brief, summary, submit ───────────── */}
      <aside className="min-w-0 border-t border-(--att-line) pt-(--att-sp-lg) lg:sticky lg:top-28 lg:self-start lg:border-t-0 lg:border-l lg:pt-0 lg:pl-(--att-sp-xl)">
        <BlockTitle index="03" title="Upload your brief" />
        <p className={cn("-mt-2 mb-(--att-sp-sm) text-sm", muted)}>
          Optional, but it helps us scope faster.
        </p>
        <AttFileUpload files={files} onChange={setFiles} />

        <div className="mt-(--att-sp-lg) border-t border-(--att-line) pt-(--att-sp-lg)">
          <BlockTitle index="04" title="Your request" />
          <dl className="divide-y divide-(--att-line) border-y border-(--att-line)">
            <SummaryRow label="Service" value={whatAreWeMaking} />
            <SummaryRow label="Project" value={values.projectName} />
            <SummaryRow label="Deadline" value={values.deadline} />
            <SummaryRow
              label="From"
              value={[values.contactPerson, values.organization]
                .filter(Boolean)
                .join(" · ")}
            />
            <SummaryRow label="Email" value={values.email} />
            <SummaryRow
              label="Files"
              value={
                files.length > 0
                  ? `${files.length} attached`
                  : undefined
              }
            />
          </dl>
        </div>

        {submitError && (
          <div
            role="alert"
            className={cn(
              "mt-(--att-sp-md) flex items-start gap-2.5 border border-(--att-signal)/60 bg-(--att-signal)/10 px-4 py-3 text-sm",
              errorColor,
            )}
          >
            <CircleAlert
              size={18}
              className="mt-0.5 flex-none"
              aria-hidden="true"
            />
            <span>{submitError}</span>
          </div>
        )}

        <div className="mt-(--att-sp-md) flex flex-col gap-3">
          <AttButton
            type="submit"
            arrow
            disabled={submitting}
            className="w-full justify-center"
          >
            {submitting ? "Sending…" : "Send request"}
          </AttButton>
          <p className={cn("text-center text-sm", muted)}>
            We&apos;ll reply by email to talk through scope and production.
          </p>
        </div>
      </aside>
    </form>
  );
}

/* ---------------------------- helpers ---------------------------- */

function SummaryRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 py-2.5">
      <dt className="att-label flex-none">{label}</dt>
      <dd
        className={cn(
          "min-w-0 truncate text-right text-sm",
          value ? "font-medium text-(--att-black)" : "text-(--att-black)/35",
        )}
      >
        {value || "—"}
      </dd>
    </div>
  );
}

function AttQuoteConfirmation({ request }: { request: QuoteRequest }) {
  return (
    <div className="mx-auto max-w-2xl border border-(--att-line) p-8 text-center sm:p-12">
      <span
        aria-hidden="true"
        className="mx-auto mb-6 grid size-14 place-items-center rounded-full bg-(--att-signal) text-[#0a0a0a]"
      >
        <CircleCheck size={28} />
      </span>
      <p className="att-eyebrow mb-3">Request received</p>
      <p className="mb-6 text-3xl font-semibold tracking-tight text-(--att-black)">
        {request.requestNumber}
      </p>
      <p className={cn("mx-auto max-w-md text-lg leading-relaxed", muted)}>
        Thank you, {request.contactPerson.split(" ")[0]}. We&apos;ve got your
        brief for{" "}
        <strong className="font-semibold text-(--att-black)">
          {request.projectName}
        </strong>{" "}
        and we&apos;ll be in touch at {request.email} shortly to talk
        production.
      </p>
      <div className="mt-8">
        <AttButton href="/work" variant="secondary">
          See our work
        </AttButton>
      </div>
    </div>
  );
}
