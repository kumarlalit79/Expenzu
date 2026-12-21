import { Types } from "mongoose";
import Transaction from "../models/Transaction";
import Category from "../models/Category";
import PaymentMethod from "../models/PaymentMethod";
import { CreateTransactionInput } from "../validators/transaction";
import { HttpError } from "../lib/http";
import { toTransactionViews } from "../lib/serialize";

async function assertOwned(
  userId: string,
  input: Partial<CreateTransactionInput>,
) {
  const uid = new Types.ObjectId(userId);
  if (
    input.categoryId &&
    !(await Category.exists({ _id: input.categoryId, userId: uid }))
  )
    throw new HttpError(400, "Invalid category");
  if (
    input.subcategoryId &&
    !(await Category.exists({
      _id: input.subcategoryId,
      userId: uid,
      parentId: input.categoryId,
    }))
  )
    throw new HttpError(400, "Invalid subcategory");
  if (
    input.paymentMethodId &&
    !(await PaymentMethod.exists({ _id: input.paymentMethodId, userId: uid }))
  )
    throw new HttpError(400, "Invalid payment method");
}

export async function createTransaction(
  userId: string,
  input: CreateTransactionInput,
) {
  await assertOwned(userId, input);
  return Transaction.create({ ...input, userId });
}

export async function updateTransaction(
  userId: string,
  id: string,
  input: Partial<CreateTransactionInput>,
) {
  await assertOwned(userId, input);
  return Transaction.findOneAndUpdate({ _id: id, userId }, input, {
    new: true,
  });
}

export async function deleteTransaction(userId: string, id: string) {
  return Transaction.findOneAndDelete({ _id: id, userId });
}

export async function listTransactions(
  userId: string,
  f: {
    from?: Date;
    to?: Date;
    type?: string;
    categoryId?: string;
    paymentMethodId?: string;
    q?: string;
    page?: number;
    limit?: number;
  },
) {
  const filter: Record<string, unknown> = {
    userId: new Types.ObjectId(userId),
  };
  if (f.from || f.to)
    filter.date = {
      ...(f.from && { $gte: f.from }),
      ...(f.to && { $lt: f.to }),
    };
  if (f.type) filter.type = f.type;
  if (f.categoryId) filter.categoryId = f.categoryId;
  if (f.paymentMethodId) filter.paymentMethodId = f.paymentMethodId;
  if (f.q)
    filter.title = {
      $regex: f.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      $options: "i",
    };
  const limit = Math.min(f.limit ?? 30, 100);
  const skip = ((f.page ?? 1) - 1) * limit;
  const rows = await Transaction.find(filter)
    .sort({ date: -1 })
    .skip(skip)
    .limit(limit)
    .lean();
  return toTransactionViews(rows);
}
