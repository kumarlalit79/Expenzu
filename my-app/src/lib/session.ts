import type { NextRequest } from "next/server";
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "expenzu_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32)
    throw new Error("AUTH_SECRET must be set (32+ chars) in .env");
  return new TextEncoder().encode(s);
}

async function userIdFromToken(token: string | undefined) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.sub ?? null;
  } catch {
    return null;
  }
}

export async function getSessionUserIdFromRequest(req: NextRequest) {
  return userIdFromToken(req.cookies.get(SESSION_COOKIE)?.value);
}

export async function signSessionToken(userId: string) {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(secret());
}

export async function verifySessionToken(token: string) {
  return userIdFromToken(token);
}