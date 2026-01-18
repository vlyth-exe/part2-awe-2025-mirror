import {
    Card,
    CardHeader,
    CardDescription,
    CardTitle,
    CardContent,
} from "@/components/ui/card";
import { Users, Layers, UserCheck, CheckCircle } from "lucide-react";

interface StatisticsStatsCardsProps {
    totalUsers: number;
    totalStudents: number;
    totalTeachers: number;
    totalModules: number;
    activeModules: number;
    inactiveModules: number;
    totalEnrollments: number;
    totalCompletions: number;
    averageStudentsPerModule: number;
}

export default function StatisticsStatsCards({
    totalUsers,
    totalStudents,
    totalTeachers,
    totalModules,
    activeModules,
    inactiveModules,
    totalEnrollments,
    totalCompletions,
    averageStudentsPerModule,
}: StatisticsStatsCardsProps) {
    return (
        <div className="grid gap-3 sm:gap-4 grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
            <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2 sm:pb-3">
                    <CardDescription className="flex items-center gap-2 text-[11px] sm:text-xs">
                        <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-600" />
                        <span className="truncate">Total Users</span>
                    </CardDescription>
                    <CardTitle className="text-2xl sm:text-3xl font-bold tabular-nums">
                        {totalUsers.toLocaleString()}
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                    <p className="text-[10px] sm:text-xs text-muted-foreground">
                        <span className="font-medium text-blue-600">
                            {totalStudents}
                        </span>{" "}
                        students,{" "}
                        <span className="font-medium text-purple-600 ml-1">
                            {totalTeachers}
                        </span>{" "}
                        teachers
                    </p>
                </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2 sm:pb-3">
                    <CardDescription className="flex items-center gap-2 text-[11px] sm:text-xs">
                        <Layers className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-purple-600" />
                        <span className="truncate">Total Modules</span>
                    </CardDescription>
                    <CardTitle className="text-2xl sm:text-3xl font-bold tabular-nums">
                        {totalModules.toLocaleString()}
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                    <p className="text-[10px] sm:text-xs text-muted-foreground">
                        <span className="font-medium text-green-600">
                            {activeModules}
                        </span>{" "}
                        active,{" "}
                        <span className="font-medium text-muted-foreground ml-1">
                            {inactiveModules}
                        </span>{" "}
                        inactive
                    </p>
                </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2 sm:pb-3">
                    <CardDescription className="flex items-center gap-2 text-[11px] sm:text-xs">
                        <UserCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-green-600" />
                        <span className="truncate">Total Enrollments</span>
                    </CardDescription>
                    <CardTitle className="text-2xl sm:text-3xl font-bold tabular-nums">
                        {totalEnrollments.toLocaleString()}
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                    <p className="text-[10px] sm:text-xs text-muted-foreground">
                        Avg{" "}
                        <span className="font-medium text-emerald-600">
                            {averageStudentsPerModule}
                        </span>{" "}
                        students/module
                    </p>
                </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2 sm:pb-3">
                    <CardDescription className="flex items-center gap-2 text-[11px] sm:text-xs">
                        <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-600" />
                        <span className="truncate">Completions</span>
                    </CardDescription>
                    <CardTitle className="text-2xl sm:text-3xl font-bold tabular-nums">
                        {totalCompletions.toLocaleString()}
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                    <p className="text-[10px] sm:text-xs text-muted-foreground">
                        {totalEnrollments > 0 ? (
                            <>
                                <span className="font-medium text-emerald-600">
                                    {Math.round(
                                        (totalCompletions / totalEnrollments) *
                                            100,
                                    )}
                                    %
                                </span>{" "}
                                completion rate
                            </>
                        ) : (
                            "No enrollments yet"
                        )}
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
