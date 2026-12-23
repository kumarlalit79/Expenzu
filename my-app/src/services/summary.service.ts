import { Types } from "mongoose";
import Transaction from "../models/Transaction";
import { monthRange } from "../lib/dates";
import { TYPE_META, TransactionType } from "../lib/constants";
import { getCategoryBudgetMap } from "./budget.service";

export async function getMonthSummary(
  userId: string,
  year: number,
  month: number,
) {
  const uid = new Types.ObjectId(userId);
  const { start, end } = monthRange(year, month);
  const range = { $gte: start, $lt: end };

  const [byType, byCategory, byPayment, byClass] = await Promise.all([
    Transaction.aggregate([
      { $match: { userId: uid, date: range } },
      {
        $group: {
          _id: { type: "$type", status: "$status" },
          total: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
    ]),
    Transaction.aggregate([
      {
        $match: {
          userId: uid,
          date: range,
          type: "EXPENSE",
          status: "COMPLETED",
        },
      },
      {
        $group: {
          _id: { c: "$categoryId", s: "$subcategoryId" },
          total: { $sum: "$amount" },
        },
      },
      { $sort: { total: -1 } },
    ]),
    Transaction.aggregate([
      {
        $match: {
          userId: uid,
          date: range,
          type: "EXPENSE",
          status: "COMPLETED",
        },
      },
      {
        $group: {
          _id: "$paymentMethodId",
          total: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
      { $sort: { total: -1 } },
    ]),
    Transaction.aggregate([
      {
        $match: {
          userId: uid,
          date: range,
          status: "COMPLETED",
          type: { $in: ["EXPENSE", "INVESTMENT"] },
        },
      },
      { $group: { _id: "$classification", total: { $sum: "$amount" } } },
    ]),
  ]);

  const sum = (type: string, status = "COMPLETED") =>
    byType.find((r) => r._id.type === type && r._id.status === status)?.total ??
    0;

  const income = sum("INCOME");
  const expense = sum("EXPENSE");
  const investment = sum("INVESTMENT");
  const budgetByCategory = await getCategoryBudgetMap(userId, year, month);
  const budgetedParentIds = new Set(budgetByCategory.keys());
  const allocatedToCategories = [...budgetByCategory.values()].reduce(
    (s, n) => s + n,
    0,
  );

  const spentByParent = new Map<string, number>();
  for (const row of byCategory) {
    const parentId = row._id.c?.toString();
    if (!parentId) continue;
    spentByParent.set(
      parentId,
      (spentByParent.get(parentId) ?? 0) + (row.total as number),
    );
  }

  let envelopeOverage = 0;
  let envelopeSpent = 0;
  for (const parentId of budgetedParentIds) {
    const spent = spentByParent.get(parentId) ?? 0;
    const cap = budgetByCategory.get(parentId) ?? 0;
    envelopeSpent += spent;
    if (spent > cap) envelopeOverage += spent - cap;
  }

  const unbudgetedExpense = expense - envelopeSpent + envelopeOverage;
  const remaining =
    income - investment - allocatedToCategories - unbudgetedExpense;

  return {
    income,
    expectedIncome: sum("INCOME", "EXPECTED"),
    expense,
    investment,
    remaining,
    allocatedToCategories,
    envelopeSpent,
    byCategory: byCategory,
    byPaymentMethod: byPayment,
    byClassification: byClass,
  };
}
