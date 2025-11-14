import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

// Publicly accessible routes
const PUBLIC_PATHS = [
  "/",
  "/welcome",
  "/auth/master",
  "/auth/student",
  "/api/login",
  "/api/register",
];

export function middleware(req) {
  const { pathname } = req.nextUrl;

  // Allow public paths
  if (PUBLIC_PATHS.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Get JWT token from cookies or headers
  const authHeader = req.headers.get("authorization");
  const token =
    req.cookies.get("token")?.value ||
    (authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null);

  // If no token → redirect to welcome
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = "/welcome";
    return NextResponse.redirect(url);
  }

  try {
    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const { role } = decoded;
    const url = req.nextUrl.clone();

    // ✅ Redirect users based on role
    if (pathname === "/dashboard" || pathname === "/dashboard/") {
      if (role === "master") url.pathname = "/dashboard/master";
      else if (role === "student") url.pathname = "/dashboard/student";
      return NextResponse.redirect(url);
    }

    // ✅ Inject role into headers for protected routes
    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("x-user-role", role);
    requestHeaders.set("x-user-id", decoded.id);

    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  } catch (error) {
    console.error("JWT verification failed:", error);
    const url = req.nextUrl.clone();
    url.pathname = "/welcome";
    return NextResponse.redirect(url);
  }
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/api/students/:path*",
    "/api/master/:path*",
  ],
};
