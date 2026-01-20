import { useState, useMemo, useCallback } from "react";
import type { StudentWithModules, StudentStatus, UseStudentFiltersReturn } from "../types";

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
    students: StudentWithModules[]
): UseStudentFiltersReturn => {
    // Filter state
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatuses, setSelectedStatuses] = useState<StudentStatus[]>([]);
    const [selectedModuleId, setSelectedModuleId] = useState<number | null>(null);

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

    // Set module filter
    const setModuleFilter = useCallback((moduleId: number | null) => {
        setSelectedModuleId(moduleId);
    }, []);

    // Clear all filters
    const clearFilters = useCallback(() => {
        setSearchQuery("");
        setSelectedStatuses([]);
        setSelectedModuleId(null);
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

            // Module filter: match at least one module enrollment
            if (selectedModuleId) {
                const hasModule = student.modules.some(
                    (module) => module.id === selectedModuleId
                );
                if (!hasModule) return false;
            }

            // Status filter: match at least one module with the selected status
            if (selectedStatuses.length > 0) {
                const hasMatchingStatus = student.modules.some((module) => {
                    return selectedStatuses.includes(module.status as StudentStatus);
                });
                if (!hasMatchingStatus) return false;
            }

            return true;
        });
    }, [students, searchQuery, selectedStatuses, selectedModuleId]);

    // Check if any filters are active
    const hasActiveFilters = useMemo(() => {
        return (
            searchQuery.trim().length > 0 ||
            selectedStatuses.length > 0 ||
            selectedModuleId !== null
        );
    }, [searchQuery, selectedStatuses, selectedModuleId]);

    // Count active filters
    const activeFilterCount = useMemo(() => {
        let count = 0;
        if (searchQuery.trim().length > 0) count++;
        if (selectedStatuses.length > 0) count++;
        if (selectedModuleId !== null) count++;
        return count;
    }, [searchQuery, selectedStatuses, selectedModuleId]);

    return {
        filters: {
            searchQuery,
            selectedStatuses,
            selectedModuleId,
        },
        setSearchQuery,
        toggleStatus,
        setModuleFilter,
        clearFilters,
        filteredStudents,
        hasActiveFilters,
        activeFilterCount,
    };
};
