import { Types } from "mongoose";
import Transaction from "@/models/Transaction";
import Category from "@/models/Category";
import PaymentMethod from "@/models/PaymentMethod";
import Settings from "@/models/Settings";
import { getMonthSummary } from "./summary.service";
import { monthRange } from "@/lib/dates";
import { toTransactionViews } from "@/lib/serialize";
import type { ClassificationSetting } from "@/lib/classification";

function monthLabel(year: number, month: number) {
  return new Date(Date.UTC(year, month - 1, 15)).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export async function getDashboard(userId: string, year: number, month: number) {
  const uid = new Types.ObjectId(userId);
  const summary = await getMonthSummary(userId, year, month);
  const totalExpense = summary.expense;

  const catIds = summary.byCategory
    .map((r) => r._id.c)
    .filter(Boolean)
    .map((id) => new Types.ObjectId(id));

  const cats = catIds.length
    ? await Category.find({ _id: { $in: catIds } }).lean()
    : [];
  const catMeta = new Map(
    cats.map((c) => [c._id.toString(), { name: c.name, color: c.color }]),
  );

  const categorySpending = summary.byCategory
    .filter((r) => r._id.c)
    .map((r) => {
      const meta = catMeta.get(r._id.c.toString());
      const amountPaise = r.total as number;
      return {
        name: meta?.name ?? "Other",
        amountPaise,
        color: meta?.color ?? "#64748b",
        percent: totalExpense
          ? Math.round((amountPaise / totalExpense) * 100)
          : 0,
      };
    })
    .sort((a, b) => b.amountPaise - a.amountPaise);

  const pmIds = summary.byPaymentMethod
    .map((r) => r._id)
    .filter(Boolean)
    .map((id) => new Types.ObjectId(id));

  const pms = pmIds.length
    ? await PaymentMethod.find({ _id: { $in: pmIds } }).lean()
    : [];
  const pmMeta = new Map(pms.map((p) => [p._id.toString(), p.name]));

  const paymentMethodBreakdown = summary.byPaymentMethod
    .filter((r) => r._id)
    .map((r) => {
      const amountPaise = r.total as number;
      const name = pmMeta.get(r._id.toString()) ?? "Other";
      return {
        name,
        amountPaise,
        percent: totalExpense
          ? Math.round((amountPaise / totalExpense) * 100)
          : 0,
      };
    });

  const settings = await Settings.findOne({ userId: uid }).lean();
  const classifications = (settings?.classifications ??
    []) as ClassificationSetting[];
  const classColors = new Map(classifications.map((c) => [c.key, c.color]));
  const classLabels = new Map(classifications.map((c) => [c.key, c.label]));

  const classTotal = summary.byClassification.reduce(
    (s, r) => s + (r.total as number),
    0,
  );
  const needsWantsInvestments = summary.byClassification.map((r) => {
    const key = r._id as string;
    const amountPaise = r.total as number;
    return {
      label: classLabels.get(key) ?? key,
      key,
      value: classTotal ? Math.round((amountPaise / classTotal) * 100) : 0,
      amountPaise,
      color: classColors.get(key) ?? "#64748b",
    };
  });

  const { start, end } = monthRange(year, month);
  const recentRaw = await Transaction.find({
    userId: uid,
    date: { $gte: start, $lt: end },
  })
    .sort({ date: -1 })
    .limit(8)
    .lean();
  const recentTransactions = await toTransactionViews(recentRaw);

  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const trendFrom = weekAgo > start ? weekAgo : start;
  const dailyRows = await Transaction.aggregate([
    {
      $match: {
        userId: uid,
        type: "EXPENSE",
        status: "COMPLETED",
        date: { $gte: trendFrom, $lt: end },
      },
    },
    {
      $group: {
        _id: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$date",
            timezone: "Asia/Kolkata",
          },
        },
        total: { $sum: "$amount" },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  const spendingTrend = dailyRows.map((r) => {
    const d = new Date(`${r._id}T12:00:00+05:30`);
    const day = d.toLocaleDateString("en-IN", {
      weekday: "short",
      timeZone: "Asia/Kolkata",
    });
    return { day, amount: Math.round((r.total as number) / 100) };
  });

  const monthlyComparison: { month: string; income: number; expense: number }[] =
    [];
  for (let i = 5; i >= 0; i--) {
    let y = year;
    let m = month - i;
    while (m < 1) {
      m += 12;
      y -= 1;
    }
    const ms = await getMonthSummary(userId, y, m);
    const short = new Date(Date.UTC(y, m - 1, 15)).toLocaleDateString("en-IN", {
      month: "short",
      timeZone: "UTC",
    });
    monthlyComparison.push({
      month: short,
      income: Math.round(ms.income / 100_000),
      expense: Math.round(ms.expense / 100_000),
    });
  }

  let prevExpense = 0;
  let pm = month - 1;
  let py = year;
  if (pm < 1) {
    pm = 12;
    py -= 1;
  }
  const prevSummary = await getMonthSummary(userId, py, pm);
  prevExpense = prevSummary.expense;
  const monthChangePercent =
    prevExpense > 0
      ? Math.round(((summary.expense - prevExpense) / prevExpense) * 10000) /
        100
      : 0;

  const subSpend = await Transaction.aggregate([
    {
      $match: {
        userId: uid,
        type: "EXPENSE",
        status: "COMPLETED",
        date: { $gte: start, $lt: end },
        subcategoryId: { $ne: null },
      },
    },
    { $group: { _id: "$subcategoryId", total: { $sum: "$amount" } } },
    { $sort: { total: -1 } },
    { $limit: 6 },
  ]);
  const subIds = subSpend.map((r) => r._id);
  const subCats = subIds.length
    ? await Category.find({ _id: { $in: subIds } }).lean()
    : [];
  const subNames = new Map(subCats.map((c) => [c._id.toString(), c.name]));
  const bubbleCategories = subSpend.map((r, i) => {
    const amountPaise = r.total as number;
    const percent = totalExpense
      ? Math.round((amountPaise / totalExpense) * 100)
      : 0;
    return {
      name: subNames.get(r._id.toString()) ?? "Other",
      percent,
      amountPaise,
      size: 52 + Math.max(0, 6 - i) * 8,
    };
  });

  return {
    year,
    month,
    monthLabel: monthLabel(year, month),
    summary: {
      incomePaise: summary.income,
      expectedIncomePaise: summary.expectedIncome,
      expensesPaise: summary.expense,
      investmentsPaise: summary.investment,
      savingsPaise:
        (summary.byClassification.find((r) => r._id === "SAVINGS")
          ?.total as number) ?? 0,
      remainingPaise: summary.remaining,
      monthChangePercent,
    },
    categorySpending,
    needsWantsInvestments,
    paymentMethodBreakdown,
    spendingTrend,
    monthlyComparison,
    recentTransactions,
    bubbleCategories,
  };
}