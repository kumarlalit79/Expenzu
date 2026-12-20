import { handle, HttpError } from "@/lib/http";

type RouteContext = { params: Promise<{ id: string }> };

/** Placeholder until transaction APIs are wired to MongoDB. */
export const PATCH = handle(async (_req, _ctx: RouteContext) => {
  throw new HttpError(501, "Transactions API not implemented yet");
});

export const DELETE = handle(async (_req, _ctx: RouteContext) => {
  throw new HttpError(501, "Transactions API not implemented yet");
});