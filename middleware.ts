import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("access_token");
  console.log("token", token);
  const { pathname } = req.nextUrl;

  // Root route logic
  if (pathname === "/") {
    if (token) {
      console.log("Token found, redirecting to dashboard");
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Protect dashboard routes
  if (!token && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

// 👇 MUST be in the same file
export const config = {
  matcher: ["/", "/dashboard/:path*"],
};
