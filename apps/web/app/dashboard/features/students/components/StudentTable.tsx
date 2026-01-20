"use client";

import React, { useState, useEffect } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import type { StudentRowProps } from "../types";
import { STUDENT_STATUS_OPTIONS } from "../types";

/**
 * StudentTable Component
 *
 * Displays students in a table format with expandable rows for module details.
 * Shows:
 * - Student name and email
 * - Number of enrolled modules
 * - Quick action buttons for grading
 * - Expandable section showing all module enrollments with details
 *
 * This component is mobile-optimized with responsive design that adapts
 * to different screen sizes.
 *
 * @example
 * <StudentTable
 *   students={studentsData}
 *   canGrade={true}
 *   onGrade={handleGrade}
 *   isGrading={false}
 * />
 */
export default function StudentTable({
    students,
    canGrade,
    onGrade,
    isGrading,
}: StudentRowProps) {
    const [expandedStudentId, setExpandedStudentId] = useState<number | null>(
        null,
    );
    const [gradingModuleId, setGradingModuleId] = useState<number | null>(null);
    const [isMobile, setIsMobile] = useState(false);

    // Detect mobile screen size
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);

        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Auto-expand first student on mobile for better UX
    const hasAutoExpanded = React.useRef(false);
    useEffect(() => {
        if (!isMobile) {
            // Reset when switching to desktop
            hasAutoExpanded.current = false;
            return;
        }

        // Only auto-expand once when switching to mobile
        if (
            !hasAutoExpanded.current &&
            students.length > 0 &&
            expandedStudentId === null
        ) {
            setExpandedStudentId(students[0].id);
            hasAutoExpanded.current = true;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isMobile]);

    const toggleExpand = (studentId: number) => {
        setExpandedStudentId(
            expandedStudentId === studentId ? null : studentId,
        );
    };

    const handleGrade = async (
        grade: "passed" | "failed",
        moduleId: number,
        studentId: number,
    ) => {
        setGradingModuleId(moduleId);
        try {
            await onGrade(studentId, moduleId, grade);
        } finally {
            setGradingModuleId(null);
        }
    };

    const getStatusBadge = (status: string) => {
        const statusOption = STUDENT_STATUS_OPTIONS.find(
            (opt) => opt.value === status,
        );
        if (!statusOption) {
            return <Badge variant="outline">{status}</Badge>;
        }

        return (
            <Badge
                className={`${statusOption.color} text-white hover:opacity-90`}
            >
                {statusOption.label}
            </Badge>
        );
    };

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // Mobile Card View
    if (isMobile) {
        return (
            <div className="w-full space-y-4">
                {students.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-48 text-center p-6 border rounded-lg">
                        <p className="text-muted-foreground">
                            No students found
                        </p>
                    </div>
                ) : (
                    students.map((student) => (
                        <div
                            key={student.id}
                            className="border rounded-lg overflow-hidden bg-card"
                        >
                            {/* Student Header Card */}
                            <div
                                className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                                onClick={() => toggleExpand(student.id)}
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold truncate text-sm sm:text-base">
                                            {student.name}
                                        </h3>
                                        <p className="text-xs text-muted-foreground truncate">
                                            {student.email}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge
                                            variant="secondary"
                                            className="text-xs"
                                        >
                                            {student.modules.length}{" "}
                                            {student.modules.length === 1
                                                ? "module"
                                                : "modules"}
                                        </Badge>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="p-1 h-8 w-8"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleExpand(student.id);
                                            }}
                                        >
                                            {expandedStudentId ===
                                            student.id ? (
                                                <ChevronUp className="h-4 w-4" />
                                            ) : (
                                                <ChevronDown className="h-4 w-4" />
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {/* Expanded Module Details */}
                            {expandedStudentId === student.id && (
                                <div className="border-t bg-muted/30 p-4">
                                    <h4 className="text-sm font-semibold mb-3">
                                        Enrolled Modules
                                    </h4>
                                    <div className="space-y-3">
                                        {student.modules.map((module) => (
                                            <div
                                                key={module.id}
                                                className="bg-background border rounded-lg p-3"
                                            >
                                                <div className="flex items-start justify-between gap-2 mb-2">
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium text-sm truncate">
                                                            {module.module_name}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {formatDate(
                                                                module.enrolled_date,
                                                            )}
                                                        </p>
                                                    </div>
                                                    {getStatusBadge(
                                                        module.status,
                                                    )}
                                                </div>

                                                {canGrade &&
                                                    (module.status ===
                                                        "enrolled" ||
                                                        module.status ===
                                                            "passed" ||
                                                        module.status ===
                                                            "failed") && (
                                                        <div className="flex gap-2 mt-3">
                                                            <Button
                                                                size="sm"
                                                                variant={
                                                                    module.grade ===
                                                                    "passed"
                                                                        ? "default"
                                                                        : "outline"
                                                                }
                                                                onClick={() =>
                                                                    handleGrade(
                                                                        "passed",
                                                                        module.id,
                                                                        student.id,
                                                                    )
                                                                }
                                                                disabled={
                                                                    isGrading &&
                                                                    gradingModuleId ===
                                                                        module.id
                                                                }
                                                                className={`flex-1 ${
                                                                    module.grade ===
                                                                    "passed"
                                                                        ? "bg-green-600 hover:bg-green-700"
                                                                        : "hover:bg-green-50 hover:text-green-700 hover:border-green-300"
                                                                }`}
                                                            >
                                                                {isGrading &&
                                                                gradingModuleId ===
                                                                    module.id ? (
                                                                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                                                ) : (
                                                                    <Check className="h-4 w-4 mr-2" />
                                                                )}
                                                                {module.grade ===
                                                                "passed"
                                                                    ? "Passed"
                                                                    : "Pass"}
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant={
                                                                    module.grade ===
                                                                    "failed"
                                                                        ? "default"
                                                                        : "outline"
                                                                }
                                                                onClick={() =>
                                                                    handleGrade(
                                                                        "failed",
                                                                        module.id,
                                                                        student.id,
                                                                    )
                                                                }
                                                                disabled={
                                                                    isGrading &&
                                                                    gradingModuleId ===
                                                                        module.id
                                                                }
                                                                className={`flex-1 ${
                                                                    module.grade ===
                                                                    "failed"
                                                                        ? "bg-red-600 hover:bg-red-700"
                                                                        : "hover:bg-red-50 hover:text-red-700 hover:border-red-300"
                                                                }`}
                                                            >
                                                                {isGrading &&
                                                                gradingModuleId ===
                                                                    module.id ? (
                                                                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                                                ) : (
                                                                    <X className="h-4 w-4 mr-2" />
                                                                )}
                                                                {module.grade ===
                                                                "failed"
                                                                    ? "Failed"
                                                                    : "Fail"}
                                                            </Button>
                                                        </div>
                                                    )}
                                            </div>
                                        ))}
                                    </div>

                                    {student.modules.length === 0 && (
                                        <p className="text-sm text-muted-foreground text-center py-4">
                                            No modules enrolled
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        );
    }

    // Desktop Table View
    return (
        <div className="w-full overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-12"></TableHead>
                        <TableHead>Student</TableHead>
                        <TableHead className="hidden sm:table-cell">
                            Email
                        </TableHead>
                        <TableHead className="text-center w-[120px]">
                            Modules
                        </TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {students.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center">
                                No students found
                            </TableCell>
                        </TableRow>
                    ) : (
                        students.map((student) => (
                            <React.Fragment key={student.id}>
                                {/* Main student row */}
                                <TableRow
                                    className="cursor-pointer hover:bg-muted/50"
                                    onClick={() => toggleExpand(student.id)}
                                >
                                    <TableCell>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="p-0 h-8 w-8"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleExpand(student.id);
                                            }}
                                        >
                                            {expandedStudentId ===
                                            student.id ? (
                                                <ChevronUp className="h-4 w-4" />
                                            ) : (
                                                <ChevronDown className="h-4 w-4" />
                                            )}
                                        </Button>
                                    </TableCell>
                                    <TableCell className="font-medium">
                                        {student.name}
                                    </TableCell>
                                    <TableCell className="hidden sm:table-cell text-muted-foreground">
                                        {student.email}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Badge
                                            variant="secondary"
                                            className="text-xs"
                                        >
                                            {student.modules.length}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {canGrade &&
                                            student.modules.length > 0 && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        toggleExpand(
                                                            student.id,
                                                        );
                                                    }}
                                                >
                                                    {expandedStudentId ===
                                                    student.id
                                                        ? "Collapse"
                                                        : "Expand"}
                                                </Button>
                                            )}
                                    </TableCell>
                                </TableRow>

                                {/* Expanded module details row */}
                                {expandedStudentId === student.id && (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="p-4 bg-muted/30"
                                        >
                                            <div className="max-w-4xl mx-auto">
                                                <h4 className="text-sm font-semibold mb-3">
                                                    Enrolled Modules
                                                </h4>
                                                {student.modules.length > 0 ? (
                                                    <div className="space-y-3">
                                                        {student.modules.map(
                                                            (module) => (
                                                                <div
                                                                    key={
                                                                        module.id
                                                                    }
                                                                    className="bg-background border rounded-lg p-4"
                                                                >
                                                                    <div className="flex items-start justify-between gap-2 mb-3">
                                                                        <div className="flex-1 min-w-0">
                                                                            <p className="font-medium text-sm truncate">
                                                                                {
                                                                                    module.module_name
                                                                                }
                                                                            </p>
                                                                            <p className="text-xs text-muted-foreground">
                                                                                {formatDate(
                                                                                    module.enrolled_date,
                                                                                )}
                                                                            </p>
                                                                        </div>
                                                                        {getStatusBadge(
                                                                            module.status,
                                                                        )}
                                                                    </div>

                                                                    {canGrade &&
                                                                        (module.status ===
                                                                            "enrolled" ||
                                                                            module.status ===
                                                                                "passed" ||
                                                                            module.status ===
                                                                                "failed") && (
                                                                            <div className="flex gap-2">
                                                                                <Button
                                                                                    size="sm"
                                                                                    variant={
                                                                                        module.grade ===
                                                                                        "passed"
                                                                                            ? "default"
                                                                                            : "outline"
                                                                                    }
                                                                                    onClick={() =>
                                                                                        handleGrade(
                                                                                            "passed",
                                                                                            module.id,
                                                                                            student.id,
                                                                                        )
                                                                                    }
                                                                                    disabled={
                                                                                        isGrading &&
                                                                                        gradingModuleId ===
                                                                                            module.id
                                                                                    }
                                                                                    className={`flex-1 ${
                                                                                        module.grade ===
                                                                                        "passed"
                                                                                            ? "bg-green-600 hover:bg-green-700"
                                                                                            : "hover:bg-green-50 hover:text-green-700 hover:border-green-300"
                                                                                    }`}
                                                                                >
                                                                                    {isGrading &&
                                                                                    gradingModuleId ===
                                                                                        module.id ? (
                                                                                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                                                                    ) : (
                                                                                        <Check className="h-4 w-4 mr-2" />
                                                                                    )}
                                                                                    {module.grade ===
                                                                                    "passed"
                                                                                        ? "Passed"
                                                                                        : "Pass"}
                                                                                </Button>
                                                                                <Button
                                                                                    size="sm"
                                                                                    variant={
                                                                                        module.grade ===
                                                                                        "failed"
                                                                                            ? "default"
                                                                                            : "outline"
                                                                                    }
                                                                                    onClick={() =>
                                                                                        handleGrade(
                                                                                            "failed",
                                                                                            module.id,
                                                                                            student.id,
                                                                                        )
                                                                                    }
                                                                                    disabled={
                                                                                        isGrading &&
                                                                                        gradingModuleId ===
                                                                                            module.id
                                                                                    }
                                                                                    className={`flex-1 ${
                                                                                        module.grade ===
                                                                                        "failed"
                                                                                            ? "bg-red-600 hover:bg-red-700"
                                                                                            : "hover:bg-red-50 hover:text-red-700 hover:border-red-300"
                                                                                    }`}
                                                                                >
                                                                                    {isGrading &&
                                                                                    gradingModuleId ===
                                                                                        module.id ? (
                                                                                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                                                                    ) : (
                                                                                        <X className="h-4 w-4 mr-2" />
                                                                                    )}
                                                                                    {module.grade ===
                                                                                    "failed"
                                                                                        ? "Failed"
                                                                                        : "Fail"}
                                                                                </Button>
                                                                            </div>
                                                                        )}
                                                                </div>
                                                            ),
                                                        )}
                                                    </div>
                                                ) : (
                                                    <p className="text-sm text-muted-foreground text-center py-4">
                                                        No modules enrolled
                                                    </p>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </React.Fragment>
                        ))
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
