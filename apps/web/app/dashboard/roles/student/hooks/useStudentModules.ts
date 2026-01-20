import { useEffect, useState } from "react";
import { getModules } from "@/lib/auth";

export interface StudentModule {
    id: number;
    module: string;
    active: boolean;
    enrolled_date: string | null;
    completed_date: string | null;
    status: "enrolled" | "passed" | "failed";
}

interface UseStudentModulesReturn {
    currentModules: StudentModule[];
    completedModules: StudentModule[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
    totalEnrolled: number;
    maxEnrollment: number;
    canEnroll: boolean;
}

export const useStudentModules = (
    studentId: number,
): UseStudentModulesReturn => {
    const [currentModules, setCurrentModules] = useState<StudentModule[]>([]);
    const [completedModules, setCompletedModules] = useState<StudentModule[]>(
        [],
    );
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const maxEnrollment = 4;

    useEffect(() => {
        const fetchModules = async () => {
            try {
                setLoading(true);
                setError(null);

                const modules = await getModules();

                const current: StudentModule[] = [];
                const completed: StudentModule[] = [];

                modules.forEach((module) => {
                    if (module.students && module.students.length > 0) {
                        const studentEnrollment = module.students.find(
                            (s) => s.id === studentId,
                        );

                        if (studentEnrollment) {
                            const studentModule: StudentModule = {
                                id: module.id,
                                module: module.module,
                                active: module.active,
                                enrolled_date:
                                    studentEnrollment.pivot.enrolled_date,
                                completed_date:
                                    studentEnrollment.pivot.completed_date,
                                status: studentEnrollment.pivot.status.toLowerCase() as
                                    | "enrolled"
                                    | "passed"
                                    | "failed",
                            };

                            const status =
                                studentEnrollment.pivot.status.toLowerCase();

                            if (status === "passed" || status === "failed") {
                                completed.push(studentModule);
                            } else {
                                current.push(studentModule);
                            }
                        }
                    }
                });

                setCurrentModules(current);
                setCompletedModules(completed);
                setLoading(false);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load student modules",
                );
                setLoading(false);
            }
        };

        fetchModules();
    }, [studentId]);

    const totalEnrolled = currentModules.length;
    const canEnroll = totalEnrolled < maxEnrollment;

    const refetch = async () => {
        try {
            const modules = await getModules();

            const current: StudentModule[] = [];
            const completed: StudentModule[] = [];

            modules.forEach((module) => {
                if (module.students && module.students.length > 0) {
                    const studentEnrollment = module.students.find(
                        (s) => s.id === studentId,
                    );

                    if (studentEnrollment) {
                        const studentModule: StudentModule = {
                            id: module.id,
                            module: module.module,
                            active: module.active,
                            enrolled_date:
                                studentEnrollment.pivot.enrolled_date,
                            completed_date:
                                studentEnrollment.pivot.completed_date,
                            status: studentEnrollment.pivot.status.toLowerCase() as
                                | "enrolled"
                                | "passed"
                                | "failed",
                        };

                        const status =
                            studentEnrollment.pivot.status.toLowerCase();

                        if (status === "passed" || status === "failed") {
                            completed.push(studentModule);
                        } else {
                            current.push(studentModule);
                        }
                    }
                }
            });

            setCurrentModules(current);
            setCompletedModules(completed);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load student modules",
            );
        }
    };

    return {
        currentModules,
        completedModules,
        loading,
        error,
        refetch,
        totalEnrolled,
        maxEnrollment,
        canEnroll,
    };
};
