import { useEffect, useState } from "react";
import { Layers, CheckCircle, XCircle, Clock } from "lucide-react";
import { Module, ModuleStudent } from "@/lib/auth";

interface StatCard {
    description: string;
    value: string;
    icon: React.ComponentType<{ className?: string }>;
}

interface UseStudentOverviewStatsCardsReturn {
    cards: StatCard[];
    loading: boolean;
    error: string | null;
    currentModules: Module[];
}

export const useStudentOverviewStatsCards = (
    studentId: number,
): UseStudentOverviewStatsCardsReturn => {
    const [cards, setCards] = useState<StatCard[]>([
        {
            description: "Current Modules",
            value: "0/4",
            icon: Layers,
        },
        {
            description: "Completed Modules",
            value: "0",
            icon: CheckCircle,
        },
        {
            description: "Passed Modules",
            value: "0",
            icon: CheckCircle,
        },
        {
            description: "Failed Modules",
            value: "0",
            icon: XCircle,
        },
    ]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [currentModules, setCurrentModules] = useState<Module[]>([]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/modules`,
                    {
                        method: "GET",
                        credentials: "include",
                    },
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch modules");
                }

                const modules: Module[] = await response.json();

                let enrolledCount = 0;
                let completedCount = 0;
                let passedCount = 0;
                let failedCount = 0;

                const studentCurrentModules: Module[] = [];

                modules.forEach((module) => {
                    if (module.students && module.students.length > 0) {
                        const studentEnrollment = module.students.find(
                            (s: ModuleStudent) => s.id === studentId,
                        );

                        if (studentEnrollment) {
                            const status =
                                studentEnrollment.pivot?.status?.toLowerCase();

                            if (status === "passed" || status === "failed") {
                                completedCount++;

                                if (status === "passed") {
                                    passedCount++;
                                } else if (status === "failed") {
                                    failedCount++;
                                }
                            } else {
                                enrolledCount++;
                                studentCurrentModules.push(module);
                            }
                        }
                    }
                });

                setCurrentModules(studentCurrentModules);

                setCards([
                    {
                        description: "Current Modules",
                        value: `${enrolledCount}/4`,
                        icon: Layers,
                    },
                    {
                        description: "Completed Modules",
                        value: completedCount.toLocaleString(),
                        icon: Clock,
                    },
                    {
                        description: "Passed Modules",
                        value: passedCount.toLocaleString(),
                        icon: CheckCircle,
                    },
                    {
                        description: "Failed Modules",
                        value: failedCount.toLocaleString(),
                        icon: XCircle,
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
    }, [studentId]);

    return { cards, loading, error, currentModules };
};
