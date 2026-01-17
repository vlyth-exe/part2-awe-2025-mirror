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
import { MODULE_STATUS_LABELS, MODULE_ENROLLMENT_LABELS } from "../constants/moduleTypes";
import type { ModuleStatusType, ModuleEnrollmentType } from "../constants/moduleTypes";

/**
 * Props for desktop filters component
 */
export interface ModuleFiltersProps {
    selectedStatuses: ModuleStatusType[];
    selectedEnrollmentLevels: ModuleEnrollmentType[];
    onToggleStatus: (status: ModuleStatusType) => void;
    onToggleEnrollmentLevel: (level: ModuleEnrollmentType) => void;
    onClear: () => void;
    hasActiveFilters: boolean;
}

/**
 * Desktop dropdown menu for filtering modules
 * Shows checkboxes for module status and enrollment levels
 * Includes clear filters option
 */
export function ModuleFilters({
    selectedStatuses,
    selectedEnrollmentLevels,
    onToggleStatus,
    onToggleEnrollmentLevel,
    onClear,
    hasActiveFilters,
}: ModuleFiltersProps) {
    const totalFilters = selectedStatuses.length + selectedEnrollmentLevels.length;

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
                            {totalFilters}
                        </Badge>
                        <ChevronDown className="h-4 w-4 shrink-0" />
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>Module Status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {Object.entries(MODULE_STATUS_LABELS).map(([status, label]) => (
                    <DropdownMenuCheckboxItem
                        key={status}
                        checked={selectedStatuses.includes(status as ModuleStatusType)}
                        onSelect={(e) => e.preventDefault()}
                        onCheckedChange={() => {
                            onToggleStatus(status as ModuleStatusType);
                        }}
                    >
                        {label}
                    </DropdownMenuCheckboxItem>
                ))}

                <DropdownMenuLabel className="mt-2">Enrollment Level</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {Object.entries(MODULE_ENROLLMENT_LABELS).map(([level, label]) => (
                    <DropdownMenuCheckboxItem
                        key={level}
                        checked={selectedEnrollmentLevels.includes(level as ModuleEnrollmentType)}
                        onSelect={(e) => e.preventDefault()}
                        onCheckedChange={() => {
                            onToggleEnrollmentLevel(level as ModuleEnrollmentType);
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
