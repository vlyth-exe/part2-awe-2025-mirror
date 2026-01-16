import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    UserPlus,
    Layers,
    BookOpen,
    CheckCircle,
    GraduationCap,
    Loader2Icon,
    Clock,
} from "lucide-react";
import {
    useOverviewRecentActivity,
    ActivityType,
    getRelativeTime,
    Activity,
} from "../hooks/useOverviewRecentActivity";
import { cn } from "@/lib/utils";
import * as React from "react";
import { useEffect, useRef, useState, useCallback } from "react";

const DEBUG_MODE = false;

function getActivityConfig(type: ActivityType) {
    const configs: Record<
        ActivityType,
        {
            icon: React.ComponentType<{ className?: string }>;
            variant: "default" | "secondary" | "destructive" | "outline";
            label: string;
        }
    > = {
        UserCreated: {
            icon: UserPlus,
            variant: "default",
            label: "New User",
        },
        ModuleCreated: {
            icon: Layers,
            variant: "default",
            label: "New Module",
        },
        StudentEnrolled: {
            icon: BookOpen,
            variant: "secondary",
            label: "Enrolled",
        },
        StudentCompleted: {
            icon: CheckCircle,
            variant: "default",
            label: "Completed",
        },
        TeacherAssigned: {
            icon: GraduationCap,
            variant: "default",
            label: "Assigned",
        },
    };

    return configs[type];
}

function getAvatarConfig() {
    return {
        bgClass: "bg-gradient-to-br from-primary/10 to-primary/20",
        iconClass: "text-primary",
        textClass: "text-foreground",
    };
}

function getUserInitials(name?: string): string {
    if (!name) return "U";
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

const ActivityItem = React.memo(
    ({
        activity,
        config,
        style,
    }: {
        activity: Activity;
        config: ReturnType<typeof getActivityConfig>;
        style: React.CSSProperties;
    }) => {
        const Icon = config.icon;
        const avatarConfig = getAvatarConfig();

        return (
            <div style={style} className="w-full px-4 py-2">
                <div className="group flex items-start gap-5 rounded-lg p-5 transition-colors hover:bg-accent/50 dark:hover:bg-slate-900/30">
                    {/* Avatar/Icon */}
                    <div className="flex shrink-0">
                        {activity.userName ? (
                            <div
                                className={cn(
                                    "flex h-11 w-11 items-center justify-center rounded-full",
                                    avatarConfig.bgClass,
                                )}
                            >
                                <span
                                    className={cn(
                                        "text-sm font-semibold",
                                        avatarConfig.textClass,
                                    )}
                                >
                                    {getUserInitials(activity.userName)}
                                </span>
                            </div>
                        ) : (
                            <div
                                className={cn(
                                    "flex h-11 w-11 items-center justify-center rounded-full",
                                    avatarConfig.bgClass,
                                )}
                            >
                                <Icon
                                    className={cn(
                                        "h-5 w-5",
                                        avatarConfig.iconClass,
                                    )}
                                />
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                                {activity.description}
                            </p>
                            <Badge
                                variant={config.variant}
                                className="text-[10px] font-medium px-2.5 py-0.5 h-5"
                            >
                                {config.label}
                            </Badge>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-slate-500">
                            {activity.userName && (
                                <span className="font-medium text-slate-700 dark:text-slate-300">
                                    {activity.userName}
                                </span>
                            )}
                            {activity.moduleName && (
                                <>
                                    <span>•</span>
                                    <span className="text-slate-700 dark:text-slate-300">
                                        {activity.moduleName}
                                    </span>
                                </>
                            )}
                            <span>•</span>
                            <span>{getRelativeTime(activity.timestamp)}</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    },
);

ActivityItem.displayName = "ActivityItem";

const VirtualList = React.memo(
    ({
        items,
        itemHeight,
        containerHeight,
        renderItem,
    }: {
        items: any[];
        itemHeight: number;
        containerHeight: number;
        renderItem: (
            item: any,
            index: number,
            style: React.CSSProperties,
        ) => React.ReactNode;
    }) => {
        const [scrollTop, setScrollTop] = useState(0);
        const containerRef = useRef<HTMLDivElement>(null);

        const totalHeight = items.length * itemHeight;
        const viewportStart = Math.floor(scrollTop / itemHeight);
        const viewportEnd = Math.min(
            viewportStart + Math.ceil(containerHeight / itemHeight) + 1,
            items.length,
        );
        const offsetY = viewportStart * itemHeight;
        const visibleCount = viewportEnd - viewportStart;

        const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
            setScrollTop(e.currentTarget.scrollTop);
        }, []);

        return (
            <div className="space-y-2">
                {DEBUG_MODE && (
                    <div className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 text-xs p-2 rounded-lg font-mono">
                        <div>📊 Total items: {items.length}</div>
                        <div>
                            👀 Rendering: {viewportStart} - {viewportEnd} (
                            {visibleCount} items)
                        </div>
                        <div>📍 Scroll position: {Math.round(scrollTop)}px</div>
                        <div>
                            🎯 Hidden: {items.length - visibleCount} items
                        </div>
                    </div>
                )}

                <div
                    ref={containerRef}
                    className="overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300/50 hover:scrollbar-thumb-slate-300/80 scrollbar-track-transparent"
                    style={{ height: `${containerHeight}px` }}
                    onScroll={handleScroll}
                >
                    <div
                        style={{
                            height: `${totalHeight}px`,
                            position: "relative",
                        }}
                    >
                        {items
                            .slice(viewportStart, viewportEnd)
                            .map((item, index) => {
                                const actualIndex = viewportStart + index;
                                const style: React.CSSProperties = {
                                    position: "absolute",
                                    top: `${actualIndex * itemHeight}px`,
                                    left: 0,
                                    right: 0,
                                };

                                return renderItem(item, actualIndex, style);
                            })}
                    </div>
                </div>
            </div>
        );
    },
);

VirtualList.displayName = "VirtualList";

const ITEM_HEIGHT = 100;
const CONTAINER_HEIGHT = 520;

export default function OverviewRecentActivity() {
    const { activities, loading, error, totalCount } =
        useOverviewRecentActivity();

    if (loading) {
        return (
            <div className="mt-3">
                <Card className="border-0 shadow-none">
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

    if (error) {
        return (
            <div className="mt-3">
                <Card className="border-0 shadow-none">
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

    if (activities.length === 0) {
        return (
            <div className="mt-3">
                <Card className="border-0 shadow-none">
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
                                    No recent activity
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="mt-3">
            <Card className="border-0 shadow-none">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <CardTitle className="text-lg font-medium">
                        Recent Activity
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <VirtualList
                        items={activities}
                        itemHeight={ITEM_HEIGHT}
                        containerHeight={CONTAINER_HEIGHT}
                        renderItem={(activity, index, style) => {
                            const config = getActivityConfig(activity.type);
                            return (
                                <ActivityItem
                                    key={activity.id}
                                    activity={activity}
                                    config={config}
                                    style={style}
                                />
                            );
                        }}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
