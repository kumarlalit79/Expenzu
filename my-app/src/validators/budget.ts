import { z } from "zod";

export const upsertBudgetSchema = z.object({
  year: z.coerce.number().int().min(2000).max(2100),
  month: z.coerce.number().int().min(1).max(12),
  plannedIncome: z.number().int().min(0),
  allocations: z
    .array(
      z.object({
        key: z.string().min(1).max(40),
        amount: z.number().int().min(0),
      }),
    )
    .default([]),
});