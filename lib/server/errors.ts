export type FieldError = { field: string; message: string };

export class HttpError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public fields?: FieldError[]
  ) {
    super(message);
    this.name = "HttpError";
  }
}
