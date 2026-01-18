"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuCheckboxItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Filter, ChevronDown, X } from "lucide-react";
import { ACTIVITY_TYPE_LABELS } from "../constants/activityTypes";
import type { FiltersProps } from "../types/common";
import type { ActivityType } from "../types/activity";

/**
 * Desktop dropdown menu for filtering activity types
 * Shows checkboxes for each activity type and clear filters option
 */
export function RecentActivityFilters({
    selectedTypes,
    onToggleType,
    onClear,
    hasActiveFilters,
}: FiltersProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className={
                        hasActiveFilters
                            ? "bg-primary/10 border-primary/20 w-auto justify-between"
                            : "w-full sm:w-auto justify-between"
                    }
                >
                    <div className="flex items-center">
                        <Filter className="h-4 w-4 mr-2 shrink-0" />
                        <span className="truncate">Filter</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Badge
                            variant={hasActiveFilters ? "default" : "secondary"}
                            className={
                                hasActiveFilters
                                    ? "h-5 px-1.5 text-xs shrink-0"
                                    : "h-5 px-1.5 text-xs opacity-50 shrink-0"
                            }
                        >
                            {selectedTypes.length}
                        </Badge>
                        <ChevronDown className="h-4 w-4 shrink-0" />
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>Activity Types</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {Object.entries(ACTIVITY_TYPE_LABELS).map(([type, label]) => (
                    <DropdownMenuCheckboxItem
                        key={type}
                        checked={selectedTypes.includes(type as ActivityType)}
                        onSelect={(e) => e.preventDefault()}
                        onCheckedChange={() => {
                            onToggleType(type as ActivityType);
                        }}
                    >
                        {label}
                    </DropdownMenuCheckboxItem>
                ))}
                {hasActiveFilters && (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            onClick={onClear}
                            className="text-slate-600"
                        >
                            <X className="h-4 w-4 mr-2" />
                            Clear all filters
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
