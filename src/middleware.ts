import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Define public routes that don't require authentication
const publicRoutes = ["/login", "/signup", "/about"];

// Define protected routes that require authentication
const protectedRoutes = ["/", "/statistics", "/achievements"];

export function middleware(request: NextRequest) {
  const isAuthenticated = request.cookies.get("authenticated");
  const path = request.nextUrl.pathname;

  // Allow access to public routes
  if (publicRoutes.includes(path)) {
    return NextResponse.next();
  }

  // Check if the current path is a protected route
  if (protectedRoutes.includes(path) && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set(
      "message",
      "You must login to use this feature of the website",
    );
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|public|login|signup|about).*)",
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
