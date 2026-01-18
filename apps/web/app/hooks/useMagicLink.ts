import { useState } from "react";
import { generateMagicLink } from "@/lib/auth";

export const useMagicLink = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [generatedLink, setGeneratedLink] = useState<string | null>(null);

    const generate = async (email: string, userRoleId?: number) => {
        setLoading(true);
        setError(null);
        setSuccessMessage(null);
        setGeneratedLink(null);

        try {
            const result = await generateMagicLink(email, userRoleId);
            setGeneratedLink(result.magic_link);
            setSuccessMessage(result.message);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to generate magic link",
            );
        } finally {
            setLoading(false);
        }
    };

    const reset = () => {
        setError(null);
        setSuccessMessage(null);
        setGeneratedLink(null);
    };

    return {
        generate,
        loading,
        error,
        successMessage,
        generatedLink,
        reset,
    };
};
