"use client";

import { ContentOnlySkeleton } from "@/dashboard/components/ui/DashboardSkeleton";
import {
    useStudents,
    useStudentFilters,
    StudentFilterControls,
    StudentTable,
    StudentsStats,
    StudentsEmptyState,
} from "@/dashboard/features/students";
import type { StudentStatus } from "@/dashboard/features/students/types";
import { useTeacherModules } from "../hooks/useTeacherModules";

/**
 * StudentsPage Component
 *
 * Main page for managing students enrolled in a teacher's modules.
 * Displays:
 * - Student statistics and performance metrics
 * - Filter controls (search, status, module)
 * - Student list with module details and grading actions
 * - Responsive table view that adapts to mobile and desktop
 *
 * @example
 * <StudentsPage teacherId={user.id} />
 */
export default function StudentsPage({ teacherId }: { teacherId: number }) {
    // Fetch students data
    const { students, loading, error, gradeStudent, isGrading } =
        useStudents(teacherId);

    // Fetch modules for filtering
    const { teacherModules } = useTeacherModules(teacherId);

    // Filter students
    const {
        filters,
        setSearchQuery,
        toggleStatus,
        toggleModule,
        clearFilters,
        filteredStudents,
        hasActiveFilters,
    } = useStudentFilters(students);

    // Handle grading a student
    const handleGradeStudent = async (
        studentId: number,
        moduleId: number,
        grade: "passed" | "failed",
    ) => {
        try {
            await gradeStudent(studentId, moduleId, grade);
        } catch (error) {
            console.error("Failed to grade student:", error);
            // Error handling is done in the hook, but we could show a toast here
        }
    };

    return (
        <div className="m-3 space-y-6">
            {/* Error State */}
            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-4">
                    <p className="text-sm text-red-800">{error}</p>
                </div>
            )}

            {/* Statistics */}
            <StudentsStats students={filteredStudents} loading={loading} />

            {/* Header and Filters */}
            <div className="space-y-4">
                {/* Title and View Toggle - Hide on mobile */}
                <div className="flex flex-row items-center justify-between gap-2">
                    <div className="flex flex-row items-center justify-between gap-2 w-full">
                        <div>
                            <h2 className="text-2xl font-semibold">Students</h2>
                            <p className="text-muted-foreground text-sm">
                                View and manage students enrolled in your
                                modules
                            </p>
                        </div>
                    </div>
                </div>

                {/* Filter Controls */}
                <StudentFilterControls
                    searchQuery={filters.searchQuery}
                    selectedStatuses={
                        filters.selectedStatuses as StudentStatus[]
                    }
                    selectedModuleIds={filters.selectedModuleIds}
                    availableModules={teacherModules}
                    hasActiveFilters={hasActiveFilters}
                    onSearchChange={setSearchQuery}
                    onStatusToggle={(status: StudentStatus) =>
                        toggleStatus(status)
                    }
                    onModuleToggle={toggleModule}
                    onClearFilters={clearFilters}
                />
            </div>

            {/* Students List or Empty State */}
            {loading ? (
                <ContentOnlySkeleton />
            ) : filteredStudents.length === 0 ? (
                <StudentsEmptyState hasFilters={hasActiveFilters} />
            ) : (
                <StudentTable
                    students={filteredStudents}
                    canGrade={true}
                    onGrade={handleGradeStudent}
                    isGrading={isGrading}
                />
            )}

            {/* Results count footer */}
            {!loading && filteredStudents.length > 0 && (
                <div className="text-center text-sm text-muted-foreground py-4">
                    Showing {filteredStudents.length} student
                    {filteredStudents.length !== 1 ? "s" : ""}
                    {hasActiveFilters && " (filtered results)"}
                </div>
            )}
        </div>
    );
}
