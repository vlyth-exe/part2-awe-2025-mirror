import { useEffect, useState, useMemo, useCallback } from "react";

import { getModules, User, Module, ModuleStudent } from "@/lib/auth";

export type TeacherActivityType =
    | "StudentEnrolled"
    | "StudentCompleted"
    | "ModuleCreated"
    | "TeacherAssigned"
    | "UserCreated";

export interface TeacherActivity {
    id: string;
    type: TeacherActivityType;
    description: string;
    userName?: string;
    userEmail?: string;
    moduleName?: string;
    timestamp: Date;
    metadata?: {
        status?: string;
        role?: string;
    };
}

interface UseTeacherRecentActivityProps {
    teacherId: number;
}

interface UseTeacherRecentActivityReturn {
    activities: TeacherActivity[];
    loading: boolean;
    error: string | null;
    totalCount: number;
    filteredActivities: TeacherActivity[];
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    selectedActivityTypes: TeacherActivityType[];
    setSelectedActivityTypes: (types: TeacherActivityType[]) => void;
    clearFilters: () => void;
    teacherModules: Module[];
}

const DAYS_TO_SHOW = 360;

export function getRelativeTime(date: Date): string {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "just now";
    if (diffInSeconds < 3600)
        return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400)
        return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800)
        return `${Math.floor(diffInSeconds / 86400)} days ago`;
    return date.toLocaleDateString();
}

function safeParseDate(date: string | Date | undefined | null): Date {
    if (!date) {
        return new Date();
    }

    if (date instanceof Date) {
        return date;
    }

    const parsed = new Date(date);
    return isNaN(parsed.getTime()) ? new Date() : parsed;
}

function filterActivitiesByDate(
    activities: TeacherActivity[],
    days: number,
): TeacherActivity[] {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return activities.filter((activity) => activity.timestamp >= cutoffDate);
}

function generateTeacherActivities(
    modules: Module[],
    teacherId: number,
): TeacherActivity[] {
    const activities: TeacherActivity[] = [];

    modules.forEach((module) => {
        const createdAt = safeParseDate(module.created_at);

        activities.push({
            id: `module-${module.id}`,
            type: "ModuleCreated",
            description: "New module created",
            moduleName: module.module,
            timestamp: createdAt,
        });

        if (module.students && module.students.length > 0) {
            module.students.forEach((student: ModuleStudent) => {
                if (student.pivot?.enrolled_date) {
                    const enrolledDate = safeParseDate(
                        student.pivot.enrolled_date,
                    );
                    activities.push({
                        id: `enroll-${module.id}-${student.id}`,
                        type: "StudentEnrolled",
                        description: "Student enrolled in module",
                        userName: student.name,
                        userEmail: student.email,
                        moduleName: module.module,
                        timestamp: enrolledDate,
                    });
                }

                if (student.pivot?.completed_date && student.pivot?.status) {
                    const completedDate = safeParseDate(
                        student.pivot.completed_date,
                    );
                    activities.push({
                        id: `complete-${module.id}-${student.id}`,
                        type: "StudentCompleted",
                        description: "Student completed module",
                        userName: student.name,
                        userEmail: student.email,
                        moduleName: module.module,
                        timestamp: completedDate,
                        metadata: { status: student.pivot.status },
                    });
                }
            });
        }
    });

    return activities.sort(
        (a, b) => b.timestamp.getTime() - a.timestamp.getTime(),
    );
}

export const useTeacherRecentActivity = (
    props: UseTeacherRecentActivityProps,
): UseTeacherRecentActivityReturn => {
    const { teacherId } = props;
    const [activities, setActivities] = useState<TeacherActivity[]>([]);
    const [teacherModules, setTeacherModules] = useState<Module[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [selectedActivityTypes, setSelectedActivityTypes] = useState<
        TeacherActivityType[]
    >([]);

    useEffect(() => {
        (async () => {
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

                const generatedActivities = generateTeacherActivities(
                    assignedModules,
                    teacherId,
                );
                const filteredActivities = filterActivitiesByDate(
                    generatedActivities,
                    DAYS_TO_SHOW,
                );

                setActivities(filteredActivities);
                setLoading(false);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load recent activities",
                );
                setLoading(false);
            }
        })();
    }, [teacherId]);

    const filteredActivities = useMemo(() => {
        let result = activities;

        if (selectedActivityTypes.length > 0) {
            result = result.filter((activity) =>
                selectedActivityTypes.includes(activity.type),
            );
        }

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim();
            result = result.filter(
                (activity) =>
                    activity.userName?.toLowerCase().includes(query) ||
                    activity.userEmail?.toLowerCase().includes(query) ||
                    activity.moduleName?.toLowerCase().includes(query),
            );
        }

        return result;
    }, [activities, searchQuery, selectedActivityTypes]);

    const clearFilters = useCallback(() => {
        setSearchQuery("");
        setSelectedActivityTypes([]);
    }, []);

    return {
        activities,
        loading,
        error,
        totalCount: activities.length,
        filteredActivities,
        searchQuery,
        setSearchQuery,
        selectedActivityTypes,
        setSelectedActivityTypes,
        clearFilters,
        teacherModules,
    };
};
