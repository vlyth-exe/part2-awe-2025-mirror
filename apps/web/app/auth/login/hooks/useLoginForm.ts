import { useState } from "react";
import { useRouter } from "next/navigation";
import { login, type LoginCredentials } from "@/lib/auth";
import type { LoginFormData } from "../lib/Validation";

interface UseLoginFormReturn {
    error: string | null;
    onSubmit: (data: LoginFormData) => void;
}

export const useLoginForm = (): UseLoginFormReturn => {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);

    const onSubmit = async (data: LoginFormData) => {
        setError(null);

        try {
            const credentials: LoginCredentials = {
                email: data.email,
                password: data.password,
            };

            const response = await login(credentials);
            const responseData = await response.json();

            if (!response.ok) {
                throw new Error(responseData.message || "Login failed");
            }

            // Redirect to dashboard on successful login
            router.push("/dashboard");
        } catch (error) {
            let message = "Something went wrong";
            if (error instanceof Error) message = error.message;
            setError(message);
        }
    };

    return {
        error,
        onSubmit,
    };
};
