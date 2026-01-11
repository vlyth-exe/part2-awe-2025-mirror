"use client";

import { useAuth } from "@/hooks/useAuth";

export default function Dashboard() {
    const { user, loading, error } = useAuth();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error loading user.</div>;
    }

    if (!user) {
        return <div>You are not authorized to view this page.</div>;
    }

    return (
        <div>
            <h1>
                Hi {user.name} ({user.role})!
            </h1>
            <p>Welcome to your dashboard!</p>
        </div>
    );
}
