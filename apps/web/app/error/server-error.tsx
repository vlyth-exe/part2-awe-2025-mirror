import ErrorPage from "@/components/ErrorPage";
import React from "react";

export default function ServerError() {
    const icon = (
        <svg
            className="w-20 h-20 text-destructive animate-pulse"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
        </svg>
    );

    const actions = [
        {
            label: "Try Again",
            variant: "default" as const,
            onClick: () => window.location.reload(),
        },
        {
            label: "Go Home",
            href: "/",
            variant: "outline" as const,
        },
    ];

    const additionalContent = (
        <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-left">
            <p className="text-sm font-medium text-foreground">
                What happened?
            </p>
            <p className="text-sm text-muted-foreground">
                The server encountered an unexpected condition that prevented it
                from fulfilling the request. Our team has been automatically
                notified and is working to resolve this issue.
            </p>
        </div>
    );

    return (
        <ErrorPage
            errorCode="500"
            title="Server Error"
            description="Something went wrong on our end. Our team has been notified and is working to fix the issue."
            icon={icon}
            iconColor="destructive"
            gradientVariant="destructive"
            actions={actions}
            additionalContent={additionalContent}
            footerMessage="If this error persists, please contact our support team or try again later."
        />
    );
}
