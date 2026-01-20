"use client";

import {
    Card,
    CardHeader,
    CardDescription,
    CardTitle,
} from "@/components/ui/card";
import { CheckCircle, XCircle, Clock, TrendingUp } from "lucide-react";
import type { StudentWithModules } from "../types";

/**
 * Props for StudentsStats component
 */
interface StudentsStatsProps {
    /** Array of students to calculate statistics from */
    students: StudentWithModules[];
    /** Whether the stats are currently loading */
    loading?: boolean;
}

/**
 * Statistics interface for type safety
 */
interface Statistics {
    passedCount: number;
    failedCount: number;
    ungradedCount: number;
    totalGraded: number;
    passRate: number;
}

/**
 * Calculate statistics from students data
 */
function calculateStats(students: StudentWithModules[]): Statistics {
    let passedCount = 0;
    let failedCount = 0;
    let ungradedCount = 0;

    students.forEach((student) => {
        student.modules.forEach((module) => {
            if (module.status === "passed") {
                passedCount++;
            } else if (module.status === "failed") {
                failedCount++;
            } else {
                ungradedCount++;
            }
        });
    });

    const totalGraded = passedCount + failedCount;
    const passRate = totalGraded > 0 ? (passedCount / totalGraded) * 100 : 0;

    return {
        passedCount,
        failedCount,
        ungradedCount,
        totalGraded,
        passRate,
    };
}

/**
 * StatCard Component
 * Reusable card for displaying statistics
 */
interface StatCardProps {
    title: string;
    value: string | number;
    icon: React.ElementType;
    description: string;
    variant?: "default" | "passed" | "failed" | "ungraded";
    loading?: boolean;
}

function StatCard({
    value,
    icon: Icon,
    description,
    loading = false,
}: StatCardProps) {
    const getIconColor = () => {
        return "text-primary";
    };

    return (
        <Card className="relative overflow-hidden">
            <CardHeader className="pb-2">
                <CardDescription>{description}</CardDescription>
                <CardTitle className="text-4xl font-bold tabular-nums @[250px]/card:text-5xl">
                    {loading ? "..." : value}
                </CardTitle>
            </CardHeader>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-50">
                <Icon className={`size-32 ${getIconColor()}`} />
            </div>
        </Card>
    );
}

/**
 * StudentsStats Component
 *
 * Displays summary statistics about student performance.
 * Shows:
 * - Passed modules count
 * - Failed modules count
 * - Ungraded modules count
 * - Pass rate percentage
 *
 * This component is responsive and provides a quick overview of student performance.
 *
 * @example
 * <StudentsStats
 *   students={studentsData}
 *   loading={false}
 * />
 */
export default function StudentsStats({
    students,
    loading = false,
}: StudentsStatsProps) {
    const stats = calculateStats(students);

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Passed */}
            <StatCard
                title="Passed"
                value={stats.passedCount}
                icon={CheckCircle}
                description="Successfully completed modules"
                variant="passed"
                loading={loading}
            />

            {/* Failed */}
            <StatCard
                title="Failed"
                value={stats.failedCount}
                icon={XCircle}
                description="Modules requiring attention"
                variant="failed"
                loading={loading}
            />

            {/* Ungraded */}
            <StatCard
                title="Ungraded"
                value={stats.ungradedCount}
                icon={Clock}
                description="Modules awaiting grading"
                variant="ungraded"
                loading={loading}
            />

            {/* Pass Rate */}
            <StatCard
                title="Pass Rate"
                value={`${loading ? 0 : stats.passRate.toFixed(1)}%`}
                icon={TrendingUp}
                description={`${stats.totalGraded} graded`}
                loading={loading}
            />
        </div>
    );
}
