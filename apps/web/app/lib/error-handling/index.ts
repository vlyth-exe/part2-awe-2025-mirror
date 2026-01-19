import { useRouter } from "next/navigation";

// Custom Error Classes
export class AppError extends Error {
    constructor(
        message: string,
        public code: string,
        public statusCode: number = 500,
        public details?: Record<string, unknown>,
    ) {
        super(message);
        this.name = "AppError";
    }
}

export class NetworkError extends AppError {
    constructor(message: string = "Network error occurred") {
        super(message, "NETWORK_ERROR", 0);
        this.name = "NetworkError";
    }
}

export class AuthenticationError extends AppError {
    constructor(message: string = "Authentication failed") {
        super(message, "AUTH_ERROR", 401);
        this.name = "AuthenticationError";
    }
}

export class AuthorizationError extends AppError {
    constructor(message: string = "Access denied") {
        super(message, "AUTHORIZATION_ERROR", 403);
        this.name = "AuthorizationError";
    }
}

export class NotFoundError extends AppError {
    constructor(message: string = "Resource not found") {
        super(message, "NOT_FOUND", 404);
        this.name = "NotFoundError";
    }
}

export class ValidationError extends AppError {
    constructor(
        message: string,
        public fieldErrors?: Record<string, string[]>,
    ) {
        super(message, "VALIDATION_ERROR", 400);
        this.name = "ValidationError";
        this.details = fieldErrors ? { fieldErrors } : undefined;
    }
}

export class RateLimitError extends AppError {
    constructor(
        message: string = "Rate limit exceeded",
        public retryAfter?: number,
    ) {
        super(message, "RATE_LIMIT_ERROR", 429);
        this.name = "RateLimitError";
        this.details = retryAfter ? { retryAfter } : undefined;
    }
}

export class ServerError extends AppError {
    constructor(message: string = "Internal server error") {
        super(message, "SERVER_ERROR", 500);
        this.name = "ServerError";
    }
}

// Error Type Guard
export function isAppError(error: unknown): error is AppError {
    return error instanceof AppError;
}

// HTTP Status Code Utilities
export const ERROR_ROUTES: Record<number, string> = {
    400: "/error/server-error",
    401: "/error/unauthorized",
    403: "/error/unauthorized",
    404: "/error/gone",
    410: "/error/gone",
    429: "/error/server-error",
    500: "/error/server-error",
    503: "/error/maintenance",
};

export function getErrorRoute(statusCode: number): string {
    return ERROR_ROUTES[statusCode] || "/error/server-error";
}

// Error Handler Hook
export function useErrorHandler() {
    const router = useRouter();

    const handleError = (error: unknown) => {
        console.error("Error occurred:", error);

        if (isAppError(error)) {
            const route = getErrorRoute(error.statusCode);
            if (route) {
                router.push(route);
            }
            return;
        }

        if (error instanceof Error) {
            router.push("/error/server-error");
            return;
        }

        // Unknown error type
        router.push("/error/server-error");
    };

    return { handleError };
}

// API Error Handler
export async function handleApiResponse<T>(
    response: Response,
    data?: T,
): Promise<T> {
    if (!response.ok) {
        const errorData = await response
            .json()
            .catch(() => ({ message: response.statusText }));
        const statusCode = response.status;

        switch (statusCode) {
            case 400:
                throw new ValidationError(
                    errorData.message || "Bad request",
                    errorData.errors,
                );
            case 401:
                throw new AuthenticationError(
                    errorData.message || "Unauthorized",
                );
            case 403:
                throw new AuthorizationError(
                    errorData.message || "Access denied",
                );
            case 404:
                throw new NotFoundError(errorData.message || "Not found");
            case 429:
                throw new RateLimitError(
                    errorData.message || "Rate limit exceeded",
                    errorData.retryAfter,
                );
            case 500:
            case 502:
            case 503:
            case 504:
                throw new ServerError(errorData.message || "Server error");
            default:
                throw new AppError(
                    errorData.message || "An error occurred",
                    "UNKNOWN_ERROR",
                    statusCode,
                );
        }
    }

    return data as T;
}

