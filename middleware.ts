import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const pathname = req.nextUrl.pathname;
  const isLogin = pathname === "/admin/login";
  const isAdminRoute = pathname.startsWith("/admin") && !isLogin;
  const isApiAdmin = pathname.startsWith("/api/admin");
  const isLoggedIn = !!req.auth;

  // Logged-in user hitting login page -> send to dashboard
  if (isLogin && isLoggedIn) {
    return NextResponse.redirect(new URL("/admin", req.nextUrl.origin));
  }

  if ((isAdminRoute || isApiAdmin) && !isLoggedIn) {
    const loginUrl = new URL("/admin/login", req.nextUrl.origin);
    const cb = req.nextUrl.pathname + req.nextUrl.search;
    loginUrl.searchParams.set("callbackUrl", cb);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
