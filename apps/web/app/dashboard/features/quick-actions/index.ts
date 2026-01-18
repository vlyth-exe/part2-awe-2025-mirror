/**
 * Quick Actions Feature
 * Main export point for the quick-actions feature
 *
 * This feature provides a quick actions card for the admin dashboard
 * with configurable actions that can trigger sheets/modals or perform
 * various admin tasks.
 *
 * @example
 * // Import the QuickActionsCard component
 * import { QuickActionsCard } from '@/dashboard/features/quick-actions';
 *
 * // In a component
 * function MyDashboard() {
 *   return <QuickActionsCard />;
 * }
 *
 * @example
 * // Import the integrated QuickActionsOverview for the overview page
 * import { QuickActionsOverview } from '@/dashboard/features/quick-actions';
 *
 * function OverviewPage() {
 *   return (
 *     <div className="grid gap-4 md:grid-cols-2">
 *       <QuickActionsOverview />
 *       <RecentActivityCard />
 *     </div>
 *   );
 * }
 *
 * @example
 * // Import the hook for custom implementations
 * import { useQuickActions } from '@/dashboard/features/quick-actions';
 *
 * function CustomQuickActions() {
 *   const { actions, openSheet, setOpenSheet } = useQuickActions();
 *   // Custom implementation...
 * }
 */

// Re-export all components for convenience
export * from "./components";

// Re-export all hooks for convenience
export * from "./hooks";

// Re-export all types for convenience
export * from "./types";

// Re-export all constants for convenience
export * from "./constants/quickActionsConfig";
