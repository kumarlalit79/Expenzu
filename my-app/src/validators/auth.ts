import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3)
    .max(30)
    .regex(/^[a-z0-9_]+$/, "only letters, numbers and underscore"),
  password: z.string().min(8).max(100),
  name: z.string().trim().max(60).optional(),
});

export const loginSchema = z.object({
  identifier: z.string().trim().toLowerCase().min(1),
  password: z.string().min(1),
});
