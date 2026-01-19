"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    addUserSchema,
    type AddUserFormData,
} from "../../../lib/validation/userManagement";

import { useMagicLink } from "@/hooks/useMagicLink";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { USER_ROLE_LABELS, type UserRoleType } from "../constants/userRoles";

interface AddUserFormProps {
    /** Callback to refresh the users list after adding a user */
    onSuccess?: () => void;
    /** Callback when link is generated */
    onGeneratedLink?: (link: string) => void;
    /** Additional className for styling */
    className?: string;
    /** Form submission handler */
    onSubmit?: (data: AddUserFormData) => void;
    /** Callback when form is cancelled */
    onCancel?: () => void;
}

/**
 * AddUserForm Component
 *
 * A form component for adding new users via magic link generation.
 * Uses react-hook-form and Zod for validation.
 */
export default function AddUserForm({
    className,
    onSuccess,
    onGeneratedLink,
    onSubmit,
    onCancel,
}: AddUserFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        control,
        setValue,
        reset,
    } = useForm<AddUserFormData>({
        resolver: zodResolver(addUserSchema),
        defaultValues: {
            email: "",
            userRole: undefined,
        },
    });

    const {
        generate,
        loading,
        error,
        successMessage,
        generatedLink,
        reset: resetMagicLink,
    } = useMagicLink();

    const selectedRole = useWatch({ control, name: "userRole" });
    const email = useWatch({ control, name: "email" });

    const handleFormSubmit = async (data: AddUserFormData) => {
        // If custom onSubmit is provided, use it
        if (onSubmit) {
            onSubmit(data);
            return;
        }

        // Map role string to role ID
        // These IDs come from the database (UserRoleSeeder): admin=1, teacher=2, student=3, old_student=4
        const roleMapping: Record<UserRoleType, number> = {
            student: 3,
            teacher: 2,
            admin: 1,
            old_student: 4,
            none: 0,
        };

        const userRoleId = data.userRole
            ? roleMapping[data.userRole]
            : undefined;

        await generate(data.email, userRoleId);

        // Refresh the users list after successful link generation
        if (generatedLink || successMessage) {
            onSuccess?.();
            onGeneratedLink?.(generatedLink || "");
        }
    };

    const handleRoleSelect = (role: UserRoleType) => {
        if (selectedRole === role) {
            // Deselect if clicking the same role
            setValue("userRole", undefined);
        } else if (role === "student" || role === "teacher") {
            setValue("userRole", role);
        }
    };

    // Reset form and magic link state
    const handleReset = () => {
        reset();
        resetMagicLink();
        onCancel?.();
    };

    return (
        <div className={cn("flex flex-col gap-4", className)}>
            {/* Success Alert */}
            {successMessage && !generatedLink && (
                <Alert className="border-green-500/50 bg-green-500/10 animate-in fade-in-50 slide-in-from-top-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                        {successMessage}
                    </AlertDescription>
                </Alert>
            )}

            {/* Error Alert */}
            {error && (
                <Alert className="border-red-500/50 bg-red-500/10 animate-in fade-in-50 slide-in-from-top-2">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <AlertDescription className="text-red-800">
                        {error}
                    </AlertDescription>
                </Alert>
            )}

            {/* Generated Link Display */}
            {generatedLink && (
                <Alert className="border-blue-500/50 bg-blue-500/10 animate-in fade-in-50 slide-in-from-top-2">
                    <CheckCircle className="h-4 w-4 text-blue-600 shrink-0" />
                    <AlertDescription className="space-y-4">
                        <div>
                            <p className="text-blue-800 font-medium">
                                Magic link generated successfully!
                            </p>
                            <p className="text-xs text-blue-700 mt-1">
                                Send this link to the user so they can set their
                                password and complete registration.
                            </p>
                        </div>
                        <div className="space-y-2">
                            <div className="bg-white dark:bg-gray-800 border border-blue-200 dark:border-blue-800 rounded-md p-3 overflow-hidden">
                                <code className="text-xs text-blue-800 dark:text-blue-200 break-all font-mono block">
                                    {generatedLink}
                                </code>
                            </div>
                            <a
                                href={`mailto:${email}?subject=Complete%20Your%20Account%20Setup&body=Hi%2C%0A%0APlease%20use%20the%20magic%20link%20below%20to%20set%20your%20password%20and%20complete%20your%20account%20setup%3A%0A%0A${encodeURIComponent(generatedLink)}%0A%0AThis%20link%20will%20expire%20in%2024%20hours.%0A%0AThanks!`}
                                className="inline-flex items-center gap-2 text-sm text-blue-700 hover:text-blue-800 hover:underline font-medium"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                                Email link to {email}
                            </a>
                        </div>
                    </AlertDescription>
                </Alert>
            )}

            {/* Form */}
            {!generatedLink && (
                <form
                    onSubmit={handleSubmit(handleFormSubmit)}
                    noValidate
                    className="space-y-6"
                >
                    {/* Email Input */}
                    <div className="space-y-2">
                        <Label
                            htmlFor="email"
                            className="text-sm font-medium text-foreground"
                        >
                            Email Address{" "}
                            <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            {...register("email", { required: true })}
                            id="email"
                            type="email"
                            placeholder="user@example.com"
                            disabled={loading || isSubmitting}
                            autoComplete="off"
                            aria-invalid={errors.email ? "true" : "false"}
                            aria-describedby={
                                errors.email ? "email-error" : undefined
                            }
                            className={cn(
                                "h-11 text-base transition-all duration-200 focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-muted-foreground/60",
                                errors.email
                                    ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                                    : "border-input",
                            )}
                        />
                        {errors.email && (
                            <p
                                id="email-error"
                                className="text-sm text-red-500 flex items-center gap-1 animate-in fade-in-50 slide-in-from-left-1 mt-1"
                                role="alert"
                            >
                                <AlertCircle className="h-3.5 w-3.5" />
                                {errors.email.message}
                            </p>
                        )}
                        <p className="text-xs text-muted-foreground">
                            This will be used to send the magic link
                        </p>
                    </div>

                    {/* Role Selection */}
                    <div className="space-y-2">
                        <Label
                            htmlFor="userRole"
                            className="text-sm font-medium text-foreground"
                        >
                            User Role (Optional)
                        </Label>
                        <div className="grid grid-cols-2 gap-3">
                            {Object.entries(USER_ROLE_LABELS)
                                .filter(
                                    ([role]) =>
                                        role === "student" ||
                                        role === "teacher",
                                )
                                .map(([role, label]) => (
                                    <Button
                                        key={role}
                                        type="button"
                                        variant={
                                            selectedRole === role
                                                ? "default"
                                                : "outline"
                                        }
                                        size="sm"
                                        onClick={() =>
                                            handleRoleSelect(
                                                role as UserRoleType,
                                            )
                                        }
                                        disabled={loading || isSubmitting}
                                        className="w-full justify-start"
                                    >
                                        {label}
                                    </Button>
                                ))}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Default: Student
                        </p>
                    </div>

                    {/* Selected Role Display */}
                    {selectedRole && (
                        <Alert className="border-slate-200 bg-slate-50 dark:bg-slate-900/20 dark:border-slate-800">
                            <AlertDescription className="text-slate-700 dark:text-slate-300">
                                Role:{" "}
                                {USER_ROLE_LABELS[selectedRole as UserRoleType]}
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                        <Button
                            type="submit"
                            disabled={loading || isSubmitting}
                            className="flex-1 h-11 text-base font-medium shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-md"
                        >
                            {loading || isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Generating...
                                </>
                            ) : (
                                "Generate Link"
                            )}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleReset}
                            disabled={loading || isSubmitting}
                            className="h-11 px-6 text-base font-medium transition-all duration-200 hover:bg-muted hover:translate-y-px active:translate-y-0"
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            )}

            {/* Done button after link generation */}
            {generatedLink && (
                <Button
                    onClick={handleReset}
                    className="w-full h-11 text-base font-medium shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-md"
                >
                    Done
                </Button>
            )}
        </div>
    );
}
