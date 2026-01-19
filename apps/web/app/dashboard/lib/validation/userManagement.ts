import { z } from "zod";

/**
 * Zod schema for adding a new user via magic link
 * Validates email and optional role selection
 */
export const addUserSchema = z.object({
    email: z
        .string()
        .min(1, "Email is required")
        .email("Invalid email address")
        .trim(),
    userRole: z.enum(["student", "teacher"]).optional(),
});

/**
 * Type definition inferred from addUserSchema
 * Used for type-safe form handling
 */
export type AddUserFormData = z.infer<typeof addUserSchema>;

/**
 * Zod schema for changing a user's role
 * Validates role ID is a valid positive integer
 */
export const changeUserRoleSchema = z.object({
    roleId: z
        .number()
        .int("Role ID must be an integer")
        .positive("Please select a valid role"),
});

/**
 * Type definition inferred from changeUserRoleSchema
 * Used for type-safe form handling
 */
export type ChangeUserRoleFormData = z.infer<typeof changeUserRoleSchema>;
