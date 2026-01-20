"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MobileFilterBottomSheet } from "@/components/mobile";
import { Search, Filter, X } from "lucide-react";
import type { StudentFiltersProps, StudentStatus } from "../types";
import { STUDENT_STATUS_OPTIONS } from "../types";

/**
 * StudentFilters Component
 *
 * Provides filter controls for students page including:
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
    selectedModuleIds,
    availableModules,
    hasActiveFilters,
    onSearchChange,
    onStatusToggle,
    onModuleToggle,
    onClearFilters,
}: StudentFiltersProps) {
    const [isMobile, setIsMobile] = useState(false);
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    // Detect mobile screen size
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 640);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);

        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const totalFilters = selectedStatuses.length + selectedModuleIds.length;

    const getStatusLabel = (status: string) => {
        return (
            STUDENT_STATUS_OPTIONS.find((opt) => opt.value === status)?.label ||
            status
        );
    };

    const getSelectedModules = () => {
        return availableModules.filter((m) => selectedModuleIds.includes(m.id));
    };

    // Mobile version with bottom sheet
    if (isMobile) {
        return (
            <div className="space-y-3">
                {/* Search Bar */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search students..."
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

                {/* Filter Button */}
                <Button
                    variant="outline"
                    size="default"
                    onClick={() => setIsMobileFiltersOpen(true)}
                    className={`w-full ${totalFilters > 0 ? "bg-primary/10 border-primary/20" : ""}`}
                >
                    <Filter className="h-4 w-4 mr-2 shrink-0" />
                    <span className="truncate">Filter</span>
                    <Badge
                        variant={totalFilters > 0 ? "default" : "secondary"}
                        className={`ml-2 h-5 px-1.5 text-xs shrink-0 ${
                            totalFilters > 0 ? "" : "opacity-50"
                        }`}
                    >
                        {totalFilters}
                    </Badge>
                </Button>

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
                        {selectedModuleIds.length > 0 &&
                            getSelectedModules().map((module) => (
                                <Badge
                                    key={module.id}
                                    variant="secondary"
                                    className="gap-1"
                                >
                                    Module: {module.module}
                                    <button
                                        onClick={() =>
                                            onModuleToggle(module.id)
                                        }
                                        className="hover:bg-secondary-foreground/20 rounded-full p-0.5"
                                    >
                                        <X className="h-3 w-3" />
                                    </button>
                                </Badge>
                            ))}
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

                {/* Mobile Bottom Sheet for Filters */}
                <MobileFilterBottomSheet
                    isOpen={isMobileFiltersOpen}
                    onClose={() => setIsMobileFiltersOpen(false)}
                    title="Filter Students"
                    selectedCount={totalFilters}
                    onClear={onClearFilters}
                >
                    <div className="space-y-4">
                        {/* Status Filters */}
                        <div>
                            <h4 className="text-sm font-medium mb-2">Status</h4>
                            <div className="flex flex-wrap gap-2">
                                {STUDENT_STATUS_OPTIONS.map((status) => (
                                    <button
                                        key={status.value}
                                        onClick={() =>
                                            onStatusToggle(status.value)
                                        }
                                        className={`flex items-center gap-2 px-4 py-3 rounded-lg border cursor-pointer transition-colors ${
                                            selectedStatuses.includes(
                                                status.value,
                                            )
                                                ? `${status.color} text-white border-current`
                                                : "bg-background hover:bg-muted/50 border-input"
                                        }`}
                                    >
                                        <span className="font-medium">
                                            {status.label}
                                        </span>
                                        {selectedStatuses.includes(
                                            status.value,
                                        ) && (
                                            <X className="h-4 w-4 ml-1 shrink-0" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Module Filters */}
                        <div>
                            <h4 className="text-sm font-medium mb-2">Module</h4>
                            <div className="space-y-2">
                                {availableModules.length === 0 ? (
                                    <div className="p-3 text-sm text-muted-foreground text-center w-full">
                                        No modules available
                                    </div>
                                ) : (
                                    availableModules.map((module) => (
                                        <button
                                            key={module.id}
                                            onClick={() =>
                                                onModuleToggle(module.id)
                                            }
                                            className={`flex items-center gap-2 px-4 py-3 rounded-lg border cursor-pointer transition-colors text-left w-full ${
                                                selectedModuleIds.includes(
                                                    module.id,
                                                )
                                                    ? "bg-primary text-primary-foreground border-primary"
                                                    : "bg-background hover:bg-muted/50 border-input"
                                            }`}
                                        >
                                            <div className="flex flex-col">
                                                <span className="font-medium">
                                                    {module.module}
                                                </span>
                                                <span
                                                    className={`text-xs ${
                                                        selectedModuleIds.includes(
                                                            module.id,
                                                        )
                                                            ? "text-primary-foreground/80"
                                                            : "text-muted-foreground"
                                                    }`}
                                                >
                                                    {module.students?.length ||
                                                        0}{" "}
                                                    students
                                                </span>
                                            </div>
                                            {selectedModuleIds.includes(
                                                module.id,
                                            ) && (
                                                <X className="h-4 w-4 ml-1 shrink-0" />
                                            )}
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </MobileFilterBottomSheet>
            </div>
        );
    }

    // Desktop version with inline filters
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
                <div className="relative">
                    <select
                        value=""
                        onChange={(e) => {
                            const status = e.target.value;
                            if (status) onStatusToggle(status as StudentStatus);
                        }}
                        className="flex h-9 items-center justify-between whitespace-nowrap rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 appearance-none pr-8 cursor-pointer"
                    >
                        <option value="">All Statuses</option>
                        {STUDENT_STATUS_OPTIONS.map((status) => (
                            <option
                                key={status.value}
                                value={status.value}
                                disabled={selectedStatuses.includes(
                                    status.value,
                                )}
                            >
                                {status.label}
                                {selectedStatuses.includes(status.value) &&
                                    " ✓"}
                            </option>
                        ))}
                    </select>
                    <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                </div>

                {/* Module Filter - Dropdown with checkboxes */}
                <div className="relative">
                    <select
                        value=""
                        onChange={(e) => {
                            const moduleId = e.target.value;
                            if (moduleId) onModuleToggle(Number(moduleId));
                        }}
                        className="flex h-9 items-center justify-between whitespace-nowrap rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 appearance-none pr-8 cursor-pointer w-full sm:w-auto"
                    >
                        <option value="">
                            Modules ({selectedModuleIds.length})
                        </option>
                        {availableModules.map((module) => (
                            <option
                                key={module.id}
                                value={module.id}
                                disabled={selectedModuleIds.includes(module.id)}
                            >
                                {module.module} ({module.students?.length || 0})
                                {selectedModuleIds.includes(module.id) && " ✓"}
                            </option>
                        ))}
                    </select>
                    <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                </div>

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
                    {selectedModuleIds.length > 0 &&
                        getSelectedModules().map((module) => (
                            <Badge
                                key={module.id}
                                variant="secondary"
                                className="gap-1"
                            >
                                Module: {module.module}
                                <button
                                    onClick={() => onModuleToggle(module.id)}
                                    className="hover:bg-secondary-foreground/20 rounded-full p-0.5"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        ))}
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
