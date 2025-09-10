import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // Get the pathname of the request (e.g. /, /dashboard, /admin)
  const { pathname } = request.nextUrl

  // Define public routes that don't require authentication
  const publicRoutes = ["/", "/auth/signin", "/auth/signup"]

  // Define admin-only routes
  const adminRoutes = ["/admin"]

  // Define professional routes (counsellor, therapist, admin)
  const professionalRoutes = ["/clients", "/sessions/manage"]

  // Check if the current route is public
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next()
  }

  // For protected routes, we'll let the client-side ProtectedRoute component handle the auth check
  // This middleware is mainly for future server-side auth checks if needed

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}
