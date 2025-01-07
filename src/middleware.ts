import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const publicRoutes = ["/login", "/signup", "/about", "/auth-required"];
const protectedRoutes = ["/", "/statistics", "/achievements"];

export function middleware(request: NextRequest) {
  const isAuthenticated = request.cookies.get("authenticated");
  const path = request.nextUrl.pathname;

  if (publicRoutes.includes(path)) {
    return NextResponse.next();
  }

  if (protectedRoutes.includes(path) && !isAuthenticated) {
    const authRequiredUrl = new URL("/auth-required", request.url);
    authRequiredUrl.searchParams.set("from", path);
    return NextResponse.redirect(authRequiredUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|public|login|signup|about|auth-required).*)",
  ],
};

const logout = () => {
  // Clear the authentication cookie
  document.cookie = "authenticated=false; path=/";
  // Sign out from Firebase
  auth.signOut();
  // Redirect to login page
  router.push("/login");
};
