"use client";

import { useState, useCallback } from "react";
import type { QuickAction } from "../types/quickActions";
import { QUICK_ACTIONS_CONFIG } from "../constants/quickActionsConfig";

interface QuickActionsIntegrationState {
    /** ID of the currently open sheet/dialog */
    openSheet: string | null;
    /** Loading state for actions */
    loading: boolean;
    /** Error message if an action fails */
    error: string | null;
}

interface QuickActionsIntegrationHandlers {
    /** Handle opening the add user sheet */
    openAddUserSheet: () => void;
    /** Handle opening the create module sheet */
    openCreateModuleSheet: () => void;
    /** Handle navigation to a page */
    navigateToPage: (path: string) => void;
    /** Handle closing the current sheet */
    closeSheet: () => void;
    /** Handle action completion */
    handleActionComplete: (actionId: string) => void;
    /** Clear any errors */
    clearError: () => void;
}

interface UseQuickActionsIntegrationReturn {
    /** Integrated quick actions with bound handlers */
    integratedActions: QuickAction[];
    /** Current state */
    openSheet: string | null;
    loading: boolean;
    error: string | null;
    /** Handlers */
    handlers: QuickActionsIntegrationHandlers;
}

/**
 * Custom hook to integrate quick actions with existing dashboard features
 * Manages the connection between quick action buttons and their corresponding
 * sheets, dialogs, or page navigations.
 *
 * @param onNavigate - Optional callback for page navigation
 * @param onAddUser - Optional callback when add user action completes
 * @param onCreateModule - Optional callback when create module action completes
 * @returns Object containing integrated actions, state, and handlers
 *
 * @example
 * const { integratedActions, openSheet, handlers } = useQuickActionsIntegration({
 *   onNavigate: (path) => router.push(path),
 *   onAddUser: () => refreshUsers(),
 *   onCreateModule: () => refreshModules(),
 * });
 *
 * // Render integrated actions
 * {integratedActions.map(action => (
 *   <Button key={action.id} onClick={action.onClick}>
 *     {action.label}
 *   </Button>
 * ))}
 *
 * // Render sheets based on openSheet state
 * <AddUserSheet isOpen={openSheet === 'add-user'} onClose={handlers.closeSheet} />
 * <CreateModuleForm isOpen={openSheet === 'create-module'} onClose={handlers.closeSheet} />
 */
