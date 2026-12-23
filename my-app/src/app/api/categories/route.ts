import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { handle } from "@/lib/http";
import { requireUserId } from "@/lib/auth";
import { createCategorySchema } from "@/validators/category";
import Category from "@/models/Category";
import { listCategoryTree } from "@/services/category.service";
import { getMonthSummary } from "@/services/summary.service";
import { getCategoryBudgetMap } from "@/services/budget.service";

export const GET = handle(async (req) => {
  const userId = await requireUserId();
  await connectDB();
  const url = new URL(req.url);
  const now = new Date();
  const year = Number(url.searchParams.get("year") ?? now.getFullYear());
  const month = Number(url.searchParams.get("month") ?? now.getMonth() + 1);

  const [tree, summary, budgetMap] = await Promise.all([
    listCategoryTree(userId),
    getMonthSummary(userId, year, month),
    getCategoryBudgetMap(userId, year, month),
  ]);

  const spentByCat = new Map<string, number>();
  for (const row of summary.byCategory) {
    const id = row._id.c?.toString();
    if (id) spentByCat.set(id, (spentByCat.get(id) ?? 0) + row.total);
    const subId = row._id.s?.toString();
    if (subId) spentByCat.set(subId, (spentByCat.get(subId) ?? 0) + row.total);
  }

  const items = tree.map((cat) => ({
    ...cat,
    spentPaise: spentByCat.get(cat.id) ?? 0,
    budgetPaise: budgetMap.get(cat.id) ?? 0,
    subcategories: cat.subcategories.map((s) => ({
      ...s,
      spentPaise: spentByCat.get(s.id) ?? 0,
    })),
  }));

  return Response.json({ items });
});

export const POST = handle(async (req) => {
  const userId = await requireUserId();
  await connectDB();
  const body = createCategorySchema.parse(await req.json());
  const uid = new Types.ObjectId(userId);

  if (body.parentId) {
    const parent = await Category.findOne({
      _id: body.parentId,
      userId: uid,
      parentId: null,
    });
    if (!parent) return Response.json({ error: "Invalid parent" }, { status: 400 });
  }

  const sortOrder = await Category.countDocuments({
    userId: uid,
    parentId: body.parentId ?? null,
  });

  const doc = await Category.create({
    userId: uid,
    name: body.name,
    parentId: body.parentId ?? null,
    kind: body.kind,
    icon: body.icon,
    color: body.color,
    sortOrder,
  });

  return Response.json(
    {
      item: {
        id: doc._id.toString(),
        name: doc.name,
        icon: doc.icon,
        color: doc.color,
        kind: doc.kind,
      },
    },
    { status: 201 },
  );
});