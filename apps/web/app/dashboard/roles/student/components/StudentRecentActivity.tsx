import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useStudentModules } from "../hooks/useStudentModules";
import { CheckCircle, Layers, XCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface StudentRecentActivityProps {
    studentId: number;
}

interface ActivityItem {
    type: "enrolled" | "passed" | "failed";
    module: string;
    date: string | null;
    icon: React.ComponentType<{ className?: string }>;
    iconColor: string;
    label: string;
    active: boolean;
}

export default function StudentRecentActivity({
    studentId,
}: StudentRecentActivityProps) {
    const { currentModules, completedModules, loading } =
        useStudentModules(studentId);

    if (loading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-muted animate-pulse" />
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 w-3/4 bg-muted animate-pulse rounded" />
                                    <div className="h-3 w-1/2 bg-muted animate-pulse rounded" />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    // Combine current and completed modules to show recent activity
    const allActivities: ActivityItem[] = [
        ...currentModules.map((mod) => ({
            type: "enrolled" as const,
            module: mod.module,
            date: mod.enrolled_date,
            icon: Layers,
            iconColor:
                "text-primary bg-primary/10 dark:text-primary dark:bg-primary/10",
            label: "Enrolled in",
            active: mod.active,
        })),
        ...completedModules.map((mod) => ({
            type: mod.status as "passed" | "failed",
            module: mod.module,
            date: mod.completed_date,
            icon: mod.status === "passed" ? CheckCircle : XCircle,
            iconColor:
                mod.status === "passed"
                    ? "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20"
                    : "text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20",
            label: mod.status === "passed" ? "Passed" : "Failed",
            active: mod.active,
        })),
    ];

    // Sort by date (most recent first)
    const sortedActivities = allActivities.sort((a, b) => {
        if (!a.date) return 1;
        if (!b.date) return -1;
        return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    // Show only the 5 most recent activities
    const recentActivities = sortedActivities.slice(0, 5);

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "No date";
        const date = new Date(dateString);
        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
                {recentActivities.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                        <Clock className="h-12 w-12 mx-auto mb-3 opacity-50" />
                        <p>No recent activity</p>
                        <p className="text-sm">
                            Your module activity will appear here
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {recentActivities.map((activity, index) => {
                            const Icon = activity.icon;
                            return (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors"
                                >
                                    <div
                                        className={`rounded-full p-2 ${activity.iconColor} shrink-0`}
                                    >
                                        <Icon className="h-4 w-4" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">
                                            {activity.label} {activity.module}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {formatDate(activity.date)}
                                        </p>
                                    </div>
                                    <Badge
                                        variant={
                                            activity.type === "passed"
                                                ? "default"
                                                : activity.type === "failed"
                                                  ? "destructive"
                                                  : activity.active
                                                    ? "default"
                                                    : "secondary"
                                        }
                                        className="shrink-0"
                                    >
                                        {activity.type === "enrolled"
                                            ? activity.active
                                                ? "Active"
                                                : "Inactive"
                                            : activity.type
                                                  .charAt(0)
                                                  .toUpperCase() +
                                              activity.type.slice(1)}
                                    </Badge>
                                </div>
                            );
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
