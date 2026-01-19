import { useEffect, useState, useCallback } from "react";
import { getModules, Module } from "@/lib/auth";

interface UseTeacherModulesReturn {
    teacherModules: Module[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

/**
 * Hook to fetch and manage modules assigned to a specific teacher
 *
 * @param teacherId - The ID of the teacher to fetch modules for
 * @returns Object containing teacher modules, loading state, error state, and refetch function
 *
 * @example
 * function MyComponent({ teacherId }: { teacherId: number }) {
 *   const { teacherModules, loading, error, refetch } = useTeacherModules(teacherId);
 *
 *   if (loading) return <div>Loading...</div>;
 *   if (error) return <div>Error: {error}</div>;
 *
 *   return (
 *     <div>
 *       <h2>Your Modules ({teacherModules.length})</h2>
 *       {teacherModules.map(module => (
 *         <div key={module.id}>{module.module}</div>
 *       ))}
 *     </div>
 *   );
 * }
 */
export const useTeacherModules = (
    teacherId: number,
): UseTeacherModulesReturn => {
    const [teacherModules, setTeacherModules] = useState<Module[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);

                const modules = await getModules();

                // Filter modules where the teacher is assigned
                const assignedModules = modules.filter((module) =>
                    module.teachers?.some(
                        (teacher) => teacher.id === teacherId,
                    ),
                );

                setTeacherModules(assignedModules);
                setLoading(false);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load teacher modules",
                );
                setLoading(false);
            }
        };

        fetchData();
    }, [teacherId]);

    const refetch = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const modules = await getModules();

            // Filter modules where the teacher is assigned
            const assignedModules = modules.filter((module) =>
                module.teachers?.some((teacher) => teacher.id === teacherId),
            );

            setTeacherModules(assignedModules);
            setLoading(false);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load teacher modules",
            );
            setLoading(false);
        }
    }, [teacherId]);

    return {
        teacherModules,
        loading,
        error,
        refetch,
    };
};
