"use client";

import { useEffect } from "react";
import ErrorPage from "@/components/ErrorPage";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error("Application error:", error);
    }, [error]);

    const actions = [
        {
            label: "Try Again",
            variant: "default" as const,
            onClick: reset,
        },
        {
            label: "Go Home",
            href: "/",
            variant: "outline" as const,
        },
        {
            label: "Go Back",
            variant: "outline" as const,
            onClick: () => window.history.back(),
        },
    ];

    return (
        <ErrorPage
            title="Something Went Wrong"
            description="We encountered an unexpected error. Please try again or contact support if the problem persists."
            iconColor="destructive"
            gradientVariant="destructive"
            alert={{
                title: error.message || "An unknown error occurred",
                description: error.digest
                    ? `Error ID: ${error.digest}`
                    : undefined,
                errorId: error.digest,
            }}
            actions={actions}
            footerMessage="If this error continues, please refresh the page or contact our support team."
        />
    );
}
