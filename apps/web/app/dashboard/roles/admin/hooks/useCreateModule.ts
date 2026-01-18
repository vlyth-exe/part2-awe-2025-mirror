import { useState } from "react";
import { createModule } from "@/lib/auth";
import type { CreateModuleFormData } from "@/dashboard/lib/validation/createModule";

interface UseCreateModuleReturn {
    error: string | null;
    isSubmitting: boolean;
    success: boolean;
    submit: (data: CreateModuleFormData) => Promise<void>;
    resetState: () => void;
}

export function useCreateModule(): UseCreateModuleReturn {
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const submit = async (data: CreateModuleFormData) => {
        setIsSubmitting(true);
        setError(null);
        setSuccess(false);

        try {
            await createModule(data);
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } catch (err) {
            let message = "Failed to create module";
            if (err instanceof Error) message = err.message;
            setError(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetState = () => {
        setError(null);
        setSuccess(false);
    };

    return {
        error,
        isSubmitting,
        success,
        submit,
        resetState,
    };
}
