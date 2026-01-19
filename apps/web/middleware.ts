import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Middleware for route protection and error handling
 *
 * This middleware:
 * 1. Protects authenticated routes
 * 2. Handles authentication redirects
 * 3. Supports maintenance mode
 * 4. Provides error page redirects
 */

// Configuration
const MAINTENANCE_MODE = process.env.MAINTENANCE_MODE === "true";

// Routes that require authentication
const PROTECTED_ROUTES = [
    "/dashboard",
    "/admin",
    "/profile",
    "/settings",
    "/api/protected",
] as const;

// Routes that should be accessible to authenticated users only
const AUTH_ONLY_ROUTES = ["/login", "/register", "/forgot-password"] as const;

// Routes that should always skip authentication (public API routes, etc.)
const PUBLIC_ROUTES = [
    "/api/public",
    "/api/auth",
    "/_next",
    "/favicon.ico",
    "/error",
    "/examples",
] as const;

// Error page routes
const ERROR_ROUTES = {
    LOGIN: "/auth/login",
    UNAUTHORIZED: "/error/unauthorized",
    MAINTENANCE: "/error/maintenance",
    SERVER_ERROR: "/error/server-error",
} as const;

/**
 * Check if a path matches any of the given route patterns
 */
function matchesRoute(path: string, routes: readonly string[]): boolean {
    return routes.some((route) => {
        // Exact match
        if (path === route) return true;

        // Prefix match (e.g., /dashboard/anything matches /dashboard)
        if (path.startsWith(route + "/")) return true;

        return false;
    });
}

/**
 * Check if path is a public route
 */
function isPublicRoute(path: string): boolean {
    // Check for static files
    if (path.includes(".")) {
        return true;
    }

    return matchesRoute(path, PUBLIC_ROUTES);
}

/**
 * Get authentication token from request
 */
function getAuthToken(request: NextRequest): string | null {
    // Check for cookie
    const token = request.cookies.get("auth_token")?.value;
    if (token) return token;

    // Check for Authorization header
    const authHeader = request.headers.get("Authorization");
    if (authHeader?.startsWith("Bearer ")) {
        return authHeader.substring(7);
    }

    return null;
}

/**
 * Check if user has required role (simplified - in production, validate with API)
 */
async function hasRequiredRole(
    token: string,
    requiredRole?: string,
): Promise<boolean> {
    // In production, you would:
    // 1. Decode and validate the JWT token
    // 2. Make an API call to verify the user's role
    // 3. Cache the result appropriately

    // For now, we'll assume the token is valid
    if (!requiredRole) return true;

    try {
        // Decode JWT (simplified - use proper JWT library in production)
        const payload = JSON.parse(atob(token.split(".")[1]));
        const userRole = payload.role;

        // Role hierarchy: admin > teacher > student
        const roleHierarchy = {
            admin: 3,
            teacher: 2,
            student: 1,
        } as const;

        const userRoleLevel =
            roleHierarchy[userRole as keyof typeof roleHierarchy] || 0;
        const requiredRoleLevel =
            roleHierarchy[requiredRole as keyof typeof roleHierarchy] || 0;

        return userRoleLevel >= requiredRoleLevel;
    } catch (error) {
        console.error("Error validating token:", error);
        return false;
    }
}

/**
 * Check if a specific dashboard route requires a specific role
 */
function getRequiredRoleForPath(path: string): string | undefined {
    if (path.startsWith("/admin")) return "admin";
    if (path.startsWith("/dashboard/teacher")) return "teacher";
    if (path.startsWith("/dashboard/student")) return "student";
    return undefined; // Default: any authenticated user
}

/**
 * Create redirect response with query params
 */
function createRedirect(
    url: string,
    params?: Record<string, string>,
): NextResponse {
    const redirectUrl = new URL(
        url,
        process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
    );

    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            redirectUrl.searchParams.set(key, value);
        });
    }

    return NextResponse.redirect(redirectUrl);
}

/**
 * Main middleware function
 */
export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Skip public routes
    if (isPublicRoute(pathname)) {
        return NextResponse.next();
    }

    // Handle maintenance mode
    if (MAINTENANCE_MODE && !pathname.startsWith("/error")) {
        // Allow maintenance bypass with special header or query param
        const bypassMaintenance =
            request.headers.get("x-maintenance-bypass") === "true" ||
            request.nextUrl.searchParams.get("bypass") === "true";

        if (!bypassMaintenance) {
            return createRedirect(ERROR_ROUTES.MAINTENANCE, {
                path: pathname,
            });
        }
    }

    // Check for protected routes
    if (matchesRoute(pathname, PROTECTED_ROUTES)) {
        const token = getAuthToken(request);

        if (!token) {
            // Not authenticated - redirect to login
            const returnUrl = encodeURIComponent(
                pathname + request.nextUrl.search,
            );
            return createRedirect(ERROR_ROUTES.LOGIN, {
                returnUrl,
            });
        }

        // Check for role requirements
        const requiredRole = getRequiredRoleForPath(pathname);
        if (requiredRole) {
            const hasRole = await hasRequiredRole(token, requiredRole);

            if (!hasRole) {
                // Authenticated but doesn't have required role
                return createRedirect(ERROR_ROUTES.UNAUTHORIZED, {
                    reason: "insufficient_permissions",
                    requiredRole,
                });
            }
        }
    }

    // Redirect authenticated users away from auth pages
    if (matchesRoute(pathname, AUTH_ONLY_ROUTES)) {
        const token = getAuthToken(request);

        if (token) {
            // User is authenticated, redirect to dashboard
            const dashboardUrl = new URL("/dashboard", request.url);
            return NextResponse.redirect(dashboardUrl);
        }
    }

    // Add security headers
    const response = NextResponse.next();

    // Security headers
    response.headers.set("X-Frame-Options", "DENY");
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    response.headers.set(
        "Strict-Transport-Security",
        "max-age=31536000; includeSubDomains; preload",
    );

    return response;
}

/**
 * Configure which paths the middleware should run on
 */
export const config = {
    matcher: [
        /*
         * Match all request paths except:
         * - api routes that start with /api/public or /api/auth
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public folder files
         */
        "/((?!api/public|api/auth|_next/static|_next/image|favicon.ico|.*\\..*$).*)",
    ],
};
