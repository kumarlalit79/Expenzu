import { handle, HttpError } from "@/lib/http";

/** Placeholder until transaction APIs are wired to MongoDB. */
export const GET = handle(async () => {
  throw new HttpError(501, "Transactions API not implemented yet");
});

export const POST = handle(async () => {
  throw new HttpError(501, "Transactions API not implemented yet");
});