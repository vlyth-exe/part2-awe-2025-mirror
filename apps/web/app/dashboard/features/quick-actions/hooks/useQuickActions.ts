import { useState, useCallback } from "react";
import type { QuickAction } from "../types/quickActions";
import { DEFAULT_QUICK_ACTIONS } from "../constants/quickActionsConfig";

interface UseQuickActionsReturn {
    /** Array of quick actions with bound handlers */
    actions: QuickAction[];
    /** Currently open sheet ID */
    openSheet: string | null;
    /** Set the open sheet */
    setOpenSheet: (sheetId: string | null) => void;
    /** Refresh quick actions data */
    refresh: () => void;
    /** Loading state */
    loading: boolean;
}

/**
 * Custom hook for managing quick actions in the admin dashboard
 * Provides state management for sheets/modals and action handlers
 *
 * @param customActions - Optional custom actions to override defaults
 * @returns Object containing actions, state, and handlers
 *
 * @example
 * const { actions, openSheet, setOpenSheet } = useQuickActions();
 *
 * // Render actions
 * {actions.map(action => (
 *   <Button key={action.id} onClick={action.onClick}>
 *     <action.icon />
 *     {action.label}
 *   </Button>
 * ))}
 *
 * // Render sheets based on openSheet state
 * <AddUserSheet isOpen={openSheet === 'add-user'} onClose={() => setOpenSheet(null)} />
 */
export function useQuickActions(
    customActions?: QuickAction[],
): UseQuickActionsReturn {
    const [openSheet, setOpenSheet] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    /**
     * Handle quick action click
     * Opens the appropriate sheet or performs the action
     */
    const handleActionClick = useCallback((actionId: string) => {
        setOpenSheet(actionId);
    }, []);

    /**
     * Refresh quick actions data
     * Can be used to update badges or refresh data
     */
    const refresh = useCallback(() => {
        setLoading(true);
        // Simulate refresh - in a real app, this would fetch fresh data
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }, []);

    /**
     * Build the actions array with bound click handlers
     */
    const actions: QuickAction[] = (customActions || DEFAULT_QUICK_ACTIONS).map(
        (actionConfig) => ({
            ...actionConfig,
            onClick: () => handleActionClick(actionConfig.id),
            disabled: loading,
        }),
    );

    return {
        actions,
        openSheet,
        setOpenSheet,
        refresh,
        loading,
    };
}
