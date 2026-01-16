import { useEffect, useState, useMemo, useCallback } from "react";
import {
    UserPlus,
    Layers,
    BookOpen,
    CheckCircle,
    GraduationCap,
} from "lucide-react";
import {
    getAllUsers,
    getModules,
    User,
    Module,
    ModuleStudent,
} from "@/lib/auth";

export type ActivityType =
    | "UserCreated"
    | "ModuleCreated"
    | "StudentEnrolled"
    | "StudentCompleted"
    | "TeacherAssigned";

export interface Activity {
    id: string;
    type: ActivityType;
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

interface UseOverviewRecentActivityReturn {
    activities: Activity[];
    loading: boolean;
    error: string | null;
    totalCount: number;
    filteredActivities: Activity[];
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    selectedActivityTypes: ActivityType[];
    setSelectedActivityTypes: (types: ActivityType[]) => void;
    clearFilters: () => void;
}

const DAYS_TO_SHOW = 30; // Only show activities from last 30 days

// Helper function to get relative time string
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

// Safe date parser that handles various formats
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

// Filter activities by date (only last N days)
function filterActivitiesByDate(
    activities: Activity[],
    days: number,
): Activity[] {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return activities.filter((activity) => activity.timestamp >= cutoffDate);
}

// Generate activities from real data using existing endpoints
function generateActivities(users: User[], modules: Module[]): Activity[] {
    const activities: Activity[] = [];

    // 1. User registrations (from users.created_at)
    users.forEach((user) => {
        const createdAt = safeParseDate((user as any).created_at);
        activities.push({
            id: `user-${user.id}`,
            type: "UserCreated",
            description: "New user registered",
            userName: user.name,
            userEmail: user.email,
            timestamp: createdAt,
            metadata: { role: (user as any).role },
        });
    });

    // 2. Module creations (from modules.created_at)
    modules.forEach((module) => {
        const createdAt = safeParseDate((module as any).created_at);
        activities.push({
            id: `module-${module.id}`,
            type: "ModuleCreated",
            description: "New module created",
            moduleName: module.module,
            timestamp: createdAt,
        });
    });

    // 3. Student enrollments (from pivot.enrolled_date)
    modules.forEach((module) => {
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
            });
        }
    });

    // 4. Student completions (from pivot.completed_date)
    modules.forEach((module) => {
        if (module.students && module.students.length > 0) {
            module.students.forEach((student: ModuleStudent) => {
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

    // 5. Teacher assignments (from pivot.created_at)
    modules.forEach((module) => {
        if (module.teachers && module.teachers.length > 0) {
            module.teachers.forEach((teacher: any) => {
                if (teacher.pivot?.created_at) {
                    const assignedDate = safeParseDate(
                        teacher.pivot.created_at,
                    );
                    activities.push({
                        id: `teacher-${module.id}-${teacher.id}`,
                        type: "TeacherAssigned",
                        description: "Teacher assigned to module",
                        userName: teacher.name,
                        userEmail: teacher.email,
                        moduleName: module.module,
                        timestamp: assignedDate,
                        metadata: { role: "teacher" },
                    });
                }
            });
        }
    });

    // Sort by timestamp (most recent first)
    return activities.sort(
        (a, b) => b.timestamp.getTime() - a.timestamp.getTime(),
    );
}

export const useOverviewRecentActivity =
    (): UseOverviewRecentActivityReturn => {
        const [activities, setActivities] = useState<Activity[]>([]);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState<string | null>(null);
        const [searchQuery, setSearchQuery] = useState<string>("");
        const [selectedActivityTypes, setSelectedActivityTypes] = useState<
            ActivityType[]
        >([]);

        useEffect(() => {
            (async () => {
                try {
                    setLoading(true);
                    setError(null);

                    const [users, modules] = await Promise.all([
                        getAllUsers(),
                        getModules(),
                    ]);

                    const generatedActivities = generateActivities(
                        users,
                        modules,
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
        }, []);

        // Filter activities based on search query and selected types
        const filteredActivities = useMemo(() => {
            let result = activities;

            // Filter by activity type
            if (selectedActivityTypes.length > 0) {
                result = result.filter((activity) =>
                    selectedActivityTypes.includes(activity.type),
                );
            }

            // Filter by search query (searches in userName, userEmail, moduleName)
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

        // Clear all filters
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
        };
    };
