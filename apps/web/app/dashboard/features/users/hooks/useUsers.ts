"use client";

import { useEffect, useState, useCallback } from "react";
import { getAllUsers, User } from "@/lib/auth";
import type { UseUsersReturn } from "../types/user";

/**
 * Hook for fetching and managing users data
 * Handles loading, error states, and provides refetch functionality
 *
 * @returns User data, loading state, error, and refetch function
 */
export function useUsers(): UseUsersReturn {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getAllUsers();
            setUsers(data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to fetch users",
            );
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch users on component mount
    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    return {
        users,
        loading,
        error,
        refetch: fetchUsers,
    };
}
