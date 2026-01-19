"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    changeUserRoleSchema,
    type ChangeUserRoleFormData,
} from "../../../lib/validation/userManagement";

import { changeUserRole } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
    CheckCircle,
    AlertCircle,
    Loader2,
    Shield,
    GraduationCap,
    User,
    UserRoundCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { USER_ROLE_LABELS } from "../../users/constants/userTypes";
import type { UserRoleType } from "../../users/constants/userTypes";
import type { User as UserType } from "@/lib/auth";

interface ChangeUserRoleFormProps {
    /** The user whose role is being changed */
    user: UserType;
    /** Callback to refresh the users list after role change */
    onSuccess: () => void;
    /** Callback when form is cancelled */
    onCancel: () => void;
    /** Additional className for styling */
    className?: string;
}

/**
 * ChangeUserRoleForm Component
 *
 * A form component for changing a user's role.
 * Uses react-hook-form and Zod for validation.
 */
export default function ChangeUserRoleForm({
    className,
    user,
    onSuccess,
    onCancel,
}: ChangeUserRoleFormProps) {
    const {
        handleSubmit,
        setError,
        clearErrors,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ChangeUserRoleFormData>({
        resolver: zodResolver(changeUserRoleSchema),
        defaultValues: {
            roleId: user.role_id || 0,
        },
    });

    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [changingRoleId, setChangingRoleId] = useState<number | null>(null);
    const [selectedRoleType, setSelectedRoleType] = useState<UserRoleType>(
        (user.role || "none") as UserRoleType,
    );

    const getRoleIcon = (role: UserRoleType) => {
        switch (role) {
            case "admin":
                return <Shield className="h-4 w-4" />;
            case "teacher":
                return <GraduationCap className="h-4 w-4" />;
            case "student":
                return <User className="h-4 w-4" />;
            case "old_student":
                return <UserRoundCheck className="h-4 w-4" />;
            default:
                return <User className="h-4 w-4 text-muted-foreground" />;
        }
    };

    // Available roles for admins to assign
    const availableRoles = [
        { id: 3, type: "student" as UserRoleType, label: "Student" },
        { id: 2, type: "teacher" as UserRoleType, label: "Teacher" },
        { id: 4, type: "old_student" as UserRoleType, label: "Old Student" },
    ];

    const handleFormSubmit = async (data: ChangeUserRoleFormData) => {
        setChangingRoleId(data.roleId);
        const selectedRole = availableRoles.find((r) => r.id === data.roleId);
        const previousRoleType = selectedRoleType;

        if (selectedRole) {
            setSelectedRoleType(selectedRole.type);
        }

        clearErrors();
        setSuccessMessage(null);

        try {
            await changeUserRole(user.id, data.roleId);
            setSuccessMessage("User role changed successfully!");

            setTimeout(() => {
                setSuccessMessage(null);
                onSuccess();
            }, 1500);
        } catch (err) {
            console.error("[ChangeUserRoleForm] Role change failed:", err);

            // Rollback on error
            setSelectedRoleType(previousRoleType);

            let errorMessage = "Failed to change user role";
            if (err instanceof Error) {
                errorMessage = err.message;

                // Add more context for common errors
                if (
                    errorMessage.includes("403") ||
                    errorMessage.includes("Forbidden")
                ) {
                    errorMessage =
                        "You are not authorized to change this user's role. Only admins can change roles, and you cannot change your own role.";
                } else if (
                    errorMessage.includes("401") ||
                    errorMessage.includes("Unauthorized")
                ) {
                    errorMessage =
                        "You must be logged in to perform this action.";
                } else if (errorMessage.includes("422")) {
                    errorMessage = "Invalid role selected. Please try again.";
                } else if (errorMessage.includes("500")) {
                    errorMessage =
                        "A server error occurred. Please try again later.";
                }
            }

            setError("roleId", {
                type: "manual",
                message: errorMessage,
            });
        } finally {
            setChangingRoleId(null);
        }
    };

    const handleCancel = () => {
        reset();
        setSuccessMessage(null);
        setChangingRoleId(null);
        setSelectedRoleType((user.role || "none") as UserRoleType);
        onCancel();
    };

    const handleRoleSelect = (roleId: number, roleType: UserRoleType) => {
        reset({ roleId });
        setSelectedRoleType(roleType);
    };

    return (
        <div className={cn("flex flex-col gap-4", className)}>
            {/* Success Alert */}
            {successMessage && (
                <Alert className="border-green-500/50 bg-green-500/10 animate-in fade-in-50 slide-in-from-top-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                        {successMessage}
                    </AlertDescription>
                </Alert>
            )}

            {/* Error Alert */}
            {errors.roleId && (
                <Alert className="border-red-500/50 bg-red-500/10 animate-in fade-in-50 slide-in-from-top-2">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <AlertDescription className="text-red-800">
                        {errors.roleId.message}
                    </AlertDescription>
                </Alert>
            )}

            <form
                onSubmit={handleSubmit(handleFormSubmit)}
                noValidate
                className="space-y-6"
            >
                {/* Current Role Display */}
                <div className="space-y-2">
                    <Label className="text-sm font-medium text-foreground">
                        Current Role
                    </Label>
                    <div className="flex items-center gap-2 p-3 rounded-md bg-slate-50 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-800">
                        {getRoleIcon(selectedRoleType)}
                        <span className="font-medium text-sm">
                            {USER_ROLE_LABELS[selectedRoleType]}
                        </span>
                    </div>
                </div>

                {/* Role Selection */}
                <div className="space-y-2">
                    <Label className="text-sm font-medium text-foreground">
                        Select New Role
                    </Label>
                    <div className="space-y-2">
                        {availableRoles.map((role) => {
                            const isSelected = selectedRoleType === role.type;
                            const isChanging = changingRoleId === role.id;

                            return (
                                <Button
                                    key={role.id}
                                    type="button"
                                    variant={isSelected ? "default" : "outline"}
                                    size="sm"
                                    onClick={() =>
                                        handleRoleSelect(role.id, role.type)
                                    }
                                    disabled={
                                        isSubmitting || changingRoleId !== null
                                    }
                                    className="w-full justify-start h-auto py-3 px-4"
                                >
                                    {isChanging ? (
                                        <Loader2 className="h-4 w-4 mr-3 animate-spin" />
                                    ) : (
                                        <div className="mr-3 h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                                            <span
                                                className={
                                                    isSelected
                                                        ? "text-white"
                                                        : ""
                                                }
                                            >
                                                {getRoleIcon(role.type)}
                                            </span>
                                        </div>
                                    )}
                                    <div className="flex flex-col items-start">
                                        <span className="font-medium">
                                            {role.label}
                                        </span>
                                        {isSelected && !isChanging && (
                                            <span className="text-xs opacity-70">
                                                Current role
                                            </span>
                                        )}
                                    </div>
                                </Button>
                            );
                        })}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                    <Button
                        type="submit"
                        disabled={isSubmitting || changingRoleId !== null}
                        className="flex-1 h-11 text-base font-medium shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-md"
                    >
                        {isSubmitting || changingRoleId !== null ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Changing Role...
                            </>
                        ) : (
                            "Change Role"
                        )}
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleCancel}
                        disabled={isSubmitting || changingRoleId !== null}
                        className="h-11 px-6 text-base font-medium transition-all duration-200 hover:bg-muted hover:translate-y-px active:translate-y-0"
                    >
                        Cancel
                    </Button>
                </div>
            </form>
        </div>
    );
}
