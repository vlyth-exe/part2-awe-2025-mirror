"use client";

import { useCallback } from "react";
import { MobileBottomSheet } from "@/components/mobile";
import AddUserForm from "./AddUserForm";

export interface MobileAddUserSheetProps {
    /** Whether the sheet is currently open */
    isOpen: boolean;
    /** Callback when sheet should close */
    onClose: () => void;
    /** Callback to refresh the users list after adding a user */
    onUserAdded: () => void;
}

/**
 * Mobile bottom sheet component for adding users via magic link
 * Uses MobileFormBottomSheet for consistent behavior with other mobile sheets
 * Reuses AddUserForm component for consistency with desktop version
 */
export function MobileAddUserSheet({
    isOpen,
    onClose,
    onUserAdded,
}: MobileAddUserSheetProps) {
    const handleClose = useCallback(() => {
        onClose();
    }, [onClose]);

    return (
        <MobileBottomSheet
            isOpen={isOpen}
            onClose={handleClose}
            title="Add New User"
            description="Generate a magic link to invite a new user"
            enableKeyboardAwareness
        >
            <AddUserForm
                onSuccess={onUserAdded}
                onCancel={handleClose}
                onGeneratedLink={() => {
                    // Link was generated, stay open so admin can copy it
                }}
            />
        </MobileBottomSheet>
    );
}
