"use client";

import React, { useCallback, useRef } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUp, Filter } from "lucide-react";
import { useOverviewRecentActivity } from "../hooks/useRecentActivity";
import { useResponsiveActivity } from "../hooks/useResponsiveActivity";
import { getActivityConfig, ITEM_HEIGHT } from "../constants/activityConfig";
import { RecentActivitySearch } from "./ActivitySearch";
import { RecentActivityFilters } from "./ActivityFilters";
import { RecentActivityMobileFilterSheet } from "./ActivityMobileFilterSheet";
import RecentActivityItem from "./ActivityItem";
import RecentActivityVirtualList from "./ActivityVirtualList";
import {
    RecentActivityLoadingState,
    RecentActivityErrorState,
    RecentActivityEmptyState,
} from "./ActivityStates";
import type { ActivityType } from "../types/activity";

/**
 * Main Recent Activity card component
 * Orchestrates all sub-components and handles state management
 */
export function ActivityCard() {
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

    const activitiesCardRef = useRef<HTMLDivElement>(null);
    const responsiveProps = useResponsiveActivity(activitiesCardRef);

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

    if (loading) {
        return <RecentActivityLoadingState />;
    }

    if (error) {
        return <RecentActivityErrorState error={error} />;
    }

    if (activities.length === 0) {
        return <RecentActivityEmptyState />;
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
                        <RecentActivitySearch
                            value={searchQuery}
                            onChange={setSearchQuery}
                            onClear={() => setSearchQuery("")}
                        />

                        {/* Filter Controls - Bottom sheet on mobile, dropdown on desktop */}
                        {responsiveProps.isMobile ? (
                            // Mobile: Button that opens bottom sheet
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
                            // Desktop: Dropdown menu
                            <RecentActivityFilters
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
                        /* Mobile: Load More pagination - shows initial batch */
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
                        /* Desktop: Virtual list with fixed height for performance */
                        <RecentActivityVirtualList
                            items={filteredActivities}
                            itemHeight={ITEM_HEIGHT}
                            containerHeight={520}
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
            <RecentActivityMobileFilterSheet
                isOpen={responsiveProps.showMobileFilters}
                onClose={() => responsiveProps.setShowMobileFilters(false)}
                selectedTypes={selectedActivityTypes}
                onToggleType={handleToggleFilterType}
                onClear={clearFilters}
            />
        </div>
    );
}
