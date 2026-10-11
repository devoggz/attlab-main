"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import { Check, CircleAlert, CircleCheck } from "lucide-react";
import { AttButton } from "@/components/buttons/AttButton";
import { AttFileUpload } from "@/components/forms/AttFileUpload";
import { AttQuoteStepIndicator } from "@/components/quotes/AttQuoteStepIndicator";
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
 * Styling tokens — every colour is a theme variable, so light and dark
 * work automatically. Contrast notes (WCAG):
 *   field border  = foreground @ 45%  → ≥ 3:1 against the field (1.4.11)
 *   helper text   = foreground @ 70%  → ≥ 4.5:1
 *   error text    = signal mixed toward the foreground → ≥ 4.5:1 in both
 * ------------------------------------------------------------------ */

const inputBase =
  "block w-full rounded-lg border bg-[var(--att-paper)] px-3.5 py-3 text-base text-[var(--att-black)] " +
  "placeholder:text-[var(--att-black)]/60 outline-none transition-[border-color,box-shadow] " +
  "focus:border-[var(--att-black)] focus:ring-4 focus:ring-[var(--att-signal)]/30";
const inputIdle =
  "border-[color-mix(in_srgb,var(--att-black)_45%,transparent)] hover:border-[var(--att-black)]";
const inputInvalid =
  "border-[color-mix(in_srgb,var(--att-signal)_65%,var(--att-black))]";
const errorColor =
  "text-[color-mix(in_srgb,var(--att-signal)_65%,var(--att-black))]";
const labelClass = "mb-2 block text-sm font-medium text-[var(--att-black)]";
const muted = "text-[var(--att-black)]/70";

const OPTION_HINTS: Record<string, string> = {
  Print: "Stationery, reports, posters",
  Photography: "Events, portraits, brand imagery",
  Video: "Films, documentaries, social",
  "Event production": "Launches and activations",
  Campaign: "Multi-channel, concept to rollout",
  Multiple: "A mix of the above",
  "Not sure": "We'll help you scope it",
};

