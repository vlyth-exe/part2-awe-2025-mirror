import ErrorPage from "@/components/ErrorPage";
import React from "react";

export default function NotFound() {
    const icon = (
        <div className="relative">
            <div className="text-8xl font-bold text-primary/20">404</div>
            <div className="absolute inset-0 flex items-center justify-center">
                <svg
                    className="w-16 h-16 text-primary animate-pulse"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
            </div>
        </div>
    );

    const actions = [
        {
            label: "Go Home",
            href: "/",
            variant: "outline" as const,
        },
        {
            label: "Go to Dashboard",
            href: "/dashboard",
            variant: "default" as const,
        },
    ];

    return (
        <ErrorPage
            errorCode="404"
            title="Page Not Found"
            description="Oops! The page you're looking for doesn't exist or has been moved."
            icon={icon}
            iconColor="primary"
            gradientVariant="primary"
            actions={actions}
            footerMessage="Don't worry, you can navigate back to safety using one of these options."
        />
    );
}
