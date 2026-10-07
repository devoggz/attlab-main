"use client";

import { useEffect, useState } from "react";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttPageHeader } from "@/components/typography/AttPageHeader";
import { AttSpec } from "@/components/typography/AttSpec";
import { useAdmin } from "@/components/admin/AdminContext";
import { getProducts, getPricingRules, getDeliveryZones } from "@/lib/api/admin";
import type { Product, PricingRule, DeliveryZone } from "@/types/admin";

// Read-only — there's no PATCH/POST for the pricing catalog yet, same
// as the client profile page in the portal. Tax rate is a fixed 16%
// VAT constant in the pricing engine, not a stored setting.
export default function AdminSettingsPage() {
  const { token } = useAdmin();
  const [products, setProducts] = useState<Product[]>([]);
  const [rules, setRules] = useState<PricingRule[]>([]);
  const [zones, setZones] = useState<DeliveryZone[]>([]);

  useEffect(() => {
    getProducts(token).then(setProducts);
    getPricingRules(token).then(setRules);
    getDeliveryZones(token).then(setZones);
  }, [token]);

  return (
    <AttSection>
      <AttContainer>
        <AttPageHeader
          eyebrow="SETTINGS"
          title="Pricing catalog."
          description="Read-only for now — editing arrives once there's a settings API."
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div>
            <p className="att-eyebrow mb-4">TAX</p>
            <div className="att-card p-4">
              <AttSpec label="VAT" value="16%" />
            </div>
          </div>

          <div>
            <p className="att-eyebrow mb-4">PRICING RULES</p>
            <div className="space-y-2">
              {rules.map((rule) => (
                <div key={rule.id} className="att-card p-4">
                  <p className="att-body">{rule.category}</p>
                  <div className="mt-2 flex gap-4">
                    <AttSpec label="MARKUP" value={`${(rule.markupPercent * 100).toFixed(0)}%`} />
                    <AttSpec label="RUSH ×" value={String(rule.rushMultiplier)} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="att-eyebrow mb-4">DELIVERY ZONES</p>
            <div className="space-y-2">
              {zones.map((zone) => (
                <div key={zone.id} className="att-card flex items-center justify-between p-4">
                  <p className="att-body">{zone.name}</p>
                  <p className="att-mono text-sm">KES {zone.cost.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <p className="att-eyebrow mb-4">PRODUCTS ({products.length})</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {products.map((product) => (
              <div key={product.id} className="att-card flex items-center justify-between p-4">
                <div>
                  <p className="att-body">{product.name}</p>
                  <p className="att-label mt-1">{product.category}</p>
                </div>
                <p className="att-mono text-sm">KES {product.unitCost.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </AttContainer>
    </AttSection>
  );
}
