"use client";

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
import ChangeUserRoleForm from "./ChangeUserRoleForm";
import type { User as UserType } from "@/lib/auth";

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
 * Uses ChangeUserRoleForm component with react-hook-form and Zod validation.
 */
export default function ChangeUserRoleSheet({
    isOpen,
    onOpenChange,
    user,
    onSuccess,
}: ChangeUserRoleSheetProps) {
    const handleClose = () => {
        onOpenChange(false);
    };

    return (
        <Sheet open={isOpen} onOpenChange={onOpenChange}>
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

                <div className="flex-1 py-6 px-2">
                    <ChangeUserRoleForm
                        user={user}
                        onSuccess={onSuccess}
                        onCancel={handleClose}
                    />
                </div>
            </SheetContent>
        </Sheet>
    );
}
