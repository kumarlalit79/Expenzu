import { z } from "zod";
import { normalizeMobile } from "../lib/mobile";

const mobile = z
  .string()
  .min(1)
  .transform(normalizeMobile)
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"));

export const registerSchema = z.object({
  mobile,
  password: z.string().min(8).max(100),
  name: z.string().trim().min(1, "Name is required").max(60),
});

export const loginSchema = z.object({
  mobile,
  password: z.string().min(1),
});