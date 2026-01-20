"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search, Filter, X } from "lucide-react";
import type { StudentFiltersProps } from "../types";
import { STUDENT_STATUS_OPTIONS } from "../types";

/**
 * StudentFilters Component
 *
 * Provides filter controls for the students page including:
 * - Search input for name/email
 * - Status filter dropdown
 * - Module filter dropdown
 * - Clear filters button
 *
 * This component is responsive, showing a compact filter button on mobile
 * and expanded filter controls on desktop.
 */
export default function StudentFilters({
    searchQuery,
    selectedStatuses,
    selectedModuleId,
    availableModules,
    hasActiveFilters,
    onSearchChange,
    onStatusToggle,
    onModuleFilter,
    onClearFilters,
}: StudentFiltersProps) {
    // const [showMobileFilters, setShowMobileFilters] = useState(false);

    const totalFilters = selectedStatuses.length + (selectedModuleId ? 1 : 0);

    const getStatusLabel = (status: string) => {
        return (
            STUDENT_STATUS_OPTIONS.find((opt) => opt.value === status)?.label ||
            status
        );
    };

    const getSelectedModule = () => {
        return availableModules.find((m) => m.id === selectedModuleId);
    };

    return (
        <div className="space-y-3">
            {/* Search Bar */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search students by name or email..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="pl-9 pr-4"
                />
                {searchQuery && (
                    <button
                        onClick={() => onSearchChange("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                        <X className="h-4 w-4" />
                    </button>
                )}
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap items-center gap-2">
                {/* Status Filter */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="outline"
                            size="sm"
                            className={
                                selectedStatuses.length > 0
                                    ? "bg-primary/10 border-primary/20"
                                    : ""
                            }
                        >
                            <Filter className="h-4 w-4 mr-2" />
                            <span>Status</span>
                            {selectedStatuses.length > 0 && (
                                <Badge
                                    variant="default"
                                    className="ml-2 h-5 px-1.5 text-xs"
                                >
                                    {selectedStatuses.length}
                                </Badge>
                            )}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-48">
                        <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {STUDENT_STATUS_OPTIONS.map((status) => (
                            <DropdownMenuItem
                                key={status.value}
                                onClick={() => onStatusToggle(status.value)}
                                className="flex items-center justify-between cursor-pointer"
                            >
                                <div className="flex items-center gap-2">
                                    <div
                                        className={`w-2 h-2 rounded-full ${status.color}`}
                                    />
                                    <span>{status.label}</span>
                                </div>
                                {selectedStatuses.includes(status.value) && (
                                    <X className="h-4 w-4" />
                                )}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* Module Filter */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="outline"
                            size="sm"
                            className={
                                selectedModuleId
                                    ? "bg-primary/10 border-primary/20"
                                    : ""
                            }
                        >
                            <Filter className="h-4 w-4 mr-2" />
                            <span>Module</span>
                            {selectedModuleId && (
                                <Badge
                                    variant="default"
                                    className="ml-2 h-5 px-1.5 text-xs"
                                >
                                    1
                                </Badge>
                            )}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-56">
                        <DropdownMenuLabel>Filter by Module</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {availableModules.length === 0 ? (
                            <div className="px-2 py-3 text-sm text-muted-foreground">
                                No modules available
                            </div>
                        ) : (
                            <>
                                {availableModules.map((module) => (
                                    <DropdownMenuItem
                                        key={module.id}
                                        onClick={() =>
                                            onModuleFilter(
                                                module.id === selectedModuleId
                                                    ? null
                                                    : module.id,
                                            )
                                        }
                                        className="flex items-center justify-between cursor-pointer"
                                    >
                                        <div className="flex flex-col">
                                            <span className="font-medium">
                                                {module.module}
                                            </span>
                                            <span className="text-xs text-muted-foreground">
                                                {module.students?.length || 0}{" "}
                                                students
                                            </span>
                                        </div>
                                        {selectedModuleId === module.id && (
                                            <X className="h-4 w-4" />
                                        )}
                                    </DropdownMenuItem>
                                ))}
                            </>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* Clear Filters Button */}
                {hasActiveFilters && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onClearFilters}
                        className="text-muted-foreground hover:text-foreground"
                    >
                        <X className="h-4 w-4 mr-2" />
                        Clear {totalFilters} filter
                        {totalFilters !== 1 ? "s" : ""}
                    </Button>
                )}
            </div>

            {/* Active Filters Display */}
            {hasActiveFilters && (
                <div className="flex flex-wrap gap-2">
                    {searchQuery && (
                        <Badge variant="secondary" className="gap-1">
                            Search: &quot;{searchQuery}&quot;
                            <button
                                onClick={() => onSearchChange("")}
                                className="hover:bg-secondary-foreground/20 rounded-full p-0.5"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </Badge>
                    )}
                    {selectedModuleId && getSelectedModule() && (
                        <Badge variant="secondary" className="gap-1">
                            Module: {getSelectedModule()!.module}
                            <button
                                onClick={() => onModuleFilter(null)}
                                className="hover:bg-secondary-foreground/20 rounded-full p-0.5"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </Badge>
                    )}
                    {selectedStatuses.map((status) => (
                        <Badge
                            key={status}
                            variant="secondary"
                            className="gap-1"
                        >
                            {getStatusLabel(status)}
                            <button
                                onClick={() => onStatusToggle(status)}
                                className="hover:bg-secondary-foreground/20 rounded-full p-0.5"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </Badge>
                    ))}
                </div>
            )}
        </div>
    );
}
