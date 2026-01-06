"use client";

import { useState, FormEvent } from "react";
import { login, type LoginCredentials } from "@/app/lib/auth";

export default function LoginForm() {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(event.currentTarget);
        const credentials = Object.fromEntries(formData) as LoginCredentials;

        try {
            const response = await login(credentials);

            if (response.ok) {
                // Success! Redirect to a protected page
                alert("Logged in successfully!");
                window.location.href = "/dashboard";
            } else if (response.status === 422) {
                // Laravel validation error
                const data = await response.json();
                setError(data.message || "Invalid credentials.");
            } else {
                setError("An unexpected error occurred.");
            }
        } catch (err) {
            setError(
                "Unable to connect to our services. Please try again later.",
            );
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
            {error && (
                <div
                    style={{
                        color: "red",
                        padding: "10px",
                        background: "#fee2e2",
                        borderRadius: "4px",
                    }}
                >
                    {error}
                </div>
            )}

            <div>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    style={{ width: "100%", padding: "8px", marginTop: "4px" }}
                />
            </div>

            <div>
                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    style={{ width: "100%", padding: "8px", marginTop: "4px" }}
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                style={{
                    padding: "10px",
                    background: loading ? "#ccc" : "#0070f3",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: loading ? "not-allowed" : "pointer",
                }}
            >
                {loading ? "Authenticating..." : "Login"}
            </button>
        </form>
    );
}
