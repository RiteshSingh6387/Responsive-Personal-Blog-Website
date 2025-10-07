import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const session = request.cookies.get("admin-session")
  const isAdminRoute = request.nextUrl.pathname.startsWith("/admin")
  const isLoginPage = request.nextUrl.pathname === "/admin/login"

  // If trying to access admin routes without authentication
  if (isAdminRoute && !isLoginPage && session?.value !== "authenticated") {
    return NextResponse.redirect(new URL("/admin/login", request.url))
  }

  // If already authenticated and trying to access login page
  if (isLoginPage && session?.value === "authenticated") {
    return NextResponse.redirect(new URL("/admin", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: "/admin/:path*",
}
