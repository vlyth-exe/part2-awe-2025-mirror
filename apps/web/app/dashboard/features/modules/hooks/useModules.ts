"use client";

import { useEffect, useState, useCallback } from "react";
import { getModules, Module } from "@/lib/auth";
import type { UseModulesReturn } from "../types/module";

/**
 * Hook for fetching and managing modules data
 * Handles loading, error states, and provides refetch functionality
 *
 * @returns Module data, loading state, error, and refetch function
 */
export function useModules(): UseModulesReturn {
    const [modules, setModules] = useState<Module[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchModules = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getModules();
            setModules(data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to fetch modules",
            );
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch modules on component mount
    useEffect(() => {
        fetchModules();
    }, [fetchModules]);

    return {
        modules,
        loading,
        error,
        refetch: fetchModules,
    };
}
