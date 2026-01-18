"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Loader2Icon, Clock } from "lucide-react";
import React from "react";

/**
 * Loading state component with skeleton animation
 */
export function RecentActivityLoadingState() {
    return (
        <div className="mt-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <CardTitle className="text-lg font-medium">
                        Recent Activity
                    </CardTitle>
                    <Loader2Icon className="h-4 w-4 animate-spin text-slate-400" />
                </CardHeader>
                <CardContent>
                    <div className="space-y-3 py-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-start gap-5">
                                <div className="flex shrink-0">
                                    <div className="h-11 w-11 rounded-full bg-slate-100 animate-pulse" />
                                </div>
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 w-3/4 bg-slate-100 animate-pulse rounded" />
                                    <div className="h-3 w-1/2 bg-slate-50 animate-pulse rounded" />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

/**
 * Error state component displaying error message
 */
export function RecentActivityErrorState({ error }: { error: string }) {
    return (
        <div className="mt-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <CardTitle className="text-lg font-medium">
                        Recent Activity
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-center py-10 text-slate-600">
                        <p className="text-sm">{error}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

/**
 * Empty state component for no activities
 */
export function RecentActivityEmptyState({
    message = "No recent activity",
    subMessage,
}: {
    message?: string;
    subMessage?: string;
}) {
    return (
        <div className="mt-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <CardTitle className="text-lg font-medium">
                        Recent Activity
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center justify-center py-12 gap-3">
                        <Clock className="h-10 w-10 text-slate-200" />
                        <div className="text-center space-y-1">
                            <p className="text-sm font-medium text-slate-600">
                                {message}
                            </p>
                            {subMessage && (
                                <p className="text-xs text-slate-500">{subMessage}</p>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
