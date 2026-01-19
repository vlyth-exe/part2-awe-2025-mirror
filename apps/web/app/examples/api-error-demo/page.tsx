"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    safeFetch,
    useErrorHandler,
    AppError,
    NetworkError,
    AuthenticationError,
    AuthorizationError,
    NotFoundError,
    ValidationError,
    RateLimitError,
    ServerError,
    logError,
    getUserFriendlyMessage,
} from "@/lib/error-handling";

export default function ApiErrorDemo() {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<{ message: string } | null>(null);
    const { handleError } = useErrorHandler();

    // Example 1: Using safeFetch wrapper
    const handleSafeFetch = async () => {
        setLoading(true);
        setResult(null);
        try {
            // This will automatically handle errors and redirect to appropriate pages
            const data = await safeFetch<{ message: string }>("/api/test");
            setResult(data);
        } catch (error) {
            // The useErrorHandler hook will automatically redirect to error pages
            handleError(error);
        } finally {
            setLoading(false);
        }
    };

    // Example 2: Manual error throwing
    const handleNetworkError = () => {
        const error = new NetworkError("Failed to connect to the server");
        handleError(error);
    };

    const handleAuthError = () => {
        const error = new AuthenticationError("Please log in to continue");
        handleError(error);
    };

    const handleAuthzError = () => {
        const error = new AuthorizationError("You don't have permission to access this resource");
        handleError(error);
    };

    const handleNotFoundError = () => {
        const error = new NotFoundError("The requested user was not found");
        handleError(error);
    };

    const handleValidationError = () => {
        const error = new ValidationError("Invalid input data", {
            email: ["Email is required"],
            password: ["Password must be at least 8 characters"],
        });
        logError(error, { action: "user-registration" });
        handleError(error);
    };

    const handleRateLimitError = () => {
        const error = new RateLimitError("Too many requests", 30);
        handleError(error);
    };

    const handleServerError = () => {
        const error = new ServerError("Database connection failed");
        handleError(error);
    };

    const handleCustomError = () => {
        const error = new AppError("Custom error message", "CUSTOM_ERROR", 400, {
            customField: "custom value",
        });
        handleError(error);
    };

    // Example 3: Try-catch with async operations
    const handleAsyncError = async () => {
        setLoading(true);
        try {
            // Simulate an API call that might fail
            await new Promise((resolve) => setTimeout(resolve, 1000));

            // Throw an error to demonstrate error handling
            throw new ServerError("Simulated server error");
        } catch (error) {
            // Log the error with context
            logError(error, {
                component: "ApiErrorDemo",
                action: "handleAsyncError"
            });

            // Handle the error - this will redirect to error page
            handleError(error);
        } finally {
            setLoading(false);
        }
    };

    // Example 4: Getting user-friendly error messages
    const showErrorMessage = (error: unknown) => {
        const message = getUserFriendlyMessage(error);
        alert(message);
    };

    return (
        <div className="container mx-auto py-10 px-4">
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="text-center space-y-2">
                    <h1 className="text-4xl font-bold">API Error Handling Demo</h1>
                    <p className="text-muted-foreground">
                        Examples of how to handle different types of errors in your application
                    </p>
                </div>

                {/* Result Display */}
                {result && (
                    <Card className="border-green-500 bg-green-50 dark:bg-green-950">
                        <CardHeader>
                            <CardTitle className="text-green-900 dark:text-green-100">
                                Success!
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-green-800 dark:text-green-200">{result.message}</p>
                        </CardContent>
                    </Card>
                )}

                {/* Safe Fetch Example */}
                <Card>
                    <CardHeader>
                        <CardTitle>Safe API Call</CardTitle>
                        <CardDescription>
                            Using the safeFetch wrapper with automatic error handling
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button
                            onClick={handleSafeFetch}
                            disabled={loading}
                            variant="default"
                        >
                            {loading ? "Loading..." : "Call Safe API"}
                        </Button>
                        <p className="text-sm text-muted-foreground mt-2">
                            This uses safeFetch() which automatically handles HTTP errors and redirects to appropriate error pages.
                        </p>
                    </CardContent>
                </Card>

                {/* Manual Error Examples */}
                <Card>
                    <CardHeader>
                        <CardTitle>Manual Error Handling</CardTitle>
                        <CardDescription>
                            Click buttons to simulate different error scenarios
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Button
                                onClick={handleNetworkError}
                                variant="destructive"
                                className="w-full"
                            >
                                Network Error (→ Error Page)
                            </Button>
                            <Button
                                onClick={handleAuthError}
                                variant="outline"
                                className="w-full"
                            >
                                Authentication Error (→ Unauthorized)
                            </Button>
                            <Button
                                onClick={handleAuthzError}
                                variant="outline"
                                className="w-full"
                            >
                                Authorization Error (→ Unauthorized)
                            </Button>
                            <Button
                                onClick={handleNotFoundError}
                                variant="outline"
                                className="w-full"
                            >
                                Not Found Error (→ Gone)
                            </Button>
                            <Button
                                onClick={handleValidationError}
                                variant="outline"
                                className="w-full"
                            >
                                Validation Error (→ Server Error)
                            </Button>
                            <Button
                                onClick={handleRateLimitError}
                                variant="outline"
                                className="w-full"
                            >
                                Rate Limit Error (→ Server Error)
                            </Button>
                            <Button
                                onClick={handleServerError}
                                variant="outline"
                                className="w-full"
                            >
                                Server Error (→ Server Error)
                            </Button>
                            <Button
                                onClick={handleCustomError}
                                variant="outline"
                                className="w-full"
                            >
                                Custom Error (→ Server Error)
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Async Error Handling */}
                <Card>
                    <CardHeader>
                        <CardTitle>Async Error Handling</CardTitle>
                        <CardDescription>
                            Demonstrating try-catch with async operations
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button
                            onClick={handleAsyncError}
                            disabled={loading}
                            variant="default"
                        >
                            {loading ? "Processing..." : "Simulate Async Error"}
                        </Button>
                        <p className="text-sm text-muted-foreground mt-2">
                            This simulates an async operation that fails, logs the error with context, and redirects to the error page.
                        </p>
                    </CardContent>
                </Card>

                {/* User-Friendly Messages */}
                <Card>
                    <CardHeader>
                        <CardTitle>User-Friendly Error Messages</CardTitle>
                        <CardDescription>
                            Getting user-friendly error messages without redirects
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Button
                                onClick={() => showErrorMessage(new NetworkError())}
                                variant="outline"
                                className="w-full"
                            >
                                Show Network Message
                            </Button>
                            <Button
                                onClick={() => showErrorMessage(new AuthenticationError())}
                                variant="outline"
                                className="w-full"
                            >
                                Show Auth Message
                            </Button>
                            <Button
                                onClick={() => showErrorMessage(new RateLimitError())}
                                variant="outline"
                                className="w-full"
                            >
                                Show Rate Limit Message
                            </Button>
                            <Button
                                onClick={() => showErrorMessage(new ValidationError("Invalid data"))}
                                variant="outline"
                                className="w-full"
                            >
                                Show Validation Message
                            </Button>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            These buttons show user-friendly error messages using getUserFriendlyMessage() without redirecting to error pages.
                        </p>
                    </CardContent>
                </Card>

                {/* Code Examples */}
                <Card>
                    <CardHeader>
                        <CardTitle>Usage Examples</CardTitle>
                        <CardDescription>
                            Code snippets for common error handling patterns
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <h4 className="font-semibold">1. Using safeFetch</h4>
                            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
{`const data = await safeFetch('/api/users');
// Automatically handles errors and redirects`}
                            </pre>
                        </div>

                        <div className="space-y-2">
                            <h4 className="font-semibold">2. Using useErrorHandler</h4>
                            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
{`const { handleError } = useErrorHandler();

try {
  await someAsyncOperation();
} catch (error) {
  handleError(error); // Redirects to error page
}`}
                            </pre>
                        </div>

                        <div className="space-y-2">
                            <h4 className="font-semibold">3. Throwing Custom Errors</h4>
                            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
{`throw new NetworkError('Connection failed');
throw new AuthenticationError('Please login');
throw new ValidationError('Invalid input', { field: ['error'] });
throw new RateLimitError('Too many requests', 30);`}
                            </pre>
                        </div>

                        <div className="space-y-2">
                            <h4 className="font-semibold">4. Logging Errors</h4>
                            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
{`logError(error, {
  component: 'UserProfile',
  action: 'update-user',
  userId: '123'
});`}
                            </pre>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
