import { useEffect, useState } from "react";
import { Users, Layers, GraduationCap } from "lucide-react";
import { getAllUsers, getModules } from "@/lib/auth";

interface StatCard {
    description: string;
    value: string;
    icon: React.ComponentType<{ className?: string }>;
}

interface OverviewStatsCardsReturn {
    cards: StatCard[];
    loading: boolean;
    error: string | null;
}

export const useOverviewStatsCards = (): OverviewStatsCardsReturn => {
    const [cards, setCards] = useState<StatCard[]>([
        {
            description: "Total Modules",
            value: "0",
            icon: Layers,
        },
        {
            description: "Total Students",
            value: "0",
            icon: Users,
        },
        {
            description: "Total Teachers",
            value: "0",
            icon: GraduationCap,
        },
    ]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [modules, users] = await Promise.all([
                    getModules(),
                    getAllUsers(),
                ]);

                const totalModules = modules.length;
                const totalStudents = users.filter(
                    (user) => user.role === "student",
                ).length;
                const totalTeachers = users.filter(
                    (user) => user.role === "teacher",
                ).length;

                setCards([
                    {
                        description: "Total Modules",
                        value: totalModules.toString(),
                        icon: Layers,
                    },
                    {
                        description: "Total Students",
                        value: totalStudents.toLocaleString(),
                        icon: Users,
                    },
                    {
                        description: "Total Teachers",
                        value: totalTeachers.toString(),
                        icon: GraduationCap,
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
    }, []);

    return { cards, loading, error };
};
