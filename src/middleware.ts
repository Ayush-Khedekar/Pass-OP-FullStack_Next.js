import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

const protectedRoutes = ["/dashboard"];
const authPages = ["/login", "/register"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const token = req.cookies.get("auth_token")?.value;

  let decoded = null;
  if (token) {
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch(err) {
      const res = NextResponse.redirect(new URL("/login", req.url));
      res.cookies.delete("auth_token");
      return res;
    }
  }


  const isAuthPage = authPages.includes(pathname);
  const isProtectedRoute = protectedRoutes.includes(pathname);

  if (!decoded && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (decoded && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Redirect root
  if (pathname === "/") {
    return NextResponse.redirect(new URL(decoded ? "/dashboard" : "/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  runtime: "nodejs",
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
    "/api/:path*",
  ],
};
