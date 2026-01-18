import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

interface QuickStatsCardProps {
    averageTeachersPerModule: number;
    averageStudentsPerModule: number;
    totalModules: number;
    activeModules: number;
    totalCompletions: number;
    totalEnrollments: number;
}

export default function QuickStatsCard({
    averageTeachersPerModule,
    averageStudentsPerModule,
    totalModules,
    activeModules,
    totalCompletions,
    totalEnrollments,
}: QuickStatsCardProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Average Teachers per Module
                        </span>
                        <span className="font-semibold">
                            {averageTeachersPerModule}
                        </span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Average Students per Module
                        </span>
                        <span className="font-semibold">
                            {averageStudentsPerModule}
                        </span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Active Module Rate
                        </span>
                        <span className="font-semibold">
                            {totalModules > 0
                                ? `${Math.round(
                                      (activeModules / totalModules) * 100,
                                  )}%`
                                : "0%"}
                        </span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Completion Rate
                        </span>
                        <span className="font-semibold">
                            {totalEnrollments > 0
                                ? `${Math.round(
                                      (totalCompletions / totalEnrollments) *
                                          100,
                                  )}%`
                                : "0%"}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
