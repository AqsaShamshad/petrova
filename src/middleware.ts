import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";


export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // --- 🌐 Language Handling ---
  const url = new URL(request.url);
  const lang =
    url.searchParams.get("lang") ||
    request.cookies.get("i18next")?.value ||
    "en";

  if (!url.searchParams.has("lang")) {
    url.searchParams.set("lang", lang);
    return NextResponse.redirect(url);
  }

  // --- 🔑 Authentication ---
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // --- Public routes (accessible without login) ---
  const publicRoutes = ["/", "/signin", "/signup"];
  const isPublic = publicRoutes.some((route) => pathname === route);

  if (!token && !isPublic) {
    const signinUrl = new URL("/signin", request.url);
    signinUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signinUrl);
  }

  // --- 🧩 Role-based Access Control ---
  if (token) {
    const userRole = (token.role as string) || "user"; // default to 'owner'

    // Check if this path is restricted to another role
    const isAdminRoute = pathname.startsWith("/admin");
    const isDoctorRoute = pathname.startsWith("/dashboard");
    const isSettingRoute = pathname.startsWith("/setting");

    // if (isAdminRoute && userRole !== "admin") {
    //   return NextResponse.redirect(new URL("/unauthorized", request.url));
    // }

    if ((isDoctorRoute || isSettingRoute) && userRole === "user") {
      // Example: only doctors (and admins) can open dashboard/settings
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }
  }

  // ✅ Continue normally
  return NextResponse.next();
}

// --- 🧭 Middleware Configuration ---
export const config = {
  matcher: [
    "/",
    "/signin",
    "/signup",
    "/new",
    "/dashboard/:path*",
    "/setting/:path*",
    "/admin/:path*",
  ],
};
