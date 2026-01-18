import { useState, useEffect } from "react";
import { getModules, Module } from "@/lib/auth";

interface UseDashboardReturn {
    modules: Module[];
    loading: boolean;
    error: string | null;
    refresh: () => Promise<void>;
}

export function useDashboard(): UseDashboardReturn {
    const [modules, setModules] = useState<Module[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadModules = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getModules();
            setModules(data);
        } catch {
            setError("Failed to load modules");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadModules();
    }, []);

    return {
        modules,
        loading,
        error,
        refresh: loadModules,
    };
}
