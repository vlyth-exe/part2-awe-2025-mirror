"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Mail, Calendar, Check, X, Loader2 } from "lucide-react";
import type { StudentCardProps } from "../types";
import { STUDENT_STATUS_OPTIONS } from "../types";

/**
 * StudentCard Component
 *
 * Displays a single student with all their module enrollments.
 * Shows:
 * - Student基本信息
 * - Each module they're enrolled in
 * - Status and enrollment/completion dates
 * - Grade action buttons (Pass/Fail)
 *
 * @example
 * <StudentCard
 *   student={studentData}
 *   onGradeStudent={handleGrade}
 *   isGrading={false}
 * />
 */
export default function StudentCard({
    student,
    onGradeStudent,
    isGrading,
}: StudentCardProps) {
    const [gradingModuleId, setGradingModuleId] = useState<number | null>(null);

    // Extract the first student from the array (there should only be one)
    const studentData = student[0];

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
        if (!dateString) return null;
        return new Date(dateString).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const handleGrade = async (
        grade: "passed" | "failed",
        moduleId: number,
    ) => {
        setGradingModuleId(moduleId);
        try {
            await onGradeStudent(studentData.id, moduleId, grade);
        } finally {
            setGradingModuleId(null);
        }
    };

    return (
        <Card className="w-full">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="rounded-full bg-primary/10 p-2">
                            <User className="h-5 w-5 text-primary" />
                        </div>
                        <div className="space-y-1">
                            <CardTitle className="text-xl">
                                {studentData.name}
                            </CardTitle>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Mail className="h-4 w-4" />
                                <span>{studentData.email}</span>
                            </div>
                        </div>
                    </div>
                    <Badge variant="secondary">
                        {studentData.modules.length} module
                        {studentData.modules.length !== 1 ? "s" : ""}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-3">
                {studentData.modules.length === 0 ? (
                    <div className="text-center py-6 text-muted-foreground">
                        No module enrollments found
                    </div>
                ) : (
                    studentData.modules.map((module) => (
                        <div
                            key={module.id}
                            className="rounded-lg border bg-muted/30 p-4 space-y-3"
                        >
                            {/* Module Header */}
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex-1">
                                    <h4 className="font-semibold text-base">
                                        {module.module_name}
                                    </h4>
                                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar className="h-3.5 w-3.5" />
                                            <span>
                                                Enrolled:{" "}
                                                {formatDate(
                                                    module.enrolled_date,
                                                ) || "N/A"}
                                            </span>
                                        </div>
                                        {module.completed_date && (
                                            <div className="flex items-center gap-1.5">
                                                <Calendar className="h-3.5 w-3.5" />
                                                <span>
                                                    Completed:{" "}
                                                    {formatDate(
                                                        module.completed_date,
                                                    )}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                {getStatusBadge(module.status)}
                            </div>

                            {/* Grade Actions - Only show if not already graded */}
                            {module.is_graded ? (
                                <div className="pt-2">
                                    <Badge
                                        variant="outline"
                                        className={
                                            module.grade === "passed"
                                                ? "text-green-600 border-green-600/30 bg-green-600/10"
                                                : "text-red-600 border-red-600/30 bg-red-600/10"
                                        }
                                    >
                                        {module.grade === "passed"
                                            ? "✓ Passed"
                                            : "✕ Failed"}
                                    </Badge>
                                </div>
                            ) : (
                                <div className="pt-2 flex flex-wrap gap-2">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() =>
                                            handleGrade("passed", module.id)
                                        }
                                        disabled={
                                            isGrading &&
                                            gradingModuleId === module.id
                                        }
                                        className="hover:bg-green-50 hover:text-green-700 hover:border-green-300"
                                    >
                                        {isGrading &&
                                        gradingModuleId === module.id ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <Check className="h-4 w-4 mr-1" />
                                        )}
                                        Pass
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() =>
                                            handleGrade("failed", module.id)
                                        }
                                        disabled={
                                            isGrading &&
                                            gradingModuleId === module.id
                                        }
                                        className="hover:bg-red-50 hover:text-red-700 hover:border-red-300"
                                    >
                                        {isGrading &&
                                        gradingModuleId === module.id ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <X className="h-4 w-4 mr-1" />
                                        )}
                                        Fail
                                    </Button>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}
