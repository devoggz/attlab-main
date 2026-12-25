import { dataRoute, ok, HttpError } from "@/lib/server/http";
import { submitQuoteRequest } from "@/lib/server/services/quote-requests";
import { validateQuoteRequest, ALLOWED_EXTENSIONS, MAX_FILE_BYTES, type QuoteRequestFields } from "@/lib/server/validation";
import type { DocumentRef } from "@/types/quote-request";

const TEXT_FIELDS = [
  "whatAreWeMaking", "organization", "contactPerson", "email", "phone", "projectName",
  "description", "quantity", "dimensions", "deadline", "location", "requirements",
] as const;

export const POST = dataRoute(async (req) => {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    throw new HttpError(400, "INVALID_FORM", "Could not read the submitted form.");
  }

  const fields = Object.fromEntries(
    TEXT_FIELDS.map((k) => [k, String(form.get(k) ?? "")])
  ) as QuoteRequestFields;

  // Validate text fields first so users see field errors before file errors.
  const errors = validateQuoteRequest(fields);
  if (errors.length) throw new HttpError(422, "VALIDATION_ERROR", "Please fix the highlighted fields.", errors);

  // PREVIEW: file metadata is recorded but file bytes are NOT stored (serverless
  // hosts have no persistent disk). Swap in S3 / Vercel Blob / UploadThing here.
  const documents: DocumentRef[] = [];
  for (const entry of form.getAll("documents")) {
    if (!(entry instanceof File) || entry.size === 0) continue;
    const ext = entry.name.slice(entry.name.lastIndexOf(".")).toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      throw new HttpError(400, "UNSUPPORTED_FILE_TYPE", `${entry.name} is not a supported file type.`);
    }
    if (entry.size > MAX_FILE_BYTES) {
      throw new HttpError(400, "FILE_TOO_LARGE", `${entry.name} exceeds the 25MB upload limit.`);
    }
    documents.push({
      fileName: entry.name,
      storedPath: `preview-not-stored/${entry.name}`,
      sizeBytes: entry.size,
      contentType: entry.type || "application/octet-stream",
    });
  }

  return ok(submitQuoteRequest(fields, documents), {}, 201);
});
