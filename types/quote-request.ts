export type DocumentRef = {
  fileName: string;
  storedPath: string;
  sizeBytes: number;
  contentType: string;
};

export type QuoteRequest = {
  id: string;
  requestNumber: string;
  whatAreWeMaking: string;
  organization: string;
  contactPerson: string;
  email: string;
  phone: string;
  projectName: string;
  description: string;
  quantity: string;
  dimensions: string;
  deadline: string;
  location: string;
  requirements: string;
  documents: DocumentRef[];
  status: string;
  submittedAt: string;
};

// Shared by the form and lib/server/validation.ts
export const WHAT_ARE_WE_MAKING_OPTIONS = [
  "Print",
  "Photography",
  "Video",
  "Event production",
  "Campaign",
  "Multiple",
  "Not sure",
] as const;
