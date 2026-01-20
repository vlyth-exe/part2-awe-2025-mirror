"use client";

import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
    AlertCircle,
    History,
    Trophy,
    Award,
    BarChart3,
    Filter,
    GraduationCap,
} from "lucide-react";
import { useStudentModules } from "../../student/hooks/useStudentModules";
import StudentModuleCard from "../../student/components/StudentModuleCard";
import { ContentOnlySkeleton } from "../../../components/ui/DashboardSkeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type FilterOption = "all" | "passed" | "failed";

/**
 * Old Student Completed Modules Page Component
 * Shows ONLY the history of completed modules with PASS/FAIL status
 * Old students cannot enroll in new modules or view current modules
 */
export default function CompletedModulesPage({
    studentId,
}: {
    studentId: number;
}) {
    const [filter, setFilter] = useState<FilterOption>("all");
    const {
        completedModules,
        loading,
        error: modulesError,
    } = useStudentModules(studentId);

    // Filter completed modules based on selected filter
    const filteredModules = completedModules.filter((module) => {
        if (filter === "all") return true;
        return module.status === filter;
    });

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

    // Get filter configuration
    const getFilterConfig = (option: FilterOption) => {
        switch (option) {
            case "passed":
                return {
                    label: "Passed Only",
                    icon: Trophy,
                    color: "text-primary bg-primary/10 dark:bg-primary/10",
                    count: totalPassed,
                };
            case "failed":
                return {
                    label: "Failed Only",
                    icon: Award,
                    color: "text-primary/70 bg-primary/5 dark:bg-primary/5",
                    count: totalFailed,
                };
            default:
                return {
                    label: "All Completed",
                    icon: History,
                    color: "text-primary bg-primary/10 dark:bg-primary/10",
                    count: totalCompleted,
                };
        }
    };

    const currentFilterConfig = getFilterConfig(filter);

    return (
        <div>
            <div className="m-3 space-y-6">
                {/* Alumni Notice */}
                <Alert className="bg-secondary/50 border-secondary">
                    <GraduationCap className="h-4 w-4" />
                    <AlertDescription>
                        <strong>Alumni Account:</strong> You are viewing your
                        academic history. As an alumni, you cannot enroll in new
                        modules or view current enrollment options.
                    </AlertDescription>
                </Alert>

                {/* Error from fetch */}
                {modulesError && (
                    <Alert className="mb-4" variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{modulesError}</AlertDescription>
                    </Alert>
                )}

                {/* Header with Filter and Module Count */}
                <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                            <h2 className="text-2xl font-semibold">
                                Academic History
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Your complete academic record with grades
                            </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            <Badge variant="secondary">
                                {filteredModules.length} of {totalCompleted}{" "}
                                shown
                            </Badge>
                        </div>
                    </div>

                    {/* Filter Controls */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="outline"
                                    className="justify-between min-w-[200px]"
                                >
                                    <div className="flex items-center gap-2">
                                        <Filter className="h-4 w-4" />
                                        <span>{currentFilterConfig.label}</span>
                                    </div>
                                    <Badge variant="secondary" className="ml-2">
                                        {currentFilterConfig.count}
                                    </Badge>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                align="start"
                                className="w-[200px]"
                            >
                                <DropdownMenuLabel>
                                    Filter by Status
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {(
                                    [
                                        "all",
                                        "passed",
                                        "failed",
                                    ] as FilterOption[]
                                ).map((option) => {
                                    const config = getFilterConfig(option);
                                    const Icon = config.icon;
                                    return (
                                        <DropdownMenuItem
                                            key={option}
                                            onClick={() => setFilter(option)}
                                            className="cursor-pointer"
                                        >
                                            <div
                                                className={`rounded-full p-1.5 mr-2 ${config.color}`}
                                            >
                                                <Icon className="h-3 w-3" />
                                            </div>
                                            <span className="flex-1">
                                                {config.label}
                                            </span>
                                            <Badge
                                                variant="outline"
                                                className="text-xs"
                                            >
                                                {config.count}
                                            </Badge>
                                        </DropdownMenuItem>
                                    );
                                })}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                {/* Summary Statistics Cards */}
                {!loading && totalCompleted > 0 && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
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
                                    <p className="text-3xl font-bold">
                                        {totalCompleted}
                                    </p>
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
                                    <p className="text-3xl font-bold">
                                        {passRate}%
                                    </p>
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
                                    <p className="text-3xl font-bold">
                                        {totalPassed}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Detailed Pass/Fail Breakdown */}
                {!loading && totalCompleted > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Final Performance Summary</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="rounded-full bg-primary/10 p-2 dark:bg-primary/10">
                                            <Trophy className="h-4 w-4 text-primary dark:text-primary" />
                                        </div>
                                        <span className="text-sm font-medium">
                                            Passed Modules
                                        </span>
                                    </div>
                                    <Badge
                                        variant="default"
                                        className="bg-primary"
                                    >
                                        {totalPassed} / {totalCompleted}
                                    </Badge>
                                </div>
                                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary rounded-full transition-all"
                                        style={{ width: `${passRate}%` }}
                                    />
                                </div>

                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex items-center gap-2">
                                        <div className="rounded-full bg-primary/10 p-2 dark:bg-primary/10">
                                            <Award className="h-4 w-4 text-primary/70 dark:text-primary/70" />
                                        </div>
                                        <span className="text-sm font-medium">
                                            Failed Modules
                                        </span>
                                    </div>
                                    <Badge variant="secondary">
                                        {totalFailed} / {totalCompleted}
                                    </Badge>
                                </div>
                                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary/50 rounded-full transition-all"
                                        style={{
                                            width: `${totalCompleted > 0 ? (totalFailed / totalCompleted) * 100 : 0}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Modules Grid or Loading/Empty State */}
                {loading ? (
                    <ContentOnlySkeleton />
                ) : filteredModules.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <History className="h-12 w-12 text-muted-foreground mb-4" />
                            <p className="text-muted-foreground text-lg">
                                {filter === "all" && totalCompleted === 0
                                    ? "No completed modules found"
                                    : `No ${filter === "passed" ? "passed" : "failed"} modules`}
                            </p>
                            <p className="text-muted-foreground text-sm">
                                {filter === "all" && totalCompleted === 0
                                    ? "Your academic history will appear here"
                                    : "Try a different filter"}
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {filteredModules.map((module) => (
                            <StudentModuleCard
                                key={module.id}
                                module={module}
                                onViewDetails={() => {}}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
