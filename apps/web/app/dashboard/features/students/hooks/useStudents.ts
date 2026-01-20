import { useState, useEffect, useCallback } from "react";
import {
    getModuleStudents,
    gradeStudent as gradeStudentAPI,
    Module,
} from "@/lib/auth";
import type { StudentWithModules, UseStudentsReturn } from "../types";

/**
 * Extended module enrollment information
 */
interface ModuleEnrollmentWithInfo {
    studentId: number;
    moduleId: number;
    moduleName: string;
    moduleActive: boolean;
    enrollmentData: ModuleStudentData;
}

/**
 * Student enrollment data from API
 */
interface ModuleStudentData {
    id: number;
    name: string;
    email: string;
    pivot: {
        status: string;
        enrolled_date: string | null;
        completed_date: string | null;
    };
}

/**
 * Hook to fetch and manage students across all modules taught by a specific teacher
 *
 * This hook:
 * 1. Fetches all modules assigned to the teacher
 * 2. Fetches students from each of those modules
 * 3. Transforms the data to create student records with their module enrollments
 * 4. Provides functionality to grade students
 *
 * @param teacherId - The ID of the teacher to fetch students for
 * @returns Object containing students data, loading state, error state, and actions
 *
 * @example
 * function StudentsPage({ teacherId }: { teacherId: number }) {
 *   const { students, loading, error, gradeStudent, isGrading, refetch } = useStudents(teacherId);
 *
 *   if (loading) return <div>Loading...</div>;
 *   if (error) return <div>Error: {error}</div>;
 *
 *   return (
 *     <div>
 *       <h2>Your Students ({students.length})</h2>
 *       {students.map(student => (
 *         <StudentCard
 *           key={student[0].id}
 *           student={student}
 *           onGradeStudent={gradeStudent}
 *           isGrading={isGrading}
 *         />
 *       ))}
 *     </div>
 *   );
 * }
 */
export const useStudents = (teacherId: number): UseStudentsReturn => {
    const [students, setStudents] = useState<StudentWithModules[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isGrading, setIsGrading] = useState(false);

    // Fetch students data
    const fetchStudents = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            // Fetch all modules
            const modulesResponse = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/modules`,
                {
                    method: "GET",
                    credentials: "include",
                },
            );

            if (!modulesResponse.ok) {
                throw new Error("Failed to fetch modules");
            }

            const modules: Module[] = await modulesResponse.json();

            // Filter modules where the teacher is assigned
            const assignedModules = modules.filter((module) =>
                module.teachers?.some((teacher) => teacher.id === teacherId),
            );

            // Fetch students for each assigned module
            const moduleStudentData = await Promise.all(
                assignedModules.map(async (module) => {
                    try {
                        const moduleStudents = await getModuleStudents(
                            module.id,
                        );
                        return {
                            module,
                            students: moduleStudents,
                        };
                    } catch (err) {
                        console.error(
                            `Failed to fetch students for module ${module.id}:`,
                            err,
                        );
                        return {
                            module,
                            students: [],
                        };
                    }
                }),
            );

            // Collect all enrollments with module info
            const enrollments: ModuleEnrollmentWithInfo[] = [];

            moduleStudentData.forEach(
                ({ module, students: moduleStudents }) => {
                    moduleStudents.forEach((student) => {
                        enrollments.push({
                            studentId: student.id,
                            moduleId: module.id,
                            moduleName: module.module,
                            moduleActive: module.active,
                            enrollmentData: {
                                id: student.id,
                                name: student.name,
                                email: student.email,
                                pivot: student.pivot,
                            },
                        });
                    });
                },
            );

            // Group enrollments by student ID
            const studentEnrollmentsMap = new Map<
                number,
                ModuleEnrollmentWithInfo[]
            >();

            enrollments.forEach((enrollment) => {
                if (!studentEnrollmentsMap.has(enrollment.studentId)) {
                    studentEnrollmentsMap.set(enrollment.studentId, []);
                }
                studentEnrollmentsMap
                    .get(enrollment.studentId)!
                    .push(enrollment);
            });

            // Transform to StudentWithModules format
            const transformedStudents: StudentWithModules[] = Array.from(
                studentEnrollmentsMap.entries(),
            ).map(([studentId, enrollments]) => {
                const firstEnrollment = enrollments[0];

                return {
                    id: studentId,
                    name: firstEnrollment.enrollmentData.name,
                    email: firstEnrollment.enrollmentData.email,
                    modules: enrollments.map((enrollment) => ({
                        id: enrollment.moduleId,
                        module_name: enrollment.moduleName,
                        status: enrollment.enrollmentData.pivot.status,
                        enrolled_date:
                            enrollment.enrollmentData.pivot.enrolled_date,
                        completed_date:
                            enrollment.enrollmentData.pivot.completed_date,
                        is_graded: ["passed", "failed"].includes(
                            enrollment.enrollmentData.pivot.status,
                        ),
                        grade: ["passed", "failed"].includes(
                            enrollment.enrollmentData.pivot.status,
                        )
                            ? (enrollment.enrollmentData.pivot.status as
                                  | "passed"
                                  | "failed")
                            : undefined,
                    })),
                };
            });

            setStudents(transformedStudents);
            setLoading(false);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to load students",
            );
            setLoading(false);
        }
    }, [teacherId]);

    // Initial fetch
    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    // Grade a student
    const gradeStudent = useCallback(
        async (
            studentId: number,
            moduleId: number,
            grade: "passed" | "failed",
        ) => {
            try {
                setIsGrading(true);

                await gradeStudentAPI(moduleId, studentId, grade);

                // Refresh students data after grading
                await fetchStudents();

                setIsGrading(false);
            } catch (err) {
                setIsGrading(false);
                throw err;
            }
        },
        [fetchStudents],
    );

    return {
        students,
        loading,
        error,
        refetch: fetchStudents,
        gradeStudent,
        isGrading,
    };
};
