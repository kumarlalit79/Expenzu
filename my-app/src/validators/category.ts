import { z } from "zod";

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "invalid id");

export const createCategorySchema = z.object({
  name: z.string().trim().min(1).max(60),
  parentId: objectId.nullish(),
  kind: z.enum(["EXPENSE", "INCOME"]).default("EXPENSE"),
  icon: z.string().trim().max(40).optional(),
  color: z.string().trim().max(20).optional(),
});

export const updateCategorySchema = createCategorySchema.partial().extend({
  isArchived: z.boolean().optional(),
  sortOrder: z.number().int().min(0).optional(),
});