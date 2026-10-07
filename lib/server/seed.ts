/**
 * Seed data for the in-memory store. Generated from the former
 * Go backend JSON data files. Edit freely — this is the only place
 * demo data lives.
 */
import type { Client } from "@/types/auth";
import type { StaffUser } from "@/types/staff";
import type { Product, PricingRule, DeliveryZone } from "@/types/admin";
import type { ServiceDivision } from "@/types/common";
import type { QuoteRequest } from "@/types/quote-request";

export type Service = {
  id: string;
  division: ServiceDivision;
  category: string;
  name: string;
  description: string;
  createdAt: string;
};

export { projects } from "./projects-data";

/** Quote requests also carry the resolved clientId (never shown to the UI as a type field). */
export type StoredQuoteRequest = QuoteRequest & { clientId: string };

export const services: Service[] = [
  {
    "id": "svc-business-cards",
    "division": "PRINT_LAB",
    "category": "Corporate stationery",
    "name": "Business Cards",
    "description": "Premium production business cards with finish options including matte, soft-touch and foil.",
    "createdAt": "2026-01-01T00:00:00Z"
  },
  {
    "id": "svc-annual-reports",
    "division": "PRINT_LAB",
    "category": "Corporate collateral",
    "name": "Annual & Impact Reports",
    "description": "Editorial design and print production for annual and impact reports.",
    "createdAt": "2026-01-01T00:00:00Z"
  },
  {
    "id": "svc-executive-portraits",
    "division": "VISUAL_LAB",
    "category": "People",
    "name": "Executive Portraits",
    "description": "Professional executive and team photography for organisations.",
    "createdAt": "2026-01-01T00:00:00Z"
  },
  {
    "id": "svc-impact-documentation",
    "division": "IMPACT",
    "category": "Stories",
    "name": "Field Documentation",
    "description": "Photography and interviews documenting beneficiary and impact stories.",
    "createdAt": "2026-01-01T00:00:00Z"
  }
];

export const clients: Client[] = [
  {
    "id": "client_20260907T071342.644986000",
    "organization": "sasasas",
    "contactName": "eweedd",
    "email": "sample@email.com",
    "phone": "254711223344",
    "createdAt": "2026-09-07T07:13:42.644991Z"
  }
];

export const staff: StaffUser[] = [
  {
    "id": "staff-admin-1",
    "name": "ATTLAB Admin",
    "email": "admin@attlab.studio",
    "role": "ADMIN"
  },
  {
    "id": "staff-1",
    "name": "ATTLAB Studio",
    "email": "studio@attlab.studio",
    "role": "STAFF"
  }
];

export const products: Product[] = [
  {
    "id": "prod-business-cards",
    "name": "Business Cards (per box of 100)",
    "category": "STATIONERY",
    "unitCost": 350,
    "unit": "per box of 100"
  },
  {
    "id": "prod-letterhead",
    "name": "Letterhead (per sheet)",
    "category": "STATIONERY",
    "unitCost": 18,
    "unit": "per sheet"
  },
  {
    "id": "prod-annual-report",
    "name": "Annual Report (per copy, A4, 32pp)",
    "category": "PUBLICATION",
    "unitCost": 420,
    "unit": "per copy"
  },
  {
    "id": "prod-poster-a2",
    "name": "Poster A2",
    "category": "CAMPAIGN",
    "unitCost": 260,
    "unit": "per piece"
  },
  {
    "id": "prod-pullup-banner",
    "name": "Pull-up Banner (850x2000mm)",
    "category": "CAMPAIGN",
    "unitCost": 4800,
    "unit": "per piece"
  },
  {
    "id": "prod-event-photography-day",
    "name": "Event Photography (per day)",
    "category": "PHOTOGRAPHY",
    "unitCost": 25000,
    "unit": "per day"
  },
  {
    "id": "prod-short-film",
    "name": "Short Documentary Film (per finished minute)",
    "category": "FILM",
    "unitCost": 15000,
    "unit": "per finished minute"
  }
];

export const pricingRules: PricingRule[] = [
  {
    "id": "rule-stationery",
    "category": "STATIONERY",
    "markupPercent": 0.35,
    "rushMultiplier": 1.25
  },
  {
    "id": "rule-publication",
    "category": "PUBLICATION",
    "markupPercent": 0.4,
    "rushMultiplier": 1.3
  },
  {
    "id": "rule-campaign",
    "category": "CAMPAIGN",
    "markupPercent": 0.3,
    "rushMultiplier": 1.2
  },
  {
    "id": "rule-photography",
    "category": "PHOTOGRAPHY",
    "markupPercent": 0.25,
    "rushMultiplier": 1.15
  },
  {
    "id": "rule-film",
    "category": "FILM",
    "markupPercent": 0.35,
    "rushMultiplier": 1.2
  }
];

export const deliveryZones: DeliveryZone[] = [
  {
    "id": "zone-nairobi",
    "name": "Nairobi",
    "cost": 1500
  },
  {
    "id": "zone-major-towns",
    "name": "Major towns (Mombasa, Kisumu, Nakuru, Eldoret)",
    "cost": 3500
  },
  {
    "id": "zone-countrywide",
    "name": "Countrywide",
    "cost": 6000
  },
  {
    "id": "zone-pickup",
    "name": "Studio pickup",
    "cost": 0
  }
];

export const quoteRequests: StoredQuoteRequest[] = [
  {
    "id": "qr_1788765222648055000",
    "requestNumber": "REQ-2026-0001",
    "whatAreWeMaking": "Campaign",
    "organization": "sasasas",
    "contactPerson": "eweedd",
    "email": "sample@email.com",
    "phone": "254711223344",
    "projectName": "Project Name",
    "description": "Desc",
    "quantity": "4",
    "dimensions": "12",
    "deadline": "2026-09-10",
    "location": "Nairobi",
    "requirements": "matt lamination",
    "documents": [],
    "clientId": "client_20260907T071342.644986000",
    "status": "SUBMITTED",
    "submittedAt": "2026-09-07T07:13:42.648055Z"
  }
];

