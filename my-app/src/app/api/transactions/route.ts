import { connectDB } from "@/lib/db";
import { handle, HttpError } from "@/lib/http";
import { requireUserId } from "@/lib/auth";
import { createTransactionSchema } from "@/validators/transaction";
import {
  createTransaction,
  listTransactions,
} from "@/services/transaction.service";
import { toTransactionViews } from "@/lib/serialize";

export const GET = handle(async (req) => {
  const userId = await requireUserId();
  await connectDB();
  const url = new URL(req.url);
  const from = url.searchParams.get("from");
  const to = url.searchParams.get("to");
  const type = url.searchParams.get("type") ?? undefined;
  const categoryId = url.searchParams.get("categoryId") ?? undefined;
  const paymentMethodId = url.searchParams.get("paymentMethodId") ?? undefined;
  const q = url.searchParams.get("q") ?? undefined;
  const page = Number(url.searchParams.get("page") ?? 1);
  const limit = Number(url.searchParams.get("limit") ?? 50);

  const items = await listTransactions(userId, {
    from: from ? new Date(from) : undefined,
    to: to ? new Date(to) : undefined,
    type,
    categoryId,
    paymentMethodId,
    q,
    page: Number.isFinite(page) ? page : 1,
    limit: Number.isFinite(limit) ? limit : 50,
  });
  return Response.json({ items });
});

export const POST = handle(async (req) => {
  const userId = await requireUserId();
  await connectDB();
  const body = createTransactionSchema.parse(await req.json());
  const doc = await createTransaction(userId, body);
  if (!doc) throw new HttpError(500, "Could not create transaction");
  const [view] = await toTransactionViews([doc.toObject()]);
  return Response.json({ item: view }, { status: 201 });
});