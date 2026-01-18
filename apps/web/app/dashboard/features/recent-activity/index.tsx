"use client";

/**
 * Recent Activity Feature
 * Main export point for the recent-activity feature
 *
 * This feature provides a comprehensive activity feed with:
 * - Search functionality
 * - Desktop dropdown filters
 * - Mobile bottom sheet filters
 * - Virtualized scrolling for performance
 * - Responsive design
 * - Loading, error, and empty states
 *
 * @example
 * import RecentActivity from '@/dashboard/features/recent-activity';
 *
 * // In a component
 * function MyDashboard() {
 *   return <RecentActivity />;
 * }
 */

export { ActivityCard } from "./components/ActivityCard";
export { ActivityCard as default } from "./components/ActivityCard";

// Re-export all components for convenience
export * from "./components";

// Re-export all hooks for convenience
export * from "./hooks";

// Re-export all types for convenience
export * from "./types";

// Re-export all constants for convenience
export * from "./constants";
