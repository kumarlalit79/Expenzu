import { Types } from "mongoose";
import Category from "@/models/Category";

export async function listCategoryTree(userId: string, includeArchived = false) {
  const filter: Record<string, unknown> = {
    userId: new Types.ObjectId(userId),
    parentId: null,
  };
  if (!includeArchived) filter.isArchived = false;

  const parents = await Category.find(filter).sort({ sortOrder: 1 }).lean();
  const parentIds = parents.map((p) => p._id);
  const children = parentIds.length
    ? await Category.find({
        userId: new Types.ObjectId(userId),
        parentId: { $in: parentIds },
        ...(includeArchived ? {} : { isArchived: false }),
      })
        .sort({ sortOrder: 1 })
        .lean()
    : [];

  const byParent = new Map<string, typeof children>();
  for (const c of children) {
    const key = c.parentId!.toString();
    const list = byParent.get(key) ?? [];
    list.push(c);
    byParent.set(key, list);
  }

  return parents.map((p) => ({
    id: p._id.toString(),
    name: p.name,
    icon: p.icon,
    color: p.color,
    kind: p.kind,
    isArchived: p.isArchived,
    subcategories: (byParent.get(p._id.toString()) ?? []).map((s) => ({
      id: s._id.toString(),
      name: s.name,
      color: s.color,
      isArchived: s.isArchived,
    })),
  }));
}