export function useQuickActionsIntegration({
    onNavigate,
    onAddUser,
    onCreateModule,
}: {
    /** Callback for navigation actions */
    onNavigate?: (path: string) => void;
    /** Callback when add user action completes */
    onAddUser?: () => void;
    /** Callback when create module action completes */
    onCreateModule?: () => void;
} = {}): UseQuickActionsIntegrationReturn {
    const [state, setState] = useState<QuickActionsIntegrationState>({
        openSheet: null,
        loading: false,
        error: null,
    });

    const updateState = useCallback(
        (updates: Partial<QuickActionsIntegrationState>) => {
            setState((prev) => ({ ...prev, ...updates }));
        },
        [],
    );

    /**
     * Navigation handler - handles all page navigation actions
     */
    const navigateToPage = useCallback(
        (path: string) => {
            console.log("🔀 Quick Actions - Navigate to:", path);
            updateState({ loading: true, error: null });
            try {
                if (onNavigate) {
                    console.log("✓ Calling onNavigate callback");
                    onNavigate(path);
                } else {
                    console.log("⚠️ No onNavigate callback provided");
                    alert(
                        `Navigation to ${path} is not available in this context`,
                    );
                }
                updateState({ loading: false });
            } catch (err) {
                console.error("❌ Navigation failed:", err);
                updateState({
                    loading: false,
                    error:
                        err instanceof Error
                            ? err.message
                            : "Failed to navigate",
                });
            }
        },
        [onNavigate, updateState],
    );

    /**
     * Open the add user sheet
     */
    const openAddUserSheet = useCallback(() => {
        console.log("📂 Opening Add User Sheet");
        updateState({ openSheet: "add-user", error: null });
    }, [updateState]);

    /**
     * Open the create module sheet
     */
    const openCreateModuleSheet = useCallback(() => {
        console.log("📂 Opening Create Module Sheet");
        updateState({ openSheet: "create-module", error: null });
    }, [updateState]);

    /**
     * Close the currently open sheet
     */
    const closeSheet = useCallback(() => {
        console.log("✕ Closing sheet");
        updateState({ openSheet: null, error: null });
    }, [updateState]);

    /**
     * Handle action completion
     * Called when an action finishes successfully
     */
    const handleActionComplete = useCallback(
        (actionId: string) => {
            console.log("✓ Action completed:", actionId);
            updateState({ openSheet: null, loading: false, error: null });

            // Trigger appropriate callbacks
            if (actionId === "add-user" && onAddUser) {
                console.log("✓ Calling onAddUser callback");
                onAddUser();
            } else if (actionId === "create-module" && onCreateModule) {
                console.log("✓ Calling onCreateModule callback");
                onCreateModule();
            }
        },
        [onAddUser, onCreateModule, updateState],
    );

    /**
     * Clear any error state
     */
    const clearError = useCallback(() => {
        updateState({ error: null });
    }, [updateState]);

    /**
     * Build integrated actions with appropriate click handlers
     */
    const integratedActions: QuickAction[] = [
        {
            ...QUICK_ACTIONS_CONFIG.CREATE_MODULE,
            onClick: () => {
                console.log("🖱️ Clicked: Create Module");
                openCreateModuleSheet();
            },
            disabled: state.loading,
        },
        {
            ...QUICK_ACTIONS_CONFIG.ADD_USER,
            onClick: () => {
                console.log("🖱️ Clicked: Add User");
                openAddUserSheet();
            },
            disabled: state.loading,
        },
        {
            ...QUICK_ACTIONS_CONFIG.VIEW_STATISTICS,
            onClick: () => {
                console.log("🖱️ Clicked: View Statistics");
                navigateToPage("/dashboard/stats");
            },
            disabled: state.loading,
        },
        {
            ...QUICK_ACTIONS_CONFIG.MANAGE_USERS,
            onClick: () => {
                console.log("🖱️ Clicked: Manage Users");
                navigateToPage("/dashboard/users");
            },
            disabled: state.loading,
        },
        {
            ...QUICK_ACTIONS_CONFIG.MANAGE_MODULES,
            onClick: () => {
                console.log("🖱️ Clicked: Manage Modules");
                navigateToPage("/dashboard/modules");
            },
            disabled: state.loading,
        },
    ];

    return {
        integratedActions,
        openSheet: state.openSheet,
        loading: state.loading,
        error: state.error,
        handlers: {
            openAddUserSheet,
            openCreateModuleSheet,
            navigateToPage,
            closeSheet,
            handleActionComplete,
            clearError,
        },
    };
}

/**
 * Type for integrated quick action IDs
 * Extends the base quick action IDs with navigation-specific identifiers
 */
export type IntegratedQuickActionId =
    | keyof typeof QUICK_ACTIONS_CONFIG
    | "navigate-statistics"
    | "navigate-users"
    | "navigate-modules"
    | "navigate-settings";

/**
 * Helper function to check if a quick action should open a sheet
 * Returns true for actions that trigger sheets/modals
 */
export function isSheetAction(actionId: string): boolean {
    const sheetActions = ["add-user", "create-module"];
    return sheetActions.includes(actionId);
}

/**
 * Helper function to check if a quick action should navigate to a page
 * Returns true for actions that trigger navigation
 */
export function isNavigationAction(actionId: string): boolean {
    const navigationActions = [
        "view-statistics",
        "manage-users",
        "manage-modules",
        "settings",
    ];
    return navigationActions.includes(actionId);
}

/**
 * Helper function to get the navigation path for a quick action
 * Returns the path to navigate to, or null if not a navigation action
 */
export function getNavigationPathForAction(actionId: string): string | null {
    const pathMap: Record<string, string> = {
        "view-statistics": "/dashboard/stats",
        "manage-users": "/dashboard/users",
        "manage-modules": "/dashboard/modules",
        settings: "/dashboard/settings",
    };
    return pathMap[actionId] ?? null;
}
