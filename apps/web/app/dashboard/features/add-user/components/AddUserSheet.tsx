"use client";

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
import AddUserForm from "./AddUserForm";

interface AddUserSheetProps {
    /** Whether the sheet is currently open */
    isOpen: boolean;
    /** Callback when sheet should close */
    onClose: () => void;
    /** Callback to refresh the users list after adding a user */
    onUserAdded: () => void;
}

/**
 * AddUserSheet Component
 *
 * A slide-out sheet containing a form to add new users via magic link generation.
 * Allows admins to create users by entering an email and optionally selecting a role.
 * Uses AddUserForm component with react-hook-form and Zod validation.
 */
export default function AddUserSheet({
    isOpen,
    onClose,
    onUserAdded,
}: AddUserSheetProps) {
    const handleClose = () => {
        onClose();
    };

    return (
        <Sheet open={isOpen} onOpenChange={(open) => !open && handleClose()}>
            <SheetContent side="right" className="w-full sm:max-w-md">
                <SheetHeader>
                    <SheetTitle>Add New User</SheetTitle>
                    <SheetDescription>
                        Generate a magic link to invite a new user to set up
                        their account
                    </SheetDescription>
                </SheetHeader>

                <div className="flex-1 py-6 px-2">
                    <AddUserForm
                        onSuccess={onUserAdded}
                        onCancel={handleClose}
                        onGeneratedLink={() => {
                            // Link was generated, stay open so admin can copy it
                        }}
                    />
                </div>
            </SheetContent>
        </Sheet>
    );
}
