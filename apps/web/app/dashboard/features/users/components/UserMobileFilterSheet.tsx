"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { USER_STATUS_LABELS, USER_ROLE_LABELS } from "../constants/userTypes";
import type { UserRoleType, UserStatusType } from "../constants/userTypes";

/**
 * Props for mobile filter sheet component
 */
export interface UserMobileFilterSheetProps {
    /** Whether the sheet is currently open */
    isOpen: boolean;
    /** Callback when sheet should close */
    onClose: () => void;
    /** Currently selected role filters */
    selectedRoles: UserRoleType[];
    /** Currently selected status filters */
    selectedStatuses: UserStatusType[];
    /** Callback to toggle a role filter */
    onToggleRole: (role: UserRoleType) => void;
    /** Callback to toggle a status filter */
    onToggleStatus: (status: UserStatusType) => void;
    /** Callback to clear all filters */
    onClear: () => void;
}

/**
 * Mobile bottom sheet component for user filters
 * Includes touch gesture support for drag-to-dismiss
 */
export function UserMobileFilterSheet({
    isOpen,
    onClose,
    selectedRoles,
    selectedStatuses,
    onToggleRole,
    onToggleStatus,
    onClear,
}: UserMobileFilterSheetProps) {
    const [touchStart, setTouchStart] = useState(0);
    const [touchCurrent, setTouchCurrent] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const sheetRef = useRef<HTMLDivElement>(null);

    // Prevent body scroll when sheet is open (mobile only)
    useEffect(() => {
        const isMobile = window.innerWidth < 640;
        if (!isMobile) return;

        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStart(e.touches[0].clientY);
        setTouchCurrent(e.touches[0].clientY);
        setIsDragging(true);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDragging) return;
        e.preventDefault();
        const currentY = e.touches[0].clientY;
        setTouchCurrent(currentY);

        // Only allow dragging downward
        if (currentY < touchStart) {
            setTouchCurrent(touchStart);
        }
    };

    const handleTouchEnd = () => {
        if (!isDragging) return;
        setIsDragging(false);

        const dragDistance = touchCurrent - touchStart;
        const threshold = 150; // Dismiss threshold in pixels

        if (dragDistance > threshold) {
            onClose();
        }

        setTouchStart(0);
        setTouchCurrent(0);
    };

    const translateY = Math.max(0, touchCurrent - touchStart);
    const opacity = 1 - Math.min(1, translateY / 300);
    const totalFilters = selectedRoles.length + selectedStatuses.length;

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
                    transition: isDragging ? "none" : "transform 0.3s ease-out",
                }}
            >
                {/* Handle bar - only this area handles drag gestures */}
                <div
                    className="flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                >
                    <div className="w-12 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full" />
                </div>

                {/* Header */}
                <div className="flex items-center justify-between px-4 pb-3 border-b">
                    <h3 className="text-lg font-semibold">Filter Users</h3>
                    {totalFilters > 0 && (
                        <button
                            onClick={onClear}
                            className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                        >
                            Clear
                        </button>
                    )}
                </div>

                {/* Filter Options */}
                <div className="px-4 py-4 space-y-3 max-h-[60vh] overflow-y-auto">
                    {/* Role Section */}
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                            Role
                        </p>
                        <div className="space-y-2">
                            {Object.entries(USER_ROLE_LABELS).map(([role, label]) => (
                                <label
                                    key={role}
                                    className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                                                selectedRoles.includes(role as UserRoleType)
                                                    ? "bg-primary border-primary"
                                                    : "border-slate-300 dark:border-slate-600"
                                            }`}
                                        >
                                            {selectedRoles.includes(role as UserRoleType) && (
                                                <CheckCircle className="h-3 w-3 text-white" />
                                            )}
                                        </div>
                                        <span className="text-sm font-medium">{label}</span>
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={selectedRoles.includes(role as UserRoleType)}
                                        onChange={() => onToggleRole(role as UserRoleType)}
                                        className="hidden"
                                    />
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Status Section */}
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                            Status
                        </p>
                        <div className="space-y-2">
                            {Object.entries(USER_STATUS_LABELS).map(([status, label]) => (
                                <label
                                    key={status}
                                    className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                                                selectedStatuses.includes(status as UserStatusType)
                                                    ? "bg-primary border-primary"
                                                    : "border-slate-300 dark:border-slate-600"
                                            }`}
                                        >
                                            {selectedStatuses.includes(status as UserStatusType) && (
                                                <CheckCircle className="h-3 w-3 text-white" />
                                            )}
                                        </div>
                                        <span className="text-sm font-medium">{label}</span>
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={selectedStatuses.includes(status as UserStatusType)}
                                        onChange={() => onToggleStatus(status as UserStatusType)}
                                        className="hidden"
                                    />
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-4 pb-4 pt-2">
                    <Button onClick={onClose} className="w-full" size="lg">
                        Done
                    </Button>
                </div>
            </div>
        </>
    );
}
