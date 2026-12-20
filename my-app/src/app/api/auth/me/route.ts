import { connectDB } from "@/lib/db";
import { handle, HttpError } from "@/lib/http";
import { requireUserId } from "@/lib/auth";
import User from "@/models/User";

export const GET = handle(async () => {
  const userId = await requireUserId();
  await connectDB();
  const user = await User.findById(userId);
  if (!user) throw new HttpError(404, "User not found");
  return Response.json({
    user: {
      id: user._id,
      email: user.email,
      username: user.username,
      name: user.name,
    },
  });
});