"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  buildEnquiryHref,
  emptyValues,
  summaryRows,
  validateConfig,
  visibleFields,
  type ConfigErrors,
  type ConfigValues,
  type FieldValue,
  type SummaryRow,
} from "@/lib/shop/configurator";
import type {
  ConfigurableShopProduct,
  ShopConfiguratorField,
} from "@/types/shop";

type ConfiguratorContext = {
  product: ConfigurableShopProduct;
  values: ConfigValues;
  /** Fields currently on screen (conditional fields resolved). */
  fields: ShopConfiguratorField[];
  /** Validation errors, for every visible field. */
  errors: ConfigErrors;
  /** True once the customer has tried to send the enquiry. */
  showErrors: boolean;
  rows: SummaryRow[];
  setValue: (fieldId: string, value: FieldValue) => void;
  /** Validates, then carries the configuration to the quote request. */
  submit: () => void;
};

const Ctx = createContext<ConfiguratorContext | null>(null);

export function useShopConfigurator(): ConfiguratorContext {
  const ctx = useContext(Ctx);
  if (!ctx) {
    throw new Error("useShopConfigurator must be used inside its provider");
  }
  return ctx;
}

/**
 * Holds the configurator's selections in React state so the configurator,
 * order summary and enquiry panel — separate sections of the page — stay in
 * sync. No storage, no network: the only exit is the link to /request-a-quote.
 */
export function AttConfiguratorProvider({
  product,
  children,
}: {
  product: ConfigurableShopProduct;
  children: ReactNode;
}) {
  const router = useRouter();
  const [values, setValues] = useState<ConfigValues>(() =>
    emptyValues(product.detail.fields),
  );
  const [showErrors, setShowErrors] = useState(false);

  const fields = useMemo(
    () => visibleFields(product.detail.fields, values),
    [product, values],
  );
  const errors = useMemo(
    () => validateConfig(product.detail.fields, values),
    [product, values],
  );
  const rows = useMemo(
    () => summaryRows(product.detail.fields, values),
    [product, values],
  );

  const setValue = useCallback((fieldId: string, value: FieldValue) => {
    setValues((prev) => ({ ...prev, [fieldId]: value }));
  }, []);

  const submit = useCallback(() => {
    const firstInvalid = fields.find((f) => errors[f.id]);
    if (firstInvalid) {
      setShowErrors(true);
      const el = document.getElementById(`field-${firstInvalid.id}`);
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      el?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "center",
      });
      el?.querySelector<HTMLElement>("input, textarea")?.focus({
        preventScroll: true,
      });
      return;
    }
    router.push(buildEnquiryHref(product, values));
  }, [fields, errors, product, values, router]);

  const value = useMemo(
    () => ({ product, values, fields, errors, showErrors, rows, setValue, submit }),
    [product, values, fields, errors, showErrors, rows, setValue, submit],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
