import { useState } from "react";
import { FormEvent } from "react";
import { login, type LoginCredentials } from "@/lib/auth";

interface UseLoginFormReturn {
    loading: boolean;
    error: string | null;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export const useLoginForm = (): UseLoginFormReturn => {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(event.currentTarget);
        const credentials = Object.fromEntries(formData) as LoginCredentials;

        // TODO: Client-side validation

        try {
            const response = await login(credentials);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            // Redirect to dashboard on successful login
            window.location.href = "/dashboard";
        } catch (error) {
            let message = "Something went wrong";
            if (error instanceof Error) message = error.message;
            setError(message);
        }

        setLoading(false);
    };

    return {
        loading,
        error,
        handleSubmit,
    };
};
