import { Types } from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { handle, HttpError } from "@/lib/http";
import { requireUserId } from "@/lib/auth";
import Category from "@/models/Category";
import { setCategoryBudget } from "@/services/budget.service";

const bodySchema = z.object({
  amountPaise: z.number().int().min(0),
});

type RouteContext = { params: Promise<{ id: string }> };

export const PUT = handle(async (req, ctx: RouteContext) => {
  const userId = await requireUserId();
  const { id } = await ctx.params;
  const { amountPaise } = bodySchema.parse(await req.json());
  await connectDB();

  const cat = await Category.findOne({
    _id: id,
    userId: new Types.ObjectId(userId),
    parentId: null,
    kind: "EXPENSE",
    isArchived: false,
  });
  if (!cat) throw new HttpError(404, "Category not found");

  const now = new Date();
  await setCategoryBudget(
    userId,
    now.getFullYear(),
    now.getMonth() + 1,
    id,
    amountPaise,
  );

  return Response.json({ ok: true, amountPaise });
});