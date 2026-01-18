import type { User } from "@/lib/auth";
import type { UserRoleType, UserStatusType } from "../constants/userTypes";

// ============================================================================
// COMPONENT PROPS
// ============================================================================

/**
 * Props for UserCard component
 */
export interface UserCardProps {
    /** User data to display */
    user: User;
    /** Callback when user actions are performed */
    onUserAction?: (userId: number, action: string) => void;
}

/**
 * Props for UserFilters component
 */
export interface UserFiltersProps {
    selectedRoles: UserRoleType[];
    selectedStatuses: UserStatusType[];
    onToggleRole: (role: UserRoleType) => void;
    onToggleStatus: (status: UserStatusType) => void;
    onClear: () => void;
    hasActiveFilters: boolean;
}

/**
 * Props for UserSearch component
 */
export interface UserSearchProps {
    value: string;
    onChange: (value: string) => void;
    onClear: () => void;
    placeholder?: string;
}

/**
 * Props for UserMobileFilterSheet component
 */
export interface UserMobileFilterSheetProps {
    isOpen: boolean;
    onClose: () => void;
    selectedRoles: UserRoleType[];
    selectedStatuses: UserStatusType[];
    onToggleRole: (role: UserRoleType) => void;
    onToggleStatus: (status: UserStatusType) => void;
    onClear: () => void;
}

// ============================================================================
// HOOK RETURNS
// ============================================================================

/**
 * Return type for useUsers hook
 */
export interface UseUsersReturn {
    /** Array of users */
    users: User[];
    /** Loading state */
    loading: boolean;
    /** Error message if any */
    error: string | null;
    /** Function to refetch users */
    refetch: () => Promise<void>;
}

/**
 * Return type for useUserFilters hook
 */
export interface UseUserFiltersReturn {
    /** Search query string */
    searchQuery: string;
    /** Function to set search query */
    setSearchQuery: (query: string) => void;
    /** Currently selected roles for filtering */
    selectedRoles: UserRoleType[];
    /** Currently selected statuses for filtering */
    selectedStatuses: UserStatusType[];
    /** Filtered array of users */
    filteredUsers: User[];
    /** Whether any filters are currently active */
    hasActiveFilters: boolean;
    /** Function to toggle a role filter */
    handleToggleRole: (role: UserRoleType) => void;
    /** Function to toggle a status filter */
    handleToggleStatus: (status: UserStatusType) => void;
    /** Function to clear all filters */
    clearFilters: () => void;
}
