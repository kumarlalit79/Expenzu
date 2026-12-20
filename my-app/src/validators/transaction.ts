import { z } from "zod";
import { TRANSACTION_TYPES, TRANSACTION_STATUSES } from "../lib/constants";

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "invalid id");

export const createTransactionSchema = z.object({
  type: z.enum(TRANSACTION_TYPES),
  status: z.enum(TRANSACTION_STATUSES).default("COMPLETED"),
  amount: z.number().int().positive(),
  title: z.string().trim().min(1).max(120),
  notes: z.string().trim().max(500).optional(),
  date: z.coerce.date(),
  categoryId: objectId.nullish(),
  subcategoryId: objectId.nullish(),
  paymentMethodId: objectId.nullish(),
  classification: z.string().max(40).nullish(),
});
export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;