type FieldName = keyof QuoteRequestDetails;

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
      <label htmlFor={name} className={labelClass}>
        {label}
        {optional && (
          <span className={cn("ml-2 text-xs font-normal", muted)}>
            Optional
          </span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${name}-error`}
          role="alert"
          className={cn("mt-2 flex items-start gap-1.5 text-sm", errorColor)}
        >
          <CircleAlert
            size={16}
            className="mt-0.5 flex-none"
            aria-hidden="true"
          />
          {error}
        </p>
      )}
    </div>
  );
}

function StepHeader({
  title,
  description,
  headingRef,
}: {
  title: string;
  description?: string;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  return (
    <header className="mb-8">
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="att-heading text-[var(--att-black)] outline-none"
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-2 max-w-xl text-base leading-relaxed", muted)}>
          {description}
        </p>
      )}
    </header>
  );
}

export function AttQuoteRequestForm({
  initialValues,
  initialWhatAreWeMaking,
}: {
  /** Optional prefill, e.g. the product a visitor enquired about from /shop. */
  initialValues?: Partial<QuoteRequestDetails>;
  /** Optional preselected "What are we making?" option, e.g. from a Shop enquiry. */
  initialWhatAreWeMaking?: string;
} = {}) {
  const [step, setStep] = useState(1);
  const [whatAreWeMaking, setWhatAreWeMaking] = useState<string>(
    initialWhatAreWeMaking ?? "",
  );
  const [whatError, setWhatError] = useState<string | undefined>();
  const [files, setFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | undefined>();
  const [result, setResult] = useState<QuoteRequest | null>(null);

  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<QuoteRequestDetails>({
    resolver: zodResolver(quoteRequestDetailsSchema),
    mode: "onBlur",
    defaultValues: initialValues,
  });

  // On step change: bring the panel into view and move focus to its heading
  // (keyboard + screen-reader users land at the top of the new step).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    panelRef.current?.scrollIntoView({
      block: "start",
      behavior: reduceMotion ? "auto" : "smooth",
    });
    headingRef.current?.focus({ preventScroll: true });
  }, [step, reduceMotion]);

  function goToStep2() {
    if (!whatAreWeMaking) {
      setWhatError("Choose one option to continue.");
      return;
    }
    setWhatError(undefined);
    setStep(2);
  }

  async function goToStep3() {
    const valid = await trigger();
    if (!valid) return;
    setStep(3);
  }

  async function onFinalSubmit() {
    setSubmitting(true);
    setSubmitError(undefined);
    try {
      const created = await submitQuoteRequest({
        whatAreWeMaking,
        ...getValues(),
        documents: files,
      });
      setResult(created);
    } catch (err) {
      if (err instanceof QuoteRequestValidationError) {
        setSubmitError(
          err.fields.map((f) => f.message).join(" ") ||
            "Please check the form and try again.",
        );
        setStep(2);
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

  const details = getValues();

  /** Props shared by every text input: styling, a11y wiring, RHF binding. */
  const field = (name: FieldName) => ({
    id: name,
    className: cn(inputBase, errors[name] ? inputInvalid : inputIdle),
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  return (
    <div className="grid gap-8 lg:grid-cols-[16.5rem_minmax(0,46rem)] lg:gap-16">
      {/* Progress — compact on small screens, sticky sidebar on desktop */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <AttQuoteStepIndicator current={step} onNavigate={(s) => setStep(s)} />
      </aside>

      <div
        ref={panelRef}
        className="att-card scroll-mt-24 rounded-xl p-6 sm:p-10"
      >
        <motion.div
          key={step}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* ---------------- Step 1 — what ---------------- */}
          {step === 1 && (
            <div>
              <StepHeader
                headingRef={headingRef}
                title="What are we making?"
                description="Choose the closest fit — we'll refine it together."
              />
              <fieldset aria-describedby={whatError ? "what-error" : undefined}>
                <legend className="sr-only">What are we making?</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {WHAT_ARE_WE_MAKING_OPTIONS.map((option) => {
                    const selected = whatAreWeMaking === option;
                    return (
                      <label
                        key={option}
                        className="relative block cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="whatAreWeMaking"
                          value={option}
                          checked={selected}
                          onChange={() => {
                            setWhatAreWeMaking(option);
                            setWhatError(undefined);
                          }}
                          className="peer sr-only"
                        />
                        <span
                          className={cn(
                            "flex h-full items-start justify-between gap-3 rounded-lg border p-4 transition-colors",
                            "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--att-signal)]",
                            selected
                              ? "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)]"
                              : "border-[color-mix(in_srgb,var(--att-black)_45%,transparent)] bg-[var(--att-paper)] text-[var(--att-black)] hover:border-[var(--att-black)]",
                          )}
                        >
                          <span>
                            <span className="block text-base font-semibold">
                              {option}
                            </span>
                            <span
                              className={cn(
                                "mt-1 block text-sm",
                                selected
                                  ? "text-[var(--att-paper)]/75"
                                  : "text-[var(--att-black)]/70",
                              )}
                            >
                              {OPTION_HINTS[option]}
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-0.5 grid size-5 flex-none place-items-center rounded-full border",
                              selected
                                ? "border-[var(--att-signal)] bg-[var(--att-signal)] text-[#0a0a0a]"
                                : "border-[var(--att-black)]/45",
                            )}
                          >
                            {selected && <Check size={12} strokeWidth={3.5} />}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {whatError && (
                <p
                  id="what-error"
                  role="alert"
                  className={cn(
                    "mt-4 flex items-center gap-1.5 text-sm",
                    errorColor,
                  )}
                >
                  <CircleAlert size={16} aria-hidden="true" />
                  {whatError}
                </p>
              )}
              <FormNav>
                <AttButton onClick={goToStep2}>Continue</AttButton>
              </FormNav>
            </div>
          )}

          {/* ---------------- Step 2 — details ---------------- */}
          {step === 2 && (
            <div>
              <StepHeader
                headingRef={headingRef}
                title="Tell us about the project."
                description="The more detail, the faster we can scope production."
              />

              {submitError && <ErrorBanner message={submitError} />}

              <fieldset className="mb-10">
                <legend className="mb-5 text-sm font-semibold uppercase tracking-wide text-[var(--att-black)]/70">
                  About you
                </legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    name="organization"
                    label="Organisation"
                    error={errors.organization?.message}
                  >
                    <input
                      {...field("organization")}
                      autoComplete="organization"
                    />
                  </Field>
                  <Field
                    name="contactPerson"
                    label="Contact person"
                    error={errors.contactPerson?.message}
                  >
                    <input {...field("contactPerson")} autoComplete="name" />
                  </Field>
                  <Field
                    name="email"
                    label="Email"
                    error={errors.email?.message}
                  >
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
              </fieldset>

              <fieldset>
                <legend className="mb-5 text-sm font-semibold uppercase tracking-wide text-[var(--att-black)]/70">
                  About the project
                </legend>
                <div className="grid gap-5 sm:grid-cols-2">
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
                    label="Description"
                    error={errors.description?.message}
                    className="sm:col-span-2"
                  >
                    <textarea
                      {...field("description")}
                      rows={4}
                      className={cn(field("description").className, "resize-y")}
                      placeholder="What is it, who is it for, and what should it achieve?"
                    />
                  </Field>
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
                    name="deadline"
                    label="Deadline"
                    error={errors.deadline?.message}
                  >
                    <input {...field("deadline")} type="date" />
                  </Field>
                  <Field name="location" label="Location" optional>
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
                      rows={3}
                      className={cn(
                        field("requirements").className,
                        "resize-y",
                      )}
                      placeholder="Finishes, stock, brand guidelines, anything we should know"
                    />
                  </Field>
                </div>
              </fieldset>

              <FormNav>
                <AttButton variant="secondary" onClick={() => setStep(1)}>
                  Back
                </AttButton>
                <AttButton onClick={goToStep3}>Continue</AttButton>
              </FormNav>
            </div>
          )}

          {/* ---------------- Step 3 — brief ---------------- */}
          {step === 3 && (
            <div>
              <StepHeader
                headingRef={headingRef}
                title="Upload your brief."
                description="Optional, but it helps us scope production faster."
              />
              <AttFileUpload files={files} onChange={setFiles} />
              <FormNav>
                <AttButton variant="secondary" onClick={() => setStep(2)}>
                  Back
                </AttButton>
                <AttButton onClick={() => setStep(4)}>
                  {files.length === 0 ? "Skip for now" : "Continue"}
                </AttButton>
              </FormNav>
            </div>
          )}

          {/* ---------------- Step 4 — review ---------------- */}
          {step === 4 && (
            <div>
              <StepHeader
                headingRef={headingRef}
                title="Review your request."
                description="Check everything looks right, then send it over."
              />

              <div className="space-y-4">
                <ReviewSection title="Project" onEdit={() => setStep(2)}>
                  <ReviewRow label="Making" value={whatAreWeMaking} />
                  <ReviewRow label="Project name" value={details.projectName} />
                  <ReviewRow label="Deadline" value={details.deadline} />
                  <ReviewRow label="Quantity" value={details.quantity} />
                  <ReviewRow label="Dimensions" value={details.dimensions} />
                  <ReviewRow label="Location" value={details.location} />
                </ReviewSection>

                <ReviewSection title="Contact" onEdit={() => setStep(2)}>
                  <ReviewRow
                    label="Organisation"
                    value={details.organization}
                  />
                  <ReviewRow
                    label="Contact person"
                    value={details.contactPerson}
                  />
                  <ReviewRow label="Email" value={details.email} />
                  <ReviewRow label="Phone" value={details.phone} />
                </ReviewSection>

                <ReviewSection title="Brief" onEdit={() => setStep(2)}>
                  <ReviewRow
                    label="Description"
                    value={details.description}
                    wide
                  />
                  <ReviewRow
                    label="Requirements"
                    value={details.requirements}
                    wide
                  />
                </ReviewSection>

                <ReviewSection title="Files" onEdit={() => setStep(3)}>
                  <ReviewRow
                    label="Attached"
                    value={
                      files.length > 0
                        ? files.map((f) => f.name).join(", ")
                        : "None"
                    }
                    wide
                  />
                </ReviewSection>
              </div>

              {submitError && (
                <ErrorBanner message={submitError} className="mt-6" />
              )}

              <FormNav>
                <AttButton variant="secondary" onClick={() => setStep(3)}>
                  Back
                </AttButton>
                <AttButton
                  onClick={handleSubmit(onFinalSubmit)}
                  disabled={submitting}
                >
                  {submitting ? "Submitting…" : "Submit request"}
                </AttButton>
              </FormNav>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

/* ---------------------------- helpers ---------------------------- */

function FormNav({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--att-line)] pt-6 [&>*:only-child]:ml-auto">
      {children}
    </div>
  );
}

function ErrorBanner({
  message,
  className,
}: {
  message: string;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "mb-8 flex items-start gap-2.5 rounded-lg border border-[var(--att-signal)]/60 bg-[var(--att-signal)]/10 px-4 py-3 text-sm",
        errorColor,
        className,
      )}
    >
      <CircleAlert size={18} className="mt-0.5 flex-none" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

function ReviewSection({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-[var(--att-line)] bg-[var(--att-paper)] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--att-black)]/70">
          {title}
        </h3>
        <button
          type="button"
          onClick={onEdit}
          className="rounded text-sm font-medium text-[var(--att-black)] underline underline-offset-4 hover:text-[var(--att-signal)]"
        >
          Edit<span className="sr-only"> {title.toLowerCase()}</span>
        </button>
      </div>
      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">{children}</dl>
    </section>
  );
}

function ReviewRow({
  label,
  value,
  wide,
}: {
  label: string;
  value?: string;
  wide?: boolean;
}) {
  if (!value) return null;
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <dt className={cn("text-sm", muted)}>{label}</dt>
      <dd className="mt-0.5 whitespace-pre-line break-words text-base font-medium text-[var(--att-black)]">
        {value}
      </dd>
    </div>
  );
}

function AttQuoteConfirmation({ request }: { request: QuoteRequest }) {
  return (
    <div className="att-card mx-auto max-w-2xl rounded-xl p-8 text-center sm:p-12">
      <span
        aria-hidden="true"
        className="mx-auto mb-6 grid size-14 place-items-center rounded-full bg-[var(--att-signal)] text-[#0a0a0a]"
      >
        <CircleCheck size={28} />
      </span>
      <p className="att-eyebrow mb-3">REQUEST RECEIVED</p>
      <p className="mb-6 text-3xl font-semibold tracking-tight text-[var(--att-black)]">
        {request.requestNumber}
      </p>
      <p className={cn("mx-auto max-w-md text-lg leading-relaxed", muted)}>
        Thank you, {request.contactPerson.split(" ")[0]}. We&apos;ve got your
        brief for{" "}
        <strong className="font-semibold text-[var(--att-black)]">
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
