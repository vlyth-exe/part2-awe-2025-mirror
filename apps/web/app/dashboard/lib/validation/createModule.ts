import { z } from "zod";

/**
 * Zod schema for creating a new module
 * Validates module name and active status
 */
export const createModuleSchema = z.object({
    module: z
        .string()
        .min(1, "Module name is required")
        .max(255, "Module name must be less than 255 characters")
        .trim(),
    active: z.boolean(),
});

/**
 * Type definition inferred from createModuleSchema
 * Used for type-safe form handling
 */
export type CreateModuleFormData = z.infer<typeof createModuleSchema>;
