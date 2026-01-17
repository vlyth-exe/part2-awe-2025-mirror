"use client";

import { BACKDROP_FADE_DISTANCE } from "../constants/moduleConstants";
import type { MobileCreateSheetProps } from "../types/module";
import { useModuleCreateSheet } from "../hooks/useModuleCreateSheet";
import CreateModuleForm from "@/dashboard/roles/admin/components/CreateModuleForm";

/**
 * Mobile bottom sheet component for creating modules
 * Includes touch gesture support for drag-to-dismiss and keyboard awareness
 */
export function MobileCreateSheet({
    isOpen,
    onClose,
    onSuccess,
}: MobileCreateSheetProps) {
    const {
        touchStart,
        touchCurrent,
        isDragging,
        keyboardHeight,
        sheetRef,
        handleTouchStart,
        handleTouchMove,
        handleTouchEnd,
    } = useModuleCreateSheet(isOpen);

    if (!isOpen) return null;

    const translateY = Math.max(0, touchCurrent - touchStart);
    const opacity = 1 - Math.min(1, translateY / BACKDROP_FADE_DISTANCE);

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-50 sm:hidden"
                onClick={onClose}
                onTouchMove={(e) => e.preventDefault()}
                style={{ opacity }}
            />

            {/* Bottom Sheet */}
            <div
                ref={sheetRef}
                className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white dark:bg-slate-900 rounded-t-2xl shadow-2xl"
                style={{
                    transform: `translateY(${translateY}px)`,
                    transition:
                        isDragging || keyboardHeight > 0
                            ? "none"
                            : "transform 0.3s ease-out",
                    marginBottom:
                        keyboardHeight > 0 ? `${keyboardHeight}px` : "0px",
                }}
            >
                {/* Handle bar - only this area handles drag gestures */}
                <div
                    className="flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={() => {
                        const shouldClose = handleTouchEnd();
                        if (shouldClose) {
                            onClose();
                        }
                    }}
                >
                    <div className="w-12 h-1.5 bg-muted rounded-full" />
                </div>

                {/* Header */}
                <div className="px-4 pb-3 border-b">
                    <h3 className="text-lg font-semibold mb-1">
                        Create New Module
                    </h3>
                    <p className="text-xs text-muted-foreground">
                        Create a new module and set its availability for
                        enrollment.
                    </p>
                </div>

                {/* Form */}
                <div className="px-4 pt-4 pb-4">
                    <CreateModuleForm
                        onSuccess={() => {
                            onSuccess();
                            onClose();
                        }}
                        onCancel={onClose}
                        className="gap-2"
                    />
                </div>
            </div>
        </>
    );
}
