/**
 * Quick Actions Configuration
 * Defines all available quick actions for the admin dashboard
 */

import {
    Plus,
    UserPlus,
    BarChart3,
    Users,
    Layers,
    Settings,
    RefreshCw,
} from "lucide-react";

/**
 * Available quick action configurations
 * These can be imported and used throughout the application
 */
export const QUICK_ACTIONS_CONFIG = {
    /** Action to create a new module */
    CREATE_MODULE: {
        id: "create-module",
        label: "Create Module",
        description: "Add a new learning module to the system",
        icon: Plus,
        variant: "default" as const,
        badge: undefined,
    },

    /** Action to add a new user */
    ADD_USER: {
        id: "add-user",
        label: "Add User",
        description: "Invite a new user via magic link",
        icon: UserPlus,
        variant: "default" as const,
        badge: undefined,
    },

    /** Action to view statistics */
    VIEW_STATISTICS: {
        id: "view-statistics",
        label: "Statistics",
        description: "View detailed analytics and reports",
        icon: BarChart3,
        variant: "default" as const,
        badge: undefined,
    },

    /** Action to manage users */
    MANAGE_USERS: {
        id: "manage-users",
        label: "Manage Users",
        description: "View and manage all system users",
        icon: Users,
        variant: "default" as const,
        badge: undefined,
    },

    /** Action to manage modules */
    MANAGE_MODULES: {
        id: "manage-modules",
        label: "Manage Modules",
        description: "View and manage all modules",
        icon: Layers,
        variant: "default" as const,
        badge: undefined,
    },

    /** Action to access settings */
    SETTINGS: {
        id: "settings",
        label: "Settings",
        description: "Configure system settings",
        icon: Settings,
        variant: "default" as const,
        badge: undefined,
    },

    /** Action to refresh data */
    REFRESH: {
        id: "refresh",
        label: "Refresh",
        description: "Refresh dashboard data",
        icon: RefreshCw,
        variant: "default" as const,
        badge: undefined,
    },
} as const;

/**
 * Default quick actions to display on the admin dashboard overview
 * Can be customized based on user permissions or preferences
 */
export const DEFAULT_QUICK_ACTIONS = [
    QUICK_ACTIONS_CONFIG.CREATE_MODULE,
    QUICK_ACTIONS_CONFIG.ADD_USER,
    QUICK_ACTIONS_CONFIG.VIEW_STATISTICS,
    QUICK_ACTIONS_CONFIG.MANAGE_USERS,
    QUICK_ACTIONS_CONFIG.MANAGE_MODULES,
] as const;

/**
 * Type for quick action IDs
 */
export type QuickActionId = keyof typeof QUICK_ACTIONS_CONFIG;

/**
 * Helper function to get quick action by ID
 */
export function getQuickActionById(id: string) {
    return Object.values(QUICK_ACTIONS_CONFIG).find(
        (action) => action.id === id,
    );
}
