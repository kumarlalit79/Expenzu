import { Types } from "mongoose";
import Category from "@/models/Category";
import PaymentMethod from "@/models/PaymentMethod";
import type { TransactionView } from "@/types/transaction";

type TxLean = {
  _id: Types.ObjectId;
  type: string;
  amount: number;
  title: string;
  date: Date;
  classification?: string | null;
  categoryId?: Types.ObjectId | null;
  subcategoryId?: Types.ObjectId | null;
  paymentMethodId?: Types.ObjectId | null;
  status?: string;
};

export async function toTransactionViews(
  rows: TxLean[],
): Promise<TransactionView[]> {
  if (!rows.length) return [];
  const catIds = new Set<string>();
  const pmIds = new Set<string>();
  for (const r of rows) {
    if (r.categoryId) catIds.add(r.categoryId.toString());
    if (r.subcategoryId) catIds.add(r.subcategoryId.toString());
    if (r.paymentMethodId) pmIds.add(r.paymentMethodId.toString());
  }
  const [cats, pms] = await Promise.all([
    Category.find({ _id: { $in: [...catIds] } })
      .select("name")
      .lean(),
    PaymentMethod.find({ _id: { $in: [...pmIds] } })
      .select("name")
      .lean(),
  ]);
  const catMap = new Map(cats.map((c) => [c._id.toString(), c.name]));
  const pmMap = new Map(pms.map((p) => [p._id.toString(), p.name]));

  return rows.map((r) => ({
    id: r._id.toString(),
    title: r.title,
    category: r.categoryId
      ? (catMap.get(r.categoryId.toString()) ?? "Uncategorized")
      : "Uncategorized",
    subcategory: r.subcategoryId
      ? catMap.get(r.subcategoryId.toString())
      : undefined,
    type: r.type,
    amountPaise: r.amount,
    paymentMethod: r.paymentMethodId
      ? (pmMap.get(r.paymentMethodId.toString()) ?? "—")
      : "—",
    date: r.date.toISOString(),
    classification: r.classification,
    status: r.status ?? "COMPLETED",
    categoryId: r.categoryId?.toString() ?? null,
    paymentMethodId: r.paymentMethodId?.toString() ?? null,
  }));
}