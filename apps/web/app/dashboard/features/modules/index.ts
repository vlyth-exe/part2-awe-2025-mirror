/**
 * Modules Feature
 * Main export point for modules feature
 *
 * This feature provides:
 * - Module management page with responsive design
 * - Create module forms (mobile bottom sheet & desktop side sheet)
 * - Module cards with toggle availability
 * - Keyboard-aware mobile bottom sheet
 * - Touch gesture support for drag-to-dismiss
 *
 * @example
 * import ModulesPage from '@/dashboard/features/modules';
 *
 * // In a component
 * function MyDashboard() {
 *   return <ModulesPage />;
 * }
 */

// Main export
import ModulesPage from "./components/ModulesPage";
export { ModulesPage as default };

// Re-export all components for convenience
export * from "./components";

// Re-export all hooks for convenience
export * from "./hooks";

// Re-export all types for convenience
export * from "./types";

// Re-export all constants for convenience
export * from "./constants";
