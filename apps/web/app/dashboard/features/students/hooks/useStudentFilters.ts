import { useState, useMemo, useCallback } from "react";
import type {
    StudentWithModules,
    StudentStatus,
    UseStudentFiltersReturn,
} from "../types";

/**
 * Hook to manage student filtering logic
 *
 * This hook provides:
 * 1. State management for filters (search, status, module)
 * 2. Methods to update filters
 * 3. Computed filtered students based on current filter state
 * 4. Filter status tracking (active count, has active filters)
 *
 * @param students - Array of students to filter
 * @returns Object containing filter state, methods to update filters, and filtered results
 *
 * @example
 * function StudentsList({ students }: { students: StudentWithModules[] }) {
 *   const {
 *     filters,
 *     setSearchQuery,
 *     toggleStatus,
 *     setModuleFilter,
 *     clearFilters,
 *     filteredStudents,
 *     hasActiveFilters,
 *     activeFilterCount
 *   } = useStudentFilters(students);
 *
 *   return (
 *     <div>
 *       <SearchBar value={filters.searchQuery} onChange={setSearchQuery} />
 *       <StatusFilter selected={filters.selectedStatuses} onToggle={toggleStatus} />
 *       <StudentList students={filteredStudents} />
 *       {hasActiveFilters && (
 *         <button onClick={clearFilters}>
 *           Clear {activeFilterCount} filters
 *         </button>
 *       )}
 *     </div>
 *   );
 * }
 */
export const useStudentFilters = (
    students: StudentWithModules[],
): UseStudentFiltersReturn => {
    // Filter state
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatuses, setSelectedStatuses] = useState<StudentStatus[]>(
        [],
    );
    const [selectedModuleIds, setSelectedModuleIds] = useState<number[]>([]);

    // Toggle status filter
    const toggleStatus = useCallback((status: StudentStatus) => {
        setSelectedStatuses((prev) => {
            if (prev.includes(status)) {
                return prev.filter((s) => s !== status);
            } else {
                return [...prev, status];
            }
        });
    }, []);

    // Toggle module filter
    const toggleModule = useCallback((moduleId: number) => {
        setSelectedModuleIds((prev) => {
            if (prev.includes(moduleId)) {
                return prev.filter((id) => id !== moduleId);
            } else {
                return [...prev, moduleId];
            }
        });
    }, []);

    // Clear all filters
    const clearFilters = useCallback(() => {
        setSearchQuery("");
        setSelectedStatuses([]);
        setSelectedModuleIds([]);
    }, []);

    // Filter students based on current filter state
    const filteredStudents = useMemo(() => {
        return students.filter((student) => {
            // Search filter: match student name or email
            if (searchQuery) {
                const query = searchQuery.toLowerCase();
                const matchesSearch =
                    student.name.toLowerCase().includes(query) ||
                    student.email.toLowerCase().includes(query);
                if (!matchesSearch) return false;
            }

            // Module filter: match at least one module enrollment from selected modules
            if (selectedModuleIds.length > 0) {
                const hasModule = student.modules.some((module) =>
                    selectedModuleIds.includes(module.id),
                );
                if (!hasModule) return false;
            }

            // Status filter: match at least one module with the selected status
            if (selectedStatuses.length > 0) {
                const hasMatchingStatus = student.modules.some((module) => {
                    return selectedStatuses.includes(
                        module.status as StudentStatus,
                    );
                });
                if (!hasMatchingStatus) return false;
            }

            return true;
        });
    }, [students, searchQuery, selectedStatuses, selectedModuleIds]);

    // Check if any filters are active
    const hasActiveFilters = useMemo(() => {
        return (
            searchQuery.trim().length > 0 ||
            selectedStatuses.length > 0 ||
            selectedModuleIds.length > 0
        );
    }, [searchQuery, selectedStatuses, selectedModuleIds]);

    // Count active filters
    const activeFilterCount = useMemo(() => {
        let count = 0;
        if (searchQuery.trim().length > 0) count++;
        if (selectedStatuses.length > 0) count++;
        if (selectedModuleIds.length > 0) count++;
        return count;
    }, [searchQuery, selectedStatuses, selectedModuleIds]);

    return {
        filters: {
            searchQuery,
            selectedStatuses,
            selectedModuleIds,
        },
        setSearchQuery,
        toggleStatus,
        toggleModule,
        clearFilters,
        filteredStudents,
        hasActiveFilters,
        activeFilterCount,
    };
};
