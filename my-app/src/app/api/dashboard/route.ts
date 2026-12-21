import { connectDB } from "@/lib/db";
import { handle } from "@/lib/http";
import { requireUserId } from "@/lib/auth";
import { getDashboard } from "@/services/dashboard.service";

export const GET = handle(async (req) => {
  const userId = await requireUserId();
  await connectDB();
  const url = new URL(req.url);
  const now = new Date();
  const year = Number(url.searchParams.get("year") ?? now.getFullYear());
  const month = Number(url.searchParams.get("month") ?? now.getMonth() + 1);
  const data = await getDashboard(userId, year, month);
  return Response.json(data);
});