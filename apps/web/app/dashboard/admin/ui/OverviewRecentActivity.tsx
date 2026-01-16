import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    UserPlus,
    Layers,
    BookOpen,
    CheckCircle,
    GraduationCap,
    Loader2Icon,
    Clock,
    Search,
    X,
    Filter,
    ChevronDown,
    ArrowUp,
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuCheckboxItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import {
    useOverviewRecentActivity,
    ActivityType,
    getRelativeTime,
    Activity,
} from "../hooks/useOverviewRecentActivity";
import { cn } from "@/lib/utils";
import * as React from "react";
import { useEffect, useRef, useState, useCallback } from "react";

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
                            <Badge
                                variant={config.variant}
                                className="text-[10px] font-medium px-2 py-0.5 h-5 shrink-0"
                            >
                                {config.label}
                            </Badge>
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

ActivityItem.displayName = "ActivityItem";

const VirtualList = React.memo(
    ({
        items,
        itemHeight,
        containerHeight,
        renderItem,
    }: {
        items: Activity[];
        itemHeight: number;
        containerHeight: number;
        renderItem: (
            item: Activity,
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

        const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
            setScrollTop(e.currentTarget.scrollTop);
        }, []);

        return (
            <div className="space-y-2">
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

const ACTIVITY_TYPE_LABELS: Record<ActivityType, string> = {
    UserCreated: "New Users",
    ModuleCreated: "New Modules",
    StudentEnrolled: "Enrollments",
    StudentCompleted: "Completions",
    TeacherAssigned: "Teacher Assignments",
};

// Mobile Bottom Sheet Component
function MobileFilterSheet({
    isOpen,
    onClose,
    selectedTypes,
    onToggleType,
    onClear,
}: {
    isOpen: boolean;
    onClose: () => void;
    selectedTypes: ActivityType[];
    onToggleType: (type: ActivityType) => void;
    onClear: () => void;
}) {
    const [touchStart, setTouchStart] = useState(0);
    const [touchCurrent, setTouchCurrent] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const sheetRef = useRef<HTMLDivElement>(null);
    // Prevent body scroll when sheet is open (mobile only)
    useEffect(() => {
        const isMobile = window.innerWidth < 640;
        if (!isMobile) return;

        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStart(e.touches[0].clientY);
        setTouchCurrent(e.touches[0].clientY);
        setIsDragging(true);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDragging) return;
        e.preventDefault();
        const currentY = e.touches[0].clientY;
        setTouchCurrent(currentY);

        // Only allow dragging downward
        if (currentY < touchStart) {
            setTouchCurrent(touchStart);
        }
    };

    const handleTouchEnd = () => {
        if (!isDragging) return;
        setIsDragging(false);

        const dragDistance = touchCurrent - touchStart;
        const threshold = 150; // Dismiss threshold in pixels

        if (dragDistance > threshold) {
            onClose();
        }

        setTouchStart(0);
        setTouchCurrent(0);
    };

    const translateY = Math.max(0, touchCurrent - touchStart);
    const opacity = 1 - Math.min(1, translateY / 300);

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-50 sm:hidden"
                onClick={onClose}
                onTouchMove={(e) => e.preventDefault()}
                style={{ opacity }}
            />

            {/* Bottom Sheet */}
            <div
                ref={sheetRef}
                className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white dark:bg-slate-900 rounded-t-2xl shadow-2xl"
                style={{
                    transform: `translateY(${translateY}px)`,
                    transition: isDragging ? "none" : "transform 0.3s ease-out",
                }}
            >
                {/* Handle bar - only this area handles drag gestures */}
                <div
                    className="flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                >
                    <div className="w-12 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full" />
                </div>

                {/* Header */}
                <div className="flex items-center justify-between px-4 pb-3 border-b">
                    <h3 className="text-lg font-semibold">Filter Activities</h3>
                    {selectedTypes.length > 0 && (
                        <button
                            onClick={onClear}
                            className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                        >
                            Clear
                        </button>
                    )}
                </div>

                {/* Filter Options */}
                <div className="px-4 py-4 space-y-3 max-h-[60vh] overflow-y-auto">
                    {Object.entries(ACTIVITY_TYPE_LABELS).map(
                        ([type, label]) => (
                            <label
                                key={type}
                                className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                                            selectedTypes.includes(
                                                type as ActivityType,
                                            )
                                                ? "bg-primary border-primary"
                                                : "border-slate-300 dark:border-slate-600"
                                        }`}
                                    >
                                        {selectedTypes.includes(
                                            type as ActivityType,
                                        ) && (
                                            <CheckCircle className="h-3 w-3 text-white" />
                                        )}
                                    </div>
                                    <span className="text-sm font-medium">
                                        {label}
                                    </span>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={selectedTypes.includes(
                                        type as ActivityType,
                                    )}
                                    onChange={() =>
                                        onToggleType(type as ActivityType)
                                    }
                                    className="hidden"
                                />
                            </label>
                        ),
                    )}
                </div>

                {/* Footer */}
                <div className="px-4 pb-4 pt-2">
                    <Button onClick={onClose} className="w-full" size="lg">
                        Done
                    </Button>
                </div>
            </div>
        </>
    );
}

export default function OverviewRecentActivity() {
    const {
        activities,
        loading,
        error,
        totalCount,
        filteredActivities,
        searchQuery,
        setSearchQuery,
        selectedActivityTypes,
        setSelectedActivityTypes,
        clearFilters,
    } = useOverviewRecentActivity();

    // Responsive detection and pagination state
    // Responsive detection and pagination state
    const [isMobile, setIsMobile] = useState(false);
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [mobileItemsToShow, setMobileItemsToShow] = useState(10);
    const MOBILE_PAGE_SIZE = 10;
    const activitiesCardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 640);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Handle filter toggle
    const handleToggleFilterType = useCallback(
        (type: ActivityType) => {
            if (selectedActivityTypes.includes(type)) {
                setSelectedActivityTypes(
                    selectedActivityTypes.filter((t) => t !== type),
                );
            } else {
                setSelectedActivityTypes([...selectedActivityTypes, type]);
            }
        },
        [selectedActivityTypes, setSelectedActivityTypes],
    );

    // Scroll to top of activities card and reset pagination
    const scrollToTop = useCallback(() => {
        // Reset pagination to initial state
        setMobileItemsToShow(MOBILE_PAGE_SIZE);

        // Scroll to the activities card
        if (activitiesCardRef.current) {
            activitiesCardRef.current.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    }, []);

    if (loading) {
        return (
            <div className="mt-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                        <CardTitle className="text-lg font-medium">
                            Recent Activity
                        </CardTitle>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-500">
                                {filteredActivities.length} of {totalCount}
                            </span>
                            <Loader2Icon className="h-4 w-4 animate-spin text-slate-400" />
                        </div>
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
            <div className="mt-3" ref={activitiesCardRef}>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                        <CardTitle className="text-lg font-medium">
                            Recent Activity
                        </CardTitle>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-500">
                                {filteredActivities.length} of {totalCount}
                            </span>
                        </div>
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
            <div className="mt-3" ref={activitiesCardRef}>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                        <CardTitle className="text-lg font-medium">
                            Recent Activity
                        </CardTitle>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-500">
                                {filteredActivities.length} of {totalCount}
                            </span>
                        </div>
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

                    {/* Mobile Bottom Sheet */}
                    <MobileFilterSheet
                        isOpen={showMobileFilters}
                        onClose={() => setShowMobileFilters(false)}
                        selectedTypes={selectedActivityTypes}
                        onToggleType={handleToggleFilterType}
                        onClear={clearFilters}
                    />
                </Card>
            </div>
        );
    }

    return (
        <div className="mt-3" ref={activitiesCardRef}>
            <Card>
                <CardHeader className="space-y-3 pb-3">
                    <div className="flex flex-row items-center justify-between gap-2">
                        <CardTitle className="text-base sm:text-lg font-medium truncate">
                            Recent Activity
                        </CardTitle>
                        <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs text-slate-500 whitespace-nowrap">
                                {filteredActivities.length} of {totalCount}
                            </span>
                        </div>
                    </div>

                    {/* Search and Filters - stacked on mobile, row on desktop */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        {/* Search Bar */}
                        <div className="relative flex-1 w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 shrink-0" />
                            <Input
                                placeholder="Search by name, email, or module..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 pr-10 text-sm"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery("")}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 shrink-0"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>

                        {/* Filter Controls - Bottom sheet on mobile, dropdown on desktop */}
                        {isMobile ? (
                            // Mobile: Button that opens bottom sheet
                            <Button
                                variant="outline"
                                size="default"
                                onClick={() => setShowMobileFilters(true)}
                                className={
                                    selectedActivityTypes.length > 0
                                        ? "bg-primary/10 border-primary/20"
                                        : ""
                                }
                            >
                                <Filter className="h-4 w-4 mr-2 shrink-0" />
                                <span className="truncate">Filter</span>
                                <Badge
                                    variant={
                                        selectedActivityTypes.length > 0
                                            ? "default"
                                            : "secondary"
                                    }
                                    className={
                                        selectedActivityTypes.length > 0
                                            ? "ml-2 h-5 px-1.5 text-xs shrink-0"
                                            : "ml-2 h-5 px-1.5 text-xs opacity-50 shrink-0"
                                    }
                                >
                                    {selectedActivityTypes.length}
                                </Badge>
                            </Button>
                        ) : (
                            // Desktop: Dropdown menu
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className={
                                            selectedActivityTypes.length > 0
                                                ? "bg-primary/10 border-primary/20 w-auto justify-between"
                                                : "w-full sm:w-auto justify-between"
                                        }
                                    >
                                        <div className="flex items-center">
                                            <Filter className="h-4 w-4 mr-2 shrink-0" />
                                            <span className="truncate">
                                                Filter
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge
                                                variant={
                                                    selectedActivityTypes.length >
                                                    0
                                                        ? "default"
                                                        : "secondary"
                                                }
                                                className={
                                                    selectedActivityTypes.length >
                                                    0
                                                        ? "h-5 px-1.5 text-xs shrink-0"
                                                        : "h-5 px-1.5 text-xs opacity-50 shrink-0"
                                                }
                                            >
                                                {selectedActivityTypes.length}
                                            </Badge>
                                            <ChevronDown className="h-4 w-4 shrink-0" />
                                        </div>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    align="start"
                                    className="w-56"
                                >
                                    <DropdownMenuLabel>
                                        Activity Types
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    {Object.entries(ACTIVITY_TYPE_LABELS).map(
                                        ([type, label]) => (
                                            <DropdownMenuCheckboxItem
                                                key={type}
                                                checked={selectedActivityTypes.includes(
                                                    type as ActivityType,
                                                )}
                                                onSelect={(e) =>
                                                    e.preventDefault()
                                                }
                                                onCheckedChange={(checked) => {
                                                    if (checked) {
                                                        setSelectedActivityTypes(
                                                            [
                                                                ...selectedActivityTypes,
                                                                type as ActivityType,
                                                            ],
                                                        );
                                                    } else {
                                                        setSelectedActivityTypes(
                                                            selectedActivityTypes.filter(
                                                                (t) =>
                                                                    t !==
                                                                    (type as ActivityType),
                                                            ),
                                                        );
                                                    }
                                                }}
                                            >
                                                {label}
                                            </DropdownMenuCheckboxItem>
                                        ),
                                    )}
                                    {(searchQuery ||
                                        selectedActivityTypes.length > 0) && (
                                        <>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem
                                                onClick={clearFilters}
                                                className="text-slate-600"
                                            >
                                                <X className="h-4 w-4 mr-2" />
                                                Clear all filters
                                            </DropdownMenuItem>
                                        </>
                                    )}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    {isMobile ? (
                        /* Mobile: Load More pagination - shows initial batch */
                        <div className="divide-y divide-border">
                            {filteredActivities.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 gap-3">
                                    <Clock className="h-10 w-10 text-slate-200" />
                                    <div className="text-center space-y-1">
                                        <p className="text-sm font-medium text-slate-600">
                                            No matching activities
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            Try adjusting your filters
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="divide-y divide-border">
                                        {filteredActivities
                                            .slice(0, mobileItemsToShow)
                                            .map((activity) => {
                                                const config =
                                                    getActivityConfig(
                                                        activity.type,
                                                    );
                                                return (
                                                    <ActivityItem
                                                        key={activity.id}
                                                        activity={activity}
                                                        config={config}
                                                        style={{}}
                                                    />
                                                );
                                            })}
                                    </div>
                                    <div className="p-4 flex flex-col gap-2">
                                        {filteredActivities.length >
                                            mobileItemsToShow && (
                                            <Button
                                                onClick={() =>
                                                    setMobileItemsToShow(
                                                        (prev) =>
                                                            prev +
                                                            MOBILE_PAGE_SIZE,
                                                    )
                                                }
                                                variant="outline"
                                                className="w-full"
                                            >
                                                Load More Activities
                                            </Button>
                                        )}
                                        {mobileItemsToShow >
                                            MOBILE_PAGE_SIZE && (
                                            <Button
                                                onClick={scrollToTop}
                                                variant="ghost"
                                                size="sm"
                                                className="w-full text-slate-600 hover:text-slate-900"
                                            >
                                                <ArrowUp className="h-4 w-4 mr-2" />
                                                Back to Top
                                            </Button>
                                        )}
                                        {filteredActivities.length > 0 && (
                                            <p className="text-center text-xs text-slate-500">
                                                Showing{" "}
                                                {Math.min(
                                                    mobileItemsToShow,
                                                    filteredActivities.length,
                                                )}{" "}
                                                of {filteredActivities.length}{" "}
                                                activities
                                            </p>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    ) : (
                        /* Desktop: Virtual list with fixed height for performance */
                        <VirtualList
                            items={filteredActivities}
                            itemHeight={ITEM_HEIGHT}
                            containerHeight={520}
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
                    )}
                </CardContent>
            </Card>
            {/* Mobile Bottom Sheet */}
            <MobileFilterSheet
                isOpen={showMobileFilters}
                onClose={() => setShowMobileFilters(false)}
                selectedTypes={selectedActivityTypes}
                onToggleType={handleToggleFilterType}
                onClear={clearFilters}
            />
        </div>
    );
}
