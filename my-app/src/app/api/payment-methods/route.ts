import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { handle } from "@/lib/http";
import { requireUserId } from "@/lib/auth";
import {
  createPaymentMethodSchema,
} from "@/validators/payment-method";
import PaymentMethod from "@/models/PaymentMethod";
import { getMonthSummary } from "@/services/summary.service";

export const GET = handle(async (req) => {
  const userId = await requireUserId();
  await connectDB();
  const url = new URL(req.url);
  const now = new Date();
  const year = Number(url.searchParams.get("year") ?? now.getFullYear());
  const month = Number(url.searchParams.get("month") ?? now.getMonth() + 1);

  const [methods, summary] = await Promise.all([
    PaymentMethod.find({
      userId: new Types.ObjectId(userId),
      isArchived: false,
    })
      .sort({ sortOrder: 1 })
      .lean(),
    getMonthSummary(userId, year, month),
  ]);

  const totalExpense = summary.expense;
  const usage = new Map(
    summary.byPaymentMethod.map((r) => [r._id?.toString(), r.total as number]),
  );

  const items = methods.map((m) => {
    const spent = usage.get(m._id.toString()) ?? 0;
    return {
      id: m._id.toString(),
      name: m.name,
      icon: m.icon,
      usagePercent: totalExpense
        ? Math.round((spent / totalExpense) * 100)
        : 0,
      spentPaise: spent,
    };
  });

  return Response.json({ items });
});

export const POST = handle(async (req) => {
  const userId = await requireUserId();
  await connectDB();
  const body = createPaymentMethodSchema.parse(await req.json());
  const uid = new Types.ObjectId(userId);
  const sortOrder = await PaymentMethod.countDocuments({ userId: uid });
  const doc = await PaymentMethod.create({ userId: uid, ...body, sortOrder });
  return Response.json(
    { item: { id: doc._id.toString(), name: doc.name, icon: doc.icon } },
    { status: 201 },
  );
});