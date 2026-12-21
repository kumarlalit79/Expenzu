import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { handle, HttpError } from "@/lib/http";
import { requireUserId } from "@/lib/auth";
import { updatePaymentMethodSchema } from "@/validators/payment-method";
import PaymentMethod from "@/models/PaymentMethod";

type RouteContext = { params: Promise<{ id: string }> };

export const PATCH = handle(async (req, ctx: RouteContext) => {
  const userId = await requireUserId();
  const { id } = await ctx.params;
  await connectDB();
  const body = updatePaymentMethodSchema.parse(await req.json());
  const doc = await PaymentMethod.findOneAndUpdate(
    { _id: id, userId: new Types.ObjectId(userId) },
    body,
    { new: true },
  );
  if (!doc) throw new HttpError(404, "Payment method not found");
  return Response.json({
    item: { id: doc._id.toString(), name: doc.name, icon: doc.icon },
  });
});

export const DELETE = handle(async (_req, ctx: RouteContext) => {
  const userId = await requireUserId();
  const { id } = await ctx.params;
  await connectDB();
  const doc = await PaymentMethod.findOneAndUpdate(
    { _id: id, userId: new Types.ObjectId(userId) },
    { isArchived: true },
    { new: true },
  );
  if (!doc) throw new HttpError(404, "Payment method not found");
  return Response.json({ ok: true });
});