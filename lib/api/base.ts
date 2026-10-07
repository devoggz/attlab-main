/**
 * Base URL for API calls.
 *
 * The API now lives inside this Next.js app (app/api/**), so the default is
 * same-origin (empty string → "/api/..."). Set NEXT_PUBLIC_API_BASE_URL only
 * if you later move the API to a separate service.
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
