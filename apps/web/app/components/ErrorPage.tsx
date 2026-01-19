import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export interface ErrorAction {
    label: string;
    variant?:
        | "default"
        | "destructive"
        | "outline"
        | "secondary"
        | "ghost"
        | "link";
    href?: string;
    onClick?: () => void;
}

export interface ErrorAlert {
    title: string;
    description?: string;
    errorId?: string;
}

export type ColorVariant =
    | "primary"
    | "destructive"
    | "orange"
    | "blue"
    | "muted";

export interface ErrorPageProps {
    errorCode?: string;
    title: string;
    description: string;
    icon?: React.ReactNode;
    iconColor?: ColorVariant;
    gradientVariant?: ColorVariant;
    actions?: ErrorAction[];
    alert?: ErrorAlert;
    additionalContent?: React.ReactNode;
    footerMessage?: string;
}

const gradientVariants: Record<ColorVariant, string> = {
    primary: "from-background via-background to-accent/5",
    destructive: "from-background via-background to-destructive/5",
    orange: "from-background via-background to-orange-500/5",
    blue: "from-background via-background to-blue-500/5",
    muted: "from-background via-background to-muted/5",
};

const iconColors: Record<ColorVariant, string> = {
    primary: "text-primary",
    destructive: "text-destructive",
    orange: "text-orange-500",
    blue: "text-blue-500",
    muted: "text-muted-foreground",
};

export default function ErrorPage({
    errorCode,
    title,
    description,
    icon,
    iconColor = "primary",
    gradientVariant = "primary",
    actions,
    alert,
    additionalContent,
    footerMessage,
}: ErrorPageProps) {
    const defaultIcon = (
        <svg
            className={`w-20 h-20 ${iconColors[iconColor]} animate-pulse`}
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

    const defaultActions: ErrorAction[] = [
        {
            label: "Go Home",
            href: "/",
            variant: "outline",
        },
        {
            label: "Go to Dashboard",
            href: "/dashboard",
            variant: "default",
        },
    ];

    const renderedActions = actions || defaultActions;

    return (
        <div
            className={`min-h-screen flex items-center justify-center bg-linear-to-br ${gradientVariants[gradientVariant]} p-4`}
        >
            <Card className="w-full max-w-lg text-center shadow-lg border-border/50">
                <CardHeader className="space-y-3">
                    <div className="mx-auto mb-4 relative">
                        {icon || defaultIcon}
                    </div>
                    {errorCode && (
                        <div className="text-6xl font-bold text-primary/20 mb-2">
                            {errorCode}
                        </div>
                    )}
                    <CardTitle className="text-2xl font-bold text-foreground">
                        {title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                        {description}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {alert && (
                        <Alert
                            variant="destructive"
                            className="border-destructive/50 bg-destructive/10"
                        >
                            <AlertTitle className="font-semibold">
                                {alert.title}
                            </AlertTitle>
                            {alert.description && (
                                <AlertDescription className="text-sm mt-2">
                                    {alert.description}
                                </AlertDescription>
                            )}
                            {alert.errorId && (
                                <p className="text-xs text-muted-foreground mt-2 font-mono">
                                    Error ID: {alert.errorId}
                                </p>
                            )}
                        </Alert>
                    )}

                    {additionalContent && (
                        <div className="space-y-4">{additionalContent}</div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        {renderedActions.map((action, index) => (
                            <React.Fragment key={index}>
                                {action.href ? (
                                    <Button
                                        asChild
                                        variant={action.variant}
                                        className="w-full sm:w-auto"
                                    >
                                        <Link href={action.href}>
                                            {action.label}
                                        </Link>
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={action.onClick}
                                        variant={action.variant}
                                        className="w-full sm:w-auto"
                                    >
                                        {action.label}
                                    </Button>
                                )}
                            </React.Fragment>
                        ))}
                    </div>

                    {footerMessage && (
                        <p className="text-xs text-muted-foreground">
                            {footerMessage}
                        </p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
