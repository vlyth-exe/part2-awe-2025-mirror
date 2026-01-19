"use client";

import { useState } from "react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetFooter,
} from "@/components/ui/sheet";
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
import { changeUserRole } from "@/lib/auth";
import type { User as UserType } from "@/lib/auth";
import { USER_ROLE_LABELS } from "../../users/constants/userTypes";
import type { UserRoleType } from "../../users/constants/userTypes";

interface ChangeUserRoleSheetProps {
    /** Whether the sheet is currently open */
    isOpen: boolean;
    /** Callback when sheet should close */
    onOpenChange: (open: boolean) => void;
    /** The user whose role is being changed */
    user: UserType;
    /** Callback to refresh the users list after role change */
    onSuccess: () => void;
}

/**
 * ChangeUserRoleSheet Component
 *
 * A slide-out sheet containing a form to change a user's role.
 * Allows admins to select a new role from: student, teacher, old_student.
 */
export default function ChangeUserRoleSheet({
    isOpen,
    onOpenChange,
    user,
    onSuccess,
}: ChangeUserRoleSheetProps) {
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [changingRoleId, setChangingRoleId] = useState<number | null>(null);
    const [userRole, setUserRole] = useState<UserRoleType>(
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

    // Reset state when sheet opens/closes
    const handleOpenChange = (open: boolean) => {
        if (!open) {
            setError(null);
            setSuccessMessage(null);
            setChangingRoleId(null);
            setUserRole((user.role || "none") as UserRoleType);
        }
        onOpenChange(open);
    };

    const handleChangeRole = async (roleId: number, roleType: UserRoleType) => {
        setChangingRoleId(roleId);
        const previousRole = userRole;
        setUserRole(roleType);
        setError(null);
        setSuccessMessage(null);

        try {
            await changeUserRole(user.id, roleId);
            setSuccessMessage("User role changed successfully!");
            setTimeout(() => {
                setSuccessMessage(null);
                onSuccess();
                onOpenChange(false);
            }, 1500);
        } catch (err) {
            console.error("[ChangeUserRoleSheet] Role change failed:", err);
            setUserRole(previousRole);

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

            setError(errorMessage);
        } finally {
            setChangingRoleId(null);
        }
    };

    // Available roles for admins to assign
    const availableRoles = [
        { id: 3, type: "student" as UserRoleType, label: "Student" },
        { id: 2, type: "teacher" as UserRoleType, label: "Teacher" },
        { id: 4, type: "old_student" as UserRoleType, label: "Old Student" },
    ];

    return (
        <Sheet open={isOpen} onOpenChange={handleOpenChange}>
            <SheetContent side="right" className="w-full sm:max-w-md">
                <SheetHeader>
                    <SheetTitle>Change User Role</SheetTitle>
                    <SheetDescription>
                        Change the role for{" "}
                        <span className="font-semibold text-foreground">
                            {user.name}
                        </span>
                    </SheetDescription>
                </SheetHeader>

                <div className="flex-1 py-6 px-2 space-y-6">
                    {/* Success Alert */}
                    {successMessage && (
                        <Alert className="bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800">
                            <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                            <AlertDescription className="text-green-800 dark:text-green-200">
                                {successMessage}
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* Error Alert */}
                    {error && (
                        <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}

                    {/* Current Role Display */}
                    <div className="space-y-3 px-1">
                        <Label>Current Role</Label>
                        <div className="flex items-center gap-2 p-3 rounded-md bg-slate-50 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-800">
                            {getRoleIcon(userRole)}
                            <span className="font-medium text-sm">
                                {USER_ROLE_LABELS[userRole]}
                            </span>
                        </div>
                    </div>

                    {/* Role Selection */}
                    <div className="space-y-3 px-1">
                        <Label>Select New Role</Label>
                        <div className="space-y-2">
                            {availableRoles.map((role) => {
                                const isSelected = userRole === role.type;
                                const isChanging = changingRoleId === role.id;

                                return (
                                    <Button
                                        key={role.id}
                                        type="button"
                                        variant={
                                            isSelected ? "default" : "outline"
                                        }
                                        size="sm"
                                        onClick={() =>
                                            handleChangeRole(role.id, role.type)
                                        }
                                        disabled={changingRoleId !== null}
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

                    {/* Cancel Button */}
                    <SheetFooter className="pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={changingRoleId !== null}
                            className="w-full sm:w-auto"
                        >
                            Cancel
                        </Button>
                    </SheetFooter>
                </div>
            </SheetContent>
        </Sheet>
    );
}
