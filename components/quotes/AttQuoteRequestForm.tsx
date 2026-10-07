"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AttButton } from "@/components/buttons/AttButton";
import { AttFileUpload } from "@/components/forms/AttFileUpload";
import { AttQuoteStepIndicator } from "@/components/quotes/AttQuoteStepIndicator";
import { AttSpec } from "@/components/typography/AttSpec";
import {
  quoteRequestDetailsSchema,
  type QuoteRequestDetails,
} from "@/lib/validation/quote-request";
import {
  submitQuoteRequest,
  QuoteRequestValidationError,
} from "@/lib/api/quote-requests";
import { ApiError } from "@/lib/api/client";
import { WHAT_ARE_WE_MAKING_OPTIONS } from "@/types/quote-request";
import type { QuoteRequest } from "@/types/quote-request";

const inputClass =
  "att-body w-full border border-[var(--att-line)] bg-[var(--att-white)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--att-black)]";
const labelClass = "att-label mb-1.5 block";
const errorClass = "att-mono mt-1 text-xs text-red-700";

export function AttQuoteRequestForm() {
  const [step, setStep] = useState(1);
  const [whatAreWeMaking, setWhatAreWeMaking] = useState<string>("");
  const [whatError, setWhatError] = useState<string | undefined>();
  const [files, setFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | undefined>();
  const [result, setResult] = useState<QuoteRequest | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<QuoteRequestDetails>({
    resolver: zodResolver(quoteRequestDetailsSchema),
    mode: "onBlur",
  });

  async function goToStep2() {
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
      const details = getValues();
      const created = await submitQuoteRequest({
        whatAreWeMaking,
        ...details,
        documents: files,
      });
      setResult(created);
    } catch (err) {
      if (err instanceof QuoteRequestValidationError) {
        setSubmitError(
          err.fields.map((f) => f.message).join(" ") ||
            "Please check the form and try again."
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

  return (
    <div>
      <AttQuoteStepIndicator current={step} />

      {step === 1 && (
        <div>
          <h2 className="att-heading mb-2">What are we making?</h2>
          <p className="att-body mb-6 text-[var(--att-black)]/60">
            Choose the closest fit — we&apos;ll refine it together.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {WHAT_ARE_WE_MAKING_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setWhatAreWeMaking(option);
                  setWhatError(undefined);
                }}
                className={`att-card p-4 text-left transition-colors ${
                  whatAreWeMaking === option
                    ? "border-[var(--att-black)] bg-[var(--att-black)] text-[var(--att-paper)]"
                    : "hover:border-[var(--att-black)]"
                }`}
              >
                <span className="att-mono text-sm uppercase tracking-wide">
                  {option}
                </span>
              </button>
            ))}
          </div>
          {whatError && <p className={errorClass}>{whatError}</p>}
          <div className="mt-8">
            <AttButton onClick={goToStep2}>Continue</AttButton>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2 className="att-heading mb-6">Tell us about the project.</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="organization">Organisation</label>
              <input className={inputClass} id="organization" {...register("organization")} />
              {errors.organization && (
                <p className={errorClass}>{errors.organization.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass} htmlFor="contactPerson">Contact person</label>
              <input className={inputClass} id="contactPerson" {...register("contactPerson")} />
              {errors.contactPerson && (
                <p className={errorClass}>{errors.contactPerson.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass} htmlFor="email">Email</label>
              <input className={inputClass} type="email" id="email" {...register("email")} />
              {errors.email && <p className={errorClass}>{errors.email.message}</p>}
            </div>
            <div>
              <label className={labelClass} htmlFor="phone">Phone</label>
              <input className={inputClass} id="phone" {...register("phone")} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="projectName">Project name</label>
              <input className={inputClass} id="projectName" {...register("projectName")} />
              {errors.projectName && (
                <p className={errorClass}>{errors.projectName.message}</p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="description">Description</label>
              <textarea
                id="description"
                className={inputClass}
                rows={4}
                {...register("description")}
              />
              {errors.description && (
                <p className={errorClass}>{errors.description.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass} htmlFor="quantity">Quantity</label>
              <input className={inputClass} id="quantity" {...register("quantity")} />
            </div>
            <div>
              <label className={labelClass} htmlFor="dimensions">Dimensions</label>
              <input className={inputClass} id="dimensions" {...register("dimensions")} />
            </div>
            <div>
              <label className={labelClass} htmlFor="deadline">Deadline</label>
              <input className={inputClass} type="date" id="deadline" {...register("deadline")} />
              {errors.deadline && (
                <p className={errorClass}>{errors.deadline.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass} htmlFor="location">Location</label>
              <input className={inputClass} id="location" {...register("location")} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="requirements">Requirements</label>
              <textarea
                id="requirements"
                className={inputClass}
                rows={3}
                {...register("requirements")}
              />
            </div>
          </div>
          <div className="mt-8 flex gap-3">
            <AttButton variant="secondary" onClick={() => setStep(1)}>
              Back
            </AttButton>
            <AttButton onClick={goToStep3}>Continue</AttButton>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2 className="att-heading mb-2">Upload your brief.</h2>
          <p className="att-body mb-6 text-[var(--att-black)]/60">
            Optional, but it helps us scope production faster.
          </p>
          <AttFileUpload files={files} onChange={setFiles} />
          <div className="mt-8 flex gap-3">
            <AttButton variant="secondary" onClick={() => setStep(2)}>
              Back
            </AttButton>
            <AttButton onClick={() => setStep(4)}>Continue</AttButton>
          </div>
        </div>
      )}

      {step === 4 && (
        <div>
          <h2 className="att-heading mb-6">Review your request.</h2>
          <div className="att-card space-y-4 p-6">
            <AttSpec label="MAKING" value={whatAreWeMaking} />
            <AttSpec label="ORGANISATION" value={details.organization} />
            <AttSpec label="CONTACT" value={details.contactPerson} />
            <AttSpec label="EMAIL" value={details.email} />
            <AttSpec label="PROJECT" value={details.projectName} />
            <AttSpec label="DEADLINE" value={details.deadline} />
            {details.location && (
              <AttSpec label="LOCATION" value={details.location} />
            )}
            <AttSpec
              label="FILES"
              value={files.length > 0 ? `${files.length} attached` : "None"}
            />
            <div>
              <p className="att-label mb-1">DESCRIPTION</p>
              <p className="att-body text-[var(--att-black)]/80">
                {details.description}
              </p>
            </div>
          </div>

          {submitError && <p className={errorClass}>{submitError}</p>}

          <div className="mt-8 flex gap-3">
            <AttButton variant="secondary" onClick={() => setStep(3)}>
              Back
            </AttButton>
            <AttButton
              onClick={handleSubmit(onFinalSubmit)}
              disabled={submitting}
            >
              {submitting ? "Submitting…" : "Submit request"}
            </AttButton>
          </div>
        </div>
      )}
    </div>
  );
}

function AttQuoteConfirmation({ request }: { request: QuoteRequest }) {
  return (
    <div className="att-card p-8 text-center sm:p-12">
      <p className="att-eyebrow mb-3">REQUEST RECEIVED</p>
      <p className="att-mono mb-6 text-3xl text-[var(--att-signal)]">
        {request.requestNumber}
      </p>
      <p className="att-body mx-auto max-w-md text-lg">
        Thank you, {request.contactPerson.split(" ")[0]}. We&apos;ve got your
        brief for <strong>{request.projectName}</strong> and we&apos;ll be in
        touch at {request.email} shortly to talk production.
      </p>
      <div className="mt-8">
        <AttButton href="/work" variant="secondary">
          See our work
        </AttButton>
      </div>
    </div>
  );
}
