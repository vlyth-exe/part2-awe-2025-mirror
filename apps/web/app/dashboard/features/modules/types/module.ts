import type { Module } from "@/lib/auth";

// ============================================================================
// COMPONENT PROPS
// ============================================================================

/**
 * Props for ModuleCard component
 */
export interface ModuleCardProps {
    /** Module data to display */
    module: Module;
    /** Callback when availability toggle is clicked */
    onToggleAvailability: (id: number) => void;
    /** Whether this module is currently being toggled */
    isToggling: boolean;
    /** Callback when delete is clicked */
    onDelete?: (id: number) => void;
    /** Whether this module is currently being deleted */
    isDeleting?: boolean;
    /** Callback when manage teachers is clicked */
    onManageTeachers?: (id: number) => void;
    /** Callback when view students is clicked */
    onViewStudents?: (id: number) => void;
}

/**
 * Props for MobileCreateSheet component
 */
export interface MobileCreateSheetProps {
    /** Whether the sheet is currently open */
    isOpen: boolean;
    /** Callback when sheet should close */
    onClose: () => void;
    /** Callback when module is successfully created */
    onSuccess: () => void;
}

/**
 * Props for DesktopCreateSheet component
 */
export interface DesktopCreateSheetProps {
    /** Whether the sheet is currently open */
    isOpen: boolean;
    /** Callback when sheet open state changes */
    onOpenChange: (open: boolean) => void;
    /** Callback when module is successfully created */
    onSuccess: () => void;
}

// ============================================================================
// HOOK RETURNS
// ============================================================================

/**
 * Return type for useModules hook
 */
export interface UseModulesReturn {
    /** Array of modules */
    modules: Module[];
    /** Loading state */
    loading: boolean;
    /** Error message if any */
    error: string | null;
    /** Function to refetch modules */
    refetch: () => Promise<void>;
}

/**
 * Return type for useModuleCreateSheet hook
 */
export interface UseModuleCreateSheetReturn {
    /** Whether current viewport is mobile size */
    isMobile: boolean;
    /** Starting Y position for touch drag */
    touchStart: number;
    /** Current Y position for touch drag */
    touchCurrent: number;
    /** Whether currently dragging */
    isDragging: boolean;
    /** Height of keyboard if open (0 if closed) */
    keyboardHeight: number;
    /** Ref to the sheet DOM element */
    sheetRef: React.RefObject<HTMLDivElement | null>;
    /** Touch event handler for drag start */
    handleTouchStart: (e: React.TouchEvent) => void;
    /** Touch event handler for drag move */
    handleTouchMove: (e: React.TouchEvent) => void;
    /** Touch event handler for drag end */
    handleTouchEnd: () => boolean;
}
