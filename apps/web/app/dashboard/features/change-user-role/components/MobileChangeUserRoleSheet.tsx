"use client";

import { useState } from "react";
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
import { MobileFormBottomSheet } from "@/components/mobile";

export interface MobileChangeUserRoleSheetProps {
    /** Whether the sheet is currently open */
    isOpen: boolean;
    /** Callback when sheet should close */
    onClose: () => void;
    /** The user whose role is being changed */
    user: UserType;
    /** Callback to refresh the users list after role change */
    onSuccess: () => void;
}

/**
 * Mobile bottom sheet component for changing user roles
 * Uses MobileFormBottomSheet for consistent form handling and keyboard awareness
 * Allows admins to select a new role from: student, teacher, old_student
 */
export function MobileChangeUserRoleSheet({
    isOpen,
    onClose,
    user,
    onSuccess,
}: MobileChangeUserRoleSheetProps) {
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [changingRoleId, setChangingRoleId] = useState<number | null>(null);
    const [userRole, setUserRole] = useState<UserRoleType>(
        (user.role || "none") as UserRoleType,
    );
    const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);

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

    const handleClose = () => {
        setError(null);
        setSuccessMessage(null);
        setChangingRoleId(null);
        setUserRole((user.role || "none") as UserRoleType);
        setSelectedRoleId(null);
        onClose();
    };

    const handleSubmit = async () => {
        if (!selectedRoleId) {
            setError("Please select a role");
            return;
        }

        setChangingRoleId(selectedRoleId);
        const previousRole = userRole;
        const roleType = availableRoles.find((r) => r.id === selectedRoleId)
            ?.type as UserRoleType;
        setUserRole(roleType || userRole);
        setError(null);
        setSuccessMessage(null);

        try {
            await changeUserRole(user.id, selectedRoleId);
            setSuccessMessage("User role changed successfully!");
            setTimeout(() => {
                setSuccessMessage(null);
                onSuccess();
                handleClose();
            }, 1500);
        } catch (err) {
            setUserRole(previousRole);
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to change user role",
            );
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
        <MobileFormBottomSheet
            isOpen={isOpen}
            onClose={handleClose}
            title="Change User Role"
            description={`Change the role for ${user.name}`}
            onSubmit={handleSubmit}
            isSubmitting={changingRoleId !== null}
            submitButtonText="Change Role"
            showCancelButton={true}
            cancelButtonText="Cancel"
            enableKeyboardAwareness
        >
            <div className="space-y-4">
                {/* Success Alert */}
                {successMessage && (
                    <Alert className="bg-green-50 dark:bg-green-900/20">
                        <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400 shrink-0" />
                        <AlertDescription className="text-green-800 dark:text-green-200">
                            {successMessage}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Error Alert */}
                {error && (
                    <Alert variant="destructive" className="border-0">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {/* Current Role Display */}
                <div className="space-y-2">
                    <Label>Current Role</Label>
                    <div className="flex items-center gap-2 p-3 rounded-md bg-slate-50 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-800">
                        {getRoleIcon(userRole)}
                        <span className="font-medium text-sm">
                            {USER_ROLE_LABELS[userRole]}
                        </span>
                    </div>
                </div>

                {/* Role Selection */}
                <div className="space-y-2">
                    <Label>Select New Role</Label>
                    <div className="space-y-2">
                        {availableRoles.map((role) => {
                            const isSelected = selectedRoleId === role.id;
                            const isChanging = changingRoleId === role.id;
                            const isCurrentRole = userRole === role.type;

                            return (
                                <Button
                                    key={role.id}
                                    type="button"
                                    variant={isSelected ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedRoleId(role.id)}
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
                                        {isCurrentRole && !isChanging && (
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
            </div>
        </MobileFormBottomSheet>
    );
}