// Safe Fetch Wrapper
export async function safeFetch<T>(
    url: string,
    options?: RequestInit,
): Promise<T> {
    try {
        const response = await fetch(url, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options?.headers,
            },
        });

        const data = await response.json();
        return handleApiResponse<T>(response, data);
    } catch (error) {
        if (isAppError(error)) {
            throw error;
        }
        throw new NetworkError("Failed to connect to server");
    }
}

// Error Logger
export function logError(error: unknown, context?: Record<string, unknown>) {
    const errorInfo = {
        timestamp: new Date().toISOString(),
        error: isAppError(error)
            ? {
                  name: error.name,
                  message: error.message,
                  code: error.code,
                  statusCode: error.statusCode,
                  details: error.details,
                  stack: error.stack,
              }
            : error instanceof Error
              ? {
                    name: error.name,
                    message: error.message,
                    stack: error.stack,
                }
              : error,
        context,
    };

    console.error("Error logged:", JSON.stringify(errorInfo, null, 2));

    // In production, send to error tracking service (e.g., Sentry)
    // if (typeof window !== "undefined" && process.env.NODE_ENV === "production") {
    //     sendToErrorTracking(errorInfo);
    // }
}

// Error Boundary Component
export function getErrorMessage(error: unknown): string {
    if (isAppError(error)) {
        return error.message;
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "An unexpected error occurred";
}

// Retry Logic
export async function retry<T>(
    fn: () => Promise<T>,
    options: {
        maxAttempts?: number;
        delay?: number;
        onRetry?: (attempt: number, error: unknown) => void;
    } = {},
): Promise<T> {
    const { maxAttempts = 3, delay = 1000, onRetry } = options;
    let lastError: unknown;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return await fn();
        } catch (error) {
            lastError = error;
            if (attempt < maxAttempts) {
                onRetry?.(attempt, error);
                await new Promise((resolve) =>
                    setTimeout(resolve, delay * attempt),
                );
            }
        }
    }

    throw lastError;
}

// Error Recovery Suggestions
export function getRecoverySuggestion(error: unknown): string | null {
    if (isAppError(error)) {
        switch (error.code) {
            case "NETWORK_ERROR":
                return "Check your internet connection and try again.";
            case "AUTH_ERROR":
                return "Please log in and try again.";
            case "AUTHORIZATION_ERROR":
                return "You don't have permission to perform this action.";
            case "NOT_FOUND":
                return "The requested resource was not found.";
            case "VALIDATION_ERROR":
                return "Please check your input and try again.";
            case "RATE_LIMIT_ERROR":
                return error.details?.retryAfter
                    ? `Please wait ${error.details.retryAfter} seconds before trying again.`
                    : "Please wait a moment before trying again.";
            case "SERVER_ERROR":
                return "The server encountered an error. Please try again later.";
            default:
                return null;
        }
    }

    return null;
}

// User-friendly error messages
export function getUserFriendlyMessage(error: unknown): string {
    const message = getErrorMessage(error);
    const suggestion = getRecoverySuggestion(error);

    return suggestion ? `${message} ${suggestion}` : message;
}

// Debounced error handler (to prevent rapid redirects)
// Note: This should be called inside a React component with access to useRouter()
export function createDebouncedErrorHandler(
    router: ReturnType<typeof import("next/navigation").useRouter>,
    delay: number = 1000,
) {
    let timeoutId: NodeJS.Timeout | null = null;

    return (error: unknown) => {
        if (timeoutId) {
            clearTimeout(timeoutId);
        }

        timeoutId = setTimeout(() => {
            logError(error);
            const route = isAppError(error)
                ? getErrorRoute(error.statusCode)
                : "/error/server-error";
            router.push(route);
        }, delay);
    };
}
