import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

interface ModuleStats {
    id: number;
    name: string;
    students: number;
    teachers: number;
    completions: number;
}

interface ModuleSummaryCardProps {
    moduleStats: ModuleStats[];
}

export default function ModuleSummaryCard({
    moduleStats,
}: ModuleSummaryCardProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">
                    Module Summary
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Most Popular Module
                        </span>
                        <span className="font-semibold text-sm">
                            {moduleStats.length > 0
                                ? moduleStats.reduce((max, m) =>
                                      m.students > max.students
                                          ? m
                                          : max,
                                  ).name
                                : "N/A"}
                        </span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Highest Completion Rate
                        </span>
                        <span className="font-semibold text-sm">
                            {moduleStats.length > 0
                                ? (() => {
                                      const maxModule =
                                          moduleStats.reduce(
                                              (max, m) => {
                                                  const currentRate =
                                                      m.students > 0
                                                          ? m.completions /
                                                            m.students
                                                          : 0;
                                                  const maxRate =
                                                      max.students > 0
                                                          ? max.completions /
                                                            max.students
                                                          : 0;
                                                  return currentRate >
                                                      maxRate
                                                      ? m
                                                      : max;
                                              },
                                              moduleStats[0],
                                          );
                                      const maxRate =
                                          maxModule?.students > 0
                                              ? (maxModule.completions /
                                                    maxModule.students) *
                                                100
                                              : 0;
                                      return `${Math.round(maxRate)}%`;
                                  })()
                                : "0%"}
                        </span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Total Teachers Assigned
                        </span>
                        <span className="font-semibold text-sm">
                            {moduleStats.reduce(
                                (sum, m) => sum + m.teachers,
                                0,
                            )}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
