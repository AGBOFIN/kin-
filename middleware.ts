import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"
import { Role } from "@prisma/client"

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const isOnAdminRoute = req.nextUrl.pathname.startsWith("/admin")
  const isOnLoginPage = req.nextUrl.pathname === "/login"

  if (isOnAdminRoute) {
    if (isLoggedIn) {
      const userRole = req.auth?.user?.role
      if (userRole !== Role.ADMIN) {
        return NextResponse.redirect(new URL("/", req.nextUrl))
      }
      return NextResponse.next()
    }
    return NextResponse.redirect(new URL("/login", req.nextUrl))
  }

  if (isOnLoginPage && isLoggedIn) {
    return NextResponse.redirect(new URL("/admin/dashboard", req.nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
