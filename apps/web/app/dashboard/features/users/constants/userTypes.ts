"use client";

/**
 * User role types for filtering
 */
export type UserRoleType =
    | "student"
    | "teacher"
    | "admin"
    | "old_student"
    | "none";

/**
 * User account status types for filtering
 */
export type UserStatusType = "active" | "inactive";

/**
 * Labels for user roles used in filter UI
 */
export const USER_ROLE_LABELS: Record<UserRoleType, string> = {
    student: "Student",
    teacher: "Teacher",
    admin: "Admin",
    old_student: "Old Student",
    none: "No Role",
};

/**
 * Labels for user status used in filter UI
 */
export const USER_STATUS_LABELS: Record<UserStatusType, string> = {
    active: "Active",
    inactive: "Inactive",
};

/**
 * Placeholder text for search input
 */
export const USER_SEARCH_PLACEHOLDER = "Search by name, email, or ID...";
