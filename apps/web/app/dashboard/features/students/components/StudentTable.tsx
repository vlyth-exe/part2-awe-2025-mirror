"use client";

import { useState } from "react";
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
import {
    User,
    Mail,
    Check,
    X,
    Loader2,
    ChevronDown,
    ChevronUp,
} from "lucide-react";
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
 * This component is responsive and provides a compact view for larger screens.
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
                variant="outline"
                className={`${statusOption.color.replace("bg-", "text-")} border-current`}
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

    return (
        <div className="rounded-lg border bg-background">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[50px]"></TableHead>
                        <TableHead>Student</TableHead>
                        <TableHead className="hidden sm:table-cell">
                            Email
                        </TableHead>
                        <TableHead className="text-center">Modules</TableHead>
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
                            <>
                                {/* Main student row */}
                                <TableRow
                                    key={student.id}
                                    className="cursor-pointer hover:bg-muted/50"
                                    onClick={() => toggleExpand(student.id)}
                                >
                                    <TableCell className="w-[50px]">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 w-8 p-0"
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
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-full bg-primary/10 p-2">
                                                <User className="h-4 w-4 text-primary" />
                                            </div>
                                            <span className="font-medium">
                                                {student.name}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden sm:table-cell text-muted-foreground">
                                        {student.email}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant="secondary">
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
                                                    View Details
                                                </Button>
                                            )}
                                    </TableCell>
                                </TableRow>

                                {/* Expanded module details */}
                                {expandedStudentId === student.id && (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="p-4 bg-muted/30"
                                        >
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground sm:hidden">
                                                    <Mail className="h-4 w-4" />
                                                    <span>{student.email}</span>
                                                </div>

                                                {student.modules.length ===
                                                0 ? (
                                                    <div className="text-center py-6 text-muted-foreground">
                                                        No module enrollments
                                                        found
                                                    </div>
                                                ) : (
                                                    <div className="space-y-3">
                                                        {student.modules.map(
                                                            (module) => (
                                                                <div
                                                                    key={
                                                                        module.id
                                                                    }
                                                                    className="rounded-lg border bg-background p-4 space-y-3"
                                                                >
                                                                    <div className="flex items-start justify-between gap-4">
                                                                        <div className="flex-1">
                                                                            <h4 className="font-semibold text-base">
                                                                                {
                                                                                    module.module_name
                                                                                }
                                                                            </h4>
                                                                            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                                                                                <div>
                                                                                    Enrolled:{" "}
                                                                                    {formatDate(
                                                                                        module.enrolled_date,
                                                                                    )}
                                                                                </div>
                                                                                <div>
                                                                                    Completed:{" "}
                                                                                    {formatDate(
                                                                                        module.completed_date,
                                                                                    )}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        {getStatusBadge(
                                                                            module.status,
                                                                        )}
                                                                    </div>

                                                                    {module.is_graded ? (
                                                                        <Badge
                                                                            variant="outline"
                                                                            className={
                                                                                module.grade ===
                                                                                "passed"
                                                                                    ? "text-green-600 border-green-600/30 bg-green-600/10"
                                                                                    : "text-red-600 border-red-600/30 bg-red-600/10"
                                                                            }
                                                                        >
                                                                            {module.grade ===
                                                                            "passed"
                                                                                ? "✓ Passed"
                                                                                : "✕ Failed"}
                                                                        </Badge>
                                                                    ) : (
                                                                        <div className="flex flex-wrap gap-2">
                                                                            <Button
                                                                                size="sm"
                                                                                variant="outline"
                                                                                onClick={(
                                                                                    e,
                                                                                ) => {
                                                                                    e.stopPropagation();
                                                                                    handleGrade(
                                                                                        "passed",
                                                                                        module.id,
                                                                                        student.id,
                                                                                    );
                                                                                }}
                                                                                disabled={
                                                                                    isGrading &&
                                                                                    gradingModuleId ===
                                                                                        module.id
                                                                                }
                                                                                className="hover:bg-green-50 hover:text-green-700 hover:border-green-300"
                                                                            >
                                                                                {isGrading &&
                                                                                gradingModuleId ===
                                                                                    module.id ? (
                                                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                                                ) : (
                                                                                    <Check className="h-4 w-4 mr-1" />
                                                                                )}
                                                                                Pass
                                                                            </Button>
                                                                            <Button
                                                                                size="sm"
                                                                                variant="outline"
                                                                                onClick={(
                                                                                    e,
                                                                                ) => {
                                                                                    e.stopPropagation();
                                                                                    handleGrade(
                                                                                        "failed",
                                                                                        module.id,
                                                                                        student.id,
                                                                                    );
                                                                                }}
                                                                                disabled={
                                                                                    isGrading &&
                                                                                    gradingModuleId ===
                                                                                        module.id
                                                                                }
                                                                                className="hover:bg-red-50 hover:text-red-700 hover:border-red-300"
                                                                            >
                                                                                {isGrading &&
                                                                                gradingModuleId ===
                                                                                    module.id ? (
                                                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                                                ) : (
                                                                                    <X className="h-4 w-4 mr-1" />
                                                                                )}
                                                                                Fail
                                                                            </Button>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            ),
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </>
                        ))
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
