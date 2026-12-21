import { connectDB } from "@/lib/db";
import { handle, HttpError } from "@/lib/http";
import { requireUserId } from "@/lib/auth";
import User from "@/models/User";
import Settings from "@/models/Settings";

export const GET = handle(async () => {
  const userId = await requireUserId();
  await connectDB();
  const user = await User.findById(userId);
  if (!user) throw new HttpError(404, "User not found");
  const settings = await Settings.findOne({ userId }).lean();
  return Response.json({
    user: {
      id: user._id,
      mobile: user.mobile,
      name: user.name,
    },
    settings: settings
      ? {
          currency: settings.currency,
          dateFormat: settings.dateFormat,
          theme: settings.theme,
          classifications: settings.classifications,
        }
      : null,
  });
});