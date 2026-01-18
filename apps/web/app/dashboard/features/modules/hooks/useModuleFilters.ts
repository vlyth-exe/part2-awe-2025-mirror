"use client";

import { useMemo, useState } from "react";
import type { Module } from "@/lib/auth";
import { ENROLLMENT_THRESHOLDS } from "../constants/moduleTypes";
import type {
    ModuleStatusType,
    ModuleEnrollmentType,
} from "../constants/moduleTypes";

/**
 * Hook for managing module filters and search functionality
 * Provides filtering logic based on search query, status, and enrollment level
 */
export function useModuleFilters(modules: Module[]) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatuses, setSelectedStatuses] = useState<
        ModuleStatusType[]
    >([]);
    const [selectedEnrollmentLevels, setSelectedEnrollmentLevels] = useState<
        ModuleEnrollmentType[]
    >([]);

    /**
     * Helper function to get enrollment level for a module
     */
    const getEnrollmentLevel = (module: Module): ModuleEnrollmentType => {
        const studentCount = module.students?.length || 0;

        if (studentCount === 0) return "none";
        if (studentCount <= ENROLLMENT_THRESHOLDS.low) return "low";
        if (studentCount <= ENROLLMENT_THRESHOLDS.medium) return "medium";
        return "high";
    };

    /**
     * Filter modules based on current search and filter selections
     */
    const filteredModules = useMemo(() => {
        return modules.filter((module) => {
            // Search filter: match module name or ID
            if (searchQuery.trim()) {
                const searchLower = searchQuery.toLowerCase();
                const matchesSearch =
                    module.module.toLowerCase().includes(searchLower) ||
                    module.id.toString().includes(searchLower);

                if (!matchesSearch) return false;
            }

            // Status filter
            if (selectedStatuses.length > 0) {
                const moduleStatus = module.active ? "active" : "inactive";
                if (!selectedStatuses.includes(moduleStatus)) {
                    return false;
                }
            }

            // Enrollment level filter
            if (selectedEnrollmentLevels.length > 0) {
                const enrollmentLevel = getEnrollmentLevel(module);
                if (!selectedEnrollmentLevels.includes(enrollmentLevel)) {
                    return false;
                }
            }

            return true;
        });
    }, [modules, searchQuery, selectedStatuses, selectedEnrollmentLevels]);

    /**
     * Toggle a status filter
     */
    const handleToggleStatus = (status: ModuleStatusType) => {
        setSelectedStatuses((prev) =>
            prev.includes(status)
                ? prev.filter((s) => s !== status)
                : [...prev, status],
        );
    };

    /**
     * Toggle an enrollment level filter
     */
    const handleToggleEnrollmentLevel = (level: ModuleEnrollmentType) => {
        setSelectedEnrollmentLevels((prev) =>
            prev.includes(level)
                ? prev.filter((l) => l !== level)
                : [...prev, level],
        );
    };

    /**
     * Clear all filters
     */
    const clearFilters = () => {
        setSearchQuery("");
        setSelectedStatuses([]);
        setSelectedEnrollmentLevels([]);
    };

    /**
     * Check if any filters are active
     */
    const hasActiveFilters = useMemo(() => {
        return (
            searchQuery.trim() !== "" ||
            selectedStatuses.length > 0 ||
            selectedEnrollmentLevels.length > 0
        );
    }, [searchQuery, selectedStatuses, selectedEnrollmentLevels]);

    return {
        // State
        searchQuery,
        setSearchQuery,
        selectedStatuses,
        selectedEnrollmentLevels,

        // Computed
        filteredModules,
        hasActiveFilters,

        // Actions
        handleToggleStatus,
        handleToggleEnrollmentLevel,
        clearFilters,
    };
}
