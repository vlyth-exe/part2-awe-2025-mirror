"use client";

import { useState, useEffect } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Layers, Users, Check } from "lucide-react";
import { useAvailableModules } from "../hooks/useAvailableModules";
import { useStudentModules } from "../hooks/useStudentModules";
import { ModuleSearch } from "../../../../dashboard/features/modules/components/ModuleSearch";
import { ContentOnlySkeleton } from "../../../components/ui/DashboardSkeleton";
import { enrollInModule } from "@/lib/auth";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

/**
 * Student Available Modules Page Component
 * Shows modules available for enrollment with capacity tracking and enrollment actions
 */
export default function AvailableModulesPage({
    studentId,
}: {
    studentId: number;
}) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedModule, setSelectedModule] = useState<
        (typeof availableModules)[0] | null
    >(null);
    const [enrolling, setEnrolling] = useState(false);
    const [enrollmentSuccess, setEnrollmentSuccess] = useState<string | null>(
        null,
    );
    const [enrollmentError, setEnrollmentError] = useState<string | null>(null);
    const [showConfirmDialog, setShowConfirmDialog] = useState(false);

    const {
        availableModules,
        loading: loadingAvailable,
        error: availableError,
        refetch: refetchAvailable,
    } = useAvailableModules(studentId);

    const {
        totalEnrolled,
        maxEnrollment,
        canEnroll,
        completedModules,
        refetch: refetchStudentModules,
    } = useStudentModules(studentId);

    const handleEnrollClick = (module: (typeof availableModules)[0]) => {
        if (!canEnroll) {
            setEnrollmentError(
                `You have reached your maximum enrollment of ${maxEnrollment} modules. Complete a module to enroll in more.`,
            );
            return;
        }
        setSelectedModule(module);
        setShowConfirmDialog(true);
        setEnrollmentError(null);
        setEnrollmentSuccess(null);
    };

    const handleConfirmEnrollment = async () => {
        if (!selectedModule) return;

        try {
            setEnrolling(true);
            setEnrollmentError(null);
            setEnrollmentSuccess(null);

            await enrollInModule(selectedModule.id);

            setEnrollmentSuccess(
                `Successfully enrolled in ${selectedModule.module}`,
            );
            setShowConfirmDialog(false);

            // Refresh both module lists
            await Promise.all([refetchAvailable(), refetchStudentModules()]);

            // Clear success message after 3 seconds
            setTimeout(() => setEnrollmentSuccess(null), 3000);
        } catch (error) {
            setEnrollmentError(
                error instanceof Error
                    ? error.message
                    : "Failed to enroll in module",
            );
        } finally {
            setEnrolling(false);
        }
    };

    // Filter modules based on search query and exclude completed modules
    const filteredModules = availableModules.filter((module) => {
        // Check if module matches search query
        const matchesSearch = module.module
            .toLowerCase()
            .includes(searchQuery.toLowerCase());

        // Check if module is in completed modules list
        const isCompleted = completedModules.some(
            (completed) => completed.id === module.id,
        );

        // Include module if it matches search and is not completed
        return matchesSearch && !isCompleted;
    });

    // Clear enrollment error when search query changes
    useEffect(() => {
        if (searchQuery) {
            setEnrollmentError(null);
        }
    }, [searchQuery]);

    return (
        <div>
            <div className="m-3 space-y-6">
                {/* Success Message */}
                {enrollmentSuccess && (
                    <Alert
                        variant="default"
                        className="border-green-500 bg-green-50 dark:bg-green-950/20"
                    >
                        <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <AlertDescription className="text-green-800 dark:text-green-200">
                            {enrollmentSuccess}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Error Message */}
                {enrollmentError && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{enrollmentError}</AlertDescription>
                    </Alert>
                )}

                {/* Error from fetch */}
                {availableError && (
                    <Alert className="mb-4" variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{availableError}</AlertDescription>
                    </Alert>
                )}

                {/* Header with Search and Module Count */}
                <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                            <h2 className="text-2xl font-semibold">
                                Available Modules
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Browse and enroll in available modules
                            </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            <Badge
                                variant={canEnroll ? "default" : "secondary"}
                            >
                                {totalEnrolled} of {maxEnrollment} enrolled
                            </Badge>
                        </div>
                    </div>

                    {/* Enrollment Capacity Warning */}
                    {!canEnroll && (
                        <Alert
                            variant="default"
                            className="border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20"
                        >
                            <AlertCircle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                            <AlertDescription className="text-yellow-800 dark:text-yellow-200">
                                You have reached your maximum enrollment of{" "}
                                {maxEnrollment} modules. Complete a module to
                                enroll in more.
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* Search Bar */}
                    <ModuleSearch
                        value={searchQuery}
                        onChange={setSearchQuery}
                        onClear={() => setSearchQuery("")}
                    />
                </div>

                {/* Summary Statistics */}
                {!loadingAvailable &&
                    (() => {
                        const nonCompletedModules = availableModules.filter(
                            (module) =>
                                !completedModules.some(
                                    (completed) => completed.id === module.id,
                                ),
                        );
                        return nonCompletedModules.length > 0;
                    })() && (
                        <Card>
                            <CardContent className="pt-6">
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-3 text-center">
                                    <div>
                                        <p className="text-2xl font-bold text-primary">
                                            {
                                                availableModules.filter(
                                                    (module) =>
                                                        !completedModules.some(
                                                            (completed) =>
                                                                completed.id ===
                                                                module.id,
                                                        ),
                                                ).length
                                            }
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            Available Modules
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-primary">
                                            {
                                                availableModules.filter(
                                                    (m) =>
                                                        m.canEnroll &&
                                                        m.studentsCount <
                                                            m.maxStudents &&
                                                        !completedModules.some(
                                                            (completed) =>
                                                                completed.id ===
                                                                m.id,
                                                        ),
                                                ).length
                                            }
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            Open for Enrollment
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-primary">
                                            {
                                                availableModules.filter(
                                                    (m) =>
                                                        m.enrolled &&
                                                        !completedModules.some(
                                                            (completed) =>
                                                                completed.id ===
                                                                m.id,
                                                        ),
                                                ).length
                                            }
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            Already Enrolled
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                {/* Modules Grid or Loading/Empty State */}
                {loadingAvailable ? (
                    <ContentOnlySkeleton />
                ) : filteredModules.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <Layers className="h-12 w-12 text-muted-foreground mb-4" />
                            <p className="text-muted-foreground text-lg">
                                {searchQuery
                                    ? "No modules match your search"
                                    : "No available modules"}
                            </p>
                            <p className="text-muted-foreground text-sm">
                                {searchQuery
                                    ? "Try adjusting your search terms"
                                    : "New modules will appear here when they become available"}
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {filteredModules.map((module) => (
                            <Card
                                key={module.id}
                                className={`hover:shadow-md transition-shadow ${
                                    module.enrolled
                                        ? "border-primary/50 bg-primary/10 dark:bg-primary/10"
                                        : module.canEnroll
                                          ? ""
                                          : "opacity-60"
                                }`}
                            >
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="text-lg font-semibold break-words min-w-0 flex-1">
                                            {module.module}
                                        </h3>
                                        {module.enrolled && (
                                            <Badge
                                                variant="default"
                                                className="shrink-0"
                                            >
                                                Enrolled
                                            </Badge>
                                        )}
                                        {module.reason && !module.enrolled && (
                                            <Badge
                                                variant="secondary"
                                                className="shrink-0"
                                            >
                                                {module.reason}
                                            </Badge>
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {/* Capacity Indicator */}
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between text-sm flex-wrap gap-2">
                                            <div className="flex items-center gap-2">
                                                <Users className="h-4 w-4 text-muted-foreground shrink-0" />
                                                <span className="text-muted-foreground whitespace-nowrap">
                                                    Enrollment
                                                </span>
                                            </div>
                                            <span className="font-medium whitespace-nowrap">
                                                {module.studentsCount} /{" "}
                                                {module.maxStudents}
                                            </span>
                                        </div>
                                        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all ${
                                                    module.studentsCount >=
                                                    module.maxStudents
                                                        ? "bg-destructive"
                                                        : module.studentsCount >=
                                                            module.maxStudents *
                                                                0.8
                                                          ? "bg-primary/70"
                                                          : "bg-primary"
                                                }`}
                                                style={{
                                                    width: `${(module.studentsCount / module.maxStudents) * 100}%`,
                                                }}
                                            />
                                        </div>
                                        <p className="text-xs text-muted-foreground break-words">
                                            {module.studentsCount >=
                                            module.maxStudents
                                                ? "Module is full"
                                                : `${module.maxStudents - module.studentsCount} spot${
                                                      module.maxStudents -
                                                          module.studentsCount >
                                                      1
                                                          ? "s"
                                                          : ""
                                                  } available`}
                                        </p>
                                    </div>

                                    {/* Enroll Button */}
                                    <Button
                                        className="w-full"
                                        disabled={
                                            !module.canEnroll || !canEnroll
                                        }
                                        onClick={() =>
                                            handleEnrollClick(module)
                                        }
                                        variant={
                                            module.enrolled
                                                ? "secondary"
                                                : "default"
                                        }
                                    >
                                        {module.enrolled ? (
                                            <>Enrolled</>
                                        ) : !canEnroll ? (
                                            <>Max Enrollment Reached</>
                                        ) : module.reason ? (
                                            <>{module.reason}</>
                                        ) : (
                                            <>Enroll Now</>
                                        )}
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            {/* Confirmation Dialog */}
            <AlertDialog
                open={showConfirmDialog}
                onOpenChange={setShowConfirmDialog}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Confirm Enrollment</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to enroll in{" "}
                            <span className="font-semibold">
                                {selectedModule?.module}
                            </span>
                            ?
                            <br />
                            <br />
                            This will use one of your {maxEnrollment} enrollment
                            slots.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={enrolling}>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleConfirmEnrollment}
                            disabled={enrolling}
                            className="bg-primary"
                        >
                            {enrolling ? "Enrolling..." : "Confirm Enrollment"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
