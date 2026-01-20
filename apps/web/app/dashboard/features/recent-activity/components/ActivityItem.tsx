"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { getAvatarConfig, getUserInitials } from "../constants/activityConfig";
import { getRelativeTime } from "../hooks/useRecentActivity";
import type { ActivityItemProps } from "../types/common";

/**
 * Individual activity item component
 * Displays avatar, description, badge, and metadata
 * Memoized for performance optimization
 */
const RecentActivityItem = React.memo(
    ({ activity, config, style }: ActivityItemProps) => {
        const Icon = config.icon;
        const avatarConfig = getAvatarConfig();

        return (
            <div
                style={style}
                className="w-full px-3 py-2 sm:px-4 sm:py-2 border-b last:border-b-0"
            >
                <div className="group flex items-start gap-3 sm:gap-5 rounded-lg p-3 sm:p-5 transition-colors hover:bg-accent/50 dark:hover:bg-slate-900/30">
                    {/* Avatar/Icon */}
                    <div className="flex shrink-0">
                        {activity.userName ? (
                            <div
                                className={cn(
                                    "flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full",
                                    avatarConfig.bgClass,
                                )}
                            >
                                <span
                                    className={cn(
                                        "text-xs sm:text-sm font-semibold",
                                        avatarConfig.textClass,
                                    )}
                                >
                                    {getUserInitials(activity.userName)}
                                </span>
                            </div>
                        ) : (
                            <div
                                className={cn(
                                    "flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full",
                                    avatarConfig.bgClass,
                                )}
                            >
                                <Icon
                                    className={cn(
                                        "h-4 w-4 sm:h-5 sm:w-5",
                                        avatarConfig.iconClass,
                                    )}
                                />
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 space-y-1 sm:space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                            <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 line-clamp-1 sm:line-clamp-none">
                                {activity.description}
                            </p>
                            <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                                <Badge
                                    variant={config.variant}
                                    className="text-[10px] font-medium px-2 py-0.5 h-5 shrink-0"
                                >
                                    {config.label}
                                </Badge>
                                {activity.moduleActive !== undefined && (
                                    <Badge
                                        variant={
                                            activity.moduleActive
                                                ? "default"
                                                : "secondary"
                                        }
                                        className="text-[10px] font-medium px-2 py-0.5 h-5 shrink-0"
                                    >
                                        {activity.moduleActive
                                            ? "Active"
                                            : "Inactive"}
                                    </Badge>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-[10px] sm:text-xs text-slate-500">
                            {activity.userName && (
                                <span className="font-medium text-slate-700 dark:text-slate-300 truncate max-w-[120px] sm:max-w-none">
                                    {activity.userName}
                                </span>
                            )}
                            {activity.moduleName && (
                                <>
                                    <span className="hidden sm:inline">•</span>
                                    <span className="text-slate-700 dark:text-slate-300 truncate max-w-[100px] sm:max-w-none">
                                        {activity.moduleName}
                                    </span>
                                </>
                            )}
                            <span className="hidden sm:inline">•</span>
                            <span>{getRelativeTime(activity.timestamp)}</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    },
);

RecentActivityItem.displayName = "RecentActivityItem";

export default RecentActivityItem;
