"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { ACTIVITY_TYPE_LABELS } from "../constants/activityTypes";
import type { ActivityType } from "../types/activity";
import type { MobileFilterSheetProps } from "../types/common";

/**
 * Mobile bottom sheet component for activity filters
 * Includes touch gesture support for drag-to-dismiss
 */
export function RecentActivityMobileFilterSheet({
    isOpen,
    onClose,
    selectedTypes,
    onToggleType,
    onClear,
}: MobileFilterSheetProps) {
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
                    <h3 className="text-lg font-semibold">Filter Activities</h3>
                    {selectedTypes.length > 0 && (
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
                    {Object.entries(ACTIVITY_TYPE_LABELS).map(
                        ([type, label]) => (
                            <label
                                key={type}
                                className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                                            selectedTypes.includes(
                                                type as ActivityType,
                                            )
                                                ? "bg-primary border-primary"
                                                : "border-slate-300 dark:border-slate-600"
                                        }`}
                                    >
                                        {selectedTypes.includes(
                                            type as ActivityType,
                                        ) && (
                                            <CheckCircle className="h-3 w-3 text-white" />
                                        )}
                                    </div>
                                    <span className="text-sm font-medium">
                                        {label}
                                    </span>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={selectedTypes.includes(
                                        type as ActivityType,
                                    )}
                                    onChange={() =>
                                        onToggleType(type as ActivityType)
                                    }
                                    className="hidden"
                                />
                            </label>
                        ),
                    )}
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
