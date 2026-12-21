import { Types } from "mongoose";
import MonthlyBudget from "@/models/MonthlyBudget";
import Settings from "@/models/Settings";
import type { ClassificationSetting } from "@/lib/classification";

function monthKey(year: number, month: number) {
  return `${year}-${String(month).padStart(2, "0")}`;
}

export async function getOrCreateBudget(userId: string, year: number, month: number) {
  const uid = new Types.ObjectId(userId);
  const monthStr = monthKey(year, month);
  let doc = await MonthlyBudget.findOne({ userId: uid, month: monthStr });
  if (!doc) {
    const settings = await Settings.findOne({ userId: uid }).lean();
    const classifications = (settings?.classifications ??
      []) as ClassificationSetting[];
    const allocations = classifications.map((c) => ({
      key: c.key,
      amount: 0,
    }));
    doc = await MonthlyBudget.create({
      userId: uid,
      month: monthStr,
      plannedIncome: 0,
      allocations,
    });
  }
  return doc;
}

export async function upsertBudget(
  userId: string,
  year: number,
  month: number,
  data: { plannedIncome: number; allocations: { key: string; amount: number }[] },
) {
  const uid = new Types.ObjectId(userId);
  const monthStr = monthKey(year, month);
  return MonthlyBudget.findOneAndUpdate(
    { userId: uid, month: monthStr },
    {
      userId: uid,
      month: monthStr,
      plannedIncome: data.plannedIncome,
      allocations: data.allocations,
    },
    { upsert: true, new: true },
  );
}