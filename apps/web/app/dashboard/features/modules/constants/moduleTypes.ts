"use client";

/**
 * Module status types for filtering
 */
export type ModuleStatusType = "active" | "inactive";

/**
 * Module enrollment level types for filtering
 */
export type ModuleEnrollmentType = "none" | "low" | "medium" | "high";

/**
 * Labels for module status used in filter UI
 */
export const MODULE_STATUS_LABELS: Record<ModuleStatusType, string> = {
    active: "Active",
    inactive: "Inactive",
};

/**
 * Labels for module enrollment levels used in filter UI
 */
export const MODULE_ENROLLMENT_LABELS: Record<ModuleEnrollmentType, string> = {
    none: "No Students",
    low: "1-5 Students",
    medium: "6-10 Students",
    high: "Full",
};

/**
 * Thresholds for determining enrollment level
 */
export const ENROLLMENT_THRESHOLDS = {
    low: 5,
    medium: 10,
} as const;

/**
 * Placeholder text for search input
 */
export const MODULE_SEARCH_PLACEHOLDER = "Search by module name or ID...";
