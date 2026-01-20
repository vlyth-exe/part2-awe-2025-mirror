import { useEffect, useState } from "react";
import { getModules } from "@/lib/auth";

export interface AvailableModule {
    id: number;
    module: string;
    active: boolean;
    studentsCount: number;
    maxStudents: number;
    enrolled: boolean;
    canEnroll: boolean;
    reason?: string;
}

interface UseAvailableModulesReturn {
    availableModules: AvailableModule[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

const MAX_STUDENTS_PER_MODULE = 10;

export const useAvailableModules = (
    studentId: number,
): UseAvailableModulesReturn => {
    const [availableModules, setAvailableModules] = useState<AvailableModule[]>(
        [],
    );
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchAvailableModules = async () => {
            try {
                setLoading(true);
                setError(null);

                const modules = await getModules();

                const available: AvailableModule[] = modules
                    .filter((module) => {
                        // Skip inactive modules
                        if (!module.active) {
                            return false;
                        }

                        return true;
                    })
                    .map((module) => {
                        const studentsCount = module.students?.length || 0;
                        const isEnrolled =
                            module.students?.some((s) => s.id === studentId) ||
                            false;
                        const isFull = studentsCount >= MAX_STUDENTS_PER_MODULE;

                        let canEnroll = !isEnrolled && !isFull;
                        let reason: string | undefined;

                        if (isEnrolled) {
                            canEnroll = false;
                            reason = "Already enrolled";
                        } else if (isFull) {
                            canEnroll = false;
                            reason = "Module is full";
                        } else if (!module.active) {
                            canEnroll = false;
                            reason = "Module is unavailable";
                        }

                        return {
                            id: module.id,
                            module: module.module,
                            active: module.active,
                            studentsCount,
                            maxStudents: MAX_STUDENTS_PER_MODULE,
                            enrolled: isEnrolled,
                            canEnroll,
                            reason,
                        };
                    })
                    .filter((m) => m.active);

                setAvailableModules(available);
                setLoading(false);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load available modules",
                );
                setLoading(false);
            }
        };

        fetchAvailableModules();
    }, [studentId]);

    const refetch = async () => {
        const modules = await getModules();

        const available: AvailableModule[] = modules
            .filter((module) => {
                // Skip inactive modules
                if (!module.active) {
                    return false;
                }

                return true;
            })
            .map((module) => {
                const studentsCount = module.students?.length || 0;
                const isEnrolled =
                    module.students?.some((s) => s.id === studentId) || false;
                const isFull = studentsCount >= MAX_STUDENTS_PER_MODULE;

                let canEnroll = !isEnrolled && !isFull;
                let reason: string | undefined;

                if (isEnrolled) {
                    canEnroll = false;
                    reason = "Already enrolled";
                } else if (isFull) {
                    canEnroll = false;
                    reason = "Module is full";
                } else if (!module.active) {
                    canEnroll = false;
                    reason = "Module is unavailable";
                }

                return {
                    id: module.id,
                    module: module.module,
                    active: module.active,
                    studentsCount,
                    maxStudents: MAX_STUDENTS_PER_MODULE,
                    enrolled: isEnrolled,
                    canEnroll,
                    reason,
                };
            })
            .filter((m) => m.active);

        setAvailableModules(available);
    };

    return {
        availableModules,
        loading,
        error,
        refetch,
    };
};
