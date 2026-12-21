import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { handle } from "@/lib/http";
import { createSession } from "@/lib/auth";
import { registerSchema } from "@/validators/auth";
import User from "@/models/User";
import Category from "@/models/Category";
import PaymentMethod from "@/models/PaymentMethod";
import Settings from "@/models/Settings";
import { seedDefaultsForUser } from "@/services/onboarding.service";

export const POST = handle(async (req) => {
  const { mobile, password, name } = registerSchema.parse(await req.json());
  await connectDB();

  if (await User.exists({ mobile }))
    return Response.json(
      { error: "Mobile number already registered" },
      { status: 409 },
    );

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ mobile, passwordHash, name });

  try {
    await seedDefaultsForUser(user._id);
  } catch (e) {
    await Promise.all([
      Category.deleteMany({ userId: user._id }),
      PaymentMethod.deleteMany({ userId: user._id }),
      Settings.deleteMany({ userId: user._id }),
      User.deleteOne({ _id: user._id }),
    ]);
    throw e;
  }

  await createSession(user._id.toString());
  return Response.json(
    {
      user: {
        id: user._id,
        mobile: user.mobile,
        name: user.name,
      },
    },
    { status: 201 },
  );
});