import { z } from "zod";

export const loginSchema = z.object({
    email: z
        .email("Please enter a valid email address")
        .min(5, "Email is Required")
        .max(255, "Email is too long")
        .toLowerCase()
        .trim(),
    password: z
        .string()
        .min(8, "Password is too short")
        .max(100, "Password is too long")
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
            "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character",
        ),
});

export type LoginFormData = z.infer<typeof loginSchema>;
