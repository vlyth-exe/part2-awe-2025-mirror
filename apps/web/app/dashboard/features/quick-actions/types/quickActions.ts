/**
 * Quick Actions Types
 * Defines the structure and interfaces for quick action items
 */

import { LucideIcon } from "lucide-react";

/**
 * Represents a single quick action item
 */
export interface QuickAction {
    /** Unique identifier for the action */
    id: string;
    /** Display label for the action */
    label: string;
    /** Optional description text */
    description?: string;
    /** Icon component to display */
    icon: LucideIcon;
    /** Optional color variant for the action button */
    variant?: "default" | "primary" | "success" | "warning" | "destructive";
    /** Whether the action is currently disabled */
    disabled?: boolean;
    /** Optional badge count or label */
    badge?: string | number;
    /** Click handler for the action */
    onClick: () => void;
}

/**
 * Configuration options for the QuickActionsCard component
 */
export interface QuickActionsCardProps {
    /** Optional custom title for the card */
    title?: string;
    /** Optional custom description for the card */
    description?: string;
    /** Optional array of quick actions to display (defaults to predefined actions) */
    actions?: QuickAction[];
    /** Number of columns to display actions in */
    columns?: 1 | 2 | 3;
    /** Whether to show action descriptions */
    showDescriptions?: boolean;
}
