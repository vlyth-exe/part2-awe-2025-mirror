"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, CheckCircle, XCircle, BookOpen } from "lucide-react";
import { StudentModule } from "../hooks/useStudentModules";

interface StudentModuleCardProps {
    module: StudentModule;
    onViewDetails?: () => void;
}

export default function StudentModuleCard({
    module,
    onViewDetails,
}: StudentModuleCardProps) {
    const formatDate = (dateString: string | null) => {
        if (!dateString) return "Not available";
        const date = new Date(dateString);
        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const getStatusConfig = (status: StudentModule["status"]) => {
        switch (status) {
            case "passed":
                return {
                    icon: CheckCircle,
                    color: "text-green-600",
                    bgColor: "bg-green-100 dark:bg-green-900/20",
                    badgeVariant: "default" as const,
                    label: "Passed",
                };
            case "failed":
                return {
                    icon: XCircle,
                    color: "text-red-600",
                    bgColor: "bg-red-100 dark:bg-red-900/20",
                    badgeVariant: "destructive" as const,
                    label: "Failed",
                };
            default:
                return {
                    icon: Clock,
                    color: "text-primary",
                    bgColor: "bg-primary/10 dark:bg-primary/10",
                    badgeVariant: "secondary" as const,
                    label: "In Progress",
                };
        }
    };

    const statusConfig = getStatusConfig(module.status);
    const StatusIcon = statusConfig.icon;

    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg line-clamp-2">
                        {module.module}
                    </CardTitle>
                    <Badge
                        variant={statusConfig.badgeVariant}
                        className="shrink-0"
                    >
                        {statusConfig.label}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-3">
                {/* Status Icon and Description */}
                <div className="flex items-start gap-2">
                    <div
                        className={`rounded-full p-1.5 ${statusConfig.bgColor} shrink-0`}
                    >
                        <StatusIcon
                            className={`h-4 w-4 ${statusConfig.color}`}
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">
                            {module.status === "enrolled"
                                ? "Currently Enrolled"
                                : "Completed"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {module.status === "enrolled"
                                ? "Work on your module activities"
                                : module.status === "passed"
                                  ? "Successfully completed"
                                  : "Module was not passed"}
                        </p>
                    </div>
                </div>

                {/* Enrollment Date */}
                <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Enrolled:</span>
                    <span className="font-medium">
                        {formatDate(module.enrolled_date)}
                    </span>
                </div>

                {/* Completion Date (if completed) */}
                {module.status !== "enrolled" && (
                    <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">
                            Completed:
                        </span>
                        <span className="font-medium">
                            {formatDate(module.completed_date)}
                        </span>
                    </div>
                )}

                {/* View Details Button */}
                <Button
                    variant="outline"
                    className="w-full mt-2"
                    onClick={onViewDetails}
                >
                    <BookOpen className="h-4 w-4 mr-2" />
                    View Details
                </Button>
            </CardContent>
        </Card>
    );
}
