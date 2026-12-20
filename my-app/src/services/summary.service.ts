import { Types } from "mongoose";
import Transaction from "../models/Transaction";
import { monthRange } from "../lib/dates";
import { TYPE_META, TransactionType } from "../lib/constants";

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
  let cashRemaining = 0;
  for (const r of byType) {
    if (r._id.status !== "COMPLETED") continue;
    const flow = TYPE_META[r._id.type as TransactionType].flow;
    if (flow === "IN") cashRemaining += r.total;
    if (flow === "OUT") cashRemaining -= r.total;
  }

  return {
    income,
    expectedIncome: sum("INCOME", "EXPECTED"),
    expense,
    investment,
    remaining: cashRemaining,
    byCategory: byCategory,
    byPaymentMethod: byPayment,
    byClassification: byClass,
  };
}
