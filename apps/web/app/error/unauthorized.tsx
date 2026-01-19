"use client";

import { useSearchParams } from "next/navigation";
import ErrorPage from "@/components/ErrorPage";
import React from "react";

export default function Unauthorized() {
    const searchParams = useSearchParams();
    const reason = searchParams.get("reason");
    const requiredRole = searchParams.get("requiredRole");

    let title = "Access Denied";
    let description = "You don't have permission to access this resource.";
    let additionalContent = null;

    if (reason === "not_authenticated") {
        title = "Not Authenticated";
        description = "Please log in to access this resource.";
        additionalContent = (
            <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-left">
                <p className="text-sm font-medium text-foreground">
                    Why am I seeing this?
                </p>
                <p className="text-sm text-muted-foreground">
                    You need to be logged in to access this page. Please sign in
                    with your account to continue.
                </p>
            </div>
        );
    } else if (reason === "insufficient_permissions") {
        title = "Insufficient Permissions";
        description = `You don't have the required ${requiredRole || ""} role to access this resource.`;
        additionalContent = (
            <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-left">
                <p className="text-sm font-medium text-foreground">
                    Why am I seeing this?
                </p>
                <p className="text-sm text-muted-foreground">
                    This page requires specific permissions that you don&apos;t
                    currently have. If you believe this is an error, please
                    contact your administrator to request the necessary access.
                </p>
            </div>
        );
    } else {
        additionalContent = (
            <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-left">
                <p className="text-sm font-medium text-foreground">
                    Why am I seeing this?
                </p>
                <p className="text-sm text-muted-foreground">
                    This page requires specific permissions that you don&apos;t
                    currently have. If you believe this is an error, please
                    contact your administrator.
                </p>
            </div>
        );
    }

    const icon = (
        <svg
            className="w-20 h-20 text-orange-500 animate-pulse"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
        </svg>
    );

    const actions = [
        {
            label: "Go to Login",
            href: "/auth/login",
            variant: "default" as const,
        },
        {
            label: "Go Home",
            href: "/",
            variant: "outline" as const,
        },
    ];

    return (
        <ErrorPage
            title={title}
            description={description}
            icon={icon}
            iconColor="orange"
            gradientVariant="orange"
            actions={actions}
            additionalContent={additionalContent}
            footerMessage={
                reason === "not_authenticated"
                    ? "Don't have an account? Contact your administrator to get started."
                    : "If you believe this is an error, please contact your administrator."
            }
        />
    );
}
