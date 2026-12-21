import { z } from "zod";

export const createPaymentMethodSchema = z.object({
  name: z.string().trim().min(1).max(40),
  icon: z.string().trim().max(40).optional(),
});

export const updatePaymentMethodSchema = createPaymentMethodSchema
  .partial()
  .extend({
    isArchived: z.boolean().optional(),
    sortOrder: z.number().int().min(0).optional(),
  });