import { Types } from "mongoose";
import MonthlyBudget from "@/models/MonthlyBudget";
import Settings from "@/models/Settings";
import type {
  BudgetAllocation,
  ClassificationSetting,
} from "@/lib/classification";

function monthKey(year: number, month: number) {
  return `${year}-${String(month).padStart(2, "0")}`;
}

export async function getOrCreateBudget(userId: string, year: number, month: number) {
  const uid = new Types.ObjectId(userId);
  const monthStr = monthKey(year, month);
  let doc = await MonthlyBudget.findOne({ userId: uid, month: monthStr });
  const settings = await Settings.findOne({ userId: uid }).lean();
  const classifications = (settings?.classifications ??
    []) as ClassificationSetting[];

  if (!doc) {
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
  } else if (classifications.length) {
    const existing = new Map(
      ((doc.allocations ?? []) as BudgetAllocation[]).map((a) => [
        a.key,
        a.amount,
      ]),
    );
    const merged = classifications.map((c) => ({
      key: c.key,
      amount: existing.get(c.key) ?? 0,
    }));
    const prev = JSON.stringify(doc.allocations ?? []);
    const next = JSON.stringify(merged);
    if (prev !== next) {
      doc.allocations = merged;
      await doc.save();
    }
  }
  return doc;
}

export async function getCategoryBudgetMap(
  userId: string,
  year: number,
  month: number,
) {
  const uid = new Types.ObjectId(userId);
  const monthStr = monthKey(year, month);
  const doc = await MonthlyBudget.findOne({ userId: uid, month: monthStr }).lean();
  const map = new Map<string, number>();
  for (const row of doc?.categoryBudgets ?? []) {
    if (row.categoryId && row.amount > 0) {
      map.set(row.categoryId.toString(), row.amount);
    }
  }
  return map;
}

export async function setCategoryBudget(
  userId: string,
  year: number,
  month: number,
  categoryId: string,
  amountPaise: number,
) {
  const doc = await getOrCreateBudget(userId, year, month);
  const budgets = [...(doc.categoryBudgets ?? [])];
  const idx = budgets.findIndex(
    (b) => b.categoryId?.toString() === categoryId,
  );
  if (amountPaise <= 0) {
    if (idx >= 0) budgets.splice(idx, 1);
  } else if (idx >= 0) {
    budgets[idx].amount = amountPaise;
  } else {
    budgets.push({
      categoryId: new Types.ObjectId(categoryId),
      amount: amountPaise,
    });
  }
  doc.categoryBudgets = budgets;
  await doc.save();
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