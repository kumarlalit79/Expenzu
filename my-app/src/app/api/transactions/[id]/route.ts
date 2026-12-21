import { connectDB } from "@/lib/db";
import { handle, HttpError } from "@/lib/http";
import { requireUserId } from "@/lib/auth";
import { createTransactionSchema } from "@/validators/transaction";
import {
  deleteTransaction,
  updateTransaction,
} from "@/services/transaction.service";
import { toTransactionViews } from "@/lib/serialize";

type RouteContext = { params: Promise<{ id: string }> };

export const PATCH = handle(async (req, ctx: RouteContext) => {
  const userId = await requireUserId();
  const { id } = await ctx.params;
  await connectDB();
  const body = createTransactionSchema.partial().parse(await req.json());
  const doc = await updateTransaction(userId, id, body);
  if (!doc) throw new HttpError(404, "Transaction not found");
  const [view] = await toTransactionViews([doc.toObject()]);
  return Response.json({ item: view });
});

export const DELETE = handle(async (_req, ctx: RouteContext) => {
  const userId = await requireUserId();
  const { id } = await ctx.params;
  await connectDB();
  const doc = await deleteTransaction(userId, id);
  if (!doc) throw new HttpError(404, "Transaction not found");
  return Response.json({ ok: true });
});