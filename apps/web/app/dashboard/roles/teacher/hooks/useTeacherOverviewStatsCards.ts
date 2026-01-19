import { useEffect, useState } from "react";
import { Layers, Users, Clock, CheckCircle } from "lucide-react";
import { getModules, Module, ModuleStudent } from "@/lib/auth";

interface StatCard {
    description: string;
    value: string;
    icon: React.ComponentType<{ className?: string }>;
}

interface UseTeacherOverviewStatsCardsReturn {
    cards: StatCard[];
    loading: boolean;
    error: string | null;
    teacherModules: Module[];
}

export const useTeacherOverviewStatsCards = (
    teacherId: number,
): UseTeacherOverviewStatsCardsReturn => {
    const [cards, setCards] = useState<StatCard[]>([
        {
            description: "Assigned Modules",
            value: "0",
            icon: Layers,
        },
        {
            description: "Total Students",
            value: "0",
            icon: Users,
        },
        {
            description: "Pending Grading",
            value: "0",
            icon: Clock,
        },
        {
            description: "Completed Grading",
            value: "0",
            icon: CheckCircle,
        },
    ]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [teacherModules, setTeacherModules] = useState<Module[]>([]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                setLoading(true);
                setError(null);

                const modules = await getModules();

                const assignedModules = modules.filter((module) =>
                    module.teachers?.some(
                        (teacher) => teacher.id === teacherId,
                    ),
                );

                setTeacherModules(assignedModules);

                let totalStudents = 0;
                let pendingGrading = 0;
                let completedGrading = 0;

                assignedModules.forEach((module) => {
                    if (module.students && module.students.length > 0) {
                        module.students.forEach((student: ModuleStudent) => {
                            totalStudents++;

                            const status = student.pivot?.status?.toLowerCase();

                            if (
                                status === "completed" ||
                                status === "submitted"
                            ) {
                                pendingGrading++;
                            } else if (
                                status === "passed" ||
                                status === "failed"
                            ) {
                                completedGrading++;
                            }
                        });
                    }
                });

                setCards([
                    {
                        description: "Assigned Modules",
                        value: assignedModules.length.toString(),
                        icon: Layers,
                    },
                    {
                        description: "Total Students",
                        value: totalStudents.toLocaleString(),
                        icon: Users,
                    },
                    {
                        description: "Pending Grading",
                        value: pendingGrading.toLocaleString(),
                        icon: Clock,
                    },
                    {
                        description: "Completed Grading",
                        value: completedGrading.toLocaleString(),
                        icon: CheckCircle,
                    },
                ]);

                setLoading(false);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load statistics",
                );
                setLoading(false);
            }
        };

        fetchStats();
    }, [teacherId]);

    return { cards, loading, error, teacherModules };
};
