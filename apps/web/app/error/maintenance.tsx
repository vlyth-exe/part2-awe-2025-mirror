"use Client";
import ErrorPage from "@/components/ErrorPage";
import React from "react";

export default function Maintenance() {
    const icon = (
        <svg
            className="w-20 h-20 text-blue-500 animate-pulse"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
        </svg>
    );

    const actions = [
        {
            label: "Refresh Page",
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
        <div className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-left">
                <p className="text-sm font-medium text-foreground">
                    What&apos;s happening?
                </p>
                <p className="text-sm text-muted-foreground">
                    We&apos;re upgrading our systems to serve you better. This
                    is temporary and we expect to be back shortly.
                </p>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 text-left">
                <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                    Expected completion: 2-4 hours
                </p>
                <p className="text-sm text-blue-800/80 dark:text-blue-200/80">
                    We apologize for any inconvenience and appreciate your
                    patience.
                </p>
            </div>
        </div>
    );

    return (
        <ErrorPage
            title="Under Maintenance"
            description="We're currently performing scheduled maintenance."
            icon={icon}
            iconColor="blue"
            gradientVariant="blue"
            actions={actions}
            additionalContent={additionalContent}
            footerMessage="For urgent matters, please contact our support team."
        />
    );
}
