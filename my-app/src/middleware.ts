import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSessionUserIdFromRequest } from "./lib/session";

const PUBLIC_PAGES = new Set(["/", "/login", "/register"]);
const PUBLIC_API = new Set([
  "/api/auth/login",
  "/api/auth/register",
  "/api/auth/logout",
]);

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/api")) {
    if (PUBLIC_API.has(pathname)) return NextResponse.next();
    const userId = await getSessionUserIdFromRequest(req);
    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.next();
  }

  if (PUBLIC_PAGES.has(pathname)) return NextResponse.next();

  const userId = await getSessionUserIdFromRequest(req);
  if (!userId) {
    const login = new URL("/login", req.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|fonts|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};