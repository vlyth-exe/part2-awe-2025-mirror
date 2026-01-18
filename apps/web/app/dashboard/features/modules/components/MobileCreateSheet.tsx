"use client";

import type { MobileCreateSheetProps } from "../types/module";
import { MobileBottomSheet } from "@/components/mobile";
import CreateModuleForm from "@/dashboard/roles/admin/components/CreateModuleForm";

/**
 * Mobile bottom sheet component for creating modules
 * Uses MobileFormBottomSheet for consistent behavior with other mobile sheets
 */
export function MobileCreateSheet({
    isOpen,
    onClose,
    onSuccess,
}: MobileCreateSheetProps) {
    const handleSuccess = () => {
        onSuccess();
        onClose();
    };

    const handleCancel = () => {
        onClose();
    };

    return (
        <MobileBottomSheet
            isOpen={isOpen}
            onClose={handleCancel}
            title="Create New Module"
            description="Create a new module and set its availability for enrollment."
            enableKeyboardAwareness
        >
            <CreateModuleForm
                onSuccess={handleSuccess}
                onCancel={handleCancel}
                className="gap-2"
            />
        </MobileBottomSheet>
    );
}
