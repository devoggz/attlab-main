export type Overview = {
  openQuotes: number;
  activeOrders: number;
  ordersInProduction: number;
  deliveriesThisWeek: number;
  monthlyRevenue: number;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  unitCost: number;
  unit: string;
};

export type PricingRule = {
  id: string;
  category: string;
  markupPercent: number;
  rushMultiplier: number;
};

export type DeliveryZone = {
  id: string;
  name: string;
  cost: number;
};

export type ActivityEntry = {
  id: string;
  entityType: string;
  entityId: string;
  action: string;
  detail: string;
  createdAt: string;
};
