"use client";

import React from "react";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuickActions } from "../hooks/useQuickActions";
import type { QuickActionsCardProps, QuickAction } from "../types/quickActions";

/**
 * QuickActionsCard Component
 *
 * A card component that displays quick action buttons for common admin tasks.
 * Supports responsive layouts with configurable columns and optional descriptions.
 *
 * @example
 * // Basic usage
 * <QuickActionsCard />
 *
 * // With custom title and columns
 * <QuickActionsCard title="Admin Actions" columns={2} />
 *
 * // With custom actions
 * <QuickActionsCard actions={customActions} showDescriptions />
 */
export default function QuickActionsCard({
    title = "Quick Actions",
    description = "Frequently used actions for faster navigation",
    actions: customActions,
    columns = 1,
    showDescriptions = false,
}: QuickActionsCardProps) {
    // Use custom actions directly if provided (they already have handlers), otherwise use the hook
    const {
        actions: defaultActions,
        openSheet,
        loading,
    } = useQuickActions(undefined);
    const actions = (customActions as QuickAction[]) || defaultActions;

    const getVariantStyles = (
        variant?: "default" | "primary" | "success" | "warning" | "destructive",
    ) => {
        switch (variant) {
            case "primary":
                return "bg-primary text-primary-foreground hover:bg-primary/90";
            case "success":
                return "bg-green-600 text-white hover:bg-green-700";
            case "warning":
                return "bg-yellow-600 text-white hover:bg-yellow-700";
            case "destructive":
                return "bg-destructive text-destructive-foreground hover:bg-destructive/90";
            default:
                return "";
        }
    };

    const gridColsClass = "grid-cols-1";

    return (
        <Card className="overflow-hidden">
            <CardHeader className="space-y-2 pb-4">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-base sm:text-lg font-medium">
                        {title}
                    </CardTitle>
                    {loading && (
                        <Badge variant="secondary" className="text-xs">
                            Loading...
                        </Badge>
                    )}
                </div>
                {description && (
                    <CardDescription className="text-sm">
                        {description}
                    </CardDescription>
                )}
            </CardHeader>
            <CardContent className="p-4 pt-0">
                <div className={`grid gap-3 ${gridColsClass}`}>
                    {actions.map((action) => {
                        const Icon = action.icon;
                        const isActionOpen = openSheet === action.id;

                        return (
                            <Button
                                key={action.id}
                                variant={
                                    action.variant === "default"
                                        ? "outline"
                                        : "default"
                                }
                                className={`w-full h-auto flex-col items-start p-6 gap-4 ${
                                    action.variant &&
                                    action.variant !== "default"
                                        ? getVariantStyles(action.variant)
                                        : ""
                                } ${isActionOpen ? "ring-2 ring-primary ring-offset-2" : ""}`}
                                onClick={() => {
                                    console.log(
                                        "🖱️ QuickActionsCard - Button clicked:",
                                        action.id,
                                        action.label,
                                    );
                                    action.onClick();
                                }}
                                disabled={action.disabled}
                            >
                                <div className="flex items-center justify-between w-full">
                                    <div className="flex items-center gap-4">
                                        <Icon className="h-6 w-6 shrink-0" />
                                        <span className="font-medium text-base text-left">
                                            {action.label}
                                        </span>
                                    </div>
                                    {action.badge && (
                                        <Badge
                                            variant="secondary"
                                            className="text-sm shrink-0"
                                        >
                                            {action.badge}
                                        </Badge>
                                    )}
                                </div>
                                {showDescriptions && action.description && (
                                    <p className="text-sm text-left opacity-80 leading-relaxed">
                                        {action.description}
                                    </p>
                                )}
                            </Button>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
