'use client';

import {
    UserPlus,
    Layers,
    BookOpen,
    CheckCircle,
    GraduationCap,
} from 'lucide-react';
import type { ActivityType } from '../types/activity';

/**
 * Configuration mapping for each activity type
 * Includes icon, badge variant, and display label
 */
const ACTIVITY_CONFIGS: Record<
    ActivityType,
    {
        icon: React.ComponentType<{ className?: string }>;
        variant: "default" | "secondary" | "destructive" | "outline";
        label: string;
    }
> = {
    UserCreated: {
        icon: UserPlus,
        variant: "default",
        label: "New User",
    },
    ModuleCreated: {
        icon: Layers,
        variant: "default",
        label: "New Module",
    },
    StudentEnrolled: {
        icon: BookOpen,
        variant: "secondary",
        label: "Enrolled",
    },
    StudentCompleted: {
        icon: CheckCircle,
        variant: "default",
        label: "Completed",
    },
    TeacherAssigned: {
        icon: GraduationCap,
        variant: "default",
        label: "Assigned",
    },
};

/**
 * Get configuration for a specific activity type
 * @param type - The activity type
 * @returns Configuration object with icon, variant, and label
 */
export function getActivityConfig(type: ActivityType) {
    return ACTIVITY_CONFIGS[type];
}

/**
 * Height of each activity item in pixels
 * Used for virtual scrolling calculations
 */
export const ITEM_HEIGHT = 100;

/**
 * Avatar styling configuration
 */
export function getAvatarConfig() {
    return {
        bgClass: "bg-gradient-to-br from-primary/10 to-primary/20",
        iconClass: "text-primary",
        textClass: "text-foreground",
    };
}

/**
 * Get user initials from a full name
 * @param name - Full name to extract initials from
 * @returns Uppercase initials (max 2 characters)
 */
export function getUserInitials(name?: string): string {
    if (!name) return "U";
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}
