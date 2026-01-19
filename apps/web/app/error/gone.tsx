import ErrorPage from "@/components/ErrorPage";
import React from "react";

export default function Gone() {
    const icon = (
        <svg
            className="w-20 h-20 text-muted-foreground animate-pulse"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
            />
        </svg>
    );

    const actions = [
        {
            label: "Go Home",
            href: "/",
            variant: "default" as const,
        },
        {
            label: "Go to Dashboard",
            href: "/dashboard",
            variant: "outline" as const,
        },
    ];

    const additionalContent = (
        <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-left">
            <p className="text-sm font-medium text-foreground">
                What does this mean?
            </p>
            <p className="text-sm text-muted-foreground">
                The requested resource is no longer available and will not be
                coming back. This is different from a 404 error because we know
                this content existed before.
            </p>
        </div>
    );

    return (
        <ErrorPage
            errorCode="410"
            title="Resource Gone"
            description="The resource you're looking for has been permanently removed."
            icon={icon}
            iconColor="muted"
            gradientVariant="muted"
            actions={actions}
            additionalContent={additionalContent}
            footerMessage="If you believe this is an error, please contact our support team."
        />
    );
}
