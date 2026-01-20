import { useEffect, useState } from "react";
import { getModules } from "@/lib/auth";

// New function to fetch all student enrollments (including inactive modules)
const getAllStudentEnrollments = async (studentId: number): Promise<any[]> => {
    const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    const response = await fetch(`${API_URL}/user/enrollments`, {
        method: "GET",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch student enrollments");
    }

    return response.json();
};

export interface StudentModule {
    id: number;
    module: string;
    active: boolean;
    enrolled_date: string | null;
    completed_date: string | null;
    status: "enrolled" | "passed" | "failed";
}

// Add new API function to fetch all student enrollments including inactive modules
const getAllStudentModules = async (): Promise<any[]> => {
    const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    const response = await fetch(`${API_URL}/user/enrollments`, {
        method: "GET",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch student enrollments");
    }

    return response.json();
};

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

                // Fetch all enrollments including inactive modules
                const enrollments = await getAllStudentEnrollments(studentId);

                const modules = await getModules();

                const current: StudentModule[] = [];
                const completed: StudentModule[] = [];

                enrollments.forEach((enrollment: any) => {
                    const studentModule: StudentModule = {
                        id: enrollment.module_id,
                        module: enrollment.module_name,
                        active: enrollment.module_active,
                        enrolled_date: enrollment.enrolled_date,
                        completed_date: enrollment.completed_date,
                        status: enrollment.status.toLowerCase() as
                            | "enrolled"
                            | "passed"
                            | "failed",
                    };

                    const status = enrollment.status.toLowerCase();

                    if (status === "passed" || status === "failed") {
                        completed.push(studentModule);
                    } else {
                        current.push(studentModule);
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
            const enrollments = await getAllStudentEnrollments(studentId);

            const current: StudentModule[] = [];
            const completed: StudentModule[] = [];

            enrollments.forEach((enrollment: any) => {
                const studentModule: StudentModule = {
                    id: enrollment.module_id,
                    module: enrollment.module_name,
                    active: enrollment.module_active,
                    enrolled_date: enrollment.enrolled_date,
                    completed_date: enrollment.completed_date,
                    status: enrollment.status.toLowerCase() as
                        | "enrolled"
                        | "passed"
                        | "failed",
                };

                const status = enrollment.status.toLowerCase();

                if (status === "passed" || status === "failed") {
                    completed.push(studentModule);
                } else {
                    current.push(studentModule);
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
