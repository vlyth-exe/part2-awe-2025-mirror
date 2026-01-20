"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ContentOnlySkeleton } from "@/dashboard/components/ui/DashboardSkeleton";
import {
    useStudents,
    useStudentFilters,
    StudentFilterControls,
    StudentCard,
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
 * - Mobile: Always shows simplified table view
 * - Desktop: Shows card/table view toggle
 *
 * @example
 * <StudentsPage teacherId={user.id} />
 */
export default function StudentsPage({ teacherId }: { teacherId: number }) {
    const [viewMode, setViewMode] = useState<"card" | "table">("card");
    const [isMobile, setIsMobile] = useState(false);

    // Detect mobile screen size
    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 640;
            setIsMobile(mobile);
            // Force table view on mobile
            if (mobile) {
                setViewMode("table");
            }
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);

        return () => window.removeEventListener("resize", checkMobile);
    }, []);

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
        setModuleFilter,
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
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 w-full">
                        <div>
                            <h2 className="text-2xl font-semibold">Students</h2>
                            <p className="text-muted-foreground text-sm">
                                View and manage students enrolled in your
                                modules
                            </p>
                        </div>
                        {/* View Toggle - Only show on desktop */}
                        <div className="hidden sm:flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">
                                {filteredStudents.length} of {students.length}
                            </span>
                            <div className="flex items-center gap-1 border rounded-lg p-1 bg-muted/20">
                                <Button
                                    variant={
                                        viewMode === "card"
                                            ? "default"
                                            : "ghost"
                                    }
                                    size="sm"
                                    onClick={() => setViewMode("card")}
                                    className="h-8"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="mr-1 h-4 w-4"
                                    >
                                        <rect
                                            width="7"
                                            height="9"
                                            x="3"
                                            y="3"
                                            rx="1"
                                        />
                                        <rect
                                            width="7"
                                            height="5"
                                            x="14"
                                            y="3"
                                            rx="1"
                                        />
                                        <rect
                                            width="7"
                                            height="9"
                                            x="14"
                                            y="12"
                                            rx="1"
                                        />
                                        <rect
                                            width="7"
                                            height="5"
                                            x="3"
                                            y="16"
                                            rx="1"
                                        />
                                    </svg>
                                    Cards
                                </Button>
                                <Button
                                    variant={
                                        viewMode === "table"
                                            ? "default"
                                            : "ghost"
                                    }
                                    size="sm"
                                    onClick={() => setViewMode("table")}
                                    className="h-8"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="mr-1 h-4 w-4"
                                    >
                                        <line x1="3" x2="21" y1="6" y2="6" />
                                        <line x1="3" x2="21" y1="14" y2="14" />
                                        <line x1="3" x2="21" y1="22" y2="22" />
                                    </svg>
                                    Table
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filter Controls */}
                <StudentFilterControls
                    searchQuery={filters.searchQuery}
                    selectedStatuses={
                        filters.selectedStatuses as StudentStatus[]
                    }
                    selectedModuleId={filters.selectedModuleId}
                    availableModules={teacherModules}
                    hasActiveFilters={hasActiveFilters}
                    onSearchChange={setSearchQuery}
                    onStatusToggle={(status: StudentStatus) =>
                        toggleStatus(status)
                    }
                    onModuleFilter={setModuleFilter}
                    onClearFilters={clearFilters}
                />
            </div>

            {/* Students List or Empty State */}
            {loading ? (
                <ContentOnlySkeleton />
            ) : filteredStudents.length === 0 ? (
                <StudentsEmptyState hasFilters={hasActiveFilters} />
            ) : isMobile || viewMode === "table" ? (
                // Mobile always shows table, desktop shows table when selected
                <StudentTable
                    students={filteredStudents}
                    canGrade={true}
                    onGrade={handleGradeStudent}
                    isGrading={isGrading}
                />
            ) : (
                // Desktop card view
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredStudents.map((student) => (
                        <StudentCard
                            key={student.id}
                            student={[student]}
                            onGradeStudent={handleGradeStudent}
                            isGrading={isGrading}
                        />
                    ))}
                </div>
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
