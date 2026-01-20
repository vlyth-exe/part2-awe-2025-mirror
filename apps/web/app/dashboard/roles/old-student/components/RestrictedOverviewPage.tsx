"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Lock,
    GraduationCap,
    History,
    Trophy,
    BarChart3,
    Layers,
    PlusCircle,
    AlertCircle,
} from "lucide-react";
import { useStudentModules } from "../../student/hooks/useStudentModules";
import { ContentOnlySkeleton } from "../../../components/ui/DashboardSkeleton";

interface RestrictedOverviewPageProps {
    studentId: number;
}

/**
 * Restricted Overview Page for Old Students (Alumni)
 * Shows greyed-out/blocked features with read-only academic statistics
 */
export default function RestrictedOverviewPage({
    studentId,
}: RestrictedOverviewPageProps) {
    const {
        completedModules,
        loading,
        error: modulesError,
    } = useStudentModules(studentId);

    // Calculate statistics
    const totalCompleted = completedModules.length;
    const totalPassed = completedModules.filter(
        (m) => m.status === "passed",
    ).length;
    const totalFailed = completedModules.filter(
        (m) => m.status === "failed",
    ).length;
    const passRate =
        totalCompleted > 0
            ? Math.round((totalPassed / totalCompleted) * 100)
            : 0;

    if (loading) {
        return (
            <div className="m-3">
                <ContentOnlySkeleton />
            </div>
        );
    }

    return (
        <div className="m-3 space-y-6">
            {/* Alumni Status Alert */}
            <Alert className="bg-secondary/50 border-secondary">
                <GraduationCap className="h-4 w-4" />
                <AlertTitle>Alumni Account</AlertTitle>
                <AlertDescription>
                    Your account has been marked as an alumni account. You can view your
                    academic history, but enrollment in new modules and active learning
                    features are no longer available.
                </AlertDescription>
            </Alert>

            {/* Error Display */}
            {modulesError && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{modulesError}</AlertDescription>
                </Alert>
            )}

            {/* Academic Statistics - Read Only */}
            <div className="space-y-2">
                <h3 className="text-lg font-semibold">Your Academic Record</h3>
                <p className="text-sm text-muted-foreground">
                    Final statistics from your completed studies
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Completed
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-3">
                            <div className="rounded-full bg-primary/10 p-2 dark:bg-primary/10">
                                <History className="h-5 w-5 text-primary dark:text-primary" />
                            </div>
                            <p className="text-3xl font-bold">{totalCompleted}</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Pass Rate
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-3">
                            <div className="rounded-full bg-primary/10 p-2 dark:bg-primary/10">
                                <BarChart3 className="h-5 w-5 text-primary dark:text-primary" />
                            </div>
                            <p className="text-3xl font-bold">{passRate}%</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Modules Passed
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-3">
                            <div className="rounded-full bg-primary/10 p-2 dark:bg-primary/10">
                                <Trophy className="h-5 w-5 text-primary dark:text-primary" />
                            </div>
                            <p className="text-3xl font-bold">{totalPassed}</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Modules Failed
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-3">
                            <div className="rounded-full bg-secondary p-2">
                                <History className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <p className="text-3xl font-bold">{totalFailed}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Restricted Quick Actions - Greyed Out */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Blocked Current Modules Section */}
                <Card className="opacity-60 cursor-not-allowed">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Layers className="h-5 w-5 text-muted-foreground" />
                                Current Modules
                            </CardTitle>
                            <Lock className="h-4 w-4 text-muted-foreground" />
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                            <Lock className="h-10 w-10 text-muted-foreground mb-3" />
                            <p className="text-sm font-medium text-muted-foreground">
                                Feature Unavailable
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Alumni accounts cannot view current enrollments
                            </p>
                        </div>
                        <Button
                            disabled
                            variant="outline"
                            className="w-full"
                        >
                            <Layers className="mr-2 h-4 w-4" />
                            View Current Modules
                        </Button>
                    </CardContent>
                </Card>

                {/* Blocked Enrollment Section */}
                <Card className="opacity-60 cursor-not-allowed">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-base flex items-center gap-2">
                                <PlusCircle className="h-5 w-5 text-muted-foreground" />
                                Module Enrollment
                            </CardTitle>
                            <Lock className="h-4 w-4 text-muted-foreground" />
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                            <Lock className="h-10 w-10 text-muted-foreground mb-3" />
                            <p className="text-sm font-medium text-muted-foreground">
                                Enrollment Disabled
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Alumni accounts cannot enroll in new modules
                            </p>
                        </div>
                        <Button
                            disabled
                            variant="outline"
                            className="w-full"
                        >
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Browse Available Modules
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Available Action - View History */}
            <Card className="border-primary/20">
                <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                        <History className="h-5 w-5 text-primary" />
                        Academic History
                        <Badge variant="default" className="ml-2">
                            Available
                        </Badge>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                        View your complete academic record including all completed modules
                        with pass/fail status and completion dates.
                    </p>
                    <Button
                        variant="default"
                        className="w-full sm:w-auto"
                        onClick={() => {
                            // This would navigate to completed section
                            // Navigation is handled by parent component
                        }}
                    >
                        <History className="mr-2 h-4 w-4" />
                        View Completed History
                    </Button>
                </CardContent>
            </Card>

            {/* Information Card */}
            <Card className="bg-muted/50">
                <CardHeader>
                    <CardTitle className="text-base">Account Status Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                        <Lock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <p>
                            <strong>Restricted Access:</strong> As an alumni, you have
                            read-only access to your academic records.
                        </p>
                    </div>
                    <div className="flex items-start gap-2">
                        <History className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <p>
                            <strong>Available Features:</strong> You can view your
                            completed module history with final grades and completion dates.
                        </p>
                    </div>
                    <div className="flex items-start gap-2">
                        <GraduationCap className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <p>
                            <strong>Alumni Benefits:</strong> Your academic record is
                            permanently stored and accessible at any time.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
