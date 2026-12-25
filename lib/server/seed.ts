/**
 * Seed data for the in-memory store. Generated from the former
 * Go backend JSON data files. Edit freely — this is the only place
 * demo data lives.
 */
import type { Client } from "@/types/auth";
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

