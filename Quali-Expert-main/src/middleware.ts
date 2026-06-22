import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET || "default_super_secret_key_quali_expert_2026_at_least_32_chars";
const key = new TextEncoder().encode(JWT_SECRET);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("admin_session")?.value;

  // 1. Route guard for `/admin/*`
  if (pathname.startsWith("/admin")) {
    if (!token) {
      const url = new URL("/login", request.url);
      return NextResponse.redirect(url);
    }

    try {
      // Verify JWT in Next.js middleware (Edge Runtime compliant)
      await jwtVerify(token, key, {
        algorithms: ["HS256"],
      });
      return NextResponse.next();
    } catch (error) {
      console.warn("Invalid admin session cookie, redirecting to /login.");
      // Clear cookie and redirect
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("admin_session");
      return response;
    }
  }

  // 2. Prevent logged in users from visiting `/login`
  if (pathname === "/login") {
    if (token) {
      try {
        await jwtVerify(token, key, {
          algorithms: ["HS256"],
        });
        // User already has a valid session, redirect to dashboard
        return NextResponse.redirect(new URL("/admin", request.url));
      } catch (error) {
        // Token is invalid, let them see the login page
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};
