import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { handle, HttpError } from "@/lib/http";
import { requireUserId } from "@/lib/auth";
import { updateCategorySchema } from "@/validators/category";
import Category from "@/models/Category";

type RouteContext = { params: Promise<{ id: string }> };

export const PATCH = handle(async (req, ctx: RouteContext) => {
  const userId = await requireUserId();
  const { id } = await ctx.params;
  await connectDB();
  const body = updateCategorySchema.parse(await req.json());
  const doc = await Category.findOneAndUpdate(
    { _id: id, userId: new Types.ObjectId(userId) },
    body,
    { new: true },
  );
  if (!doc) throw new HttpError(404, "Category not found");
  return Response.json({
    item: {
      id: doc._id.toString(),
      name: doc.name,
      icon: doc.icon,
      color: doc.color,
      isArchived: doc.isArchived,
    },
  });
});

export const DELETE = handle(async (_req, ctx: RouteContext) => {
  const userId = await requireUserId();
  const { id } = await ctx.params;
  await connectDB();
  const doc = await Category.findOneAndUpdate(
    { _id: id, userId: new Types.ObjectId(userId) },
    { isArchived: true },
    { new: true },
  );
  if (!doc) throw new HttpError(404, "Category not found");
  return Response.json({ ok: true });
});