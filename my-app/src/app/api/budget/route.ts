import { connectDB } from "@/lib/db";
import { handle } from "@/lib/http";
import { requireUserId } from "@/lib/auth";
import { upsertBudgetSchema } from "@/validators/budget";
import { getOrCreateBudget, upsertBudget } from "@/services/budget.service";
import { getMonthSummary } from "@/services/summary.service";
import Settings from "@/models/Settings";
import type {
  BudgetAllocation,
  ClassificationSetting,
} from "@/lib/classification";

export const GET = handle(async (req) => {
  const userId = await requireUserId();
  await connectDB();
  const url = new URL(req.url);
  const now = new Date();
  const year = Number(url.searchParams.get("year") ?? now.getFullYear());
  const month = Number(url.searchParams.get("month") ?? now.getMonth() + 1);

  const [budget, summary, settings] = await Promise.all([
    getOrCreateBudget(userId, year, month),
    getMonthSummary(userId, year, month),
    Settings.findOne({ userId }).lean(),
  ]);

  const classifications = (settings?.classifications ??
    []) as ClassificationSetting[];
  const classLabels = new Map(
    classifications.map((c) => [c.key, c.label]),
  );
  const classColors = new Map(
    classifications.map((c) => [c.key, c.color]),
  );

  const spentByClass = new Map(
    summary.byClassification.map((r) => [r._id as string, r.total as number]),
  );

  const allocations = ((budget.allocations ?? []) as BudgetAllocation[]).map((a) => ({
    key: a.key,
    label: classLabels.get(a.key) ?? a.key,
    color: classColors.get(a.key) ?? "#64748b",
    targetPaise: a.amount,
    spentPaise: spentByClass.get(a.key) ?? 0,
  }));

  return Response.json({
    month: budget.month,
    salaryPaise: budget.plannedIncome,
    allocations,
  });
});

export const PUT = handle(async (req) => {
  const userId = await requireUserId();
  await connectDB();
  const body = upsertBudgetSchema.parse(await req.json());
  await upsertBudget(userId, body.year, body.month, {
    plannedIncome: body.plannedIncome,
    allocations: body.allocations,
  });
  return Response.json({ ok: true });
});