"use client";

import { useMemo, useState } from "react";
import type { User } from "@/lib/auth";
import type { UserRoleType, UserStatusType } from "../constants/userTypes";

/**
 * Hook for managing user filters and search functionality
 * Provides filtering logic based on search query, role, and account status
 */
export function useUserFilters(users: User[]) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedRoles, setSelectedRoles] = useState<UserRoleType[]>([]);
    const [selectedStatuses, setSelectedStatuses] = useState<UserStatusType[]>(
        [],
    );

    /**
     * Helper function to determine user account status
     * Active users have a role assigned
     */
    const getUserStatus = (user: User): UserStatusType => {
        return user.role ? "active" : "inactive";
    };

    /**
     * Helper function to get user role for filtering
     */
    const getUserRole = (user: User): UserRoleType => {
        return (user.role || "none") as UserRoleType;
    };

    /**
     * Filter users based on current search and filter selections
     */
    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            // Search filter: match user name, email, or ID
            if (searchQuery.trim()) {
                const searchLower = searchQuery.toLowerCase();
                const matchesSearch =
                    user.name?.toLowerCase().includes(searchLower) ||
                    user.email?.toLowerCase().includes(searchLower) ||
                    user.id.toString().includes(searchLower);

                if (!matchesSearch) return false;
            }

            // Role filter
            if (selectedRoles.length > 0) {
                const userRole = getUserRole(user);
                if (!selectedRoles.includes(userRole)) {
                    return false;
                }
            }

            // Status filter
            if (selectedStatuses.length > 0) {
                const userStatus = getUserStatus(user);
                if (!selectedStatuses.includes(userStatus)) {
                    return false;
                }
            }

            return true;
        });
    }, [users, searchQuery, selectedRoles, selectedStatuses]);

    /**
     * Toggle a role filter
     */
    const handleToggleRole = (role: UserRoleType) => {
        setSelectedRoles((prev) =>
            prev.includes(role)
                ? prev.filter((r) => r !== role)
                : [...prev, role],
        );
    };

    /**
     * Toggle a status filter
     */
    const handleToggleStatus = (status: UserStatusType) => {
        setSelectedStatuses((prev) =>
            prev.includes(status)
                ? prev.filter((s) => s !== status)
                : [...prev, status],
        );
    };

    /**
     * Clear all filters
     */
    const clearFilters = () => {
        setSearchQuery("");
        setSelectedRoles([]);
        setSelectedStatuses([]);
    };

    /**
     * Check if any filters are active
     */
    const hasActiveFilters = useMemo(() => {
        return (
            searchQuery.trim() !== "" ||
            selectedRoles.length > 0 ||
            selectedStatuses.length > 0
        );
    }, [searchQuery, selectedRoles, selectedStatuses]);

    return {
        // State
        searchQuery,
        setSearchQuery,
        selectedRoles,
        selectedStatuses,

        // Computed
        filteredUsers,
        hasActiveFilters,

        // Actions
        handleToggleRole,
        handleToggleStatus,
        clearFilters,
    };
}
