"use client";

import { useState, useEffect } from "react";
import { Activity } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getAllUsers, getModules } from "@/lib/auth";
import CompletionHeatmap from "./CompletionHeatmap";
import ModuleSummaryCard from "./ModuleSummaryCard";
import QuickStatsCard from "./QuickStatsCard";
import StatisticsStatsCards from "./StatisticsStatsCards";
import UserRoleDistributionChart from "./UserRoleDistributionChart";

interface MonthlyCompletion {
    month: string;
    count: number;
}

interface StatisticsData {
    totalUsers: number;
    totalStudents: number;
    totalTeachers: number;
    totalModules: number;
    activeModules: number;
    inactiveModules: number;
    totalEnrollments: number;
    totalCompletions: number;
    averageTeachersPerModule: number;
    averageStudentsPerModule: number;
    userRoleDistribution: {
        name: string;
        role: string;
        count: number;
        color: string;
    }[];
    moduleStats: {
        id: number;
        name: string;
        students: number;
        teachers: number;
        completions: number;
    }[];
    monthlyCompletions: MonthlyCompletion[];
}

export default function StatisticsPage() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [stats, setStats] = useState<StatisticsData>({
        totalUsers: 0,
        totalStudents: 0,
        totalTeachers: 0,
        totalModules: 0,
        activeModules: 0,
        inactiveModules: 0,
        totalEnrollments: 0,
        totalCompletions: 0,
        averageTeachersPerModule: 0,
        averageStudentsPerModule: 0,
        userRoleDistribution: [],
        moduleStats: [],
        monthlyCompletions: [],
    });

    useEffect(() => {
        const fetchStatistics = async () => {
            try {
                setLoading(true);
                setError(null);

                const [modules, users] = await Promise.all([
                    getModules(),
                    getAllUsers(),
                ]);

                const totalUsers = users.length;
                const totalStudents = users.filter(
                    (user) => user.role === "student",
                ).length;
                const totalTeachers = users.filter(
                    (user) => user.role === "teacher",
                ).length;
                const totalAdmins = users.filter(
                    (user) => user.role === "admin",
                ).length;
                const totalOldStudents = users.filter(
                    (user) => user.role === "old_student",
                ).length;
                const totalNoneRole = users.filter(
                    (user) => user.role === "none",
                ).length;
                const totalModules = modules.length;
                const activeModules = modules.filter(
                    (module) => !module.active,
                ).length;
                const inactiveModules = modules.filter(
                    (module) => !module.active,
                ).length;

                // Calculate enrollments and completions
                let totalEnrollments = 0;
                let totalCompletions = 0;
                const moduleStats = modules.map((module) => {
                    const studentCount = module.students?.length || 0;
                    const teacherCount = module.teachers?.length || 0;
                    const completions =
                        module.students?.filter(
                            (s) => s.pivot?.status === "passed",
                        ).length || 0;

                    totalEnrollments += studentCount;
                    totalCompletions += completions;

                    return {
                        id: module.id,
                        name: module.module,
                        students: studentCount,
                        teachers: teacherCount,
                        completions,
                    };
                });

                const averageTeachersPerModule =
                    totalModules > 0
                        ? Math.round(
                              (moduleStats.reduce(
                                  (sum, m) => sum + m.teachers,
                                  0,
                              ) /
                                  totalModules) *
                                  10,
                          ) / 10
                        : 0;
                const averageStudentsPerModule =
                    totalModules > 0
                        ? Math.round((totalEnrollments / totalModules) * 10) /
                          10
                        : 0;

                const userRoleDistribution = [
                    {
                        name: "students",
                        role: "Students",
                        count: totalStudents,
                        color: "#3b82f6",
                    },
                    {
                        name: "teachers",
                        role: "Teachers",
                        count: totalTeachers,
                        color: "#10b981",
                    },
                    {
                        name: "admins",
                        role: "Admins",
                        count: totalAdmins,
                        color: "#f59e0b",
                    },
                    {
                        name: "old_students",
                        role: "Old Students",
                        count: totalOldStudents,
                        color: "#64748b",
                    },
                    {
                        name: "none",
                        role: "No Role",
                        count: totalNoneRole,
                        color: "#94a3b8",
                    },
                ].filter((role) => role.count > 0);

                // Process completion data for overall heatmap (GitHub style)
                const now = new Date();
                const completionsByMonth: Record<number, number> = {};

                // Initialize last 12 months
                for (let i = 11; i >= 0; i--) {
                    const monthIndex = (now.getMonth() - i + 12) % 12;
                    completionsByMonth[monthIndex] = 0;
                }

                // Aggregate completions by month (across all modules)
                modules.forEach((module) => {
                    if (module.students) {
                        module.students.forEach((student) => {
                            if (
                                student.pivot?.status === "passed" &&
                                student.pivot?.completed_date
                            ) {
                                const completedDate = new Date(
                                    student.pivot.completed_date,
                                );
                                const monthsAgo =
                                    (now.getFullYear() -
                                        completedDate.getFullYear()) *
                                        12 +
                                    (now.getMonth() - completedDate.getMonth());

                                if (monthsAgo >= 0 && monthsAgo < 12) {
                                    const monthIndex = completedDate.getMonth();
                                    completionsByMonth[monthIndex] =
                                        (completionsByMonth[monthIndex] || 0) +
                                        1;
                                }
                            }
                        });
                    }
                });

                // Create monthly completions array for last 12 months
                const monthlyCompletions: Array<{
                    month: string;
                    count: number;
                }> = [];
                for (let i = 11; i >= 0; i--) {
                    const monthIndex = (now.getMonth() - i + 12) % 12;
                    const year =
                        now.getMonth() >= i
                            ? now.getFullYear()
                            : now.getFullYear() - 1;
                    const monthDate = new Date(year, monthIndex, 1);
                    monthlyCompletions.push({
                        month: monthDate.toLocaleDateString("en-US", {
                            month: "short",
                        }),
                        count: completionsByMonth[monthIndex] || 0,
                    });
                }

                setStats({
                    totalUsers,
                    totalStudents,
                    totalTeachers,
                    totalModules,
                    activeModules,
                    inactiveModules,
                    totalEnrollments,
                    totalCompletions,
                    averageTeachersPerModule,
                    averageStudentsPerModule,
                    userRoleDistribution,
                    moduleStats,
                    monthlyCompletions,
                });
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load statistics",
                );
            } finally {
                setLoading(false);
            }
        };

        fetchStatistics();
    }, []);

    if (loading) {
        return (
            <div className="m-3 space-y-6">
                <Card>
                    <CardContent className="flex items-center justify-center py-12">
                        <Activity className="h-8 w-8 animate-spin text-muted-foreground" />
                    </CardContent>
                </Card>
            </div>
        );
    }

    if (error) {
        return (
            <div className="m-3">
                <Card className="border-red-200 bg-red-50">
                    <CardContent className="flex items-center justify-center py-12">
                        <div className="text-center">
                            <Activity className="h-8 w-8 text-red-600 mx-auto mb-4" />
                            <p className="text-red-800">{error}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="m-3 space-y-6">
            {/* Overview Stats Cards */}
            <StatisticsStatsCards
                totalUsers={stats.totalUsers}
                totalStudents={stats.totalStudents}
                totalTeachers={stats.totalTeachers}
                totalModules={stats.totalModules}
                activeModules={stats.activeModules}
                inactiveModules={stats.inactiveModules}
                totalEnrollments={stats.totalEnrollments}
                totalCompletions={stats.totalCompletions}
                averageStudentsPerModule={stats.averageStudentsPerModule}
            />

            {/* Charts Section */}
            <div className="grid gap-4 md:gap-6 md:grid-cols-2">
                <UserRoleDistributionChart
                    userRoleDistribution={stats.userRoleDistribution}
                />

                <CompletionHeatmap
                    monthlyCompletions={stats.monthlyCompletions}
                />
            </div>

            {/* Additional Stats */}
            <div className="grid gap-4 md:grid-cols-2">
                <QuickStatsCard
                    averageTeachersPerModule={stats.averageTeachersPerModule}
                    averageStudentsPerModule={stats.averageStudentsPerModule}
                    totalModules={stats.totalModules}
                    activeModules={stats.activeModules}
                    totalCompletions={stats.totalCompletions}
                    totalEnrollments={stats.totalEnrollments}
                />

                <ModuleSummaryCard moduleStats={stats.moduleStats} />
            </div>
        </div>
    );
}
