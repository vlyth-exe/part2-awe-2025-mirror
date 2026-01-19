"use client";

import React, { useCallback, useRef } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUp, Filter } from "lucide-react";
import { useTeacherRecentActivity } from "../hooks/useTeacherRecentActivity";
import { useResponsiveActivity } from "@/dashboard/features/recent-activity/hooks/useResponsiveActivity";
import {
    getActivityConfig,
    ITEM_HEIGHT,
} from "@/dashboard/features/recent-activity/constants/activityConfig";
import {
    ActivitySearch,
    ActivityFilters,
    ActivityMobileFilterSheet,
} from "@/dashboard/features/recent-activity";
import RecentActivityItem from "@/dashboard/features/recent-activity/components/ActivityItem";
import RecentActivityVirtualList from "@/dashboard/features/recent-activity/components/ActivityVirtualList";
import {
    RecentActivityLoadingState,
    RecentActivityErrorState,
    RecentActivityEmptyState,
} from "@/dashboard/features/recent-activity";
import type { ActivityType } from "@/dashboard/features/recent-activity";

interface TeacherRecentActivityProps {
    teacherId: number;
}

/**
 * Teacher Recent Activity card component
 * Shows activities only related to modules the teacher is assigned to
 * including student enrollments, completions, and module assignments
 */
export default function TeacherRecentActivity({
    teacherId,
}: TeacherRecentActivityProps) {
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
    } = useTeacherRecentActivity({ teacherId });

    const activitiesCardRef = useRef<HTMLDivElement>(null);
    const responsiveProps = useResponsiveActivity(activitiesCardRef);

    // Handle filter toggle - use ActivityType for compatibility with shared components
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

    if (loading) {
        return <RecentActivityLoadingState />;
    }

    if (error) {
        return <RecentActivityErrorState error={error} />;
    }

    if (activities.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle className="text-base sm:text-lg font-medium">
                        Recent Activity
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <RecentActivityEmptyState
                        message="No activity yet"
                        subMessage="Activity will appear here when students enroll in your modules"
                    />
                </CardContent>
            </Card>
        );
    }

    return (
        <div ref={activitiesCardRef}>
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

                    {/* Search and Filters */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        <ActivitySearch
                            value={searchQuery}
                            onChange={setSearchQuery}
                            onClear={() => setSearchQuery("")}
                        />

                        {/* Filter Controls - Bottom sheet on mobile, dropdown on desktop */}
                        {responsiveProps.isMobile ? (
                            <Button
                                variant="outline"
                                size="default"
                                onClick={() =>
                                    responsiveProps.setShowMobileFilters(true)
                                }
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
                            <ActivityFilters
                                selectedTypes={selectedActivityTypes}
                                onToggleType={handleToggleFilterType}
                                onClear={clearFilters}
                                hasActiveFilters={
                                    searchQuery.trim() !== "" ||
                                    selectedActivityTypes.length > 0
                                }
                            />
                        )}
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    {responsiveProps.isMobile ? (
                        /* Mobile: Load More pagination */
                        <div className="divide-y divide-border">
                            {filteredActivities.length === 0 ? (
                                <RecentActivityEmptyState
                                    message="No matching activities"
                                    subMessage="Try adjusting your filters"
                                />
                            ) : (
                                <>
                                    <div className="divide-y divide-border">
                                        {filteredActivities
                                            .slice(
                                                0,
                                                responsiveProps.mobileItemsToShow,
                                            )
                                            .map((activity) => {
                                                const config =
                                                    getActivityConfig(
                                                        activity.type,
                                                    );
                                                return (
                                                    <RecentActivityItem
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
                                            responsiveProps.mobileItemsToShow && (
                                            <Button
                                                onClick={() =>
                                                    responsiveProps.setMobileItemsToShow(
                                                        responsiveProps.mobileItemsToShow +
                                                            responsiveProps.MOBILE_PAGE_SIZE,
                                                    )
                                                }
                                                variant="outline"
                                                className="w-full"
                                            >
                                                Load More Activities
                                            </Button>
                                        )}
                                        {responsiveProps.mobileItemsToShow >
                                            responsiveProps.MOBILE_PAGE_SIZE && (
                                            <Button
                                                onClick={
                                                    responsiveProps.scrollToTop
                                                }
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
                                                    responsiveProps.mobileItemsToShow,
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
                        /* Desktop: Virtual list with fixed height */
                        <RecentActivityVirtualList
                            items={filteredActivities}
                            itemHeight={ITEM_HEIGHT}
                            containerHeight={420}
                            renderItem={(activity, index, style) => {
                                const config = getActivityConfig(activity.type);
                                return (
                                    <RecentActivityItem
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
            <ActivityMobileFilterSheet
                isOpen={responsiveProps.showMobileFilters}
                onClose={() => responsiveProps.setShowMobileFilters(false)}
                selectedTypes={selectedActivityTypes}
                onToggleType={handleToggleFilterType}
                onClear={clearFilters}
            />
        </div>
    );
}
