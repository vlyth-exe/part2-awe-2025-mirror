"use client";

import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, BookOpen, Calendar, Loader2 } from "lucide-react";
import { useStudentModules } from "../hooks/useStudentModules";
import StudentModuleCard from "./StudentModuleCard";
import { ContentOnlySkeleton } from "../../../components/ui/DashboardSkeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

/**
 * Student Current Modules Page Component
 * Shows modules the student is currently enrolled in with their progress status
 */
interface CurrentModulesPageProps {
    studentId: number;
    onSectionChange?: (
        section: "overview" | "current" | "available" | "completed",
    ) => void;
}

export default function CurrentModulesPage({
    studentId,
    onSectionChange,
}: CurrentModulesPageProps) {
    const [selectedModule, setSelectedModule] = useState<
        (typeof currentModules)[0] | null
    >(null);

    const {
        currentModules,
        loading,
        error: modulesError,
        totalEnrolled,
        maxEnrollment,
        canEnroll,
        refetch,
    } = useStudentModules(studentId);

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "Not available";
        const date = new Date(dateString);
        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <div>
            <div className="m-3 space-y-6">
                {/* Error from fetch */}
                {modulesError && (
                    <Alert className="mb-4" variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{modulesError}</AlertDescription>
                    </Alert>
                )}

                {/* Header with Module Count and Enrollment Status */}
                <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                            <h2 className="text-2xl font-semibold">
                                Current Modules
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Track your enrolled modules and progress
                            </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs text-slate-500 whitespace-nowrap">
                                {totalEnrolled} of {maxEnrollment} enrolled
                            </span>
                            <div
                                className={`h-2 rounded-full w-24 ${
                                    totalEnrolled >= maxEnrollment
                                        ? "bg-destructive"
                                        : totalEnrolled >= maxEnrollment * 0.75
                                          ? "bg-primary/70"
                                          : "bg-primary"
                                }`}
                            >
                                <div
                                    className="h-full bg-primary/20 rounded-full"
                                    style={{
                                        width: `${(totalEnrolled / maxEnrollment) * 100}%`,
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Enrollment Status Banner */}
                    {totalEnrolled >= maxEnrollment ? (
                        <Alert
                            variant="default"
                            className="border-primary/50 bg-primary/10 dark:bg-primary/10"
                        >
                            <BookOpen className="h-4 w-4 text-primary" />
                            <AlertDescription className="text-primary">
                                You have reached your maximum enrollment of{" "}
                                {maxEnrollment} modules. Complete a module to
                                enroll in more.
                            </AlertDescription>
                        </Alert>
                    ) : (
                        <Alert
                            variant="default"
                            className="border-primary/50 bg-primary/10 dark:bg-primary/10"
                        >
                            <PlusCircle className="h-4 w-4 text-primary" />
                            <AlertDescription className="text-primary">
                                You can enroll in{" "}
                                {maxEnrollment - totalEnrolled} more module
                                {maxEnrollment - totalEnrolled > 1 ? "s" : ""}.
                            </AlertDescription>
                        </Alert>
                    )}
                </div>

                {/* Modules Grid or Loading/Empty State */}
                {loading ? (
                    <ContentOnlySkeleton />
                ) : currentModules.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
                            <p className="text-muted-foreground text-lg">
                                No modules enrolled
                            </p>
                            <p className="text-muted-foreground text-sm mb-4">
                                Browse available modules to start learning
                            </p>
                            <Button
                                onClick={() => onSectionChange?.("available")}
                            >
                                <PlusCircle className="h-4 w-4 mr-2" />
                                Browse Available Modules
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {currentModules.map((module) => (
                            <StudentModuleCard
                                key={module.id}
                                module={module}
                                onViewDetails={() => setSelectedModule(module)}
                            />
                        ))}
                    </div>
                )}

                {/* Summary Section */}
                {!loading && currentModules.length > 0 && (
                    <Card>
                        <CardHeader>
                            <h3 className="text-lg font-semibold">
                                Enrollment Summary
                            </h3>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-3">
                                <div className="flex items-start gap-3">
                                    <div className="rounded-full bg-primary/10 p-2 dark:bg-primary/10">
                                        <BookOpen className="h-4 w-4 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">
                                            Active Modules
                                        </p>
                                        <p className="text-2xl font-bold">
                                            {totalEnrolled}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="rounded-full bg-primary/10 p-2 dark:bg-primary/10">
                                        <Calendar className="h-4 w-4 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">
                                            Available Slots
                                        </p>
                                        <p className="text-2xl font-bold">
                                            {maxEnrollment - totalEnrolled}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="rounded-full bg-primary/10 p-2 dark:bg-primary/10">
                                        <BookOpen className="h-4 w-4 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">
                                            Capacity Used
                                        </p>
                                        <p className="text-2xl font-bold">
                                            {Math.round(
                                                (totalEnrolled /
                                                    maxEnrollment) *
                                                    100,
                                            )}
                                            %
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
