"use client";

import { useCallback } from "react";
import { MobileBottomSheet } from "@/components/mobile";
import ChangeUserRoleForm from "./ChangeUserRoleForm";
import type { User as UserType } from "@/lib/auth";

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
 * Uses MobileBottomSheet for consistent form handling and keyboard awareness
 * Reuses ChangeUserRoleForm component for consistency with desktop version
 * Allows admins to select a new role from: student, teacher, old_student
 */
export function MobileChangeUserRoleSheet({
    isOpen,
    onClose,
    user,
    onSuccess,
}: MobileChangeUserRoleSheetProps) {
    const handleClose = useCallback(() => {
        onClose();
    }, [onClose]);

    return (
        <MobileBottomSheet
            isOpen={isOpen}
            onClose={handleClose}
            title="Change User Role"
            description={`Change the role for ${user.name}`}
            enableKeyboardAwareness
        >
            <ChangeUserRoleForm
                user={user}
                onSuccess={onSuccess}
                onCancel={handleClose}
            />
        </MobileBottomSheet>
    );
}
