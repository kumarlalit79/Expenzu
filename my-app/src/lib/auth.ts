import { cookies } from "next/headers";
import { HttpError } from "../lib/http";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  signSessionToken,
  verifySessionToken,
} from "./session";

export async function createSession(userId: string) {
  const token = await signSessionToken(userId);

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function getSessionUserId(): Promise<string | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function requireUserId() {
  const id = await getSessionUserId();
  if (!id) throw new HttpError(401, "Unauthorized");
  return id;
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}