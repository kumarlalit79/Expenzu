import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { handle, HttpError } from "@/lib/http";
import { createSession } from "@/lib/auth";
import { loginSchema } from "@/validators/auth";
import User from "@/models/User";

export const POST = handle(async (req) => {
  const { identifier, password } = loginSchema.parse(await req.json());
  await connectDB();

  const user = await User.findOne({
    $or: [{ email: identifier }, { username: identifier }],
  }).select("+passwordHash");

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new HttpError(401, "Invalid credentials");
  }

  await createSession(user._id.toString());
  return Response.json({
    user: {
      id: user._id,
      email: user.email,
      username: user.username,
      name: user.name,
    },
  });
});