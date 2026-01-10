"use client";

import { useState, useEffect, useEffectEvent } from "react";
import { checkAuth, User } from "@/lib/auth";

export interface UseAuthReturn {
    user: User | null;
    loading: boolean;
    error: string | null;
    isAuthenticated: boolean;
}

export function useAuth(): UseAuthReturn {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchAuth = useEffectEvent(async () => {
        try {
            const authState = await checkAuth();
            if (!authState.isAuthenticated && !authState.user) {
                throw new Error("You must be logged in to access this page.");
            }
            setUser(authState.user);
            setError(null);
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError("User data could not be fetched.");
            }
        }
        setLoading(false);
    });

    useEffect(() => {
        fetchAuth();
    }, []);

    return {
        user,
        loading,
        error,
        isAuthenticated: !!user,
    };
}
